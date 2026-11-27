import { l } from "../../i18n/localize";
import type { Project } from "../../types/content";
import { createScreenshots } from "./media";

export const petra: Project = {
  slug: "petra",
  name: "Petra Bar & Kitchen",
  status: l("In development", "In Entwicklung"),
  context: l("Georgian restaurant · Israel", "Georgisches Restaurant · Israel"),
  summary: l(
    "Interactive restaurant website that tells a culinary story through scroll animation, in Hebrew, Russian and English.",
    "Interaktive Restaurant-Website, die mit Scroll-Animationen eine kulinarische Geschichte erzählt, auf Hebräisch, Russisch und Englisch.",
  ),
  objective: l(
    "Turn a restaurant visit into a story before guests arrive.",
    "Den Restaurantbesuch zur Geschichte machen, noch bevor die Gäste ankommen.",
  ),
  contribution: l(
    "Concept, frontend development, animation, multilingual and right-to-left implementation, deployment.",
    "Konzept, Frontend, Animation, Mehrsprachigkeit mit Rechts-nach-links-Layout und Deployment.",
  ),
  highlights: l(
    [
      "Scroll-driven storytelling",
      "Parallax animation",
      "Hebrew right-to-left layout",
      "Russian & English",
      "Digital menu with 130 dishes",
      "Custom visual assets",
    ],
    [
      "Scroll-gesteuertes Storytelling",
      "Parallax-Animationen",
      "Hebräisches RTL-Layout",
      "Russisch & Englisch",
      "Digitale Karte mit 130 Gerichten",
      "Eigene Grafiken",
    ],
  ),
  languages: l(["Hebrew", "Russian", "English"], ["Hebräisch", "Russisch", "Englisch"]),
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Docker"],
  challenge: l(
    "Make a menu-heavy restaurant site feel like an experience, with a layout that mirrors correctly for Hebrew readers.",
    "Eine kartenlastige Restaurantseite zum Erlebnis machen, mit einem Layout, das für hebräische Leser korrekt gespiegelt ist.",
  ),
  solutions: [
    {
      title: l("A khachapuri told by scrolling", "Chatschapuri per Scroll erzählt"),
      text: l(
        "A reversible GSAP ScrollTrigger timeline follows the dish from the first ingredient to the table while native scrolling stays in the visitor's hands.",
        "Eine umkehrbare GSAP-ScrollTrigger-Timeline begleitet das Gericht von der ersten Zutat bis auf den Tisch; gescrollt wird ganz normal.",
      ),
    },
    {
      title: l("Right-to-left by design", "RTL von Grund auf"),
      text: l(
        "Hebrew is the default language. Direction-aware layout lets the same components serve RTL and LTR.",
        "Hebräisch ist die Standardsprache. Das richtungsabhängige Layout bedient mit denselben Komponenten RTL und LTR.",
      ),
    },
    {
      title: l("A data-driven menu", "Datengetriebene Speisekarte"),
      text: l(
        "130 dishes in 11 categories come from one catalogue file, with shareable links to categories and dishes.",
        "130 Gerichte in 11 Kategorien aus einer Katalogdatei, mit teilbaren Links zu Kategorien und Gerichten.",
      ),
    },
    {
      title: l("Containerised deployment", "Deployment im Container"),
      text: l(
        "The site is built with Docker and deployed on Render.",
        "Die Website wird mit Docker gebaut und auf Render ausgeliefert.",
      ),
    },
  ],
  liveUrl: "https://petra-restaurant.onrender.com",
  logo: { src: "/images/projects/petra/logo.webp", width: 200, height: 120 },
  video: null,
  desktop: createScreenshots("petra", "desktop", [
    l(
      "Petra start screen in Hebrew with an illustrated egg",
      "Petra-Startbildschirm auf Hebräisch mit illustriertem Ei",
    ),
    l(
      "Petra khachapuri story step in a right-to-left layout",
      "Chatschapuri-Szene von Petra im RTL-Layout",
    ),
    l("Petra menu highlights", "Speisekarten-Highlights von Petra"),
  ]),
  mobile: createScreenshots("petra", "mobile", [
    l("Petra mobile start screen", "Petra-Startseite mobil"),
    l("Petra story on a phone", "Petra-Story mobil"),
    l("Petra menu on a phone", "Petra-Speisekarte mobil"),
  ]),
};
