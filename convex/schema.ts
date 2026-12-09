import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * MOO data model.
 *
 * Privacy-by-design: users never choose a username. They are given a random cow
 * persona, and like / follower counts are stored but never returned by the API
 * until the season's reveal moment (see convex/lib/reveal.ts).
 *
 * Everything social is scoped to a `season` (the UTC year) so the whole network
 * "restarts" every January without any destructive migration.
 */
export default defineSchema({
  users: defineTable({
    tokenIdentifier: v.string(), // Clerk identity, never exposed to clients
    persona: v.string(), // e.g. "Sleepy Heifer"
    pasture: v.string(), // e.g. "Clover Hill"
    tint: v.number(), // 0-7, avatar colour
  }).index("by_token", ["tokenIdentifier"]),

  posts: defineTable({
    authorId: v.id("users"),
    body: v.string(),
    season: v.number(),
    likeCount: v.number(),
  })
    .index("by_season", ["season"])
    .index("by_author", ["authorId"])
    .index("by_season_likes", ["season", "likeCount"]),

  likes: defineTable({
    postId: v.id("posts"),
    userId: v.id("users"),
  }).index("by_post_user", ["postId", "userId"]),

  follows: defineTable({
    followerId: v.id("users"),
    followeeId: v.id("users"),
    season: v.number(),
  })
    .index("by_pair", ["followerId", "followeeId", "season"])
    .index("by_follower", ["followerId", "season"])
    .index("by_season", ["season"]),

  messages: defineTable({
    email: v.string(),
    message: v.string(),
  }),
});
