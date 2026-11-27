import type { Metadata } from "next";
import { CvDocument } from "@/components/sections/cv/CvDocument";
import { getDictionary } from "@/i18n/getDictionary";
import { requireLocale } from "@/i18n/requireLocale";
import { createMetadata } from "@/lib/metadata";
import { site } from "@/config/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/cv">): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = getDictionary(locale);
  return createMetadata({
    locale,
    path: "/cv",
    title: `${t.cv.title} — ${site.name}`,
    description: t.meta.description,
  });
}

export default async function CvPage({ params }: PageProps<"/[locale]/cv">) {
  const locale = requireLocale((await params).locale);
  return <CvDocument locale={locale} t={getDictionary(locale)} />;
}
