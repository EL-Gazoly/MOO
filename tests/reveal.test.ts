import { describe, expect, it } from "vitest";
import { countdownParts, isRevealed, revealAtFor, seasonOf } from "../convex/lib/reveal";

const utc = (y: number, m: number, d: number, h = 0) => Date.UTC(y, m - 1, d, h);

describe("season & reveal", () => {
  it("uses the UTC year as the season", () => {
    expect(seasonOf(utc(2026, 12, 31, 23))).toBe(2026);
    expect(seasonOf(utc(2027, 1, 1))).toBe(2027);
  });

  it("defaults the reveal to Dec 24 of the current season", () => {
    expect(revealAtFor(utc(2026, 3, 1))).toBe(utc(2026, 12, 24));
  });

  it("honours a valid REVEAL_AT override and ignores garbage", () => {
    expect(revealAtFor(utc(2026, 3, 1), "2026-06-01T00:00:00Z")).toBe(utc(2026, 6, 1));
    expect(revealAtFor(utc(2026, 3, 1), "not-a-date")).toBe(utc(2026, 12, 24));
  });

  it("re-hides counts when a new season starts", () => {
    const revealAt = revealAtFor(utc(2026, 12, 25));
    expect(isRevealed(utc(2026, 12, 25), revealAt)).toBe(true);
    expect(isRevealed(utc(2027, 1, 2), revealAtFor(utc(2027, 1, 2)))).toBe(false);
  });

  it("splits a duration into countdown parts", () => {
    const now = utc(2026, 12, 20);
    const parts = countdownParts(now, utc(2026, 12, 24, 3) + 4 * 60_000 + 5_000);
    expect(parts).toEqual({ days: 4, hours: 3, minutes: 4, seconds: 5, done: false });
    expect(countdownParts(utc(2026, 12, 25), utc(2026, 12, 24)).done).toBe(true);
  });
});
