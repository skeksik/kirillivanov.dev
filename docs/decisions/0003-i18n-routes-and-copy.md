# 0003 — Two languages: routes and copy

- Status: accepted
- Date: 2026-11-29

## Context
English is the main language; Swedish is for clients in Sweden. Every page exists in both. Copy changes more often
than layout, and both languages must stay in step.

## Options
1. Markdown content collections per language: good for long articles, but the pages are short and structured
   (cards, steps), which turns into frontmatter soup.
2. One typed TS object per page, `Record<Lang, Copy>`, and one view component per page that takes `lang`.
3. A translation library with message keys: more machinery than eight pages need.

## Decision
Option 2. English at the root (`/`, `/work/`, `/ai/`, `/contact/`), Swedish under `/sv/` with Swedish slugs where it
reads better (`/sv/projekt/`, `/sv/kontakt/`). `src/i18n/routes.ts` is the single table of URLs; the header, the
language switch and the `hreflang` links all read from it. The page files in `src/pages/` are one-line wrappers.

## Consequences
- TypeScript enforces the same keys in both languages; `tests/copy.test.ts` also checks array lengths and empty
  strings, and that no emoji slip in.
- Changing a path in `routes.ts` changes a public URL. Treat it as a breaking change.
