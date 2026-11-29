# Spec

## Client scenario
Kirill is the client. He is moving into freelance work as an AI integration and automation developer for small
businesses (see `Freelance/docs/03-positioning.md`). Clients on Upwork, LinkedIn and Swedish direct outreach will
click through to `kirillivanov.dev`. The site has to say in one screen what he does, show proof, explain how he works
with AI, and make contact easy, in English first and Swedish second.

## Goals
- Positioning on the home page: AI integration and automation for small businesses.
- A Work page with case-study cards: current-rs and spreadsheet-editor-windows now, slots for P1–P3.
- A "How I work with AI" page with the trust statement.
- Contact: email, LinkedIn, GitHub, CV downloads (EN and SV).
- Every page in English and Swedish.
- Fast and accessible: Lighthouse 95+ in every category.

## Non-goals
- Contact form: the site is static and email is enough for now. Revisit if inbound volume needs it.
- Blog, analytics, cookie banner. No tracking means no banner.
- Detail pages per case study: cards link to the GitHub READMEs until P1 ships.
- Russian or Ukrainian versions.

## Users and flows
1. Prospective client from a proposal → home → Work → a project's GitHub → Contact → email.
2. Swedish SMB from outreach → `/sv/` → Så jobbar jag med AI → Kontakt.
3. Recruiter or agency → Contact → CV PDF.

## Acceptance criteria
- [x] AC1: Home, Work, How I work with AI and Contact exist in English (root) and Swedish (`/sv/`), and each page
  links to its counterpart in the other language. (test: `tests/routes.test.ts`; `hreflang` links in `Base.astro`)
- [x] AC2: Both languages have the same copy structure and no empty strings. (test: `tests/copy.test.ts`)
- [x] AC3: No emoji anywhere in the source or the built pages. (tests: `tests/copy.test.ts`, `scripts/check-dist.mjs`)
- [x] AC4: Every page has a language, title, description and exactly one `h1`; every internal link and image
  resolves. (check: `scripts/check-dist.mjs`, runs as part of `pnpm build`)
- [x] AC5: Work shows current-rs and spreadsheet-editor-windows with source links, and P1–P3 as "coming soon",
  labelled as self-initiated demos. `Current` (the superseded Kotlin version) is not shown.
- [x] AC6: Contact shows `kirill@kirillivanov.dev`, LinkedIn and GitHub, and links both CV PDFs.
- [x] AC7: Lighthouse 95+ for performance, accessibility, best practices and SEO, mobile and desktop.
  (check: manual Lighthouse runs, results in `docs/PROGRESS.md`)
- [x] AC8: Live at https://kirillivanov.dev over HTTPS with both languages, deployed by Actions; CI green.

## Milestones
| # | Slice | Done when |
|---|---|---|
| M1 | Site v1: four pages in two languages, deploy pipeline | AC1–AC8 |
| M2 | Case-study pages for P1–P3 as they ship | each project has a page and a card |

## Constraints
- Hosting: GitHub Pages (ADR 0002). Domain on Cloudflare DNS, not proxied.
- Budget: none.
- Data: none collected. No cookies, no analytics. The CV PDFs are the only personal data, published with Kirill's OK.
