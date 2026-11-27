import { futureOfWork } from "@/content/vision";
import type { Locale } from "@/i18n/config";
import { resolve } from "@/i18n/localize";
import { ChapterBody } from "./ChapterBody";
import { ChapterTitle } from "./ChapterTitle";

export function WorkChapter({ locale }: { locale: Locale }) {
  const chapter = resolve(futureOfWork, locale);

  return (
    <div className="grid gap-10 py-section lg:grid-cols-2">
      <div data-reveal>
        <ChapterTitle numeral={chapter.numeral} title={chapter.title} />
      </div>
      <div data-reveal>
        <ChapterBody paragraphs={chapter.paragraphs} />
        <p className="mt-9 max-w-[18em] font-display text-heading">“{chapter.quote}”</p>
      </div>
    </div>
  );
}
