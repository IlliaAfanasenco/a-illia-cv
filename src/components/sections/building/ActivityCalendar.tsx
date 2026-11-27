"use client";

import { type KeyboardEvent, type SyntheticEvent, useEffect, useRef } from "react";
import { fillCalendar } from "@/animations/calendarFill";
import { useGSAP } from "@/animations/gsap";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { formatDate } from "@/lib/format";
import { addDays } from "@/lib/publishing/dates";
import { buildGrid } from "@/lib/publishing/grid";
import type { CalendarDay } from "@/types/publishing";
import { CalendarCell } from "./CalendarCell";

/** Days moved per arrow key: columns are weeks, rows are weekdays. */
const keySteps: Record<string, number> = {
  ArrowLeft: -7,
  ArrowRight: 7,
  ArrowUp: -1,
  ArrowDown: 1,
};

/** Rows that get a weekday label; a known Monday anchors the names. */
const labelledRows = [0, 2, 4];
const REFERENCE_MONDAY = "2024-01-01";

interface ActivityCalendarProps {
  days: CalendarDay[];
  activeDate: string;
  locale: Locale;
  t: Dictionary["building"];
  /** Temporary selection while hovering; null restores the pinned day. */
  onPreview: (date: string | null) => void;
  onSelect: (date: string) => void;
}

function eventDate(event: SyntheticEvent) {
  return (event.target as HTMLElement).dataset.date;
}

export function ActivityCalendar({
  days,
  activeDate,
  locale,
  t,
  onPreview,
  onSelect,
}: ActivityCalendarProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { offset, weeks, months } = buildGrid(days);
  const columns = { gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` };

  useGSAP(() => (gridRef.current ? fillCalendar(gridRef.current) : undefined));

  // On narrow screens the year scrolls sideways; start with today in view.
  useEffect(() => {
    const scroller = scrollerRef.current;
    const today = scroller?.querySelector<HTMLElement>('[aria-current="date"]');
    if (scroller && today) {
      scroller.scrollLeft = today.offsetLeft - scroller.clientWidth / 2;
    }
  }, []);

  function onKeyDown(event: KeyboardEvent) {
    const step = keySteps[event.key];
    const date = eventDate(event);
    if (!step || !date) return;
    event.preventDefault();
    const target = addDays(date, step);
    const cell = gridRef.current?.querySelector<HTMLElement>(`[data-date="${target}"]`);
    if (!cell) return;
    onSelect(target);
    cell.focus();
  }

  return (
    <div className="flex gap-3">
      <div
        aria-hidden="true"
        className="grid shrink-0 grid-rows-7 gap-1 pt-7 pb-2 font-display text-[0.625rem] text-subtle uppercase"
      >
        {Array.from({ length: 7 }, (_, row) => (
          <span key={row} className="flex items-center">
            {labelledRows.includes(row) &&
              formatDate(addDays(REFERENCE_MONDAY, row), locale, { weekday: "short" })}
          </span>
        ))}
      </div>

      <div ref={scrollerRef} className="relative flex-1 overflow-x-auto px-1 pb-2">
        <div className="min-w-[60rem]">
          <div aria-hidden="true" className="grid h-7 gap-1" style={columns}>
            {months.map((month) => (
              <span
                key={month.date}
                className="row-start-1 font-display text-[0.625rem] whitespace-nowrap text-muted uppercase"
                style={{ gridColumnStart: month.column + 1 }}
              >
                {formatDate(month.date, locale, { month: "short" })}
              </span>
            ))}
          </div>
          <div
            ref={gridRef}
            role="group"
            aria-label={t.calendarLabel}
            className="grid grid-flow-col grid-rows-7 gap-1"
            style={columns}
            onPointerOver={(event) => {
              const date = eventDate(event);
              if (date) onPreview(date);
            }}
            onPointerLeave={() => onPreview(null)}
            onClick={(event) => {
              const date = eventDate(event);
              if (date) onSelect(date);
            }}
            onKeyDown={onKeyDown}
          >
            {Array.from({ length: offset }, (_, index) => (
              <span key={index} aria-hidden="true" />
            ))}
            {days.map((day) => (
              <CalendarCell
                key={day.date}
                date={day.date}
                status={day.status}
                isToday={day.isToday}
                isActive={day.date === activeDate}
                label={`${formatDate(day.date, locale)}: ${t.status[day.status]}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
