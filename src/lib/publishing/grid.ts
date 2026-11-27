import type { CalendarDay } from "../../types/publishing.ts";
import { weekdayIndex } from "./dates.ts";

export interface MonthMarker {
  /** Zero-based week column in which the month starts. */
  column: number;
  date: string;
}

export interface CalendarGrid {
  /** Empty cells before the first day so rows line up Monday to Sunday. */
  offset: number;
  weeks: number;
  months: MonthMarker[];
}

/** Columns needed between two month labels so that they never overlap. */
const MIN_LABEL_GAP = 3;

export function buildGrid(days: readonly CalendarDay[]): CalendarGrid {
  const first = days[0];
  if (!first) return { offset: 0, weeks: 0, months: [] };

  const offset = weekdayIndex(first.date);
  const months: MonthMarker[] = [];
  days.forEach((day, index) => {
    if (index !== 0 && !day.date.endsWith("-01")) return;
    const column = Math.floor((index + offset) / 7);
    const previous = months.at(-1);
    // A partial first month gives way to the first full one.
    if (previous && column - previous.column < MIN_LABEL_GAP) months.pop();
    months.push({ column, date: day.date });
  });

  return { offset, weeks: Math.ceil((days.length + offset) / 7), months };
}
