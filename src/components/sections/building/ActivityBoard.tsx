"use client";

import { useMemo, useState } from "react";
import { publishing } from "@/config/publishing";
import { useToday } from "@/hooks/useToday";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { buildCalendar } from "@/lib/publishing/calendar";
import { computeStats } from "@/lib/publishing/stats";
import type { Publication } from "@/types/publishing";
import { ActivityCalendar } from "./ActivityCalendar";
import { ActivityReadout } from "./ActivityReadout";
import { ActivityStats } from "./ActivityStats";
import { CalendarLegend } from "./CalendarLegend";

interface ActivityBoardProps {
  publications: Publication[];
  startDate: string | null;
  serverToday: string;
  locale: Locale;
  t: Dictionary;
}

/** Connects the publication log to the statistics, calendar and day details. */
export function ActivityBoard({
  publications,
  startDate,
  serverToday,
  locale,
  t,
}: ActivityBoardProps) {
  const today = useToday(publishing.timeZone, serverToday);
  const days = useMemo(
    () =>
      buildCalendar({
        startDate,
        lengthDays: publishing.lengthDays,
        today,
        publications,
      }),
    [startDate, today, publications],
  );
  const stats = useMemo(() => computeStats(days), [days]);
  const [selected, setSelected] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const fallback = days.find((day) => day.isToday) ?? days.at(-1);
  const activeDate = preview ?? selected ?? fallback?.date ?? today;
  const activeIndex = days.findIndex((day) => day.date === activeDate);
  const activeDay = days[activeIndex];

  return (
    <div className="flex flex-col gap-8">
      <ActivityStats
        stats={stats}
        isTracking={startDate !== null}
        locale={locale}
        t={t.building.stats}
      />
      {activeDay && (
        <ActivityReadout
          day={activeDay}
          dayNumber={activeIndex + 1}
          length={days.length}
          locale={locale}
          t={t}
        />
      )}
      <ActivityCalendar
        days={days}
        activeDate={activeDate}
        locale={locale}
        t={t.building}
        onPreview={setPreview}
        onSelect={setSelected}
      />
      <CalendarLegend t={t.building} />
    </div>
  );
}
