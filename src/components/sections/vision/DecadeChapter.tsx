import { decadeTimeline } from "@/content/story";
import { nextDecade } from "@/content/vision";
import type { Locale } from "@/i18n/config";
import { resolve } from "@/i18n/localize";
import { ChapterBody } from "./ChapterBody";
import { ChapterTitle } from "./ChapterTitle";
import { DecadeTimeline } from "./DecadeTimeline";

export function DecadeChapter({ locale, label }: { locale: Locale; label: string }) {
  const chapter = resolve(nextDecade, locale);

  return (
    <div className="border-t border-line py-section">
      <div className="grid gap-10 lg:grid-cols-2">
        <div data-reveal>
          <ChapterTitle numeral={chapter.numeral} title={chapter.title} />
          <p
            aria-hidden="true"
            className="mt-8 font-display text-giant font-bold text-cream/8"
          >
            2037
          </p>
        </div>
        <div data-reveal>
          <ChapterBody paragraphs={chapter.paragraphs} quote={chapter.quote} />
        </div>
      </div>
      <div className="mt-block">
        <DecadeTimeline items={resolve(decadeTimeline, locale)} label={label} />
      </div>
    </div>
  );
}
