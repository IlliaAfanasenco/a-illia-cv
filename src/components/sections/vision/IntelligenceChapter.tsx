import Image from "next/image";
import { intelligence, visionImages } from "@/content/vision";
import type { Locale } from "@/i18n/config";
import { resolve } from "@/i18n/localize";
import { ChapterBody } from "./ChapterBody";
import { ChapterTitle } from "./ChapterTitle";

export function IntelligenceChapter({ locale }: { locale: Locale }) {
  const chapter = resolve(intelligence, locale);
  const image = visionImages.intelligence;

  return (
    <div className="grid items-center gap-10 py-section lg:grid-cols-2">
      <div
        data-reveal
        className="relative aspect-1310/1196 w-full overflow-hidden lg:w-5/6"
      >
        <Image
          data-parallax
          src={image.src}
          alt={image.alt[locale]}
          fill
          quality={90}
          sizes="(min-width: 64rem) 40vw, 100vw"
          className="object-cover"
        />
      </div>
      <div data-reveal className="flex flex-col gap-6">
        <ChapterTitle numeral={chapter.numeral} title={chapter.title} />
        <ChapterBody paragraphs={chapter.paragraphs} />
      </div>
    </div>
  );
}
