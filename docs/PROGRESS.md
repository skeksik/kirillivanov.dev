# Progress

## Now
- Milestone: M1 (site v1)
- State: built and checked locally; waiting for Kirill's OK to push and go live.

## Next
1. Push, switch Pages to the Actions source, rename `master` to `main`, deploy; check https://kirillivanov.dev and
   `/sv/` live, and re-run Lighthouse against the live site.
2. Kirill reads the Swedish copy once and fixes anything that sounds off.
3. When P1 ships: turn its "coming soon" card into a real card, and consider a case-study page per project (M2).

## Done
- 2026-11-29 — Site v1: Home, Work, How I work with AI and Contact in EN and SV, photo, CV downloads, sitemap,
  robots.txt, 404, CSP meta tag, deploy workflow. ADRs 0001–0003.

## Checks (2026-11-29, local `astro preview`)
- Lighthouse 13.6, all six content pages, mobile and desktop: 100 / 100 / 100 / 100 (performance, accessibility,
  best practices, SEO). LCP 0.6 s mobile, CLS 0.
- `pnpm lint`, `pnpm typecheck`, `pnpm test` (23 tests), `pnpm build` (9 pages pass check-dist) all green.
- Checked by eye in the browser: desktop dark and light, 375 px mobile (no horizontal scroll).

## Gotchas
- The browser pane only opens localhost servers listed in a `launch.json` at the session's root folder.
- `photo.webp` is the source; the `<Picture>` falls back to JPG (a WebP source would otherwise fall back to huge PNGs).
- `pnpm` isn't bundled with Node 26 (no corepack); it was installed globally with `npm i -g pnpm@12`.
- The Inter font is downloaded from Google at build time by Astro's fonts API and then self-hosted, so the build
  needs network access.
- GitHub Pages can't send headers. CSP is the meta tag Astro generates; it hashes every inline style, so inline
  `style=""` attributes will be blocked. Use classes.

## Learn (from explain-back)
- Not done yet. Topics to cover: Astro components and props, how `routes.ts` drives the language switch and
  `hreflang`, what `check-dist.mjs` checks, and how the Pages deploy works.
