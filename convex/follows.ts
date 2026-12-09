import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getViewer, requireViewer, seasonState } from "./model";

/** Follow or unfollow a cow. Returns the new `following` state. */
export const toggle = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, { userId }) => {
    const viewer = await requireViewer(ctx);
    if (viewer._id === userId) throw new ConvexError("You can't follow yourself, silly cow.");
    if (!(await ctx.db.get(userId))) throw new ConvexError("That cow wandered off.");
    const { season } = seasonState();

    const existing = await ctx.db
      .query("follows")
      .withIndex("by_pair", (q) => q.eq("followerId", viewer._id).eq("followeeId", userId).eq("season", season))
      .unique();
    if (existing) {
      await ctx.db.delete(existing._id);
      return false;
    }
    await ctx.db.insert("follows", { followerId: viewer._id, followeeId: userId, season });
    return true;
  },
});

/** The cows the viewer follows this season (personas only). */
export const following = query({
  args: {},
  handler: async (ctx) => {
    const viewer = await getViewer(ctx);
    if (!viewer) return [];
    const { season } = seasonState();
    const rows = await ctx.db
      .query("follows")
      .withIndex("by_follower", (q) => q.eq("followerId", viewer._id).eq("season", season))
      .take(100);
    const users = await Promise.all(rows.map((r) => ctx.db.get(r.followeeId)));
    return users.flatMap((u) => (u ? [{ _id: u._id, persona: u.persona, pasture: u.pasture, tint: u.tint }] : []));
  },
});
