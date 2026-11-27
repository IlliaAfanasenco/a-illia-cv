import Image from "next/image";
import { Quote } from "@/components/ui/Quote";
import { hospitality } from "@/content/initiatives";
import { resolve } from "@/i18n/localize";
import type { SectionProps } from "../types";
import { Functionality } from "./Functionality";
import { InitiativeHeader } from "./InitiativeHeader";
import { LifecycleList } from "./LifecycleList";

export function HospitalityInitiative({ locale, t }: SectionProps) {
  const plan = resolve(hospitality, locale);

  return (
    <article>
      <div data-reveal className="relative">
        <div className="relative aspect-4/3 overflow-hidden sm:aspect-3252/1096">
          <Image
            data-parallax
            src={plan.image.src}
            alt={plan.image.alt}
            fill
            quality={90}
            sizes="100vw"
            className="object-cover object-left"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-canvas to-transparent" />
        </div>
        <div className="relative border border-line bg-canvas/90 p-4 md:absolute md:right-6 md:bottom-6 md:w-64">
          <p className="font-display text-label text-subtle uppercase">
            {t.next.conceptUi}
          </p>
          <ul className="mt-2">
            {plan.businesses.map((business) => (
              <li
                key={business}
                className="group flex items-center justify-between py-1 text-sm"
              >
                {business}
                <span
                  aria-hidden="true"
                  className="size-1.5 bg-cream/25 transition-colors group-first:bg-accent group-hover:bg-accent"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[932fr_655fr]">
        <div data-reveal>
          <InitiativeHeader label={t.next.initiative} number={1} stage={plan.stage} />
          <h3 className="mt-5 max-w-[18em] text-heading">{plan.title}</h3>
          <p className="mt-5 max-w-[58rem] leading-normal text-muted">{plan.body}</p>
          <Functionality label={t.next.functionality} items={plan.functionality} />
        </div>
        <div>
          <LifecycleList label={t.next.lifecycle} steps={plan.lifecycle} />
          <Quote className="mt-8">{plan.highlight}</Quote>
        </div>
      </div>
    </article>
  );
}
