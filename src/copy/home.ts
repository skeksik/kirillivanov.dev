import type { Lang } from "../i18n/routes";

export interface HomeCopy {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lead: string;
  photoAlt: string;
  ctaWork: string;
  ctaContact: string;
  servicesHeading: string;
  services: { title: string; text: string }[];
  alsoText: string;
  aboutHeading: string;
  about: string[];
  aboutLink: string;
}

export const home: Record<Lang, HomeCopy> = {
  en: {
    title: "Kirill Ivanov: AI integration and automation for small businesses",
    description:
      "Kirill Ivanov is a software developer in Stockholm who connects AI to the documents, data and tools of small businesses: chatbots, automated workflows and integrations.",
    eyebrow: "Kirill Ivanov, software developer in Stockholm",
    heading: "AI integration and automation for small businesses",
    lead: "I connect language models to your documents, data and tools: chatbots that answer from your own files, workflows that take repetitive admin off your desk, and integrations between the systems you already use. Everything is delivered tested and deployed, in the cloud or on your own hardware so the data never leaves your servers.",
    photoAlt: "Portrait of Kirill Ivanov",
    ctaWork: "See my work",
    ctaContact: "Get in touch",
    servicesHeading: "What I can help with",
    services: [
      {
        title: "Workflow automation",
        text: "Sorting incoming email, moving leads into your CRM, putting together the weekly report. I automate steps like these with n8n or Make, add an AI step where it helps, and write custom code where no-code tools stop.",
      },
      {
        title: "Chatbots over your documents",
        text: "An assistant that answers questions from your manuals, policies or website, shows which document each answer comes from, and says so when it doesn't know. In English, and in Swedish for Swedish businesses.",
      },
      {
        title: "API integrations and MCP servers",
        text: "Connecting one system to another, or giving Claude and ChatGPT safe access to your own data and tools through an MCP server.",
      },
    ],
    alsoText:
      "I also work on mobile apps in Expo and React Native, and on native Windows desktop apps.",
    aboutHeading: "About me",
    about: [
      "I have a BSc in Software Engineering. At Develit, a software consultancy in Stockholm, I worked as a developer on a client's cross-platform app in Expo, React Native and TypeScript, from sign-in flows to the CI/CD pipeline.",
      "I build with AI coding agents, mainly Claude Code, inside a strict process: a written spec, small changes that I review, tests and CI on every change. That lets me deliver quickly without cutting corners.",
      "I work in English, and in Swedish with clients in Sweden. Russian and Ukrainian are my native languages.",
    ],
    aboutLink: "How I work with AI",
  },
  sv: {
    title: "Kirill Ivanov: AI-integration och automatisering för småföretag",
    description:
      "Kirill Ivanov är mjukvaruutvecklare i Stockholm och kopplar ihop AI med småföretags dokument, data och verktyg: chattbottar, automatiserade arbetsflöden och integrationer.",
    eyebrow: "Kirill Ivanov, mjukvaruutvecklare i Stockholm",
    heading: "AI-integration och automatisering för småföretag",
    lead: "Jag kopplar ihop språkmodeller med era dokument, er data och era verktyg: chattbottar som svarar utifrån era egna filer, arbetsflöden som tar bort repetitiv administration och integrationer mellan systemen ni redan använder. Allt levereras testat och driftsatt, i molnet eller på er egen hårdvara så att datan aldrig lämnar era servrar.",
    photoAlt: "Porträtt av Kirill Ivanov",
    ctaWork: "Se mina projekt",
    ctaContact: "Hör av dig",
    servicesHeading: "Det här kan jag hjälpa till med",
    services: [
      {
        title: "Automatisering av arbetsflöden",
        text: "Sortera inkommande mejl, föra in leads i ert CRM, sammanställa veckorapporten. Sådana steg automatiserar jag med n8n eller Make, lägger till ett AI-steg där det gör nytta och skriver egen kod där no-code-verktygen inte räcker.",
      },
      {
        title: "Chattbottar för era dokument",
        text: "En assistent som svarar på frågor utifrån era manualer, policyer eller er webbplats, visar vilket dokument varje svar kommer från och säger till när den inte vet. På svenska eller engelska.",
      },
      {
        title: "API-integrationer och MCP-servrar",
        text: "Jag kopplar ihop ett system med ett annat, eller ger Claude och ChatGPT säker åtkomst till er egen data och era verktyg via en MCP-server.",
      },
    ],
    alsoText:
      "Jag arbetar också med mobilappar i Expo och React Native och med native skrivbordsappar för Windows.",
    aboutHeading: "Om mig",
    about: [
      "Jag har en kandidatexamen i Software Engineering. På Develit, ett mjukvarukonsultbolag i Stockholm, arbetade jag som utvecklare på en kunds plattformsoberoende app i Expo, React Native och TypeScript, från inloggningsflöden till CI/CD-pipelinen.",
      "Jag bygger med AI-kodagenter, främst Claude Code, inom en strikt process: en skriftlig specifikation, små ändringar som jag granskar, tester och CI vid varje ändring. Så kan jag leverera snabbt utan att slarva.",
      "Med svenska kunder arbetar jag på svenska, annars på engelska. Ryska och ukrainska är mina modersmål.",
    ],
    aboutLink: "Så jobbar jag med AI",
  },
};
