"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the element currently crossing the middle of the viewport,
 * or null when none of them is.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  // A string dependency keeps the observer stable when callers pass a new array.
  const key = ids.join(",");

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        const current = key.split(",").findLast((id) => visible.has(id));
        setActive(current ?? null);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    key.split(",").forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [key]);

  return active;
}
