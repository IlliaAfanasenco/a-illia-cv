/*
 * Calendar days are handled as "YYYY-MM-DD" keys. Arithmetic happens at UTC
 * midnight, so daylight saving changes can never skip or duplicate a day.
 */
const MS_PER_DAY = 86_400_000;
const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/;

/** The calendar day that `instant` falls on in the given time zone. */
export function toDateKey(instant: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(instant);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function parseDateKey(key: string): Date {
  return new Date(`${key}T00:00:00Z`);
}

export function isDateKey(value: string): boolean {
  if (!DATE_KEY.test(value)) return false;
  const date = parseDateKey(value);
  // Rejects impossible days such as 2026-02-30, which Date would roll over.
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function addDays(key: string, amount: number): string {
  const next = new Date(parseDateKey(key).getTime() + amount * MS_PER_DAY);
  return next.toISOString().slice(0, 10);
}

/** Weekday index with Monday = 0. */
export function weekdayIndex(key: string): number {
  return (parseDateKey(key).getUTCDay() + 6) % 7;
}
