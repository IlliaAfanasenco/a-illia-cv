import Image from "next/image";
import { portrait } from "@/content/profile";
import type { Locale } from "@/i18n/config";

/** Portrait behind the name, faded into the dark background and textured. */
export function HeroBackdrop({ locale }: { locale: Locale }) {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div data-drift className="absolute inset-0">
        <div
          className="absolute top-[8%] -right-[20%] h-[56%] animate-fade sm:-right-[4%] sm:h-[68%] lg:right-[3%] lg:h-[86%]"
          style={{ aspectRatio: `${portrait.width} / ${portrait.height}` }}
        >
          <Image
            src={portrait.src}
            alt={portrait.alt[locale]}
            fill
            preload
            quality={90}
            sizes="(min-width: 64rem) 45vw, 100vw"
            // Graded and feathered here, so the source photo can be swapped as it is.
            className="mask-[radial-gradient(ellipse_45%_50%_at_55%_41%,black_52%,transparent_100%)] object-cover brightness-65 contrast-110 saturate-75"
          />
        </div>
      </div>
      <div className="absolute inset-0 texture-grid" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-backdrop to-transparent lg:h-1/6" />
    </div>
  );
}
