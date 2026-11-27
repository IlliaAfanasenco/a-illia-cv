import type { Metadata } from "next";
import { BuildingSection } from "@/components/sections/building/BuildingSection";
import { ContactSection } from "@/components/sections/contact/ContactSection";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { NextSection } from "@/components/sections/next/NextSection";
import { ProjectsSection } from "@/components/sections/projects/ProjectsSection";
import { SkillsSection } from "@/components/sections/skills/SkillsSection";
import { StorySection } from "@/components/sections/story/StorySection";
import { VisionSection } from "@/components/sections/vision/VisionSection";
import { getDictionary } from "@/i18n/getDictionary";
import { requireLocale } from "@/i18n/requireLocale";
import { createMetadata } from "@/lib/metadata";

/** Regenerated hourly so the publishing calendar follows the date without a deploy. */
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const { meta } = getDictionary(locale);
  return createMetadata({ locale, path: "", ...meta });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = requireLocale((await params).locale);
  const t = getDictionary(locale);

  return (
    <>
      <HeroSection locale={locale} t={t} />
      <StorySection locale={locale} t={t} />
      <ProjectsSection locale={locale} t={t} />
      <NextSection locale={locale} t={t} />
      <SkillsSection locale={locale} t={t} />
      <BuildingSection locale={locale} t={t} />
      <VisionSection locale={locale} t={t} />
      <ContactSection locale={locale} t={t} />
    </>
  );
}
