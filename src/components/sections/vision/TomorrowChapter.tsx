import { developerOfTomorrow, roles } from "@/content/vision";
import type { Locale } from "@/i18n/config";
import { resolve } from "@/i18n/localize";
import { ChapterBody } from "./ChapterBody";
import { ChapterTitle } from "./ChapterTitle";
import { RoleList } from "./RoleList";

export function TomorrowChapter({ locale, note }: { locale: Locale; note: string }) {
  const chapter = resolve(developerOfTomorrow, locale);

  return (
    <div className="border-t border-line py-section">
      <div data-reveal className="flex max-w-[34rem] flex-col gap-6">
        <ChapterTitle numeral={chapter.numeral} title={chapter.title} />
        <ChapterBody paragraphs={chapter.paragraphs} />
      </div>
      <div className="mt-12">
        <RoleList roles={roles[locale]} />
      </div>
      <p className="mt-6 text-sm text-subtle">{note}</p>
    </div>
  );
}
