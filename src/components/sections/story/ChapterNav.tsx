"use client";

import { useEffect } from "react";
import { Container } from "@/components/layout/Container";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useSlidingIndicator } from "@/hooks/useSlidingIndicator";
import { cn } from "@/lib/cn";

interface ChapterNavProps {
  items: { anchor: string; period: string }[];
  label: string;
}

/** Sticky timeline that follows the chapter currently being read. */
export function ChapterNav({ items, label }: ChapterNavProps) {
  const observed = useActiveSection(items.map((item) => item.anchor));
  const active = observed ?? items[0]?.anchor ?? "";
  const { containerRef, indicator } = useSlidingIndicator<HTMLOListElement>(active);

  // On narrow screens the timeline scrolls sideways to keep the active year visible.
  useEffect(() => {
    const list = containerRef.current;
    const item = list?.querySelector<HTMLElement>('[data-active="true"]');
    if (!list || !item) return;
    list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2 });
  }, [active, containerRef]);

  return (
    <nav
      aria-label={label}
      className="sticky top-header z-subnav border-y border-line bg-canvas/92 backdrop-blur-md"
    >
      <Container>
        <ol ref={containerRef} className="relative scrollbar-none flex overflow-x-auto">
          {items.map((item) => (
            <li key={item.anchor} data-active={item.anchor === active}>
              <a
                href={`#${item.anchor}`}
                aria-current={item.anchor === active ? "step" : undefined}
                className={cn(
                  "block px-6 py-4 font-display text-sm whitespace-nowrap transition-colors hover:text-cream sm:px-8",
                  item.anchor === active ? "text-cream" : "text-subtle",
                )}
              >
                {item.period}
              </a>
            </li>
          ))}
          <li
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-0.5 bg-accent transition-all duration-500 ease-expo"
            style={{
              width: indicator.width,
              transform: `translateX(${indicator.left}px)`,
            }}
          />
        </ol>
      </Container>
    </nav>
  );
}
