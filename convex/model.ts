import { ConvexError } from "convex/values";
import type { Doc } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { isRevealed, revealAtFor, seasonOf } from "./lib/reveal";

export const POST_MAX_LENGTH = 280;

/** The signed-in user's MOO profile, or null when signed out / not yet created. */
export async function getViewer(ctx: QueryCtx | MutationCtx): Promise<Doc<"users"> | null> {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) return null;
  return await ctx.db
    .query("users")
    .withIndex("by_token", (q) => q.eq("tokenIdentifier", identity.tokenIdentifier))
    .unique();
}

export async function requireViewer(ctx: QueryCtx | MutationCtx): Promise<Doc<"users">> {
  const viewer = await getViewer(ctx);
  if (!viewer) throw new ConvexError("Please sign in to continue.");
  return viewer;
}

/** Server clock + season state. Counts are only ever returned when `revealed` is true. */
export function seasonState() {
  const now = Date.now();
  const revealAt = revealAtFor(now, process.env.REVEAL_AT);
  return { now, season: seasonOf(now), revealAt, revealed: isRevealed(now, revealAt) };
}
