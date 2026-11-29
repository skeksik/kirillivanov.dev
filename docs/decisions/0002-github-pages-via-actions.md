# 0002 — Host on GitHub Pages, deployed by Actions

- Status: accepted
- Date: 2026-11-29

## Context
`kirillivanov.dev` already points at GitHub Pages: DNS is on Cloudflare (DNS only, not proxied), apex A/AAAA to
GitHub's Pages addresses and `www` as a CNAME to `skeksik.github.io`. The domain is verified on the account and the
certificate covers both names. Before this, Pages served the `master` branch as-is (legacy build).

## Options
1. Keep legacy Pages and commit the built `dist/` to a branch: works, but build output in git and easy to forget.
2. Pages with the "GitHub Actions" source: CI builds and uploads the artifact, no build output in git.
3. Move to Cloudflare Pages or Vercel: also free, but a second account and DNS changes for no gain here.

## Decision
Option 2. `.github/workflows/deploy.yml` runs the tests and the build (including the post-build checks) on every push
to `main` and deploys with `actions/deploy-pages`. The default branch is renamed from `master` to `main` to match the
template CI. `public/CNAME` keeps the custom domain in the artifact; HTTPS stays enforced in the repo settings.

## Consequences
- No server-side headers: GitHub Pages can't set them. The CSP is a `<meta>` tag that Astro generates with hashes
  (`security.csp`); HSTS comes from the `.dev` TLD being on the HSTS preload list. `frame-ancestors` can't be set.
- Pages switches source in the repo settings (build type `workflow`), done once by hand or with `gh api`.
