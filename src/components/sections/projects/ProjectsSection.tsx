import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";
import { resolve } from "@/i18n/localize";
import type { SectionProps } from "../types";
import { ProjectFeature } from "./ProjectFeature";

export function ProjectsSection({ locale, t }: SectionProps) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-surface">
      <Container className="py-section">
        <SectionHeading
          id="projects-title"
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
        />
        <div className="mt-block flex flex-col gap-section">
          {resolve(projects, locale).map((project, index) => (
            <ProjectFeature
              key={project.slug}
              project={project}
              index={index}
              locale={locale}
              t={t}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
