"use client";

import Link from "next/link";
import { type ReactNode, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import type { NavItem } from "./types";

interface MobileMenuProps {
  items: NavItem[];
  labels: { open: string; close: string; navigation: string };
  /** Language switcher and actions rendered under the links. */
  children: ReactNode;
}

/** A native modal dialog, which provides focus trapping and Escape for free. */
export function MobileMenu({ items, labels, children }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={labels.open}
        aria-haspopup="dialog"
        className="flex size-11 items-center justify-center border border-line"
      >
        <Icon name="menu" className="size-5" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={labels.navigation}
        // Following any link inside the menu closes it.
        onClick={(event) => {
          if ((event.target as Element).closest("a")) close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-canvas text-cream open:animate-fade open:duration-300"
      >
        <div className="flex min-h-full flex-col px-gutter pb-10">
          <div className="flex h-header shrink-0 items-center justify-end">
            <button
              type="button"
              onClick={close}
              aria-label={labels.close}
              className="flex size-11 items-center justify-center border border-line"
            >
              <Icon name="close" className="size-5" />
            </button>
          </div>
          <nav aria-label={labels.navigation}>
            <ul>
              {items.map((item) => (
                <li key={item.id} className="border-b border-line">
                  <Link href={item.href} className="block py-3.5 font-display text-2xl">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>
        </div>
      </dialog>
    </div>
  );
}
