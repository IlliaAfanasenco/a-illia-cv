import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import type { ActivityStats as Stats } from "@/types/publishing";

interface ActivityStatsProps {
  stats: Stats;
  /** False until the series has a start date: figures would be misleading. */
  isTracking: boolean;
  locale: Locale;
  t: Dictionary["building"]["stats"];
}

export function ActivityStats({ stats, isTracking, locale, t }: ActivityStatsProps) {
  const percent = formatNumber(stats.progress, locale, {
    style: "percent",
    maximumFractionDigits: 1,
  });
  const items = [
    { label: t.currentStreak, value: String(stats.currentStreak), unit: t.days },
    { label: t.longestStreak, value: String(stats.longestStreak), unit: t.days },
    { label: t.activeDays, value: String(stats.activeDays), unit: t.days },
    { label: t.totalPosts, value: String(stats.totalPosts), unit: t.videos },
    { label: t.progress, value: percent, unit: "" },
  ];

  return (
    <div>
      <dl className="grid grid-cols-2 gap-px bg-line md:grid-cols-3 lg:grid-cols-5">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col-reverse justify-end bg-canvas py-6 pr-4 last:col-span-2 md:pl-5 md:first:pl-0 lg:last:col-span-1"
          >
            <dt className="mt-2 font-display text-label text-subtle uppercase">
              {item.label}
            </dt>
            <dd
              className={cn(
                "font-display text-title font-semibold tabular-nums",
                !isTracking && "text-subtle/50",
              )}
            >
              {isTracking ? item.value : "—"}
              {isTracking && item.unit && (
                <span className="ml-2 text-sm font-normal tracking-normal text-accent-soft">
                  {item.unit}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div aria-hidden="true" className="h-0.5 bg-line">
        <div
          className="h-full origin-left bg-accent"
          style={{ transform: `scaleX(${isTracking ? stats.progress : 0})` }}
        />
      </div>
    </div>
  );
}
