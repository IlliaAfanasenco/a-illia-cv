import { l } from "../../i18n/localize";
import type { Project } from "../../types/content";
import { createScreenshots } from "./media";

export const frameNo9: Project = {
  slug: "frame-no-9",
  name: "FRAME NO. 9",
  status: l("Client project in development", "Kundenprojekt in Entwicklung"),
  context: l(
    "Client project · Creative & video production agency",
    "Kundenprojekt · Kreativ- und Videoproduktionsagentur",
  ),
  summary: l(
    "Premium cinematic platform for a creative agency: social media and strategy, hotels and hospitality, business, weddings and events, drone and aerial, photo and video production.",
    "Cineastische Premium-Plattform für eine Kreativagentur: Social Media und Strategie, Hotels, Business, Hochzeiten und Events, Drohnenaufnahmen, Foto- und Videoproduktion.",
  ),
  objective: l(
    "Present services and commercial offers cinematically and turn attention into project enquiries.",
    "Leistungen und Angebote filmisch präsentieren und Aufmerksamkeit in Projektanfragen verwandeln.",
  ),
  contribution: l(
    "Architecture, design implementation, frontend development, animation, video optimisation, responsive behaviour and client communication.",
    "Architektur, Design-Umsetzung, Frontend, Animation, Videooptimierung, responsives Verhalten und Kundenkommunikation.",
  ),
  highlights: l(
    [
      "Cinematic video hero",
      "Complex scroll animation",
      "Service pages & pricing",
      "Video portfolio",
      "Separate mobile video cuts",
      "Four languages",
    ],
    [
      "Filmischer Video-Hero",
      "Komplexe Scroll-Animation",
      "Leistungsseiten & Preise",
      "Video-Portfolio",
      "Eigene Mobile-Videoschnitte",
      "Vier Sprachen",
    ],
  ),
  languages: l(
    ["German", "English", "Ukrainian", "Greek"],
    ["Deutsch", "Englisch", "Ukrainisch", "Griechisch"],
  ),
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "GSAP",
    "Lenis",
    "Resend API",
  ],
  challenge: l(
    "A video agency has to feel like film on the web, while heavy footage still loads quickly and works on a phone.",
    "Eine Videoagentur muss sich im Web wie Film anfühlen, während schweres Material trotzdem schnell lädt und auf dem Smartphone funktioniert.",
  ),
  solutions: [
    {
      title: l("Footage prepared per device", "Material je Gerät aufbereitet"),
      text: l(
        "Separate 1080p desktop and vertical mobile loops with posters, encoded without audio. Portfolio videos are requested only after a visitor opens them.",
        "Getrennte 1080p-Desktop- und vertikale Mobile-Loops mit Postern, ohne Tonspur. Portfolio-Videos laden erst, wenn sie geöffnet werden.",
      ),
    },
    {
      title: l("Motion with limits", "Bewegung mit Grenzen"),
      text: l(
        "The scroll flight and the cursor-following drone run only with a precise pointer on desktop, and everything respects reduced motion.",
        "Scroll-Flug und mauszeigerfolgende Drohne laufen nur mit präzisem Zeiger am Desktop; alles respektiert reduzierte Bewegung.",
      ),
    },
    {
      title: l("Four typed languages", "Vier typisierte Sprachen"),
      text: l(
        "All interface text lives in typed message files, so a missing translation is caught by the compiler.",
        "Alle Oberflächentexte liegen in typisierten Dateien, fehlende Übersetzungen meldet der Compiler.",
      ),
    },
    {
      title: l("An honest contact flow", "Ehrlicher Kontaktprozess"),
      text: l(
        "Shared validation, spam protection and rate limiting. The form reports success only after the mail provider has accepted the message.",
        "Gemeinsame Validierung, Spamschutz und Rate Limiting. Erfolg wird erst gemeldet, wenn der Mail-Dienst die Nachricht angenommen hat.",
      ),
    },
  ],
  liveUrl: "https://videoagency-e9v5.onrender.com/de",
  logo: { src: "/images/projects/frame-no-9/logo.png", width: 400, height: 346 },
  video: "/videos/frame-no-9-loop.mp4",
  desktop: createScreenshots("frame-no-9", "desktop", [
    l(
      "FRAME NO. 9 hero with aerial footage of an event at night",
      "FRAME NO. 9-Hero mit Luftaufnahme eines Events bei Nacht",
    ),
    l("FRAME NO. 9 service overview", "Leistungsübersicht von FRAME NO. 9"),
    l("FRAME NO. 9 drone and production services", "Drohnen- und Produktionsleistungen"),
  ]),
  mobile: createScreenshots("frame-no-9", "mobile", [
    l("FRAME NO. 9 mobile hero", "FRAME NO. 9-Hero auf dem Smartphone"),
    l("FRAME NO. 9 services on a phone", "Leistungen von FRAME NO. 9 mobil"),
    l("FRAME NO. 9 service list on a phone", "Leistungsliste auf dem Smartphone"),
  ]),
};
