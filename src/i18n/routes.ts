export const languages = ["en", "sv"] as const;
export type Lang = (typeof languages)[number];

export const defaultLang: Lang = "en";

export const languageNames: Record<Lang, string> = {
  en: "English",
  sv: "Svenska",
};

// Every page exists in both languages. The paths are the public URLs, so changing one breaks links.
export const routes = {
  home: { en: "/", sv: "/sv/" },
  work: { en: "/work/", sv: "/sv/projekt/" },
  ai: { en: "/ai/", sv: "/sv/ai/" },
  contact: { en: "/contact/", sv: "/sv/kontakt/" },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof routes;

export function pathFor(page: PageKey, lang: Lang): string {
  return routes[page][lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "sv" : "en";
}
