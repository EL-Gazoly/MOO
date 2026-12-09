import { mutation, query } from "./_generated/server";
import { ConvexError } from "convex/values";
import { generatePersona } from "./lib/persona";
import { getViewer, seasonState } from "./model";

/** Idempotent: creates the caller's anonymous cow persona on first sign-in. */
export const ensure = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Please sign in to continue.");
    const existing = await getViewer(ctx);
    if (existing) return existing._id;
    return await ctx.db.insert("users", {
      tokenIdentifier: identity.tokenIdentifier,
      ...generatePersona(),
    });
  },
});

/** The caller's persona plus (reveal-gated) stats. */
export const me = query({
  args: {},
  handler: async (ctx) => {
    const viewer = await getViewer(ctx);
    if (!viewer) return null;
    const { season, revealed } = seasonState();

    const [following, mine] = await Promise.all([
      ctx.db
        .query("follows")
        .withIndex("by_follower", (q) => q.eq("followerId", viewer._id).eq("season", season))
        .take(500),
      ctx.db
        .query("posts")
        .withIndex("by_author", (q) => q.eq("authorId", viewer._id))
        .order("desc")
        .take(500),
    ]);
    const thisSeason = mine.filter((p) => p.season === season);

    let followers: number | null = null;
    let likesReceived: number | null = null;
    if (revealed) {
      const all = await ctx.db
        .query("follows")
        .withIndex("by_season", (q) => q.eq("season", season))
        .take(5000);
      followers = all.filter((f) => f.followeeId === viewer._id).length;
      likesReceived = thisSeason.reduce((sum, p) => sum + p.likeCount, 0);
    }

    return {
      _id: viewer._id,
      persona: viewer.persona,
      pasture: viewer.pasture,
      tint: viewer.tint,
      postCount: thisSeason.length,
      followingCount: following.length,
      followers, // null until the reveal
      likesReceived, // null until the reveal
    };
  },
});
