# Progress

## Now
- Milestone: M1 (site v1)
- State: live at https://kirillivanov.dev since 2026-11-29. Explain-back and Kirill's read of the Swedish copy are open.

## Next
1. Kirill reviews the next Dependabot PRs.
2. Kirill reads the Swedish copy once and fixes anything that sounds off.
3. When P1 ships: turn its "coming soon" card into a real card, and consider a case-study page per project (M2).

## Done
- 2026-11-29 — Site v1: Home, Work, How I work with AI and Contact in EN and SV, photo, CV downloads, sitemap,
  robots.txt, 404, CSP meta tag, deploy workflow. ADRs 0001–0003.
- 2026-11-29 — Went live with Kirill's OK: default branch renamed `master` to `main`, Pages switched to the Actions
  source, the `github-pages` environment's branch policy changed from `master` to `main`. CI and Deploy green.
  CVs published without the phone number (Kirill's choice).
- 2026-11-29 — Missing space before the contact link on the AI page fixed; check-dist now fails on text that runs
  into a link. Dependabot PR 1 (gitleaks-action v3) merged with Kirill's OK.

## Checks (2026-11-29)
- Lighthouse 13.6, all six content pages, mobile and desktop: 100 / 100 / 100 / 100 (performance, accessibility,
  best practices, SEO). LCP 0.6 s mobile, CLS 0.
- `pnpm lint`, `pnpm typecheck`, `pnpm test` (23 tests), `pnpm build` (9 pages pass check-dist) all green.
- Live site, Lighthouse 13.6 on `/`, `/sv/`, `/work/`, `/contact/`: 100 in every category, mobile and desktop
  (mobile LCP 0.8–0.9 s). All routes 200, unknown paths 404, `http://` and `www.` redirect to `https://kirillivanov.dev/`.
- Checked by eye in the browser: desktop dark and light, 375 px mobile (no horizontal scroll).

## Gotchas
- The browser pane only opens localhost servers listed in a `launch.json` at the session's root folder.
- No photo on the site (Kirill, 2026-11-29); it stays on LinkedIn, Upwork and the CVs. The KI mark in
  `LogoMark.astro` replaces it and takes its colours from the theme. `src/assets/og.png` is the link preview; its
  source files are in `Freelance/assets/logo/`.
- Renaming the default branch doesn't update the `github-pages` environment's deployment branch policy; it had to be
  changed by hand, or the deploy job is refused.
- The `dependency-review` CI job needs the repo's dependency graph. It was off here (403 Forbidden); turning on
  Dependabot alerts enabled it.
- `pnpm` isn't bundled with Node 26 (no corepack); it was installed globally with `npm i -g pnpm@12`.
- The Inter font is downloaded from Google at build time by Astro's fonts API and then self-hosted, so the build
  needs network access.
- Astro's CSP doesn't hash `<script is:inline>`, so inline scripts are blocked. The theme toggle lives in
  `public/theme.js` instead (ADR 0004).
- GitHub Pages can't send headers. CSP is the meta tag Astro generates; it hashes every inline style, so inline
  `style=""` attributes will be blocked. Use classes.

## Learn (from explain-back)
- Not done yet. Topics to cover: Astro components and props, how `routes.ts` drives the language switch and
  `hreflang`, what `check-dist.mjs` checks, and how the Pages deploy works.
