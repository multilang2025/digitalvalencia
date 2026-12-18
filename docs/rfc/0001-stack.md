# RFC 0001: Stack for digitalvalencia.com

**Decision owner: itsdeco** · Approver: Mike · Status: **DECIDED**

itsdeco, this is your chance to start a site from scratch. Please fill in every **Decision** line (or replace the
default) and commit it to `main` (no PRs in this repo). You also own **#paintpoint**, **secrets** and **environment variables**: agents will only
ever add variable *names* to `.env.example` and ping you for values.

## What exists today (constraints you may keep or change)

- Repo scaffold: Next.js (App Router) with `output: 'standalone'`, `Dockerfile` (node:22 alpine, port 3000), auto-deploy webhook on push to `main` → `docker compose build && up -d`.
- A **noindex placeholder** is live from `main` (commit 41ebce5).
- `NEXT_PUBLIC_SERVER_URL` in `.env.example`, which hints at a Payload CMS–style setup.
- Content plan: ~45 pages at P1 → ~275 by month 12, 3 languages (es root, /en/, /va/), providers directory, events, quote form (see docs/02, docs/03).

## Questions: please decide

| # | Topic | Default proposal | Decision (itsdeco) |
|---|---|---|---|
| 1 | Hosting | Hostinger VPS (KVM), Docker Compose, Traefik + deploy-webhook (same recipe as BT: `../BT-Shared/docs/hebergeurs.md`). Same VPS as BT sites? If so, serialise builds (one at a time) | Accepted. Same VPS as the other BT/globaprom sites (`187.124.115.198`), same Traefik + deploy-webhook recipe already wired up. The webhook serialises per-repo builds already (queues a pending push instead of running two builds concurrently), so no extra work needed there. |
| 2 | VPS size | KVM 2 (2 vCPU / 8 GB): Next + Postgres + CMS on one box | Accepted for now — box is shared with other sites, revisit sizing once this one goes live and we see real load. |
| 3 | CDN / DNS / WAF | Cloudflare (proxy, caching static, bot fight mode) | Accepted. Zone already created, proxied A records live. |
| 4 | Framework / language | Next.js 16 + **TypeScript** (placeholder is plain JS) | Accepted. Migrate the placeholder `app/layout.js`/`app/page.js` to `.tsx` as the first real PR. |
| 5 | CMS | **Payload CMS 3** embedded in the Next app (native i18n, drafts, roles) vs MDX-in-git | Accepted: Payload CMS 3 embedded. |
| 6 | Database | PostgreSQL 16 in Docker, nightly `pg_dump` off-box | Accepted. |
| 7 | i18n routing | `/` es, `/en/`, `/va/`; next-intl or Payload localisation | Accepted: Payload's native localisation over next-intl, to keep CMS and routing in one system. |
| 8 | Styling | Tailwind CSS v4 driven by `design/tokens.json` (DESIGN.md) | Accepted. |
| 9 | Search (directory/guides) | Postgres full-text first; Meilisearch later if needed | Accepted, revisit only if search quality becomes a complaint. |
| 10 | Forms & anti-spam | Server actions + Cloudflare Turnstile (or reCAPTCHA as in `.env.example`) | Accepted: Turnstile (free, no user friction) over reCAPTCHA; drop the `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` placeholder from `.env.example` once Turnstile is wired in. |
| 11 | Email (leads, newsletter) | Resend or Brevo (transactional) | Accepted: Resend (simpler API, generous free tier for this volume). |
| 12 | Analytics | GA4 + Consent Mode v2, Ahrefs Web Analytics; cookie banner (CMP) | Accepted. |
| 13 | Monitoring | Uptime check + Sentry (errors) + Docker log rotation | Accepted. |
| 14 | **Staging** | **Needed**: `staging` branch → staging.digitalvalencia.com (basic-auth, noindex). Today every push to `main` is production | Accepted as the target state, but deferred until after the first real deploy ships — opening a `paintpoint` issue to wire this up once the app exists; until then every push to `main` stays production as today. |
| 15 | CI | GitHub Actions: lint, typecheck, build, Lighthouse CI, link check on every push to `main` | Accepted. |
| 16 | Secrets management | `.env` on server only, owned by itsdeco; consider Infisical/Doppler or `sops`; GitHub Actions secrets for CI | Accepted: plain server `.env` for now (matches the other sites on this VPS); revisit a secrets manager only if the team managing values grows past itsdeco. |
| 17 | Backups | DB + media daily, 14-day retention, off-VPS (S3-compatible) | Accepted. |
| 18 | Media | Payload uploads → local volume + Cloudflare cache, or R2 | Accepted: local volume + Cloudflare cache to start; move to R2 if storage/bandwidth becomes a cost issue. |
| 19 | Access | Who has SSH/Hostinger/Cloudflare/GSC access (list roles, not credentials) | Mike: Hostinger VPS (root), Cloudflare (account owner), GSC (owner). itsdeco: VPS access for deploy/debug as needed, Cloudflare zone access, GSC as added. No shared passwords — named accounts with 2FA per RFC 0002. |
| 20 | Local LLM host | Where Gemma runs (dev laptop via Ollama vs VPS: VPS not recommended, RAM) | Accepted: dev laptop via Ollama, not the VPS. |

## Env var inventory (names only, itsdeco wires values)

Fill as decided. Agents append names here + `.env.example` and open a `paintpoint` issue for you.

| Name | Scope | Build-time? | Owner |
|---|---|---|---|
| `NEXT_PUBLIC_SERVER_URL` | public | yes | itsdeco |
| `DATABASE_URI` | server | no | itsdeco |
| `PAYLOAD_SECRET` | server | no | itsdeco |
| `RESEND_API_KEY` | server | no | itsdeco |
| `TURNSTILE_SITE_KEY` | public | yes | itsdeco |
| `TURNSTILE_SECRET_KEY` | server | no | itsdeco |
| `SENTRY_DSN` | server | no | itsdeco |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | public | yes | itsdeco |
| `NEXT_PUBLIC_AHREFS_ANALYTICS_KEY` | public | yes | itsdeco |
| … | | | |

## Out of scope for this RFC
Content, design and SEO decisions (docs/02–04, DESIGN.md).
