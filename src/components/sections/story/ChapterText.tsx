import { Quote } from "@/components/ui/Quote";
import { TagList } from "@/components/ui/TagList";
import type { Resolved } from "@/i18n/localize";
import type { StoryChapter } from "@/types/content";

export function ChapterText({ chapter }: { chapter: Resolved<StoryChapter> }) {
  return (
    <div data-reveal>
      <p className="font-display text-display font-semibold">{chapter.period}</p>
      <h3 className="mt-6 text-subtitle text-accent-soft">{chapter.title}</h3>
      <p className="mt-4 max-w-prose leading-normal text-muted">{chapter.body}</p>
      <Quote className="mt-6">{chapter.lesson}</Quote>
      <TagList items={chapter.tags} className="mt-6" />
    </div>
  );
}
