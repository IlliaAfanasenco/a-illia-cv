import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accounting, studioGrowth } from "@/content/initiatives";
import { resolve } from "@/i18n/localize";
import type { SectionProps } from "../types";
import { CompactInitiative } from "./CompactInitiative";
import { FinanceInitiative } from "./FinanceInitiative";
import { HospitalityInitiative } from "./HospitalityInitiative";

export function NextSection({ locale, t }: SectionProps) {
  const books = resolve(accounting, locale);
  const studio = resolve(studioGrowth, locale);

  return (
    <section id="next" aria-labelledby="next-title" className="bg-canvas">
      <Container className="py-section">
        <SectionHeading
          id="next-title"
          eyebrow={t.next.eyebrow}
          title={t.next.title}
          size="display"
        >
          <p className="mt-8 text-sm text-muted">{t.next.disclaimer}</p>
        </SectionHeading>

        <div className="mt-block flex flex-col gap-block">
          <HospitalityInitiative locale={locale} t={t} />
          <FinanceInitiative locale={locale} t={t} />
          <div className="grid gap-x-12 gap-y-block border-t border-line pt-block lg:grid-cols-2">
            <CompactInitiative
              plan={books}
              number={3}
              t={t.next}
              media={
                <Image
                  src={books.image.src}
                  alt={books.image.alt}
                  fill
                  quality={90}
                  sizes="(min-width: 64rem) 50vw, 100vw"
                  className="object-cover"
                />
              }
            />
            <CompactInitiative
              plan={studio}
              number={4}
              t={t.next}
              media={
                <div className="flex size-full items-center justify-center border border-line bg-surface">
                  <p
                    aria-hidden="true"
                    className="font-display text-title font-bold tracking-tighter"
                  >
                    {studio.wordmark}
                    <span className="ml-1 inline-block h-[0.1em] w-[0.5em] animate-pulse bg-accent" />
                  </p>
                </div>
              }
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
