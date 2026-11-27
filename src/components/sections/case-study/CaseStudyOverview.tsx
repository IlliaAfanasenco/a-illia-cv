import { ProjectFacts } from "@/components/sections/projects/ProjectFacts";
import { TagList } from "@/components/ui/TagList";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Resolved } from "@/i18n/localize";
import type { Project } from "@/types/content";

export function CaseStudyOverview({
  project,
  t,
}: {
  project: Resolved<Project>;
  t: Dictionary;
}) {
  const label = "font-display text-label text-subtle uppercase";

  return (
    <div className="grid gap-block lg:grid-cols-[932fr_655fr]">
      <div data-reveal>
        <h2 className={label}>{t.caseStudy.challenge}</h2>
        <p className="mt-5 max-w-[40rem] font-display text-lead">{project.challenge}</p>
        <dl className="mt-12 grid gap-8 sm:grid-cols-2">
          <div>
            <dt className={label}>{t.caseStudy.status}</dt>
            <dd className="mt-3">{project.status}</dd>
          </div>
          <div>
            <dt className={label}>{t.caseStudy.languages}</dt>
            <dd className="mt-3">{project.languages.join(", ")}</dd>
          </div>
        </dl>
        <h2 className={`mt-12 ${label}`}>{t.projects.stack}</h2>
        <TagList items={project.stack} variant="large" className="mt-5" />
      </div>
      <div data-reveal>
        <ProjectFacts project={project} t={t.projects} />
      </div>
    </div>
  );
}
