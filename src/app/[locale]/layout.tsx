import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ScrollAnimations } from "@/components/motion/ScrollAnimations";
import { site } from "@/config/site";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { requireLocale } from "@/i18n/requireLocale";
import "@/styles/globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});
const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url || "http://localhost:3000"),
  // Without a confirmed domain the site stays out of search results.
  robots: site.url ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#070709" };

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = requireLocale((await params).locale);
  const t = getDictionary(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable}`}
    >
      <body>
        <a
          href="#content"
          className="fixed top-3 left-3 z-skip -translate-y-24 bg-accent px-4 py-3 font-display text-sm font-semibold text-canvas focus:translate-y-0 print:hidden"
        >
          {t.common.skipToContent}
        </a>
        <SiteHeader locale={locale} t={t} />
        <main id="content">{children}</main>
        <SiteFooter t={t} />
        <ScrollAnimations />
      </body>
    </html>
  );
}
