import { memo } from "react";
import { cn } from "@/lib/cn";
import type { DayStatus } from "@/types/publishing";

export const cellStyles: Record<DayStatus, string> = {
  published: "bg-accent",
  missed: "border border-missed bg-transparent",
  pending: "border border-cream/50 bg-idle",
  future: "bg-idle",
};

interface CalendarCellProps {
  date: string;
  status: DayStatus;
  label: string;
  isToday: boolean;
  isActive: boolean;
}

/** One day. Pointer and keyboard events are handled once by the surrounding grid. */
export const CalendarCell = memo(function CalendarCell({
  date,
  status,
  label,
  isToday,
  isActive,
}: CalendarCellProps) {
  return (
    <button
      type="button"
      data-date={date}
      data-status={status}
      aria-label={label}
      aria-current={isToday ? "date" : undefined}
      tabIndex={isActive ? 0 : -1}
      className={cn(
        "relative aspect-square w-full",
        cellStyles[status],
        isToday && "outline-2 outline-offset-2 outline-cream",
        isActive && !isToday && "outline outline-offset-1 outline-cream/60",
      )}
    />
  );
});
