import Image from "next/image";
import { finance } from "@/content/initiatives";
import { resolve } from "@/i18n/localize";
import type { SectionProps } from "../types";
import { Functionality } from "./Functionality";
import { InitiativeHeader } from "./InitiativeHeader";
import { RevenueCalculator } from "./RevenueCalculator";

export function FinanceInitiative({ locale, t }: SectionProps) {
  const plan = resolve(finance, locale);

  return (
    <article className="grid items-start gap-10 border-t border-line pt-block lg:grid-cols-2">
      <div data-reveal>
        <InitiativeHeader label={t.next.initiative} number={2} stage={plan.stage} />
        <h3 className="mt-5 max-w-[16em] text-heading">{plan.title}</h3>
        <p className="mt-5 max-w-[48rem] leading-normal text-muted">{plan.body}</p>
        <p className="mt-6 font-display text-lg">{plan.highlight}</p>
        <Functionality label={t.next.functionality} items={plan.functionality} />
        <div className="relative mt-8 aspect-1580/572">
          <Image
            src={plan.image.src}
            alt={plan.image.alt}
            fill
            quality={90}
            sizes="(min-width: 64rem) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <RevenueCalculator
        locale={locale}
        t={t.calculator}
        subscriberRange={plan.calculator.subscribers}
        priceRange={plan.calculator.price}
        scenarios={plan.calculator.scenarios}
      />
    </article>
  );
}
