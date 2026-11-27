import type { Metadata } from "next";
import { site } from "@/config/site";
import { locales, type Locale } from "@/i18n/config";

interface PageMetadata {
  locale: Locale;
  /** Path after the locale segment, e.g. "/projects/petra". Empty for the home page. */
  path: string;
  title: string;
  description: string;
}

const openGraphLocales: Record<Locale, string> = { en: "en_GB", de: "de_DE" };

/** Title, description, Open Graph and (once a domain exists) canonical + hreflang. */
export function createMetadata({
  locale,
  path,
  title,
  description,
}: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: site.url
      ? {
          canonical: `/${locale}${path}`,
          languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
        }
      : undefined,
    openGraph: {
      title,
      description,
      siteName: site.name,
      locale: openGraphLocales[locale],
      type: "website",
      url: site.url ? `/${locale}${path}` : undefined,
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
