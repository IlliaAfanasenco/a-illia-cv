"use client";

import { type KeyboardEvent, useId, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useSlidingIndicator } from "@/hooks/useSlidingIndicator";
import { cn } from "@/lib/cn";

interface SkillTab {
  id: string;
  label: string;
  note: string;
  skills: string[];
}

const keyOffsets: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };

/** Accessible tabs. Hidden panels stay in the HTML, so search engines read them. */
export function SkillTabs({ groups, label }: { groups: SkillTab[]; label: string }) {
  const [selected, setSelected] = useState(0);
  const prefix = useId();
  const { containerRef, indicator } = useSlidingIndicator<HTMLDivElement>(
    String(selected),
  );

  function onKeyDown(event: KeyboardEvent) {
    const offset = keyOffsets[event.key];
    if (!offset) return;
    event.preventDefault();
    const next = (selected + offset + groups.length) % groups.length;
    setSelected(next);
    document.getElementById(`${prefix}-tab-${next}`)?.focus();
  }

  return (
    <div>
      <div
        ref={containerRef}
        role="tablist"
        aria-label={label}
        className="relative scrollbar-none flex overflow-x-auto border-b border-line"
      >
        {groups.map((group, index) => (
          <button
            key={group.id}
            id={`${prefix}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === selected}
            aria-controls={`${prefix}-panel-${index}`}
            tabIndex={index === selected ? 0 : -1}
            data-active={index === selected}
            onClick={() => setSelected(index)}
            onKeyDown={onKeyDown}
            className={cn(
              "flex shrink-0 items-baseline gap-2 px-4 py-4 font-display whitespace-nowrap transition-colors hover:text-cream sm:px-6",
              index === selected ? "text-cream" : "text-subtle",
            )}
          >
            <span className="text-xs">{String(index + 1).padStart(2, "0")}</span>
            {group.label}
          </button>
        ))}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-0.5 bg-cream transition-all duration-500 ease-expo"
          style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
        />
      </div>

      {groups.map((group, index) => (
        <div
          key={group.id}
          id={`${prefix}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${prefix}-tab-${index}`}
          hidden={index !== selected}
          className="min-h-48 pt-10"
        >
          <p className="flex items-center gap-3 font-display text-label text-subtle uppercase">
            <Icon name="check" />
            {group.note}
          </p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {group.skills.map((skill) => (
              <li
                key={skill}
                className="animate-fade border border-line-strong px-4 py-2.5 font-display text-sm transition-colors hover:border-accent"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
