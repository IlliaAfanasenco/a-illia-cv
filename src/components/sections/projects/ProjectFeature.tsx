import { Badge } from "@/components/ui/Badge";
import { TagList } from "@/components/ui/TagList";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Resolved } from "@/i18n/localize";
import type { Project } from "@/types/content";
import { ProjectFacts } from "./ProjectFacts";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectFeatureProps {
  project: Resolved<Project>;
  index: number;
  locale: Locale;
  t: Dictionary;
}

export function ProjectFeature({ project, index, locale, t }: ProjectFeatureProps) {
  return (
    <article className="grid items-start gap-10 xl:grid-cols-[932fr_655fr]">
      <div className="xl:sticky xl:top-28">
        <ProjectPreview
          t={t}
          project={project}
          number={String(index + 1).padStart(2, "0")}
        />
      </div>

      <div data-reveal>
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="accent">{project.status}</Badge>
          <p className="font-display text-label text-subtle uppercase">
            {project.context}
          </p>
        </div>
        <h3 className="mt-6 text-heading uppercase">{project.name}</h3>
        <p className="mt-4 leading-normal text-muted">{project.summary}</p>
        <div className="mt-8">
          <ProjectFacts project={project} t={t.projects} />
        </div>
        <TagList
          items={project.stack}
          variant="filled"
          label={t.projects.stack}
          className="mt-6"
        />
        <div className="mt-6">
          <ProjectLinks
            locale={locale}
            slug={project.slug}
            name={project.name}
            liveUrl={project.liveUrl}
            t={t}
          />
        </div>
      </div>
    </article>
  );
}
