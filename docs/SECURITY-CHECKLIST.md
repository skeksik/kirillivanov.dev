# Security & review checklist

Run this before each milestone is marked done and before any client delivery. Tick each item, or write why it doesn't apply.

**M1 (2026-11-29), static site:** no server, no accounts, no database, no uploads, no LLM calls and no user input, so the
auth, input, LLM, CORS/CSRF, rate-limit, container and backup items don't apply. What does apply:
- [x] No secrets in the repo or its history: there are none to leak (gitleaks runs in CI). No `.env` is needed.
- [x] HTTPS only (enforced in Pages settings, `.dev` is HSTS-preloaded). CSP as a generated meta tag; other headers
  can't be set on GitHub Pages (ADR 0002).
- [x] Dependencies: `pnpm audit` clean at the time of writing; Dependabot watches npm and Actions.
- [x] Personal data: only what Kirill chose to publish (name, photo, work email, LinkedIn, GitHub, CVs without the phone
  number). No cookies or analytics.
- [ ] Every diff read by Kirill: pending his review before the first push.

## Secrets and config
- [ ] No secrets in the repo or its history (CI secret scan is green; `git log -p | grep` for the provider's key prefixes).
- [ ] `.env.example` is complete. Production secrets live only in the host's secret store.
- [ ] API keys have the least scope possible, and LLM/API keys have spend limits.

## Auth and access
- [ ] Every non-public route and API checks authentication **on the server**.
- [ ] Authorization is checked per object: user A can't read or change user B's data by changing an ID (IDOR).
- [ ] Multi-tenant data is filtered by tenant in every query, or row-level security is on.
- [ ] Passwords are handled by the auth provider or hashed with argon2/bcrypt. Sessions are httpOnly, secure, sameSite.
- [ ] Admin functions are separated and logged.

## Input and output
- [ ] All input is validated on the server with a schema (zod/pydantic): types, lengths, enums.
- [ ] SQL only through parameterized queries or an ORM. No string-built queries.
- [ ] No raw HTML from users or LLM output rendered without sanitizing (XSS).
- [ ] File uploads: type and size limits, stored outside the web root, never executed, filenames not trusted.
- [ ] Outbound requests built from user input are restricted (SSRF): no fetching of arbitrary URLs or internal IPs.

## LLM-specific
- [ ] Prompt injection considered: retrieved documents and user text can't trigger tools or actions beyond the user's own rights.
- [ ] Tool or agent actions with side effects need confirmation, or are limited to safe operations.
- [ ] System prompts and other tenants' data can't leak through answers. Tested with adversarial prompts in the eval set.
- [ ] Rate limits and max tokens per request/user, so one user can't run up the bill.
- [ ] What is sent to the model provider is documented, and no personal data is sent without need (GDPR).

## Web and infrastructure
- [ ] HTTPS only. Security headers set (CSP, HSTS, X-Content-Type-Options, frame-ancestors).
- [ ] CORS allows only known origins.
- [ ] CSRF protection on cookie-authenticated state changes.
- [ ] Rate limiting on auth, upload and LLM endpoints.
- [ ] Dependencies: no known high/critical vulnerabilities (Dependabot/`npm audit`/`pip-audit`).
- [ ] Containers run as non-root; only the needed ports are exposed; the DB isn't public.
- [ ] Errors shown to users carry no stack traces or internals. Logs carry no secrets or personal data.

## Data
- [ ] Backups exist, and restoring them has been tried once.
- [ ] Personal data: minimal, with a retention period and a way to delete a user's data.

## Review
- [ ] Every diff was read by Kirill, not only the agent.
- [ ] `/code-review` findings are fixed or answered.
- [ ] The tests cover the acceptance criteria and the main failure paths, not only the happy path.
