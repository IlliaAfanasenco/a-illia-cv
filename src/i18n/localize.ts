import { type Locale, locales } from "./config.ts";

/** A value that exists once per language. */
export type Localized<T = string> = Readonly<Record<Locale, T>>;

/** The shape of a content object after one language has been picked. */
export type Resolved<T> =
  T extends Localized<infer Value>
    ? Value
    : T extends readonly (infer Item)[]
      ? Resolved<Item>[]
      : T extends object
        ? { [Key in keyof T]: Resolved<T[Key]> }
        : T;

/** Shorthand used in content files: `l("English", "Deutsch")`. */
export function l<T>(en: T, de: T): Localized<T> {
  return { en, de };
}

function isLocalized(value: object): value is Localized<unknown> {
  const keys = Object.keys(value);
  return keys.length === locales.length && locales.every((key) => keys.includes(key));
}

/**
 * Walks a content tree and replaces every `{ en, de }` pair with the requested
 * language, so UI components only ever receive plain strings.
 */
export function resolve<T>(value: T, locale: Locale): Resolved<T> {
  if (Array.isArray(value)) {
    return value.map((item) => resolve(item, locale)) as Resolved<T>;
  }
  if (value !== null && typeof value === "object") {
    if (isLocalized(value)) return value[locale] as Resolved<T>;
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, resolve(item, locale)]),
    ) as Resolved<T>;
  }
  return value as Resolved<T>;
}
