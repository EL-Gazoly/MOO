"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { isRevealed, revealAtFor, seasonOf } from "@/convex/lib/reveal";
import { useNow } from "./use-now";

/**
 * Reveal state for the UI. The server is the source of truth (it alone decides
 * whether counts are returned); this hook only drives the countdown and gives
 * Convex a nudge (`revealHint`) to re-run queries at the moment of the reveal.
 */
export function useReveal() {
  const status = useQuery(api.reveal.status);
  const now = useNow();
  const clock = now ?? Date.now();
  const revealAt = status?.revealAt ?? revealAtFor(clock);
  return {
    ready: now !== null,
    now,
    season: status?.season ?? seasonOf(clock),
    revealAt,
    revealed: now !== null && isRevealed(now, revealAt),
  };
}
