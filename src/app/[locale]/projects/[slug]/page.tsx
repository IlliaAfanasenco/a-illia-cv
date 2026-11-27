import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { CaseStudyGallery } from "@/components/sections/case-study/CaseStudyGallery";
import { CaseStudyHeader } from "@/components/sections/case-study/CaseStudyHeader";
import { CaseStudyOverview } from "@/components/sections/case-study/CaseStudyOverview";
import { CaseStudySolutions } from "@/components/sections/case-study/CaseStudySolutions";
import { Icon } from "@/components/ui/Icon";
import { projects } from "@/content/projects";
import { getDictionary } from "@/i18n/getDictionary";
import { resolve } from "@/i18n/localize";
import { requireLocale } from "@/i18n/requireLocale";
import { createMetadata } from "@/lib/metadata";

type Props = PageProps<"/[locale]/projects/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

/** The requested project and the one that follows it. */
async function loadProject(params: Props["params"]) {
  const { locale: rawLocale, slug } = await params;
  const locale = requireLocale(rawLocale);
  const localized = resolve(projects, locale);
  const index = localized.findIndex((project) => project.slug === slug);
  const project = localized[index];
  const next = localized[(index + 1) % localized.length];
  if (!project || !next) notFound();
  return { locale, project, next };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, project } = await loadProject(params);
  return createMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: `${project.name} — ${project.context}`,
    description: project.summary,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, project, next } = await loadProject(params);
  const t = getDictionary(locale);

  return (
    <div className="bg-surface pt-header">
      <Container className="flex flex-col gap-section py-block">
        <CaseStudyHeader project={project} locale={locale} t={t} />
        <CaseStudyOverview project={project} t={t} />
        <CaseStudySolutions solutions={project.solutions} title={t.caseStudy.solutions} />
        <CaseStudyGallery project={project} t={t.caseStudy} />
        <Link
          href={`/${locale}/projects/${next.slug}`}
          className="group flex flex-col gap-4 border-y border-line py-10"
        >
          <span className="font-display text-label text-subtle uppercase">
            {t.caseStudy.next}
          </span>
          <span className="flex items-center justify-between gap-6 font-display text-title font-semibold uppercase group-hover:text-accent-soft">
            {next.name}
            <Icon name="arrowRight" className="size-8" />
          </span>
        </Link>
      </Container>
    </div>
  );
}
