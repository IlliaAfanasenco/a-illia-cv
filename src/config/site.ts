export const site = {
  name: "Illia Afanasenco",
  firstName: "Illia",
  lastName: "Afanasenco",
  brand: "ILLIA.A",
  location: {
    city: "Immenstaad am Bodensee",
    countryCode: "DE",
  },
  /** Public origin without a trailing slash. Empty keeps the site "noindex". */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, ""),
  /**
   * Path to a finished PDF inside /public, e.g. "/cv/illia-afanasenco-cv.pdf".
   * While null, "Download CV" opens the printable CV generated from the content files.
   */
  cvFile: null as string | null,
  copyrightYear: 2026,
};
