import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Resolved } from "@/i18n/localize";
import type { Initiative } from "@/types/content";
import { Functionality } from "./Functionality";
import { InitiativeHeader } from "./InitiativeHeader";

interface CompactInitiativeProps {
  plan: Resolved<Initiative>;
  number: number;
  t: Dictionary["next"];
  /** Visual shown above the text. */
  media: ReactNode;
}

export function CompactInitiative({ plan, number, t, media }: CompactInitiativeProps) {
  return (
    <article data-reveal>
      <div className="relative aspect-1580/572 overflow-hidden">{media}</div>
      <div className="mt-8">
        <InitiativeHeader label={t.initiative} number={number} stage={plan.stage} />
        <h3 className="mt-5 text-heading">{plan.title}</h3>
        <p className="mt-5 max-w-[48rem] leading-normal text-muted">{plan.body}</p>
        <p className="mt-5 font-display">{plan.highlight}</p>
        <Functionality label={t.functionality} items={plan.functionality} />
      </div>
    </article>
  );
}
