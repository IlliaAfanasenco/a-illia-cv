export const platforms = ["instagram", "tiktok"] as const;

export type Platform = (typeof platforms)[number];

/** What a gallery card shows. */
export interface VideoMaterial {
  title: { en: string; de: string } | null;
  /** 9:16 poster image inside /public. */
  cover: string | null;
  /** Short muted 9:16 loop inside /public; requires a cover as its poster. */
  video: string | null;
}

export interface PlatformPost {
  platform: Platform;
  url: string | null;
  /** Set when this platform shows different footage than the publication. */
  version: VideoMaterial | null;
}

/**
 * One confirmed video. Several platforms may carry the same video; `posts` stays
 * empty while the platform and link are not recorded.
 */
export interface Publication extends VideoMaterial {
  /** Publication day in the Europe/Berlin calendar, "YYYY-MM-DD". */
  date: string;
  posts: PlatformPost[];
}

export type DayStatus = "published" | "missed" | "pending" | "future";

export interface CalendarDay {
  date: string;
  status: DayStatus;
  isToday: boolean;
  publications: Publication[];
}

export interface ActivityStats {
  currentStreak: number;
  longestStreak: number;
  activeDays: number;
  totalPosts: number;
  /** Day of the challenge that today falls on, from 0 (not started) to its length. */
  dayNumber: number;
  /** Share of the challenge covered by active days, 0–1. */
  progress: number;
}
