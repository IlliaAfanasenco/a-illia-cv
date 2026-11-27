import type { Resolved } from "@/i18n/localize";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Project } from "@/types/content";

interface ProjectFactsProps {
  project: Resolved<Project>;
  t: Dictionary["projects"];
}

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-line py-5 @md:grid-cols-[11rem_1fr] @xl:grid-cols-[13rem_1fr]">
      <dt className="font-display text-label text-subtle uppercase">{term}</dt>
      <dd className="text-sm leading-relaxed">{children}</dd>
    </div>
  );
}

export function ProjectFacts({ project, t }: ProjectFactsProps) {
  return (
    <dl className="@container border-b border-line">
      <Row term={t.objective}>{project.objective}</Row>
      <Row term={t.contribution}>{project.contribution}</Row>
      <Row term={t.highlights}>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,11rem),1fr))] gap-x-5 gap-y-1.5">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-2 before:text-accent before:content-['—']"
            >
              {highlight}
            </li>
          ))}
        </ul>
      </Row>
    </dl>
  );
}
