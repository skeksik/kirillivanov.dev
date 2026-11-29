# 0001 — Static site with Astro

- Status: accepted
- Date: 2026-11-29

## Context
The site is a personal portfolio: a handful of content pages in English and Swedish, a photo, two PDFs. No accounts,
no database, no forms. It has to score 95+ in Lighthouse in every category and stay cheap to run. The plan (04) named
Next.js static export or Astro, and suggested P0 as Next.js practice.

## Options
1. Next.js with `output: "export"`: the stack P1 and P4 use, so practice carries over. But it ships the React runtime
   to every page for content that never changes, has no built-in i18n for static export (locale routing has to be
   built by hand), and `next/image` optimisation doesn't work in a static export.
2. Astro: zero client JavaScript by default, built-in i18n routing, build-time image optimisation (AVIF/WebP,
   responsive sizes), self-hosted fonts and a generated CSP. Less carry-over to the later Next.js projects.
3. Hand-written HTML: no build step, but every page and both languages would be kept in sync by hand.

## Decision
Astro. The site is content, and Astro is the tool built for that: pages ship no JavaScript, Lighthouse is at 100
without tuning, and EN/SV routing comes for free. Next.js gets learned where it matters, in P1 (Docs Assistant),
which needs a server anyway.

## Consequences
- Pages are `.astro` components; copy lives in typed TS objects per language (ADR 0003).
- Anything interactive later (a contact form, a demo widget) needs either an island with a UI framework or an
  external service. Revisit if the site grows beyond static content.
