/** Order of the home page sections. Ids are used as anchors and dictionary keys. */
export const sectionIds = [
  "home",
  "story",
  "projects",
  "next",
  "skills",
  "building",
  "vision",
  "contact",
] as const;

export type SectionId = (typeof sectionIds)[number];
