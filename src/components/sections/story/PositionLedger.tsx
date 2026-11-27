import type { Resolved } from "@/i18n/localize";
import type { Position } from "@/types/content";

/** The jobs held in Germany, laid out as numbered rows instead of a photograph. */
export function PositionLedger({
  positions,
  label,
}: {
  positions: Resolved<Position>[];
  label: string;
}) {
  return (
    <ol data-reveal-group aria-label={label} className="border-t border-line">
      {positions.map((position, index) => (
        <li
          key={`${position.role}-${position.employer}`}
          className="group flex items-baseline gap-5 border-b border-line py-4"
        >
          <span className="font-display text-xs text-subtle group-hover:text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <span className="font-display text-subtitle">{position.role}</span>
            <span className="text-sm text-muted">
              {[position.employer, position.period].filter(Boolean).join(" · ")}
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}
