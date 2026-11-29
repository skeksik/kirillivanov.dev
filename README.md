# kirillivanov.dev

> My portfolio site: what I do (AI integration and automation for small businesses), my work, how I work with AI,
> and how to reach me. In English and Swedish.
> [kirillivanov.dev](https://kirillivanov.dev) · [Svenska](https://kirillivanov.dev/sv/)

![Home page](docs/media/home.png)

## The problem
I'm starting out as a freelance developer. Clients from Upwork proposals, LinkedIn and Swedish outreach need one
place that answers their questions quickly: what does he do, has he built anything real, can I trust how he uses AI,
and how do I reach him. Swedish small businesses are a target market, so the site also has to work in Swedish. It
also has to be quick and accessible, because a slow or broken portfolio site counts against a web developer.

## The solution
- **Home:** the positioning in one screen, three concrete things I can help with, and a short background.
- **Work:** case-study cards with source links, plus "coming soon" slots for the demo projects in progress.
- **How I work with AI:** the process the AI coding agent works inside (spec, small reviewed steps, tests and CI,
  security checklist, staging, handover) and the rules for client code and data.
- **Contact:** email, LinkedIn, GitHub and CV downloads.
- Every page in English and Swedish, with a language switch that keeps you on the same page.

## Results
- Lighthouse 100 in performance, accessibility, best practices and SEO on all pages, mobile and desktop
  (Lighthouse 13.6, local production build). Mobile LCP 0.6 s, CLS 0.
- No JavaScript shipped to the browser. Pages weigh a few KB of HTML and CSS plus one optimised photo
  (AVIF/WebP, 5–50 KB depending on screen size).
- No cookies, no analytics, so no cookie banner.

## Architecture
```mermaid
flowchart LR
  copy["src/copy/*.ts<br/>EN + SV text"] --> views["src/views/*.astro<br/>one view per page"]
  routes["src/i18n/routes.ts<br/>URL table"] --> views
  views --> pages["src/pages/ and src/pages/sv/<br/>one-line wrappers"]
  pages --> build["astro build<br/>+ check-dist.mjs"]
  build --> pagesHost["GitHub Pages<br/>kirillivanov.dev"]
```
Astro renders everything to static HTML at build time ([ADR 0001](docs/decisions/0001-static-site-with-astro.md)).
Each page's text sits in one typed object with an English and a Swedish half, so TypeScript catches a missing
translation, and all URLs come from one table that drives the navigation, the language switch and the `hreflang`
links ([ADR 0003](docs/decisions/0003-i18n-routes-and-copy.md)). A push to `main` runs the tests and the build in
GitHub Actions and deploys to GitHub Pages on the custom domain
([ADR 0002](docs/decisions/0002-github-pages-via-actions.md)).

## How it was built
- Spec with acceptance criteria ([docs/SPEC.md](docs/SPEC.md)) → small reviewed steps → tests and CI → deploy.
- Built with Claude Code as the coding agent. I reviewed every change and checked the result in a browser at
  desktop and phone sizes, in light and dark mode.
- Checks that run on every change:
  - Prettier formatting and `astro check` type checking.
  - Vitest: every route has a page in both languages, both languages have the same copy structure, and no emoji
    anywhere in the source.
  - A post-build script (`scripts/check-dist.mjs`) that fails the build if a page lacks a language, title,
    description or a single `h1`, links to a file that doesn't exist, or contains emoji.
  - Gitleaks secret scan and dependency review from my project template.
- Security on a static host: GitHub Pages can't send headers, so the Content Security Policy is a meta tag that
  Astro generates with a hash for every inline style. HTTPS is enforced, and `.dev` is HSTS-preloaded.
- What I'd do next: a case-study page per project as P1–P3 ship, and Lighthouse in CI.

## Run it locally
Requires Node 22.23+ and pnpm.
```bash
pnpm install
pnpm dev        # http://localhost:4321
```

## Tests
```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

## License
Code: MIT, see `LICENSE`. The text, photo and CVs are mine and not covered by the licence.
