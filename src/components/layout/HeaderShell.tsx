"use client";

import type { ReactNode } from "react";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/cn";

/** Fixed bar that gains a backdrop once the page is scrolled. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const isScrolled = useScrolled();

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-header border-b transition-colors duration-500 print:hidden",
        isScrolled
          ? "border-line bg-canvas/92 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      {children}
    </header>
  );
}
