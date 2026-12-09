import { ConvexError, v } from "convex/values";
import { mutation } from "./_generated/server";
import { requireViewer, seasonState } from "./model";

/** Like or un-like a post. Returns the new `liked` state (never the count). */
export const toggle = mutation({
  args: { postId: v.id("posts") },
  handler: async (ctx, { postId }) => {
    const viewer = await requireViewer(ctx);
    const post = await ctx.db.get(postId);
    if (!post) throw new ConvexError("That post no longer exists.");
    if (post.season !== seasonState().season) throw new ConvexError("This post belongs to a past season.");

    const existing = await ctx.db
      .query("likes")
      .withIndex("by_post_user", (q) => q.eq("postId", postId).eq("userId", viewer._id))
      .unique();

    if (existing) {
      await ctx.db.delete(existing._id);
      await ctx.db.patch(postId, { likeCount: Math.max(0, post.likeCount - 1) });
      return false;
    }
    await ctx.db.insert("likes", { postId, userId: viewer._id });
    await ctx.db.patch(postId, { likeCount: post.likeCount + 1 });
    return true;
  },
});
