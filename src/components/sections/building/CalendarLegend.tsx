import type { Dictionary } from "@/i18n/getDictionary";
import { cn } from "@/lib/cn";
import { cellStyles } from "./CalendarCell";

export function CalendarLegend({ t }: { t: Dictionary["building"] }) {
  const entries = [
    { label: t.legendPublished, style: cellStyles.published },
    { label: t.legendMissed, style: cellStyles.missed },
    { label: t.legendToday, style: "bg-idle outline-2 outline-cream" },
    { label: t.legendFuture, style: cellStyles.future },
  ];

  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
      {entries.map((entry) => (
        <li key={entry.label} className="flex items-center gap-2.5">
          <span aria-hidden="true" className={cn("size-3", entry.style)} />
          {entry.label}
        </li>
      ))}
    </ul>
  );
}
