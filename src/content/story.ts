import { l } from "../i18n/localize";
import type { Media, Position, StoryChapter } from "../types/content";

const image = (file: string, en: string, de: string): Media => ({
  src: `/images/story/${file}.webp`,
  width: 1586,
  height: 880,
  alt: l(en, de),
});

export const storyChapters: StoryChapter[] = [
  {
    id: "2014",
    period: "2014",
    title: l("The first business at 17", "Das erste Unternehmen mit 17"),
    body: l(
      "Started my first agricultural business at 17 with approximately $10,000 in borrowed capital. My strawberry production calculations assumed 300 grams per plant, but reality delivered approximately 15 grams.",
      "Mit 17 gründete ich mein erstes Agrarunternehmen mit rund 10.000 $ geliehenem Kapital. Meine Erdbeer-Kalkulation ging von 300 Gramm je Pflanze aus, die Realität lieferte etwa 15 Gramm.",
    ),
    lesson: l(
      "This taught me the difference between theoretical planning and practical execution.",
      "Das lehrte mich den Unterschied zwischen theoretischer Planung und praktischer Umsetzung.",
    ),
    tags: l(
      ["Borrowed capital", "First failure", "First lesson"],
      ["Fremdkapital", "Erster Rückschlag", "Erste Lektion"],
    ),
    image: image(
      "chapter-01",
      "A strawberry field under a dark evening sky",
      "Ein Erdbeerfeld unter dunklem Abendhimmel",
    ),
  },
  {
    id: "2014-2021",
    period: "2014–2021",
    title: l("Fail. Rethink. Start again.", "Scheitern. Neu denken. Neu starten."),
    body: l(
      "Built agricultural businesses, experienced failures, abandoned unsuccessful approaches and started again several times. Studied agricultural enterprise management, economics and plant protection. Eventually achieved strong economic results.",
      "Ich baute Agrarbetriebe auf, erlebte Rückschläge, verwarf erfolglose Ansätze und begann mehrmals neu. Studium: Management landwirtschaftlicher Betriebe, Wirtschaft und Pflanzenschutz. Am Ende standen starke wirtschaftliche Ergebnisse.",
    ),
    lesson: l(
      "Developed experience in financial planning, economics, production management, risk management, operational optimization and independent decision-making.",
      "Erfahrung in Finanzplanung, Wirtschaft, Produktionssteuerung, Risikomanagement, Prozessoptimierung und eigenständigen Entscheidungen.",
    ),
    tags: l(
      ["Financial planning", "Risk management", "Production", "Economics"],
      ["Finanzplanung", "Risikomanagement", "Produktion", "Wirtschaft"],
    ),
    image: image(
      "chapter-02",
      "A greenhouse at night lit by a single lamp",
      "Ein Gewächshaus bei Nacht, von einer Lampe beleuchtet",
    ),
  },
  {
    id: "2021",
    period: "2021",
    title: l("Agriculture meets technology", "Landwirtschaft trifft Technologie"),
    body: l(
      "Combined traditional agriculture with hydroponics, Arduino, automation and programming. Optimized production processes through technology and achieved strong economic results.",
      "Ich verband klassische Landwirtschaft mit Hydroponik, Arduino, Automatisierung und Programmierung. Technologie optimierte die Produktion und brachte starke wirtschaftliche Ergebnisse.",
    ),
    lesson: l(
      "Technology became a method of solving complex business problems.",
      "Technologie wurde zur Methode, komplexe unternehmerische Probleme zu lösen.",
    ),
    tags: l(
      ["Hydroponics", "Arduino", "Automation", "Programming"],
      ["Hydroponik", "Arduino", "Automatisierung", "Programmierung"],
    ),
    image: image(
      "chapter-03",
      "An Arduino board next to hydroponically grown lettuce",
      "Ein Arduino-Board neben hydroponisch angebautem Salat",
    ),
    disciplinesAfter: true,
  },
  {
    id: "2022-03-11",
    period: "11.03.2022",
    title: l("Reinvention in Germany", "Neuanfang in Deutschland"),
    body: l(
      "Arrived in Germany following the outbreak of war in Ukraine. Rebuilt my life without an established professional network or fluent German.",
      "Nach Beginn des Krieges in der Ukraine kam ich nach Deutschland. Ich baute mein Leben neu auf, ohne berufliches Netzwerk und ohne fließendes Deutsch.",
    ),
    lesson: l(
      "Starting over in a new country is also a skill that can be learned.",
      "In einem neuen Land neu anzufangen ist ebenfalls eine Fähigkeit, die man lernen kann.",
    ),
    tags: l(
      ["Resilience", "Adaptability", "New language"],
      ["Resilienz", "Anpassungsfähigkeit", "Neue Sprache"],
    ),
    image: image(
      "chapter-04",
      "A wooden jetty on a calm lake with mountains behind it",
      "Ein Holzsteg an einem ruhigen See vor Bergen",
    ),
  },
  {
    id: "2022-2026",
    period: "2022–2026",
    title: l("A new professional path", "Ein neuer beruflicher Weg"),
    body: l(
      "From dishwasher to senior bartender: every role was a step in learning the language, the working culture and how to carry responsibility for a team and its guests.",
      "Vom Spüler zum Chef-Barkeeper: Jede Station half mir, Sprache und Arbeitskultur zu lernen und Verantwortung für Team und Gäste zu tragen.",
    ),
    lesson: l(
      "Hospitality taught me that understanding people is as important as understanding systems.",
      "Die Gastronomie lehrte mich: Menschen zu verstehen ist so wichtig wie Systeme zu verstehen.",
    ),
    tags: l(
      ["Discipline", "Communication", "Teamwork", "Leadership", "Responsibility"],
      ["Disziplin", "Kommunikation", "Teamarbeit", "Führung", "Verantwortung"],
    ),
    image: null,
  },
  {
    id: "2026",
    period: "2026",
    title: l("Digital products & Pixardia", "Digitale Produkte & Pixardia"),
    body: l(
      "Transitioning into professional software development and building Pixardia with my team. Working on real client projects and my own digital products, combining entrepreneurship, economics, communication, programming, artificial intelligence and design.",
      "Der Wechsel in die professionelle Softwareentwicklung: Mit meinem Team baue ich Pixardia auf, arbeite an echten Kundenprojekten und eigenen digitalen Produkten und verbinde Unternehmertum, Wirtschaft, Kommunikation, Programmierung, KI und Design.",
    ),
    lesson: l(
      "Every previous chapter now works together.",
      "Alle bisherigen Kapitel greifen jetzt ineinander.",
    ),
    tags: l(
      ["Software development", "Pixardia", "AI", "Design"],
      ["Softwareentwicklung", "Pixardia", "KI", "Design"],
    ),
    image: image(
      "chapter-05",
      "A desk lamp next to a monitor showing source code",
      "Eine Schreibtischlampe neben einem Monitor mit Quellcode",
    ),
  },
];

/** Positions held in Germany, in order. A `period` of null is not displayed. */
export const positions: Position[] = [
  {
    role: l("Dishwasher & kitchen assistant", "Spülkraft & Küchenhilfe"),
    employer: "Heinzler am See",
    period: "06/2022 – 05/2023",
  },
  {
    role: l("Postal delivery employee", "Postzusteller"),
    employer: "Deutsche Post / DHL",
    period: "06/2023 – 01/2024",
  },
  {
    role: l("Bar assistant", "Barhilfe"),
    employer: "Häfele by Sommerfeld",
    period: "03/2024 – 08/2024",
  },
  {
    role: l("Bartender", "Barkeeper"),
    employer: "Häfele by Sommerfeld",
    period: null,
  },
  {
    role: l("Senior bartender", "Chef-Barkeeper"),
    employer: "Häfele by Sommerfeld",
    period: "09/2024 – 09/2026",
  },
];

export const disciplines = l(
  ["Agriculture", "Economics", "Engineering", "Software"],
  ["Agrar", "Wirtschaft", "Technik", "Software"],
);

export const storyQuote = l(
  "My previous careers were not detours. They were preparation.",
  "Meine früheren Berufe waren keine Umwege. Sie waren Vorbereitung.",
);

/** Compact timeline shown in the vision section. */
export const decadeTimeline = [
  { year: "2014", label: l("Entrepreneur", "Unternehmer") },
  { year: "2021", label: l("Agriculture meets technology", "Agrar trifft Technologie") },
  { year: "2022", label: l("Reinvention", "Neuanfang") },
  { year: "2026", label: l("Digital products", "Digitale Produkte") },
  {
    year: "2037",
    label: l("Engineering & emerging technologies", "Engineering & neue Technologien"),
  },
];
