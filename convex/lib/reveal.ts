/**
 * Season & reveal rules.
 *
 *  - A season is a UTC calendar year.
 *  - Counts (likes, followers) stay hidden until the reveal moment, which
 *    defaults to Dec 24 00:00 UTC ("Reveal Week"), or REVEAL_AT if set.
 *  - On Jan 1 a new season begins and the network starts fresh. Past seasons
 *    live on in the Hall of Fame.
 */
export const REVEAL_MONTH = 11; // December (0-based)
export const REVEAL_DAY = 24;

export function seasonOf(now: number): number {
  return new Date(now).getUTCFullYear();
}

export function revealAtFor(now: number, override?: string | null): number {
  if (override) {
    const parsed = Date.parse(override);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return Date.UTC(seasonOf(now), REVEAL_MONTH, REVEAL_DAY);
}

export function isRevealed(now: number, revealAt: number): boolean {
  return now >= revealAt;
}

export type Countdown = { days: number; hours: number; minutes: number; seconds: number; done: boolean };

export function countdownParts(now: number, revealAt: number): Countdown {
  const diff = Math.max(0, revealAt - now);
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: diff === 0,
  };
}
