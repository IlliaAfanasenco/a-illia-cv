"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { cn } from "@/lib/cn";
import { formatEuro, formatNumber } from "@/lib/format";
import { GERMANY_POPULATION, grossRevenue } from "@/lib/revenue";
import { RangeField, type RangeSettings } from "./RangeField";

interface RevenueCalculatorProps {
  locale: Locale;
  t: Dictionary["calculator"];
  subscriberRange: RangeSettings;
  priceRange: RangeSettings;
  scenarios: number[];
}

export function RevenueCalculator({
  locale,
  t,
  subscriberRange,
  priceRange,
  scenarios,
}: RevenueCalculatorProps) {
  const [subscribers, setSubscribers] = useState(subscriberRange.initial);
  const [price, setPrice] = useState(priceRange.initial);
  const { monthly, annual } = grossRevenue(subscribers, price);
  const share = formatNumber(subscribers / GERMANY_POPULATION, locale, {
    style: "percent",
    maximumFractionDigits: 4,
  });

  return (
    <div data-reveal className="border border-line p-5 sm:p-8">
      <h4 className="text-label text-accent uppercase">{t.title}</h4>
      <div className="mt-7 flex flex-col gap-7">
        <RangeField
          label={t.subscribers}
          display={formatNumber(subscribers, locale)}
          value={subscribers}
          range={subscriberRange}
          onChange={setSubscribers}
        />
        <RangeField
          label={t.price}
          display={formatEuro(price, locale)}
          value={price}
          range={priceRange}
          onChange={setPrice}
        />
      </div>

      <dl aria-live="polite" className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="px-4">
          <dt className="text-xs text-muted">{t.monthly}</dt>
          <dd className="mt-1 font-display text-heading font-semibold tabular-nums">
            {formatEuro(monthly, locale)}
          </dd>
        </div>
        <div className="border-line px-4 sm:border-l">
          <dt className="text-xs text-muted">{t.annual}</dt>
          <dd className="mt-1 font-display text-heading font-semibold text-signal tabular-nums">
            {formatEuro(annual, locale)}
          </dd>
        </div>
      </dl>
      <p className="mt-5 text-xs text-subtle">
        {share} {t.marketShare}
      </p>

      <p className="mt-6 font-display text-label text-subtle uppercase">{t.scenarios}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {scenarios.map((count) => {
          const isSelected = count === subscribers && price === priceRange.initial;
          return (
            <li key={count}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSubscribers(count);
                  setPrice(priceRange.initial);
                }}
                className={cn(
                  "min-h-11 border px-3 font-display text-xs transition-colors hover:border-accent",
                  isSelected ? "border-accent text-cream" : "border-line text-muted",
                )}
              >
                {formatNumber(count, locale)} ={" "}
                {formatEuro(grossRevenue(count, priceRange.initial).monthly, locale)}
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-7 flex gap-3 border-t border-line pt-5 text-xs leading-relaxed text-muted">
        <Icon name="info" className="text-signal" />
        {t.disclaimer}
      </p>
    </div>
  );
}
