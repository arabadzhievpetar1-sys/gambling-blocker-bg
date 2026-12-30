export const DAY = 24 * 60 * 60 * 1000;
export const DURATIONS = [1, 7, 30, 182, 365];

export const isLocked = (until, now) => Number.isFinite(until) && until > now;

/** A new lock may only ever move the end date later. */
export function nextLock(until, days, now) {
  if (!DURATIONS.includes(days)) throw new RangeError('Unknown duration');
  const end = now + days * DAY;
  return isLocked(until, now) ? Math.max(until, end) : end;
}
