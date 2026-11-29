import type { Lang } from "../i18n/routes";

export interface ContactCopy {
  title: string;
  description: string;
  heading: string;
  intro: string;
  emailLabel: string;
  linkedinLabel: string;
  githubLabel: string;
  languages: string;
  cvHeading: string;
  cvText: string;
  cvEnglish: string;
  cvSwedish: string;
  pdf: string;
}

export const contactPage: Record<Lang, ContactCopy> = {
  en: {
    title: "Contact: Kirill Ivanov",
    description:
      "Contact Kirill Ivanov, software developer in Stockholm, by email or LinkedIn. CV available in English and Swedish.",
    heading: "Contact",
    intro:
      "Email is the quickest way to reach me. Tell me in a few lines what you want automated or built, and I will get back to you within two working days.",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    languages:
      "I'm based in Stockholm and work remotely or on site. I work in English, and in Swedish with clients in Sweden. Russian and Ukrainian are my native languages.",
    cvHeading: "CV",
    cvText: "My CV as a PDF:",
    cvEnglish: "English",
    cvSwedish: "Swedish",
    pdf: "PDF",
  },
  sv: {
    title: "Kontakt: Kirill Ivanov",
    description:
      "Kontakta Kirill Ivanov, mjukvaruutvecklare i Stockholm, via mejl eller LinkedIn. CV finns på engelska och svenska.",
    heading: "Kontakt",
    intro:
      "Mejl är snabbast. Beskriv med några rader vad du vill automatisera eller bygga, så hör jag av mig inom två arbetsdagar.",
    emailLabel: "Mejl",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    languages:
      "Jag finns i Stockholm och arbetar på distans eller på plats. Med svenska kunder arbetar jag på svenska, annars på engelska. Ryska och ukrainska är mina modersmål.",
    cvHeading: "CV",
    cvText: "Mitt CV som PDF:",
    cvEnglish: "Engelska",
    cvSwedish: "Svenska",
    pdf: "PDF",
  },
};
