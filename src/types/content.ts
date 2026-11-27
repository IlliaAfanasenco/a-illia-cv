import type { Localized } from "../i18n/localize";

export interface Media {
  src: string;
  width: number;
  height: number;
  alt: Localized;
}

export interface StoryChapter {
  id: string;
  period: string;
  /** Short caption used in the 2014 → 2037 timeline and the CV. */
  title: Localized;
  body: Localized;
  lesson: Localized;
  tags: Localized<string[]>;
  /** Chapters without an image are laid out as a typographic ledger. */
  image: Media | null;
  /** Renders the "Agriculture × … × Software" line after this chapter. */
  disciplinesAfter?: boolean;
}

export interface Position {
  role: Localized;
  employer: string | null;
  /** Employment period, e.g. "03/2023 – 08/2024". Hidden while null. */
  period: string | null;
}

export interface Project {
  slug: string;
  name: string;
  status: Localized;
  context: Localized;
  summary: Localized;
  objective: Localized;
  contribution: Localized;
  highlights: Localized<string[]>;
  languages: Localized<string[]>;
  stack: string[];
  challenge: Localized;
  solutions: { title: Localized; text: Localized }[];
  liveUrl: string | null;
  logo: { src: string; width: number; height: number };
  /** Optional muted loop shown in the desktop preview; the first screenshot is its poster. */
  video: string | null;
  desktop: Media[];
  mobile: Media[];
}

export interface Initiative {
  title: Localized;
  stage: Localized;
  body: Localized;
  highlight: Localized;
  functionality: Localized<string[]>;
}

export interface SkillGroup {
  id: string;
  label: Localized;
  note: Localized;
  skills: Localized<string[]>;
}

export interface Language {
  name: Localized;
  level: Localized;
  /** Highlights languages that are still being studied. */
  learning: boolean;
}

export interface RoadmapStep {
  label: Localized;
  state: "now" | "progress" | "next" | "goal";
  stateLabel: Localized;
}

export interface VisionChapter {
  numeral: string;
  title: Localized;
  paragraphs: Localized<string[]>;
  quote: Localized | null;
}
