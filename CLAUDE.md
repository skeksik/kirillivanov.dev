# kirillivanov.dev

Kirill's personal portfolio site (P0 in the freelance plan): positioning, work, how he works with AI, contact and
CVs, in English (main) and Swedish.

## Read first
- `docs/SPEC.md`: scope and acceptance criteria. Nothing is built that isn't in the spec.
- `docs/PROGRESS.md`: what is done, what is next, gotchas. **Update it before the session ends.**
- `docs/decisions/`: ADRs. Add one for every choice someone could reasonably question.
- `docs/SECURITY-CHECKLIST.md`: must pass before a milestone counts as done (most items don't apply to a static site;
  say so rather than skipping them).

## Stack
Astro 7, static output, no client JavaScript (ADR 0001). GitHub Pages deployed by Actions (ADR 0002). Copy lives in
`src/copy/*.ts` as `Record<Lang, ...>`; URLs live only in `src/i18n/routes.ts` (ADR 0003).

## Commands
```
pnpm install --frozen-lockfile
pnpm dev          # http://localhost:4321
pnpm lint         # prettier --check
pnpm typecheck    # astro check
pnpm test         # vitest: routes, copy parity, no emoji
pnpm build        # astro build + scripts/check-dist.mjs (titles, h1, lang, links, emoji)
pnpm preview
```

## Working rules
- Work on a branch per slice; merge to `main` through a PR with green CI. A push to `main` deploys the live site.
- Copy: plain, human, first person. No emoji (tests fail on them). English first; Swedish for clients in Sweden.
  Russian and Ukrainian are mentioned as native languages, after English and Swedish. Kirill reviews the Swedish wording.
- Never show Develit client code, game bots, adult content or copyrighted material. Portfolio demos are labelled as
  self-initiated.
- Publishing anything new (pages, PDFs, photos) needs Kirill's OK. The CV PDFs in `public/cv/` are the web versions
  without the phone number; regenerate them from `Freelance/cv/` when the CV changes.
- Commits: the configured git identity only, short imperative subjects, no AI trailers or footers.
- Accessibility: one `h1` per page, real headings in order, visible focus, contrast AA in both colour schemes.
  Re-run Lighthouse after layout changes.
