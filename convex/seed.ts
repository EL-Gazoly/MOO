import { internalMutation, type MutationCtx } from "./_generated/server";
import { v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import { generatePersona } from "./lib/persona";
import { seasonOf } from "./lib/reveal";

const SEED_PREFIX = "seed|";

const POSTS = [
  "Just discovered the best patch of clover behind the barn. Highly recommend. 🍀",
  "Hot take: the grass is greener because nobody is counting it.",
  "Morning moo! Who else is up before the farmer?",
  "Chewed on the same mouthful for an hour. Zero regrets.",
  "Is it just me or is the fence getting shorter?",
  "Rain again. Excellent day for standing very still.",
  "Reminder: you don't need followers to have a good stretch in the sun.",
  "New bell, who dis? 🔔",
  "Spent the afternoon watching clouds. 10/10 would graze again.",
  "Unpopular opinion: hay is better than silage. Fight me (gently).",
  "The calf next door just learned to run. Everyone is very proud.",
  "Can't wait for Reveal Week. Nervous? Slightly. Mooing anyway.",
  "Gratitude post: the stream, the shade, the snacks.",
  "Found a butterfly. We are now best friends.",
  "Pro tip: lean on the barn when the wind picks up.",
  "No usernames, no numbers, just vibes. This is the way.",
  "Tried a new corner of the pasture today. Bold.",
  "Late night moo: the stars are extra loud tonight.",
  "Who keeps moving the salt lick?",
  "Sunday plans: nothing, but with commitment.",
];

/** Deletes everything created by `seed:run` (real users are untouched). */
async function clearSeed(ctx: MutationCtx) {
  {
    const users = (await ctx.db.query("users").collect()).filter((u) => u.tokenIdentifier.startsWith(SEED_PREFIX));
    const ids = new Set(users.map((u) => u._id));
    for (const post of await ctx.db.query("posts").collect()) {
      if (!ids.has(post.authorId)) continue;
      for (const like of await ctx.db.query("likes").withIndex("by_post_user", (q) => q.eq("postId", post._id)).collect()) await ctx.db.delete(like._id);
      await ctx.db.delete(post._id);
    }
    // likes/follows by seed users on real posts, and follows involving seed users
    for (const like of await ctx.db.query("likes").collect()) {
      if (ids.has(like.userId)) {
        const post = await ctx.db.get(like.postId);
        if (post) await ctx.db.patch(post._id, { likeCount: Math.max(0, post.likeCount - 1) });
        await ctx.db.delete(like._id);
      }
    }
    for (const f of await ctx.db.query("follows").collect()) if (ids.has(f.followerId) || ids.has(f.followeeId)) await ctx.db.delete(f._id);
    for (const u of users) await ctx.db.delete(u._id);
    return { removedUsers: users.length };
  }
}

export const clear = internalMutation({ args: {}, handler: clearSeed });

const OPENERS = ["Hot take:", "Reminder:", "Update:", "Today I learned", "Honestly,", "PSA:", "Gratitude post:", "Unpopular opinion:", "Late night thought:", "Quick moo:", "Pro tip:", "Confession:"];
const TOPICS = [
  "clover is underrated", "the stream is extra cold today", "hay beats silage", "the barn shade is undefeated",
  "nobody needs a follower count to enjoy a sunrise", "the salt lick moved again", "rainy days are for standing very still",
  "the calf next door learned to run", "my bell has a lovely new sound", "butterflies are great listeners",
  "the fence looks shorter every week", "chewing slowly is a lifestyle", "the west pasture has the best view",
  "morning fog makes everything softer", "I napped through an entire thunderstorm", "the wind is gossiping again",
  "no usernames means no overthinking", "mud is just spa day", "the farmer waved at me", "sunsets hit different from the hill",
  "the new gate is suspiciously squeaky", "dandelions taste like Tuesday", "friendship is sharing the good shade",
];
const CLOSERS = ["", "", " 🐄", " 🍀", " 🌾", " 🔔", " Anyone else?", " Moo.", " No notes.", " Thoughts?"];

/**
 * Populates demo cows, posts, likes and follows. Safe to re-run (it clears old seed data first).
 * Optional sizing: `npx convex run seed:run '{"users":60,"posts":300}'`
 */
export const run = internalMutation({
  args: { users: v.optional(v.number()), posts: v.optional(v.number()) },
  handler: async (ctx, args) => {
    await clearSeed(ctx);
    const userCount = Math.min(args.users ?? 40, 200);
    const postCount = Math.min(args.posts ?? 150, 1000);
    const season = seasonOf(Date.now());
    const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

    const users: Id<"users">[] = [];
    for (let i = 0; i < userCount; i++) {
      users.push(await ctx.db.insert("users", { tokenIdentifier: `${SEED_PREFIX}${i}`, ...generatePersona() }));
    }
    // Some cows are "popular" (get more likes/follows) so the Hall of Fame has a real ranking.
    const popular = new Set(users.filter(() => Math.random() < 0.2));

    const bodies = new Set<string>(POSTS);
    while (bodies.size < postCount) bodies.add(`${pick(OPENERS)} ${pick(TOPICS)}.${pick(CLOSERS)}`);

    const posts: Id<"posts">[] = [];
    for (const body of [...bodies].slice(0, postCount)) {
      posts.push(await ctx.db.insert("posts", { authorId: pick(users), body, season, likeCount: 0 }));
    }

    let likes = 0;
    for (const postId of posts) {
      const author = (await ctx.db.get(postId))!.authorId;
      const rate = (popular.has(author) ? 0.45 : 0.12) * Math.random() * 2;
      const likers = users.filter((u) => u !== author && Math.random() < rate);
      for (const userId of likers) await ctx.db.insert("likes", { postId, userId });
      await ctx.db.patch(postId, { likeCount: likers.length });
      likes += likers.length;
    }

    let follows = 0;
    for (const a of users)
      for (const b of users) {
        if (a === b || Math.random() > (popular.has(b) ? 0.6 : 0.12)) continue;
        await ctx.db.insert("follows", { followerId: a, followeeId: b, season });
        follows++;
      }
    return { users: users.length, posts: posts.length, likes, follows };
  },
});
