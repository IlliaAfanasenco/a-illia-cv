import { l } from "../../i18n/localize";
import type { Project } from "../../types/content";
import { createScreenshots } from "./media";

export const pixardia: Project = {
  slug: "pixardia",
  name: "Pixardia",
  status: l("Active development", "In aktiver Entwicklung"),
  context: l("Own studio · Co-founder", "Eigenes Studio · Mitgründer"),
  summary: l(
    "Emerging digital studio combining design, technology, AI and business understanding in interactive web experiences.",
    "Ein junges Digitalstudio, das Design, Technologie, KI und Geschäftsverständnis in interaktiven Weberlebnissen verbindet.",
  ),
  objective: l(
    "Build a studio that delivers business-oriented digital products, not just websites.",
    "Ein Studio aufbauen, das geschäftsorientierte digitale Produkte liefert, nicht nur Websites.",
  ),
  contribution: l(
    "Product development, creative direction, frontend development, architecture, business strategy and team collaboration.",
    "Produktentwicklung, Creative Direction, Frontend, Architektur, Geschäftsstrategie und Zusammenarbeit im Team.",
  ),
  highlights: l(
    [
      "Scroll-driven storytelling",
      "AI project terminal",
      "Dedicated mobile experience",
      "Advanced animations",
      "Original character world",
      "English & German",
    ],
    [
      "Scroll-gesteuertes Storytelling",
      "KI-Projektterminal",
      "Eigene Mobile-Experience",
      "Aufwendige Animationen",
      "Eigene Figurenwelt",
      "Englisch & Deutsch",
    ],
  ),
  languages: l(["English", "German"], ["Englisch", "Deutsch"]),
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "GSAP",
    "Lenis",
    "PostgreSQL",
    "Prisma",
    "Upstash Redis",
    "DeepSeek API",
  ],
  challenge: l(
    "Present a wide range of services credibly without a generic agency template: distinctive, motion-rich storytelling that stays readable, quick to navigate and usable on phones and tablets.",
    "Ein breites Leistungsangebot glaubwürdig zeigen, ohne generisches Agentur-Template: eigenständiges, bewegtes Storytelling, das lesbar, schnell navigierbar und auf Smartphone und Tablet nutzbar bleibt.",
  ),
  solutions: [
    {
      title: l("One cinematic runtime", "Eine Cinematic-Runtime"),
      text: l(
        "The first four chapters share a single pinned GSAP ScrollTrigger stage with one owner of the scroll. Touch devices, small screens and reduced motion keep a natural document flow.",
        "Die ersten vier Kapitel teilen sich eine fixierte GSAP-ScrollTrigger-Bühne mit genau einer Scroll-Steuerung. Touchgeräte, kleine Bildschirme und reduzierte Bewegung behalten den normalen Seitenfluss.",
      ),
    },
    {
      title: l("AI project terminal", "KI-Projektterminal"),
      text: l(
        "A scoped terminal guides visitors through project discovery. It runs as a guided preview and can connect to the DeepSeek API for live answers.",
        "Ein klar begrenztes Terminal führt Besucher durch die Projektklärung. Es läuft als geführte Vorschau und kann für Live-Antworten an die DeepSeek-API angebunden werden.",
      ),
    },
    {
      title: l("Server-side enquiries", "Serverseitige Anfragen"),
      text: l(
        "A validated contact flow stores leads in PostgreSQL through Prisma, with optional Redis-backed rate limiting.",
        "Ein validierter Kontaktprozess speichert Anfragen über Prisma in PostgreSQL, optional mit Redis-basiertem Rate Limiting.",
      ),
    },
    {
      title: l("Typed content architecture", "Typisierte Content-Architektur"),
      text: l(
        "Projects, services and both languages come from typed content models, organised into feature modules.",
        "Projekte, Leistungen und beide Sprachen stammen aus typisierten Content-Modellen in klar getrennten Feature-Modulen.",
      ),
    },
  ],
  liveUrl: "https://remarkable-flexibility-production-3967cd1d.up.railway.app/en",
  logo: { src: "/images/projects/pixardia/logo.svg", width: 64, height: 64 },
  video: null,
  desktop: createScreenshots("pixardia", "desktop", [
    l(
      "Pixardia hero with an astronaut and an alien in front of the Digital Agency headline",
      "Pixardia-Startbildschirm mit Astronaut und Alien vor der Headline Digital Agency",
    ),
    l(
      "Pixardia project terminal next to the headline about starting with a conversation",
      "Pixardia-Projektterminal neben der Headline über das erste Gespräch",
    ),
    l("Pixardia project archive", "Pixardia-Projektarchiv"),
  ]),
  mobile: createScreenshots("pixardia", "mobile", [
    l("Pixardia mobile start screen", "Pixardia-Startbildschirm auf dem Smartphone"),
    l("Pixardia project desk on a phone", "Pixardia Project Desk auf dem Smartphone"),
    l("Pixardia capability system on a phone", "Pixardia-Kompetenzsystem mobil"),
  ]),
};
