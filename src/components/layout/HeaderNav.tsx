"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sectionIds } from "@/config/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";
import type { NavItem } from "./types";

export function HeaderNav({ items, label }: { items: NavItem[]; label: string }) {
  const pathname = usePathname();
  // Re-subscribes after navigation, because the observed sections are new nodes.
  const active = useActiveSection(pathname.split("/").length > 2 ? [] : sectionIds);

  return (
    <nav aria-label={label} className="hidden xl:block">
      <ul className="flex gap-4 2xl:gap-6">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              aria-current={active === item.id ? "location" : undefined}
              className={cn(
                "relative block py-2 font-display text-sm whitespace-nowrap transition-colors hover:text-cream",
                "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-500 after:ease-expo",
                active === item.id
                  ? "text-cream after:scale-x-100"
                  : "text-subtle after:scale-x-0",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
