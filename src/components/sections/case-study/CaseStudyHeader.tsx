import Image from "next/image";
import Link from "next/link";
import { ProjectLinkLive } from "./ProjectLinkLive";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Resolved } from "@/i18n/localize";
import type { Project } from "@/types/content";

interface CaseStudyHeaderProps {
  project: Resolved<Project>;
  locale: Locale;
  t: Dictionary;
}

export function CaseStudyHeader({ project, locale, t }: CaseStudyHeaderProps) {
  return (
    <header>
      <Link
        href={`/${locale}#projects`}
        className="inline-flex min-h-11 items-center gap-3 font-display text-sm text-muted hover:text-cream"
      >
        <Icon name="arrowRight" className="rotate-180" />
        {t.caseStudy.back}
      </Link>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Badge tone="accent">{project.status}</Badge>
        <p className="font-display text-label text-subtle uppercase">{project.context}</p>
      </div>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-8">
        <h1 className="text-display uppercase">{project.name}</h1>
        <Image
          src={project.logo.src}
          alt=""
          width={project.logo.width}
          height={project.logo.height}
          className="h-16 w-auto max-w-48 object-contain"
        />
      </div>
      <div className="mt-8 grid items-end gap-8 lg:grid-cols-[932fr_655fr]">
        <p className="max-w-[44rem] font-display text-lead">{project.summary}</p>
        <ProjectLinkLive url={project.liveUrl} t={t} />
      </div>
    </header>
  );
}
