"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { type Locale, locales } from "@/i18n/config";
import { cn } from "@/lib/cn";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const router = useRouter();

  /** Keeps the visitor at the same section after changing the language. */
  function keepHash(event: MouseEvent, href: string) {
    const { hash } = window.location;
    if (!hash || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    router.push(`${href}${hash}`);
  }

  return (
    <nav aria-label={label}>
      <ul className="flex border border-line p-1">
        {locales.map((option) => {
          const href = pathname.replace(`/${locale}`, `/${option}`);
          const isCurrent = option === locale;
          return (
            <li key={option}>
              <Link
                href={href}
                hrefLang={option}
                lang={option}
                aria-current={isCurrent ? "true" : undefined}
                onClick={(event) => keepHash(event, href)}
                className={cn(
                  "flex h-8 w-9 items-center justify-center font-display text-xs tracking-widest uppercase transition-colors",
                  isCurrent ? "bg-cream text-canvas" : "text-subtle hover:text-cream",
                )}
              >
                {option}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
