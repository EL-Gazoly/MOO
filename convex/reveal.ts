import { v } from "convex/values";
import type { Doc, Id } from "./_generated/dataModel";
import { query } from "./_generated/server";
import { seasonState } from "./model";

/** Public: when the reveal happens. Powers the countdown for signed-out visitors. */
export const status = query({
  args: {},
  handler: async () => {
    const { now, season, revealAt, revealed } = seasonState();
    return { now, season, revealAt, revealed };
  },
});

/**
 * The Hall of Fame for a season. Locked while the current season is still
 * waiting for its reveal; past seasons are always open.
 */
export const leaderboard = query({
  args: { season: v.optional(v.number()), revealHint: v.optional(v.boolean()) },
  handler: async (ctx, args) => {
    const state = seasonState();
    const season = args.season ?? state.season;
    if (season > state.season || (season === state.season && !state.revealed)) {
      return { locked: true as const, season, revealAt: state.revealAt };
    }

    const topPosts = await ctx.db
      .query("posts")
      .withIndex("by_season_likes", (q) => q.eq("season", season))
      .order("desc")
      .take(5);
    const postAuthors = await Promise.all(topPosts.map((p) => ctx.db.get(p.authorId)));

    const follows = await ctx.db
      .query("follows")
      .withIndex("by_season", (q) => q.eq("season", season))
      .take(5000);
    const tally = new Map<Id<"users">, number>();
    for (const f of follows) tally.set(f.followeeId, (tally.get(f.followeeId) ?? 0) + 1);
    const topIds = [...tally.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
    const users = await Promise.all(topIds.map(([id]) => ctx.db.get(id)));

    const who = (u: Doc<"users"> | null) => ({
      persona: u?.persona ?? "Wandering Cow",
      pasture: u?.pasture ?? "Somewhere",
      tint: u?.tint ?? 0,
    });

    return {
      locked: false as const,
      season,
      topPosts: topPosts.map((p, i) => ({ _id: p._id, body: p.body, likes: p.likeCount, author: who(postAuthors[i]) })),
      topCows: topIds.map(([id, followers], i) => ({ _id: id, followers, ...who(users[i]) })),
    };
  },
});
