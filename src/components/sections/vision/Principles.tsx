import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { principles } from "@/content/vision";
import { resolve } from "@/i18n/localize";
import type { SectionProps } from "../types";

export function Principles({ locale, t }: SectionProps) {
  return (
    <div className="bg-surface">
      <Container className="py-section">
        <Eyebrow>{t.vision.principles}</Eyebrow>
        <ul className="mt-block">
          {resolve(principles, locale).map((principle) => (
            <li
              key={principle.value}
              data-reveal
              className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-b border-line py-7"
            >
              <span className="max-w-full font-display text-display font-semibold wrap-break-word hyphens-auto">
                {principle.value}
              </span>
              <span className="text-sm text-accent">{t.vision.over}</span>
              <span className="relative max-w-full font-display text-heading font-semibold wrap-break-word hyphens-auto text-subtle">
                <del className="no-underline">{principle.over}</del>
                <span
                  data-strike
                  aria-hidden="true"
                  className="absolute inset-x-0 top-[55%] h-0.5 origin-left bg-subtle"
                />
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
