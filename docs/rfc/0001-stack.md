# RFC 0001: Stack for digitalvalencia.com

**Decision owner: itsdeco** · Approver: Mike · Status: **OPEN, waiting for itsdeco**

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
| 1 | Hosting | Hostinger VPS (KVM), Docker Compose, Traefik + deploy-webhook (same recipe as BT: `../BT-Shared/docs/hebergeurs.md`). Same VPS as BT sites? If so, serialise builds (one at a time) | |
| 2 | VPS size | KVM 2 (2 vCPU / 8 GB): Next + Postgres + CMS on one box | |
| 3 | CDN / DNS / WAF | Cloudflare (proxy, caching static, bot fight mode) | |
| 4 | Framework / language | Next.js 16 + **TypeScript** (placeholder is plain JS) | |
| 5 | CMS | **Payload CMS 3** embedded in the Next app (native i18n, drafts, roles) vs MDX-in-git | |
| 6 | Database | PostgreSQL 16 in Docker, nightly `pg_dump` off-box | |
| 7 | i18n routing | `/` es, `/en/`, `/va/`; next-intl or Payload localisation | |
| 8 | Styling | Tailwind CSS v4 driven by `design/tokens.json` (DESIGN.md) | |
| 9 | Search (directory/guides) | Postgres full-text first; Meilisearch later if needed | |
| 10 | Forms & anti-spam | Server actions + Cloudflare Turnstile (or reCAPTCHA as in `.env.example`) | |
| 11 | Email (leads, newsletter) | Resend or Brevo (transactional) | |
| 12 | Analytics | GA4 + Consent Mode v2, Ahrefs Web Analytics; cookie banner (CMP) | |
| 13 | Monitoring | Uptime check + Sentry (errors) + Docker log rotation | |
| 14 | **Staging** | **Needed**: `staging` branch → staging.digitalvalencia.com (basic-auth, noindex). Today every push to `main` is production | |
| 15 | CI | GitHub Actions: lint, typecheck, build, Lighthouse CI, link check on every push to `main` | |
| 16 | Secrets management | `.env` on server only, owned by itsdeco; consider Infisical/Doppler or `sops`; GitHub Actions secrets for CI | |
| 17 | Backups | DB + media daily, 14-day retention, off-VPS (S3-compatible) | |
| 18 | Media | Payload uploads → local volume + Cloudflare cache, or R2 | |
| 19 | Access | Who has SSH/Hostinger/Cloudflare/GSC access (list roles, not credentials) | |
| 20 | Local LLM host | Where Gemma runs (dev laptop via Ollama vs VPS: VPS not recommended, RAM) | |

## Env var inventory (names only, itsdeco wires values)

Fill as decided. Agents append names here + `.env.example` and open a `paintpoint` issue for you.

| Name | Scope | Build-time? | Owner |
|---|---|---|---|
| `NEXT_PUBLIC_SERVER_URL` | public | yes | itsdeco |
| `DATABASE_URI` | server | no | itsdeco |
| `PAYLOAD_SECRET` | server | no | itsdeco |
| … | | | |

## Out of scope for this RFC
Content, design and SEO decisions (docs/02–04, DESIGN.md).
