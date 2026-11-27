import { Container } from "@/components/layout/Container";
import { Quote } from "@/components/ui/Quote";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { languages, roadmap, skillGroups } from "@/content/skills";
import { resolve } from "@/i18n/localize";
import type { SectionProps } from "../types";
import { LanguageList } from "./LanguageList";
import { Roadmap } from "./Roadmap";
import { SkillTabs } from "./SkillTabs";

export function SkillsSection({ locale, t }: SectionProps) {
  const { skills } = t;

  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-surface">
      <Container className="py-section">
        <SectionHeading id="skills-title" eyebrow={skills.eyebrow} title={skills.title} />

        <div data-reveal className="mt-14 grid gap-10 lg:grid-cols-2">
          <p className="max-w-[22em] font-display text-lead">{skills.lead}</p>
          <div className="flex flex-col gap-4 leading-normal text-muted">
            {skills.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Quote tone="accent" className="mt-2">
              {skills.quote}
            </Quote>
          </div>
        </div>

        <div className="mt-block">
          <SkillTabs groups={resolve(skillGroups, locale)} label={skills.tabsLabel} />
        </div>

        <div className="mt-block grid grid-cols-1 gap-x-16 gap-y-block lg:grid-cols-2">
          <LanguageList
            languages={resolve(languages, locale)}
            title={skills.languages}
            goal={skills.languagesGoal}
          />
          <Roadmap
            steps={resolve(roadmap, locale)}
            title={skills.roadmap}
            range={skills.roadmapRange}
          />
        </div>
      </Container>
    </section>
  );
}
