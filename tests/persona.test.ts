import { describe, expect, it } from "vitest";
import { TINT_COUNT, generatePersona } from "../convex/lib/persona";

describe("generatePersona", () => {
  it("is deterministic for a given random source", () => {
    expect(generatePersona(() => 0)).toEqual({ persona: "Sleepy Heifer", pasture: "Clover Hill", tint: 0 });
  });

  it("never indexes out of range, even at the upper bound", () => {
    const p = generatePersona(() => 0.999999);
    expect(p.tint).toBeLessThan(TINT_COUNT);
    expect(p.persona).toMatch(/^\w+ \w+$/);
    expect(p.pasture.length).toBeGreaterThan(0);
  });

  it("produces variety", () => {
    const seen = new Set(Array.from({ length: 50 }, () => generatePersona().persona));
    expect(seen.size).toBeGreaterThan(5);
  });
});
