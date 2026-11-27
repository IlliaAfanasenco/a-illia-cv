import { l } from "../i18n/localize";
import type { VisionChapter } from "../types/content";

export const visionImages = {
  cover: {
    src: "/images/vision/robot.webp",
    width: 3370,
    height: 1356,
    alt: l(
      "A humanoid robot in a dimly lit living space",
      "Ein humanoider Roboter in einem schwach beleuchteten Wohnraum",
    ),
  },
  intelligence: {
    src: "/images/vision/ai-hand.webp",
    width: 1310,
    height: 1196,
    alt: l(
      "A hand dissolving into particles of violet light",
      "Eine Hand, die sich in violette Lichtpartikel auflöst",
    ),
  },
};

export const intelligence: VisionChapter = {
  numeral: "I.",
  title: l("Artificial intelligence and robotics", "Künstliche Intelligenz und Robotik"),
  paragraphs: l(
    [
      "I believe AI is only one stage of a much larger technological transformation. The next major chapter will involve robotics, intelligent machines and automation integrated into everyday life.",
      "I believe household robots could become a familiar part of daily life within the next decade. I want to participate in this transformation rather than simply observe it.",
      "Tomorrow's developers will not only build websites and applications, but increasingly develop software for physical devices, robots and intelligent systems.",
    ],
    [
      "Ich glaube, KI ist nur eine Etappe eines viel größeren technologischen Wandels. Das nächste große Kapitel sind Robotik, intelligente Maschinen und Automatisierung im Alltag.",
      "Ich glaube, Haushaltsroboter könnten innerhalb des nächsten Jahrzehnts zum Alltag gehören. Diesen Wandel möchte ich mitgestalten, nicht nur beobachten.",
      "Entwickler von morgen bauen nicht nur Websites und Apps, sondern zunehmend Software für physische Geräte, Roboter und intelligente Systeme.",
    ],
  ),
  quote: null,
};

export const nextDecade: VisionChapter = {
  numeral: "II.",
  title: l("My next decade", "Mein nächstes Jahrzehnt"),
  paragraphs: l(
    [
      "Born in 1997, I will be only 40 in 2037. By that time, I plan to communicate fluently in German, English and Italian, and to have significantly deeper technical knowledge and more entrepreneurial and life experience.",
      "I see the following decades as a period of professional productivity and development. Technical expertise combined with accumulated life experience will become one of my greatest strengths.",
    ],
    [
      "Geboren 1997, werde ich 2037 erst 40 sein. Bis dahin möchte ich fließend Deutsch, Englisch und Italienisch sprechen und deutlich mehr technisches Wissen sowie unternehmerische und Lebenserfahrung gesammelt haben.",
      "Die folgenden Jahrzehnte sehe ich als Zeit beruflicher Produktivität und Entwicklung. Technisches Können, verbunden mit gesammelter Lebenserfahrung, wird eine meiner größten Stärken.",
    ],
  ),
  quote: l(
    "I am building a foundation for decades, not chasing short-term success.",
    "Ich baue ein Fundament für Jahrzehnte und jage keinem schnellen Erfolg nach.",
  ),
};

export const futureOfWork: VisionChapter = {
  numeral: "III.",
  title: l("The future of work", "Die Zukunft der Arbeit"),
  paragraphs: l(
    [
      "I believe the labour market will gradually shift toward payment for results, project-based work and flexible teams.",
      "The ability to understand problems independently, organise resources and deliver solutions will become increasingly valuable. This is my perspective, not a rejection of traditional employment.",
    ],
    [
      "Ich glaube, der Arbeitsmarkt wird sich schrittweise in Richtung ergebnisbezogener Vergütung, Projektarbeit und flexibler Teams verschieben.",
      "Probleme selbstständig zu verstehen, Ressourcen zu organisieren und Lösungen zu liefern, wird immer wertvoller. Das ist meine Sicht, keine Absage an klassische Anstellungen.",
    ],
  ),
  quote: l(
    "Deliver value. Take responsibility. Move forward.",
    "Wert liefern. Verantwortung übernehmen. Weitergehen.",
  ),
};

export const developerOfTomorrow: VisionChapter = {
  numeral: "IV.",
  title: l("The developer of tomorrow", "Der Entwickler von morgen"),
  paragraphs: l(
    [
      "Future developers must be more than people who write code. They should understand technology, business and people, communicate effectively, make decisions and take responsibility. They must be able to work independently, be part of a team, assemble their own team and lead it when necessary.",
    ],
    [
      "Entwickler der Zukunft müssen mehr sein als Menschen, die Code schreiben. Sie sollten Technologie, Business und Menschen verstehen, gut kommunizieren, entscheiden und Verantwortung tragen. Sie arbeiten selbstständig, sind Teil eines Teams, stellen ein eigenes zusammen und führen es, wenn nötig.",
    ],
  ),
  quote: null,
};

export const roles = l(
  ["Developer", "Entrepreneur", "Collaborator", "Team Leader", "Problem Solver"],
  ["Entwickler", "Unternehmer", "Teamplayer", "Teamleiter", "Problemlöser"],
);

export const principles = [
  { value: l("Results", "Ergebnisse"), over: l("titles", "Titeln") },
  { value: l("Responsibility", "Verantwortung"), over: l("excuses", "Ausreden") },
  { value: l("Learning", "Lernen"), over: l("complacency", "Selbstzufriedenheit") },
  { value: l("Solutions", "Lösungen"), over: l("limitations", "Grenzen") },
  {
    value: l("Long-term thinking", "Weitblick"),
    over: l("short-term comfort", "Bequemlichkeit"),
  },
];
