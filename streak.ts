import { addDays, todayISO } from "./dates";

export interface StreakStats {
  current: number;
  longest: number;
  totalDays: number;
}

export function computeStreaks(checkins: string[]): StreakStats {
  const set = new Set(checkins);
  const totalDays = set.size;

  // Current streak: walk backward from today (or yesterday if today not yet checked in)
  let current = 0;
  let cursor = todayISO();
  if (!set.has(cursor)) {
    cursor = addDays(cursor, -1);
  }
  while (set.has(cursor)) {
    current += 1;
    cursor = addDays(cursor, -1);
  }

  // Longest streak: scan all sorted dates
  const sorted = Array.from(set).sort();
  let longest = 0;
  let run = 0;
  let prev: string | null = null;
  for (const date of sorted) {
    if (prev && addDays(prev, 1) === date) {
      run += 1;
    } else {
      run = 1;
    }
    longest = Math.max(longest, run);
    prev = date;
  }

  return { current, longest, totalDays };
}
