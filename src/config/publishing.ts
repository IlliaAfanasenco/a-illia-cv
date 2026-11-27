export const publishing = {
  /**
   * First day of the daily publishing series as "YYYY-MM-DD".
   * While null the 365-day window starts today and nothing counts as missed.
   */
  startDate: "2026-08-25" as string | null,
  lengthDays: 365,
  timeZone: "Europe/Berlin",
  /** How many of the newest videos the gallery shows. */
  galleryLimit: 6,
  /** Preview mode with generated, clearly labelled data. */
  demo: process.env.NEXT_PUBLIC_ACTIVITY_DEMO === "1",
};
