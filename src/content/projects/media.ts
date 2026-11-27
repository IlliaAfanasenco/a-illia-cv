import { l, type Localized } from "../../i18n/localize";
import type { Media } from "../../types/content";

/** Builds the screenshot lists of a project from the files in its image folder. */
export function createScreenshots(
  folder: string,
  kind: "desktop" | "mobile",
  captions: Localized[],
): Media[] {
  const size =
    kind === "desktop" ? { width: 2160, height: 1350 } : { width: 780, height: 1688 };
  return captions.map((caption, index) => ({
    src: `/images/projects/${folder}/${kind}-0${index + 1}.webp`,
    ...size,
    alt: l(caption.en, caption.de),
  }));
}
