import { ConvexError } from "convex/values";

/** Friendly message from a Convex call: user-facing ConvexErrors pass through, the rest are generic. */
export function errorMessage(error: unknown): string {
  if (error instanceof ConvexError && typeof error.data === "string") return error.data;
  return "Something went wrong. Please try again.";
}
