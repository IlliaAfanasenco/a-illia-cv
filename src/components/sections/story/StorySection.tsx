import { Fragment } from "react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { disciplines, positions, storyChapters, storyQuote } from "@/content/story";
import { resolve } from "@/i18n/localize";
import type { SectionProps } from "../types";
import { Chapter } from "./Chapter";
import { ChapterNav } from "./ChapterNav";
import { DisciplineLine } from "./DisciplineLine";

export function StorySection({ locale, t }: SectionProps) {
  const chapters = resolve(storyChapters, locale).map((chapter) => ({
    ...chapter,
    anchor: `chapter-${chapter.id}`,
  }));
  const labels = {
    chapter: t.story.chapter,
    positions: t.story.positions,
    illustrative: t.common.illustrative,
  };

  return (
    <section id="story" aria-labelledby="story-title" className="bg-canvas">
      <Container className="pt-section pb-block">
        <SectionHeading id="story-title" eyebrow={t.story.eyebrow} title={t.story.title}>
          <p className="mt-8">
            <Badge>{t.story.badge}</Badge>
          </p>
        </SectionHeading>
      </Container>

      {/* The wrapper limits how long the sticky timeline stays on screen. */}
      <div>
        <ChapterNav
          label={t.story.chapterNavigation}
          items={chapters.map(({ anchor, period }) => ({ anchor, period }))}
        />
        {chapters.map((chapter, index) => (
          <Fragment key={chapter.id}>
            <Chapter
              anchor={chapter.anchor}
              chapter={chapter}
              index={index}
              positions={resolve(positions, locale)}
              labels={labels}
            />
            {chapter.disciplinesAfter && <DisciplineLine items={disciplines[locale]} />}
          </Fragment>
        ))}
      </div>

      <Container className="py-section">
        <blockquote data-reveal>
          <p className="max-w-[19em] font-display text-[length:clamp(1.75rem,2.9vw,3.25rem)] leading-tight font-medium">
            “{storyQuote[locale]}”
          </p>
        </blockquote>
      </Container>
    </section>
  );
}
