import type { ReactNode } from "react";

export function CvBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-canvas/20 py-7 sm:grid-cols-[11rem_1fr] print:grid-cols-[8rem_1fr] print:py-4">
      <h2 className="text-label uppercase">{title}</h2>
      <div className="flex flex-col gap-4 text-sm leading-relaxed print:gap-2 print:text-xs">
        {children}
      </div>
    </section>
  );
}
