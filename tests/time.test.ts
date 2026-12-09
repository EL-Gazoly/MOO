import { describe, expect, it } from "vitest";
import { timeAgo } from "../lib/time";

describe("timeAgo", () => {
  const now = 1_800_000_000_000;
  it("formats recent times", () => {
    expect(timeAgo(now - 5_000, now)).toBe("just now");
    expect(timeAgo(now - 5 * 60_000, now)).toBe("5m ago");
    expect(timeAgo(now - 3 * 3_600_000, now)).toBe("3h ago");
    expect(timeAgo(now - 2 * 86_400_000, now)).toBe("2d ago");
  });
});
