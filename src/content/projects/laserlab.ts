import { l } from "../../i18n/localize";
import type { Project } from "../../types/content";
import { createScreenshots } from "./media";

export const laserlab: Project = {
  slug: "laserlab",
  name: "LaserLab",
  status: l("Client project in development", "Kundenprojekt in Entwicklung"),
  context: l("Client project · Lindau, Germany", "Kundenprojekt · Lindau, Deutschland"),
  summary: l(
    "Premium multilingual platform for an aesthetic cosmetics studio in Lindau with structured services, treatment information, interactive galleries and online booking.",
    "Mehrsprachige Premium-Plattform für ein Kosmetikstudio in Lindau mit strukturierten Leistungen, Behandlungsinfos, interaktiven Galerien und Online-Buchung.",
  ),
  objective: l(
    "Explain treatments clearly in three languages and make booking and finding the studio easy.",
    "Behandlungen in drei Sprachen verständlich erklären und Buchung sowie Anfahrt einfach machen.",
  ),
  contribution: l(
    "Development, architecture, multilingual implementation, content integration, visual optimisation and client communication.",
    "Entwicklung, Architektur, Mehrsprachigkeit, Content-Integration, visuelle Optimierung und Kundenkommunikation.",
  ),
  highlights: l(
    [
      "German, English, Ukrainian",
      "Treatment structure & prices",
      "Interactive galleries",
      "Scroll-driven hero sequence",
      "Online booking link",
      "SEO-oriented architecture",
    ],
    [
      "Deutsch, Englisch, Ukrainisch",
      "Leistungsstruktur & Preise",
      "Interaktive Galerien",
      "Scroll-gesteuerte Hero-Sequenz",
      "Online-Buchung verlinkt",
      "SEO-orientierte Architektur",
    ],
  ),
  languages: l(["German", "English", "Ukrainian"], ["Deutsch", "Englisch", "Ukrainisch"]),
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Playwright"],
  challenge: l(
    "Organise many treatments into a calm, premium structure that works equally well in three languages and on small screens.",
    "Viele Behandlungen in eine ruhige, hochwertige Struktur bringen, die in drei Sprachen und auf kleinen Bildschirmen gleich gut funktioniert.",
  ),
  solutions: [
    {
      title: l("A 303-frame scroll sequence", "Scroll-Sequenz mit 303 Frames"),
      text: l(
        "The homepage hero scrubs a canvas image sequence with the scroll, with dedicated handling for loading, memory use, accessibility and caching.",
        "Der Hero spielt eine Canvas-Bildsequenz per Scroll ab, mit eigener Behandlung von Laden, Speicher, Barrierefreiheit und Caching.",
      ),
    },
    {
      title: l("One source for business facts", "Eine Quelle für Studiodaten"),
      text: l(
        "Contacts, hours, treatments and prices are typed configuration. Missing facts show an explicit pending state instead of invented data or dead links.",
        "Kontakte, Zeiten, Leistungen und Preise sind typisierte Konfiguration. Fehlende Angaben erscheinen als offen, nie als erfundene Daten oder tote Links.",
      ),
    },
    {
      title: l("Accessible interaction", "Zugängliche Interaktion"),
      text: l(
        "A native modal mobile menu with focus handling, keyboard-operated treatment tabs, a skip link and reduced-motion support.",
        "Natives modales Mobilmenü mit Fokusführung, per Tastatur bedienbare Tabs, Skip-Link und reduzierte Bewegung.",
      ),
    },
    {
      title: l("Automated checks", "Automatisierte Prüfungen"),
      text: l(
        "Tests cover the contact validation and request handling; Playwright covers visual states across viewports.",
        "Tests prüfen Kontaktvalidierung und Anfrageverarbeitung, Playwright die Darstellung auf verschiedenen Viewports.",
      ),
    },
  ],
  liveUrl: "https://laser-lab.onrender.com/de",
  logo: { src: "/images/projects/laserlab/logo.svg", width: 160, height: 80 },
  video: null,
  desktop: createScreenshots("laserlab", "desktop", [
    l("LaserLab homepage hero", "LaserLab-Startseite"),
    l("LaserLab treatment overview", "LaserLab-Leistungsübersicht"),
    l("LaserLab technology section", "LaserLab-Bereich zur Technik"),
  ]),
  mobile: createScreenshots("laserlab", "mobile", [
    l("LaserLab mobile start screen", "LaserLab-Startseite mobil"),
    l("LaserLab services on a phone", "LaserLab-Leistungen mobil"),
    l("LaserLab technology on a phone", "LaserLab-Technik mobil"),
  ]),
};
