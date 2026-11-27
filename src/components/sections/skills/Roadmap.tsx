import type { Resolved } from "@/i18n/localize";
import { cn } from "@/lib/cn";
import type { RoadmapStep } from "@/types/content";

const markers: Record<RoadmapStep["state"], string> = {
  now: "border-accent bg-accent",
  progress: "border-accent bg-surface",
  next: "border-line-strong bg-surface",
  goal: "border-2 border-signal bg-surface",
};

export function Roadmap({
  steps,
  title,
  range,
}: {
  steps: Resolved<RoadmapStep>[];
  title: string;
  range: string;
}) {
  return (
    <div>
      <h3 className="text-subtitle">{title}</h3>
      <p className="mt-2 text-sm text-subtle">{range}</p>
      <ol data-reveal-group className="mt-5">
        {steps.map((step) => (
          <li
            key={step.label}
            className="relative flex items-start gap-5 py-3.5 before:absolute before:inset-y-0 before:left-1.75 before:w-px before:bg-line first:before:top-6 last:before:bottom-[calc(100%-1.5rem)]"
          >
            <span
              aria-hidden="true"
              className={cn(
                "relative mt-1 size-3.75 shrink-0 border",
                markers[step.state],
              )}
            />
            <span
              className={cn(
                "min-w-0 flex-1 font-display text-lg wrap-break-word hyphens-auto",
                step.state === "goal" && "text-signal",
              )}
            >
              {step.label}
            </span>
            <span className="mt-1.5 font-display text-xs tracking-widest whitespace-nowrap text-subtle uppercase">
              {step.stateLabel}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
