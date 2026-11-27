import type { Locale } from "../i18n/config";
import { parseDateKey } from "./publishing/dates.ts";

const intlLocales: Record<Locale, string> = { en: "en-GB", de: "de-DE" };

export function formatNumber(
  value: number,
  locale: Locale,
  options?: Intl.NumberFormatOptions,
) {
  return new Intl.NumberFormat(intlLocales[locale], options).format(value);
}

export function formatEuro(value: number, locale: Locale) {
  return formatNumber(value, locale, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  });
}

export function formatDate(
  dateKey: string,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  },
) {
  return new Intl.DateTimeFormat(intlLocales[locale], {
    ...options,
    timeZone: "UTC",
  }).format(parseDateKey(dateKey));
}
