import Image from "next/image";
import type { Resolved } from "@/i18n/localize";
import { cn } from "@/lib/cn";
import type { Media } from "@/types/content";
import { LoopVideo } from "./LoopVideo";

interface FrameProps {
  media: Resolved<Media>;
  sizes: string;
  className?: string;
}

/** Desktop screenshot (or loop) inside a minimal browser window. */
export function BrowserFrame({
  media,
  sizes,
  className,
  video,
}: FrameProps & { video?: string | null }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-line-strong bg-canvas shadow-2xl shadow-black/60",
        className,
      )}
    >
      <div aria-hidden="true" className="flex h-5 items-center gap-1.5 bg-raised px-3">
        <span className="size-1.5 rounded-full bg-cream/25" />
        <span className="size-1.5 rounded-full bg-cream/25" />
        <span className="size-1.5 rounded-full bg-cream/25" />
      </div>
      <div className="relative aspect-16/10">
        {video ? (
          <LoopVideo
            src={video}
            poster={media.src}
            label={media.alt}
            className="object-top"
          />
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            quality={90}
            sizes={sizes}
            className="object-cover object-top"
          />
        )}
      </div>
    </div>
  );
}

/** Mobile screenshot inside a phone body. */
export function PhoneFrame({ media, sizes, className }: FrameProps) {
  return (
    <div
      className={cn(
        "rounded-[14%/6.5%] border border-line-strong bg-black p-1.5 shadow-2xl shadow-black/70",
        className,
      )}
    >
      <div className="relative aspect-780/1688 overflow-hidden rounded-[11%/5%]">
        <Image
          src={media.src}
          alt={media.alt}
          fill
          quality={90}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    </div>
  );
}
