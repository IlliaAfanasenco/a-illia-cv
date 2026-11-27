import Image from "next/image";
import type { Resolved } from "@/i18n/localize";
import type { Media } from "@/types/content";

interface ChapterMediaProps {
  media: Resolved<Media>;
  label: string;
  note: string;
}

export function ChapterMedia({ media, label, note }: ChapterMediaProps) {
  return (
    <figure data-reveal className="relative aspect-1586/880 overflow-hidden bg-surface">
      <Image
        data-parallax
        src={media.src}
        alt={media.alt}
        fill
        quality={90}
        sizes="(min-width: 64rem) 50vw, 100vw"
        className="object-cover"
      />
      <figcaption>
        <span className="absolute top-5 left-4 font-display text-label text-cream/70 uppercase">
          {label}
        </span>
        <span className="absolute right-3 bottom-2 text-[0.625rem] text-cream/40">
          {note}
        </span>
      </figcaption>
    </figure>
  );
}
