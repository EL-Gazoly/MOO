// @vitest-environment edge-runtime
/// <reference types="vite/client" />
import { convexTest } from "convex-test";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { api } from "../convex/_generated/api";
import schema from "../convex/schema";

const modules = import.meta.glob(["../convex/**/*.ts", "../convex/**/*.js", "!../convex/**/*.d.ts"]);
const page = { paginationOpts: { numItems: 20, cursor: null } };

const JUNE = Date.UTC(2026, 5, 1);
const AFTER_REVEAL = Date.UTC(2026, 11, 25);

function setup() {
  const t = convexTest(schema, modules);
  const alice = t.withIdentity({ subject: "alice", tokenIdentifier: "clerk|alice" });
  const bob = t.withIdentity({ subject: "bob", tokenIdentifier: "clerk|bob" });
  return { t, alice, bob };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(JUNE);
  delete process.env.REVEAL_AT;
});
afterEach(() => vi.useRealTimers());

describe("users", () => {
  it("creates a persona once, idempotently", async () => {
    const { alice } = setup();
    const a = await alice.mutation(api.users.ensure, {});
    const b = await alice.mutation(api.users.ensure, {});
    expect(a).toEqual(b);
    const me = await alice.query(api.users.me, {});
    expect(me?.persona).toMatch(/\w+ \w+/);
    expect(me?.followers).toBeNull(); // hidden before the reveal
  });

  it("rejects signed-out callers", async () => {
    const { t } = setup();
    await expect(t.mutation(api.users.ensure, {})).rejects.toThrow(/sign in/i);
    expect(await t.query(api.users.me, {})).toBeNull();
  });
});

describe("posts, likes, follows", () => {
  it("validates post bodies and never leaks the Clerk identity", async () => {
    const { alice, bob } = setup();
    await alice.mutation(api.users.ensure, {});
    await bob.mutation(api.users.ensure, {});
    await expect(alice.mutation(api.posts.create, { body: "   " })).rejects.toThrow(/say something/i);
    await expect(alice.mutation(api.posts.create, { body: "x".repeat(281) })).rejects.toThrow(/280/);
    await alice.mutation(api.posts.create, { body: "hello herd" });

    const feed = await bob.query(api.posts.feed, { ...page, scope: "all" });
    expect(feed.page).toHaveLength(1);
    expect(JSON.stringify(feed)).not.toContain("clerk|alice");
    expect(feed.page[0].isMine).toBe(false);
  });

  it("rate-limits to 5 posts per minute", async () => {
    const { alice } = setup();
    await alice.mutation(api.users.ensure, {});
    for (let i = 0; i < 5; i++) await alice.mutation(api.posts.create, { body: `moo ${i}` });
    await expect(alice.mutation(api.posts.create, { body: "one too many" })).rejects.toThrow(/too fast/i);
  });

  it("hides like counts until the reveal, then shows them", async () => {
    const { alice, bob } = setup();
    await alice.mutation(api.users.ensure, {});
    await bob.mutation(api.users.ensure, {});
    const postId = await alice.mutation(api.posts.create, { body: "count me" });

    expect(await bob.mutation(api.likes.toggle, { postId })).toBe(true);
    let feed = await bob.query(api.posts.feed, { ...page, scope: "all" });
    expect(feed.page[0].liked).toBe(true);
    expect(feed.page[0].likes).toBeNull(); // masked server-side
    expect(JSON.stringify(feed)).not.toMatch(/"likeCount"/);

    vi.setSystemTime(AFTER_REVEAL);
    feed = await bob.query(api.posts.feed, { ...page, scope: "all", revealHint: true });
    expect(feed.page[0].likes).toBe(1);

    expect(await bob.mutation(api.likes.toggle, { postId })).toBe(false);
  });

  it("follows, filters the following feed, and blocks self-follow", async () => {
    const { alice, bob } = setup();
    const aliceId = await alice.mutation(api.users.ensure, {});
    await bob.mutation(api.users.ensure, {});
    await alice.mutation(api.posts.create, { body: "from alice" });
    await bob.mutation(api.posts.create, { body: "from bob" });

    expect((await bob.query(api.posts.feed, { ...page, scope: "following" })).page).toHaveLength(0);
    await expect(alice.mutation(api.follows.toggle, { userId: aliceId })).rejects.toThrow(/yourself/i);

    expect(await bob.mutation(api.follows.toggle, { userId: aliceId })).toBe(true);
    const following = await bob.query(api.posts.feed, { ...page, scope: "following" });
    expect(following.page.map((p) => p.body)).toEqual(["from alice"]);
    expect(await bob.query(api.follows.following, {})).toHaveLength(1);
  });

  it("lets only the author delete a post", async () => {
    const { alice, bob } = setup();
    await alice.mutation(api.users.ensure, {});
    await bob.mutation(api.users.ensure, {});
    const postId = await alice.mutation(api.posts.create, { body: "mine" });
    await expect(bob.mutation(api.posts.remove, { postId })).rejects.toThrow(/own posts/i);
    await alice.mutation(api.posts.remove, { postId });
    expect((await alice.query(api.posts.mine, {})).length).toBe(0);
  });
});

describe("reveal & leaderboard", () => {
  it("reports the reveal moment publicly, honouring REVEAL_AT", async () => {
    const { t } = setup();
    expect((await t.query(api.reveal.status, {})).revealAt).toBe(Date.UTC(2026, 11, 24));
    process.env.REVEAL_AT = "2026-07-01T00:00:00Z";
    expect((await t.query(api.reveal.status, {})).revealAt).toBe(Date.UTC(2026, 6, 1));
  });

  it("keeps the Hall of Fame locked, then opens it with real numbers", async () => {
    const { t, alice, bob } = setup();
    const aliceId = await alice.mutation(api.users.ensure, {});
    await bob.mutation(api.users.ensure, {});
    const postId = await alice.mutation(api.posts.create, { body: "star post" });
    await bob.mutation(api.likes.toggle, { postId });
    await bob.mutation(api.follows.toggle, { userId: aliceId });

    const locked = await t.query(api.reveal.leaderboard, {});
    expect(locked.locked).toBe(true);
    expect(JSON.stringify(locked)).not.toContain("star post");

    vi.setSystemTime(AFTER_REVEAL);
    const open = await t.query(api.reveal.leaderboard, { revealHint: true });
    if (open.locked) throw new Error("expected unlocked");
    expect(open.topPosts[0]).toMatchObject({ body: "star post", likes: 1 });
    expect(open.topCows[0].followers).toBe(1);
  });

  it("starts a fresh season on Jan 1", async () => {
    const { alice } = setup();
    await alice.mutation(api.users.ensure, {});
    await alice.mutation(api.posts.create, { body: "old season" });
    vi.setSystemTime(Date.UTC(2027, 0, 2));
    expect((await alice.query(api.posts.feed, { ...page, scope: "all" })).page).toHaveLength(0);
  });
});

describe("contact", () => {
  it("validates and stores messages", async () => {
    const { t } = setup();
    await expect(t.mutation(api.contact.submit, { email: "nope", message: "hello" })).rejects.toThrow(/email/i);
    await t.mutation(api.contact.submit, { email: "a@b.co", message: "hello there" });
    const rows = await t.run((ctx) => ctx.db.query("messages").collect());
    expect(rows).toHaveLength(1);
  });
});
