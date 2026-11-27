import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { SectionProps } from "../types";
import { HeroBackdrop } from "./HeroBackdrop";
import { HeroName } from "./HeroName";
import { ScrollCue } from "./ScrollCue";

export function HeroSection({ locale, t }: SectionProps) {
  const { hero } = t;

  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh flex-col justify-end bg-backdrop pt-header lg:justify-center"
    >
      <HeroBackdrop locale={locale} />

      <Container className="py-10 lg:pt-10 lg:pb-0">
        <div className="flex animate-fade flex-wrap items-center gap-x-9 gap-y-3 font-display text-label text-muted uppercase">
          <p className="flex items-center gap-3">
            <span aria-hidden="true" className="size-2 shrink-0 bg-accent" />
            {hero.availability}
          </p>
          <p className="flex items-center gap-3">
            <Icon name="pin" />
            {hero.location}
          </p>
        </div>

        <div className="mt-7">
          <HeroName />
        </div>

        <p className="mt-5 animate-rise font-display text-sm tracking-[0.3em] text-muted uppercase [animation-delay:300ms]">
          {hero.tagline}
        </p>

        <div className="mt-8 grid animate-rise items-start gap-8 [animation-delay:420ms] lg:mt-10 lg:grid-cols-[1fr_40.5%]">
          <p className="font-display text-lead font-medium">
            <span className="block">{hero.statementStrong}</span>
            <span className="block text-subtle">{hero.statementSoft}</span>
          </p>
          <div>
            <p className="max-w-[42rem] leading-normal text-muted">{hero.intro}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href={`/${locale}#story`} className={buttonClass()}>
                {hero.primaryAction}
                <Icon name="arrowRight" />
              </Link>
              <Link
                href={`/${locale}#projects`}
                className={buttonClass({ variant: "outline" })}
              >
                {hero.secondaryAction}
              </Link>
            </div>
          </div>
        </div>
      </Container>

      <ScrollCue label={hero.scroll} />
    </section>
  );
}
