export const TINT_COUNT = 8;

const ADJECTIVES = [
  "Sleepy", "Curious", "Brave", "Gentle", "Cheerful", "Sneaky", "Dreamy", "Fluffy",
  "Mellow", "Plucky", "Daring", "Cozy", "Bouncy", "Wise", "Sunny", "Wandering",
];
const NOUNS = ["Heifer", "Calf", "Bull", "Cow", "Ox", "Steer"];
const PASTURES = [
  "Clover Hill", "Buttercup Bend", "Daisy Hollow", "Moonlit Meadow", "Barley Creek", "Sunny Fold",
  "Fern Valley", "Haystack Ridge", "Willow Pond", "Thistle Field", "Maple Pasture", "Dandelion Dell",
];

export type Persona = { persona: string; pasture: string; tint: number };

const pick = <T>(list: readonly T[], random: () => number): T =>
  list[Math.min(list.length - 1, Math.floor(random() * list.length))];

/** A random anonymous cow identity. `random` is injectable for tests. */
export function generatePersona(random: () => number = Math.random): Persona {
  return {
    persona: `${pick(ADJECTIVES, random)} ${pick(NOUNS, random)}`,
    pasture: pick(PASTURES, random),
    tint: Math.min(TINT_COUNT - 1, Math.floor(random() * TINT_COUNT)),
  };
}
