import type { CalendarDay, DayStatus, Publication } from "../../types/publishing.ts";
import { addDays } from "./dates.ts";

interface CalendarOptions {
  /** Null while the real start date is unknown. */
  startDate: string | null;
  lengthDays: number;
  today: string;
  publications: readonly Publication[];
}

function groupByDate(publications: readonly Publication[]) {
  const map = new Map<string, Publication[]>();
  for (const publication of publications) {
    map.set(publication.date, [...(map.get(publication.date) ?? []), publication]);
  }
  return map;
}

function statusFor(date: string, today: string, isPublished: boolean): DayStatus {
  if (date > today) return "future";
  // Only a logged publication turns a day blue; the passing of time never does.
  if (isPublished) return "published";
  return date === today ? "pending" : "missed";
}

export function buildCalendar({
  startDate,
  lengthDays,
  today,
  publications,
}: CalendarOptions): CalendarDay[] {
  const byDate = groupByDate(publications);
  const start = startDate ?? today;
  return Array.from({ length: lengthDays }, (_, offset) => {
    const date = addDays(start, offset);
    // Entries dated in the future are not confirmed yet and stay hidden.
    const entries = date <= today ? (byDate.get(date) ?? []) : [];
    return {
      date,
      status: statusFor(date, today, entries.length > 0),
      isToday: date === today,
      publications: entries,
    };
  });
}
