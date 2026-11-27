import type { Publication } from "../../types/publishing.ts";
import { addDays } from "./dates.ts";

const DEMO_HISTORY_DAYS = 96;
const DEMO_GAP_EVERY = 23;

/** Generated entries for layout previews only (NEXT_PUBLIC_ACTIVITY_DEMO=1). */
export function createDemoLog(today: string) {
  const startDate = addDays(today, -DEMO_HISTORY_DAYS);
  const publications: Publication[] = Array.from(
    { length: DEMO_HISTORY_DAYS },
    (_, offset) => offset,
  )
    .filter((offset) => offset % DEMO_GAP_EVERY !== DEMO_GAP_EVERY - 1)
    .map((offset) => ({
      date: addDays(startDate, offset),
      title: null,
      cover: null,
      video: null,
      posts: [
        { platform: offset % 2 === 0 ? "instagram" : "tiktok", url: null, version: null },
      ],
    }));
  return { startDate, publications };
}
