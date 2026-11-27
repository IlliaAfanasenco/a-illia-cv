import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";

/** Narrows the `[locale]` route segment and renders the 404 page for anything else. */
export function requireLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}
