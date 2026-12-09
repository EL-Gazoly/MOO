import { paginationOptsValidator } from "convex/server";
import { ConvexError, v } from "convex/values";
import type { Doc, Id } from "./_generated/dataModel";
import { mutation, query, type QueryCtx } from "./_generated/server";
import { getViewer, POST_MAX_LENGTH, requireViewer, seasonState } from "./model";

/** Turn raw post rows into the public shape. Never leaks identities; hides counts until reveal. */
async function present(ctx: QueryCtx, posts: Doc<"posts">[], viewer: Doc<"users"> | null, season: number, revealed: boolean) {
  const authors = new Map<Id<"users">, Doc<"users"> | null>();
  for (const id of new Set(posts.map((p) => p.authorId))) authors.set(id, await ctx.db.get(id));

  const followed = new Set<Id<"users">>();
  if (viewer) {
    const rows = await ctx.db
      .query("follows")
      .withIndex("by_follower", (q) => q.eq("followerId", viewer._id).eq("season", season))
      .take(500);
    for (const row of rows) followed.add(row.followeeId);
  }

  return await Promise.all(
    posts.map(async (post) => {
      const author = authors.get(post.authorId);
      const liked = viewer
        ? (await ctx.db
            .query("likes")
            .withIndex("by_post_user", (q) => q.eq("postId", post._id).eq("userId", viewer._id))
            .unique()) !== null
        : false;
      return {
        _id: post._id,
        body: post.body,
        createdAt: post._creationTime,
        author: {
          _id: post.authorId,
          persona: author?.persona ?? "Wandering Cow",
          pasture: author?.pasture ?? "Somewhere",
          tint: author?.tint ?? 0,
        },
        isMine: viewer?._id === post.authorId,
        liked,
        following: followed.has(post.authorId),
        likes: revealed ? post.likeCount : null,
      };
    }),
  );
}

export const feed = query({
  args: {
    paginationOpts: paginationOptsValidator,
    scope: v.union(v.literal("all"), v.literal("following")),
    // Changes the moment the client's countdown hits zero so Convex re-runs this
    // query and the server can lift the count mask. Never trusted for security.
    revealHint: v.optional(v.boolean()),
  },
  handler: async (ctx, { paginationOpts, scope }) => {
    const viewer = await getViewer(ctx);
    const { season, revealed } = seasonState();
    const base = ctx.db.query("posts").withIndex("by_season", (q) => q.eq("season", season)).order("desc");

    let page;
    if (scope === "following") {
      if (!viewer) return { page: [], isDone: true, continueCursor: "" };
      const follows = await ctx.db
        .query("follows")
        .withIndex("by_follower", (q) => q.eq("followerId", viewer._id).eq("season", season))
        .take(100);
      if (follows.length === 0) return { page: [], isDone: true, continueCursor: "" };
      page = await base
        .filter((q) => q.or(...follows.map((f) => q.eq(q.field("authorId"), f.followeeId))))
        .paginate(paginationOpts);
    } else {
      page = await base.paginate(paginationOpts);
    }

    return { ...page, page: await present(ctx, page.page, viewer, season, revealed) };
  },
});

export const mine = query({
  args: { revealHint: v.optional(v.boolean()) },
  handler: async (ctx) => {
    const viewer = await getViewer(ctx);
    if (!viewer) return [];
    const { season, revealed } = seasonState();
    const posts = await ctx.db
      .query("posts")
      .withIndex("by_author", (q) => q.eq("authorId", viewer._id))
      .order("desc")
      .take(100);
    return await present(ctx, posts.filter((p) => p.season === season), viewer, season, revealed);
  },
});

export const create = mutation({
  args: { body: v.string() },
  handler: async (ctx, { body }) => {
    const viewer = await requireViewer(ctx);
    const text = body.trim();
    if (text.length === 0) throw new ConvexError("Say something first!");
    if (text.length > POST_MAX_LENGTH) throw new ConvexError(`Keep it under ${POST_MAX_LENGTH} characters.`);

    // Gentle rate limit: 5 posts per minute per cow.
    const recent = await ctx.db
      .query("posts")
      .withIndex("by_author", (q) => q.eq("authorId", viewer._id).gt("_creationTime", Date.now() - 60_000))
      .take(6);
    if (recent.length >= 5) throw new ConvexError("Easy there, you're mooing too fast. Try again in a minute.");

    return await ctx.db.insert("posts", {
      authorId: viewer._id,
      body: text,
      season: seasonState().season,
      likeCount: 0,
    });
  },
});

export const remove = mutation({
  args: { postId: v.id("posts") },
  handler: async (ctx, { postId }) => {
    const viewer = await requireViewer(ctx);
    const post = await ctx.db.get(postId);
    if (!post || post.authorId !== viewer._id) throw new ConvexError("You can only delete your own posts.");
    const likes = await ctx.db
      .query("likes")
      .withIndex("by_post_user", (q) => q.eq("postId", postId))
      .collect();
    await Promise.all(likes.map((l) => ctx.db.delete(l._id)));
    await ctx.db.delete(postId);
  },
});
