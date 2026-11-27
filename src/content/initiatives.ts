import { l } from "../i18n/localize";
import type { Initiative } from "../types/content";

export const hospitality = {
  title: l(
    "International hospitality ecosystem in Albania",
    "Internationales Hospitality-Ökosystem in Albanien",
  ),
  stage: l("Future plan · Preliminary agreement", "Zukunftsplan · Vorläufige Absprache"),
  body: l(
    "Preliminary agreement with Miami-based business owners who develop hospitality businesses in Albania. Together with my team, we plan to build an integrated digital platform covering hotel, restaurant, beach club, rooftop bar and construction. More than a website: a platform connecting customer experience, marketing and business operations.",
    "Vorläufige Absprache mit Unternehmern aus Miami, die in Albanien Hospitality-Betriebe entwickeln. Mit meinem Team planen wir eine integrierte digitale Plattform für Hotel, Restaurant, Beachclub, Rooftop-Bar und Bausparte. Mehr als eine Website: eine Plattform, die Gästeerlebnis, Marketing und Betrieb verbindet.",
  ),
  highlight: l(
    "Our objective is to deliver the project from A to Z and evaluate its performance throughout an entire summer season.",
    "Unser Ziel: das Projekt von A bis Z umsetzen und seine Wirkung über eine ganze Sommersaison auswerten.",
  ),
  functionality: l(
    [
      "Reservations",
      "Digital menus",
      "Events",
      "Customer communication",
      "Centralized administration",
      "Marketing analytics",
      "Operational tools",
    ],
    [
      "Reservierungen",
      "Digitale Speisekarten",
      "Events",
      "Gästekommunikation",
      "Zentrale Verwaltung",
      "Marketing-Analytics",
      "Betriebs-Tools",
    ],
  ),
  businesses: l(
    ["Hotel", "Restaurant", "Beach club", "Rooftop bar", "Construction"],
    ["Hotel", "Restaurant", "Beachclub", "Rooftop-Bar", "Bau"],
  ),
  lifecycle: l(
    [
      "Business analysis",
      "Strategy",
      "Design",
      "Development",
      "Launch",
      "Ad campaign",
      "Summer season test",
      "Analytics & optimization",
    ],
    [
      "Geschäftsanalyse",
      "Strategie",
      "Design",
      "Entwicklung",
      "Launch",
      "Werbekampagne",
      "Test in der Sommersaison",
      "Analyse & Optimierung",
    ],
  ),
  image: {
    src: "/images/next/hospitality.webp",
    width: 3252,
    height: 1096,
    alt: l(
      "Concept visual of a coastal hotel terrace at dusk",
      "Konzeptbild einer Hotelterrasse an der Küste in der Dämmerung",
    ),
  },
};

export const finance = {
  title: l(
    "Personal Finance SaaS for the German-speaking market",
    "Personal-Finance-SaaS für den deutschsprachigen Raum",
  ),
  stage: l("Future plan · Product concept", "Zukunftsplan · Produktkonzept"),
  body: l(
    "My own application for managing personal finances: income, expenses, monthly budgets, subscriptions, financial goals and analytics. Existing competition does not eliminate business opportunities. Germany has approximately 84 million inhabitants, and a successful business does not need the entire market, only a dedicated audience.",
    "Eine eigene Anwendung für persönliche Finanzen: Einnahmen, Ausgaben, Monatsbudgets, Abonnements, Sparziele und Analysen. Wettbewerb schließt Chancen nicht aus. Deutschland hat rund 84 Millionen Einwohner, und ein erfolgreiches Geschäft braucht nicht den ganzen Markt, sondern ein überzeugtes Publikum.",
  ),
  highlight: l("Proposed subscription: €5/month.", "Geplantes Abo: 5 € pro Monat."),
  functionality: l(
    [
      "Income & expenses",
      "Monthly budgets",
      "Subscriptions",
      "Financial goals",
      "Analytics",
      "Household finances",
      "Forecasts",
    ],
    [
      "Einnahmen & Ausgaben",
      "Monatsbudgets",
      "Abonnements",
      "Sparziele",
      "Analysen",
      "Haushaltsfinanzen",
      "Prognosen",
    ],
  ),
  image: {
    src: "/images/next/finance.webp",
    width: 1580,
    height: 572,
    alt: l(
      "Concept visual of a phone showing a monthly budget",
      "Konzeptbild eines Smartphones mit Monatsbudget",
    ),
  },
  calculator: {
    subscribers: { min: 100, max: 15_000, step: 100, initial: 1000 },
    price: { min: 1, max: 20, step: 0.5, initial: 5 },
    scenarios: [1000, 2000, 5000, 10_000],
  },
};

export const accounting: Initiative & { image: typeof finance.image } = {
  title: l(
    "Accounting SaaS for small and medium-sized businesses",
    "Buchhaltungs-SaaS für kleine und mittlere Unternehmen",
  ),
  stage: l("Future plan · Exploring", "Zukunftsplan · In Prüfung"),
  body: l(
    "Through business contacts I have an opportunity to develop accounting and financial management software for small and medium-sized businesses. Target market: confidential.",
    "Über Geschäftskontakte besteht die Möglichkeit, Software für Buchhaltung und Finanzsteuerung für kleine und mittlere Unternehmen zu entwickeln. Zielmarkt: vertraulich.",
  ),
  highlight: l(
    "Objective: simplify administration and improve financial decision-making.",
    "Ziel: Verwaltung vereinfachen und finanzielle Entscheidungen verbessern.",
  ),
  functionality: l(
    [
      "Financial reporting",
      "Invoices",
      "Expense management",
      "Cash-flow analysis",
      "Document management",
      "Financial automation",
      "Business dashboards",
      "Role-based access",
    ],
    [
      "Finanzberichte",
      "Rechnungen",
      "Ausgabenverwaltung",
      "Cashflow-Analyse",
      "Dokumentenverwaltung",
      "Finanzautomatisierung",
      "Dashboards",
      "Rollenbasierter Zugriff",
    ],
  ),
  image: {
    src: "/images/next/accounting.webp",
    width: 1572,
    height: 572,
    alt: l(
      "Concept visual of an accounting dashboard on a laptop",
      "Konzeptbild eines Buchhaltungs-Dashboards auf einem Laptop",
    ),
  },
};

export const studioGrowth: Initiative & { wordmark: string } = {
  wordmark: "PIXARDIA",
  title: l("Pixardia Growth", "Pixardia Growth"),
  stage: l("Future plan · Ongoing", "Zukunftsplan · Laufend"),
  body: l(
    "Developing my own digital studio: a flexible team, international clients, our own SaaS products and business automation, delivering complete digital products from business analysis to launch and optimization.",
    "Der Ausbau des eigenen Digitalstudios: ein flexibles Team, internationale Kunden, eigene SaaS-Produkte und Prozessautomatisierung, mit kompletten digitalen Produkten von der Analyse bis zum Launch und zur Optimierung.",
  ),
  highlight: l("Future directions of the studio.", "Künftige Richtungen des Studios."),
  functionality: l(
    [
      "Web development",
      "SaaS",
      "Mobile applications",
      "AI integration",
      "Business automation",
      "Interactive experiences",
      "Robotics-related software",
    ],
    [
      "Webentwicklung",
      "SaaS",
      "Mobile Apps",
      "KI-Integration",
      "Automatisierung",
      "Interaktive Erlebnisse",
      "Software für Robotik",
    ],
  ),
};
