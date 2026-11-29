import type { Lang } from "../i18n/routes";

export interface Project {
  name: string;
  summary: string;
  points: string[];
  tags: string[];
  status?: string;
  repo?: string;
}

export interface WorkCopy {
  title: string;
  description: string;
  heading: string;
  intro: string;
  projectsHeading: string;
  projects: Project[];
  sourceLink: string;
  comingHeading: string;
  comingIntro: string;
  coming: Project[];
  comingBadge: string;
  tagsLabel: string;
}

const tags = {
  current: ["Rust", "tokio", "UniFFI", "C#", "WinUI 3", "Swift"],
  sheet: ["C#", ".NET 10", "WinUI 3", "OpenXML", "MSTest"],
  docs: ["Next.js", "TypeScript", "Postgres", "pgvector", "Claude API", "Ollama"],
  auto: ["n8n", "TypeScript", "Docker", "HubSpot"],
  mcp: ["TypeScript", "MCP", "SCB API", "npm"],
};

const repos = {
  current: "https://github.com/skeksik/current-rs",
  sheet: "https://github.com/skeksik/spreadsheet-editor-windows",
};

export const work: Record<Lang, WorkCopy> = {
  en: {
    title: "Work: Kirill Ivanov",
    description:
      "Projects by Kirill Ivanov: a native media client with a Rust core, a Windows spreadsheet editor, and upcoming AI demos for small businesses.",
    heading: "Work",
    intro:
      "Self-initiated projects. The source code is on GitHub, together with the specs, decision records and tests behind it.",
    projectsHeading: "Projects",
    projects: [
      {
        name: "Current: a native media client",
        summary:
          "A client for self-hosted Jellyfin and Seerr media servers. One shared Rust core holds the logic, and each platform gets its own native UI on top, starting with WinUI 3 on Windows.",
        points: [
          "The core is bridged to C# and Swift with UniFFI, so the UIs only render state and send actions back.",
          "Server setup, sign-in and switching between home and remote addresses all live in the core.",
          "Designed through more than 25 architecture decision records, with tests and CI on every change.",
        ],
        tags: tags.current,
        status: "In development, 2026",
        repo: repos.current,
      },
      {
        name: "Spreadsheet Editor for Windows",
        summary:
          "Edit a spreadsheet as a form. Each row of a table becomes a card and each column a field on it, with pictures placed inside cells. Opens and saves .xlsx and .csv files.",
        points: [
          "A native Windows 11 app on WinUI 3 and .NET 10, for x64 and ARM64.",
          "Unit tests for the core logic and CI on every change. Localized in English and Russian.",
          "The fourth version of the idea, after earlier ones in Python (PyQt6) and C++.",
        ],
        tags: tags.sheet,
        status: "2026",
        repo: repos.sheet,
      },
    ],
    sourceLink: "Source code on GitHub",
    comingHeading: "Coming soon",
    comingIntro:
      "Demo projects built around made-up but realistic small-business clients. They are self-initiated demos, not client work.",
    comingBadge: "Coming soon",
    tagsLabel: "Built with",
    coming: [
      {
        name: "Docs Assistant",
        summary:
          "A chatbot that answers questions from a company's own documents and cites its sources. It comes with an admin panel and a website widget, and runs on the Claude API or on a local model.",
        points: [],
        tags: tags.docs,
      },
      {
        name: "Automation pack for a small business",
        summary:
          "Three automated workflows: website leads into a CRM, inbox triage, and a weekly report. Self-hosted n8n with a custom step written in TypeScript.",
        points: [],
        tags: tags.auto,
      },
      {
        name: "MCP server for Swedish public data",
        summary:
          "An open-source MCP server that lets Claude and ChatGPT query Swedish public data, such as statistics from SCB.",
        points: [],
        tags: tags.mcp,
      },
    ],
  },
  sv: {
    title: "Projekt: Kirill Ivanov",
    description:
      "Projekt av Kirill Ivanov: en native mediaklient med Rust-kärna, en kalkylbladsredigerare för Windows och kommande AI-demos för småföretag.",
    heading: "Projekt",
    intro:
      "Egna projekt. Källkoden finns på GitHub, tillsammans med specifikationerna, beslutsdokumenten och testerna bakom den.",
    projectsHeading: "Projekt",
    projects: [
      {
        name: "Current: en native mediaklient",
        summary:
          "En klient för egna Jellyfin- och Seerr-mediaservrar. En gemensam kärna i Rust innehåller logiken och varje plattform får sitt eget native gränssnitt ovanpå, med början i WinUI 3 på Windows.",
        points: [
          "Kärnan kopplas till C# och Swift med UniFFI, så gränssnitten bara visar tillstånd och skickar tillbaka användarens handlingar.",
          "Serverinställning, inloggning och byte mellan hemma- och fjärradresser ligger i kärnan.",
          "Utformad genom fler än 25 arkitekturbeslut (ADR), med tester och CI vid varje ändring.",
        ],
        tags: tags.current,
        status: "Under utveckling, 2026",
        repo: repos.current,
      },
      {
        name: "Spreadsheet Editor för Windows",
        summary:
          "Redigera ett kalkylblad som ett formulär. Varje rad i en tabell blir ett kort och varje kolumn ett fält på kortet, med bilder placerade i cellerna. Öppnar och sparar .xlsx- och .csv-filer.",
        points: [
          "En native Windows 11-app i WinUI 3 och .NET 10, för x64 och ARM64.",
          "Enhetstester för kärnlogiken och CI vid varje ändring. Översatt till engelska och ryska.",
          "Den fjärde versionen av idén, efter tidigare versioner i Python (PyQt6) och C++.",
        ],
        tags: tags.sheet,
        status: "2026",
        repo: repos.sheet,
      },
    ],
    sourceLink: "Källkod på GitHub",
    comingHeading: "Kommer snart",
    comingIntro:
      "Demoprojekt byggda kring påhittade men realistiska småföretag. De är egna demos, inte kunduppdrag.",
    comingBadge: "Kommer snart",
    tagsLabel: "Byggd med",
    coming: [
      {
        name: "Docs Assistant",
        summary:
          "En chattbot som svarar på frågor utifrån ett företags egna dokument och anger källorna. Den har en adminpanel och en widget för webbplatsen, och körs med Claude API eller en lokal modell.",
        points: [],
        tags: tags.docs,
      },
      {
        name: "Automatiseringspaket för ett småföretag",
        summary:
          "Tre automatiserade arbetsflöden: leads från webbplatsen in i ett CRM, sortering av inkorgen och en veckorapport. Egen n8n-server med ett eget steg skrivet i TypeScript.",
        points: [],
        tags: tags.auto,
      },
      {
        name: "MCP-server för svensk öppen data",
        summary:
          "En MCP-server med öppen källkod som låter Claude och ChatGPT hämta svensk offentlig data, till exempel statistik från SCB.",
        points: [],
        tags: tags.mcp,
      },
    ],
  },
};
