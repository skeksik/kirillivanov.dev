import type { Lang } from "./routes";

export interface UiStrings {
  siteTitle: string;
  role: string;
  skipLink: string;
  navLabel: string;
  nav: { work: string; ai: string; contact: string };
  languageSwitchLabel: string;
  themeToggleLabel: string;
  footer: {
    location: string;
    source: string;
  };
}

export const ui: Record<Lang, UiStrings> = {
  en: {
    siteTitle: "Kirill Ivanov",
    role: "AI integration and automation",
    skipLink: "Skip to content",
    navLabel: "Main",
    nav: { work: "Work", ai: "How I work with AI", contact: "Contact" },
    languageSwitchLabel: "Läs på svenska",
    themeToggleLabel: "Dark theme",
    footer: {
      location: "Software developer in Stockholm, Sweden",
      source: "Source code for this site",
    },
  },
  sv: {
    siteTitle: "Kirill Ivanov",
    role: "AI-integration och automatisering",
    skipLink: "Hoppa till innehållet",
    navLabel: "Huvudmeny",
    nav: { work: "Projekt", ai: "Så jobbar jag med AI", contact: "Kontakt" },
    languageSwitchLabel: "Read in English",
    themeToggleLabel: "Mörkt tema",
    footer: {
      location: "Mjukvaruutvecklare i Stockholm",
      source: "Källkoden till den här sidan",
    },
  },
};
