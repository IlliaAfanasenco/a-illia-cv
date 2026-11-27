import type { ActivityStats, CalendarDay } from "../../types/publishing.ts";

function longestRun(days: readonly CalendarDay[]): number {
  let longest = 0;
  let run = 0;
  for (const day of days) {
    run = day.status === "published" ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  return longest;
}

/**
 * Consecutive published days ending today. A day that is still "pending" does not
 * break the streak, because it can be completed until midnight.
 */
function currentRun(elapsed: readonly CalendarDay[]): number {
  const finished = elapsed.at(-1)?.status === "pending" ? elapsed.slice(0, -1) : elapsed;
  const lastGap = finished.findLastIndex((day) => day.status !== "published");
  return finished.length - lastGap - 1;
}

export function computeStats(days: readonly CalendarDay[]): ActivityStats {
  const elapsed = days.filter((day) => day.status !== "future");
  const active = elapsed.filter((day) => day.status === "published");
  return {
    currentStreak: currentRun(elapsed),
    longestStreak: longestRun(elapsed),
    activeDays: active.length,
    totalPosts: active.reduce((sum, day) => sum + day.publications.length, 0),
    dayNumber: elapsed.length,
    progress: days.length === 0 ? 0 : active.length / days.length,
  };
}
