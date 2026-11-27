"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Measures the item marked with `data-active="true"` inside a container, so that
 * a single underline can slide between tabs.
 */
export function useSlidingIndicator<T extends HTMLElement>(activeId: string) {
  const containerRef = useRef<T>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const measure = () => {
      const item = container.querySelector<HTMLElement>('[data-active="true"]');
      if (item) setIndicator({ left: item.offsetLeft, width: item.offsetWidth });
    };
    // Also fires on the first observation and when fonts or labels change size.
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    Array.from(container.children).forEach((child) => observer.observe(child));
    const frame = requestAnimationFrame(measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [activeId]);

  return { containerRef, indicator };
}
