import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";

export interface SectionProps {
  locale: Locale;
  t: Dictionary;
}
