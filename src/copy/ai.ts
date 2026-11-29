import type { Lang } from "../i18n/routes";

export interface AiCopy {
  title: string;
  description: string;
  heading: string;
  intro: string[];
  stepsHeading: string;
  steps: { title: string; text: string }[];
  dataHeading: string;
  data: string[];
  closing: string;
  closingLink: string;
}

export const ai: Record<Lang, AiCopy> = {
  en: {
    title: "How I work with AI: Kirill Ivanov",
    description:
      "How Kirill Ivanov uses AI coding agents: a written spec, small reviewed steps, tests and CI on every change, a security checklist, and clear rules for client code and data.",
    heading: "How I work with AI",
    intro: [
      "I build with AI coding agents, mainly Claude Code. They let me build much faster than I could alone. But speed without control is how bugs and security holes end up in production, so the agent works inside a fixed process and I review everything it produces.",
    ],
    stepsHeading: "The process",
    steps: [
      {
        title: "A written spec",
        text: "Before any code, we agree in writing on what will be built and how we will know it works: acceptance criteria you can check yourself.",
      },
      {
        title: "Small, reviewed steps",
        text: "The agent builds one small slice at a time. I read every change before it is merged, and decisions someone could reasonably question get a short written record.",
      },
      {
        title: "Tests and CI on every change",
        text: "Automated tests cover the acceptance criteria and the main ways things can fail. Every change runs linting, type checks, the tests and a scan for leaked secrets.",
      },
      {
        title: "Security checklist",
        text: "Before each milestone I go through a checklist: secrets, access control, input handling, and for AI features also prompt injection, cost limits and what data is sent to the model provider.",
      },
      {
        title: "Staging demo",
        text: "You try the result in a staging environment before it goes live.",
      },
      {
        title: "Handover",
        text: "You get the source code and documentation on how to run, change and monitor it.",
      },
    ],
    dataHeading: "Your code and data",
    data: [
      "Client code is never sent to AI tools that train on it.",
      "If your NDA or policy rules out AI tools, I work without them.",
      "When data must not leave your premises, AI features can run on a local model on your own hardware.",
      "If you ask how AI was used in your project, you get a straight answer.",
    ],
    closing: "Have a project in mind?",
    closingLink: "Get in touch",
  },
  sv: {
    title: "Så jobbar jag med AI: Kirill Ivanov",
    description:
      "Så använder Kirill Ivanov AI-kodagenter: skriftlig specifikation, små granskade steg, tester och CI vid varje ändring, en säkerhetschecklista och tydliga regler för kundens kod och data.",
    heading: "Så jobbar jag med AI",
    intro: [
      "Jag bygger med AI-kodagenter, främst Claude Code. Med dem bygger jag mycket snabbare än jag skulle göra ensam. Men fart utan kontroll är precis hur buggar och säkerhetshål hamnar i produktion, så agenten arbetar inom en fast process och jag granskar allt den tar fram.",
    ],
    stepsHeading: "Processen",
    steps: [
      {
        title: "En skriftlig specifikation",
        text: "Innan någon kod skrivs kommer vi skriftligt överens om vad som ska byggas och hur vi vet att det fungerar: acceptanskriterier som du kan kontrollera själv.",
      },
      {
        title: "Små, granskade steg",
        text: "Agenten bygger en liten del i taget. Jag läser varje ändring innan den slås ihop, och beslut som någon rimligen kan ifrågasätta dokumenteras kort.",
      },
      {
        title: "Tester och CI vid varje ändring",
        text: "Automatiska tester täcker acceptanskriterierna och de vanligaste sätten saker kan gå fel på. Varje ändring körs genom lintning, typkontroll, testerna och en sökning efter läckta hemligheter.",
      },
      {
        title: "Säkerhetschecklista",
        text: "Före varje delmål går jag igenom en checklista: hemligheter, behörigheter, hantering av indata och för AI-funktioner även promptinjektion, kostnadsgränser och vilken data som skickas till modellleverantören.",
      },
      {
        title: "Demo i testmiljö",
        text: "Du provar resultatet i en testmiljö innan det går live.",
      },
      {
        title: "Överlämning",
        text: "Du får källkoden och dokumentation om hur man kör, ändrar och övervakar den.",
      },
    ],
    dataHeading: "Din kod och din data",
    data: [
      "Kundens kod skickas aldrig till AI-verktyg som tränar på den.",
      "Om ert NDA eller era policyer utesluter AI-verktyg arbetar jag utan dem.",
      "När data inte får lämna era lokaler kan AI-funktionerna köras på en lokal modell på er egen hårdvara.",
      "Frågar du hur AI användes i ditt projekt får du ett rakt svar.",
    ],
    closing: "Har du ett projekt i tankarna?",
    closingLink: "Hör av dig",
  },
};
