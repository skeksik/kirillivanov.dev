# 0004 — A small script for the theme toggle

- Status: accepted
- Date: 2026-11-29

## Context
Kirill asked for a light/dark theme toggle. The site follows `prefers-color-scheme` and, per ADR 0001, ships no
JavaScript. A toggle that remembers the choice needs a script, and it has to run before the first paint or the page
flashes the wrong theme.

## Options
1. A CSS-only toggle (checkbox hack): no script, but the choice is lost on every page load.
2. An inline `<script is:inline>` in `<head>`: Astro's generated CSP doesn't hash `is:inline` scripts, so the browser
   blocks it.
3. A small static file, `public/theme.js`, loaded in `<head>` without `defer`: allowed by `script-src 'self'`, runs
   before paint, about 1 KB.

## Decision
Option 3. The script applies a saved choice from `localStorage`, then wires up the header button once the DOM is
ready. With no saved choice the site still follows the system setting.

## Consequences
- This amends ADR 0001: the site now ships one tiny script. Everything still works without JavaScript; the button
  stays `hidden` and the theme follows the system.
- Colour tokens live in three places in `global.css`: light on `:root`, dark under the media query for
  `:root:not([data-theme="light"])`, and dark again on `:root[data-theme="dark"]`. Change both dark blocks together.
