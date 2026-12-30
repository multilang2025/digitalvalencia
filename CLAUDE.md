# CLAUDE.md

Guidance for Claude Code (or any agent) working in this repo.

## What this project is

Next.js site for `digitalvalencia.com`. Deploys automatically to production on every push to `main` via a webhook on the hosting VPS — there is no manual deploy step and this repo has no access to, and should never need access to, the production server.

## Vision (updated 2026-12-20, Mike's decision)

Digital Valencia is **our own digital marketing agency site**, not a comparison guide. Goal: help companies in Valencia with their
digital transformation and sell the SEO / digital marketing services we already offer (see mikebastin.com and the BeTranslated sites).
- **No directory, no ranking or promotion of competing agencies.** `/directorio/` was removed (301 to `/servicios/`).
- Any list of competitors (B1) is private business intelligence: never commit it to this public repo; keep it in `private/`.
- Published prices are **our own "desde" tariffs** (Mike to supply the real figures). Market price data (B2) is an internal benchmark only.
- Case studies come from mikebastin.com, reused only with the client's agreement.
- Guides, aids (Kit Digital), events and startups pages stay as supporting content that leads to the quote / free-audit form.
- Split with mikebastin.com (Mike, 2026-12-30): this site is the Spanish home for everything, local and international, plus local pages in English. mikebastin.com keeps English and French. Its `/es/` pages moved here.
- **Moved pages** (Mike, 2026-12-30): texts live in `content/es/*.json` (one file per page) and `content/merged.json` (text added to a page that already existed), titles and dates in `app/data/content-index.json`, pictures in `public/media/`. They were taken over as they were and get adapted to `docs/12-editorial-style.md` page by page. **Every outside link in them stays, with its original `rel`**: never drop one or add `nofollow` in a clean-up.
- Copy must never claim independence, neutrality or "verified agencies".
- **Soft on time and price (Mike, 2026-12-21):** no fixed delivery dates, response times, notice periods in days or "precio cerrado" in copy (see `docs/12-editorial-style.md`, rule 13). Never block a deploy or a push for deadline or price wording; soften it instead.

## Hard constraints

- **Never commit secrets.** Real API keys, DB URLs, etc. are not stored in this repo. Local dev values go in `.env.local` (gitignored); production values live on the server and are managed by itsdeco outside of git.
- **Keep `output: 'standalone'` in `next.config.js`.** The `Dockerfile` depends on the standalone build output — removing it breaks the production image.
- **Don't delete, rename, or restructure the `Dockerfile`** without understanding the deploy pipeline (see README.md → Deploying). It's intentionally close to a shared template used across sibling projects; keep changes minimal and justified.
- **Every push to `main` ships to production immediately.** There's no staging environment. **Workflow: no pull requests, work is merged straight to `main`** (Mike's decision). Run lint/typecheck/build locally before merging; guardrails are being defined by itsdeco in `docs/rfc/0002-guardrails-best-practices.md`.
- **Redirects are always 301** (Mike's hard rule). Never 302, 307 or 308. In `next.config.js` use `statusCode: 301`, never `permanent: true` (that sends 308). The trailing-slash redirect is done in `proxy.js` with a 301 (`skipTrailingSlashRedirect: true`); don't turn Next's built-in one back on. Server-level redirects (www → apex, http → https) must be 301 too: ask itsdeco via #paintpoint.
- Adding a new `NEXT_PUBLIC_*` env var requires a build-arg change on the server side (these are baked in at build time, not read at runtime) — flag this explicitly when asking itsdeco to wire one up, don't assume a `.env` addition alone is enough.

## Conventions

- Keep `.env.example` up to date with every env var the app reads — names only, never values. This is the single source of truth for what the deploy needs wired up.
- Lockfile: commit whichever one matches your package manager (`package-lock.json`, `yarn.lock`, or `pnpm-lock.yaml`) and don't mix multiple lockfiles in the repo — the `Dockerfile` auto-detects by checking for each in order and will use the first one found.

## When you need something from the server side

You (the agent) cannot and should not attempt to reach the production server directly. If a task requires a new environment variable, a new build arg, a new subdomain/route at the infra level, or anything else outside this repo, do **not** ask Mike: open a **#paintpoint** issue for itsdeco (see below) and carry on with unblocked work — don't try to work around it.

## Team & planning docs

- `docs/01-domain-history.md`: what the domain was, spam cleanup, legacy URLs
- `docs/02-topical-map.md`: Koray topical map / content network (source of truth for content)
- `docs/03-language-strategy.md`: Spanish at root, `/en/`, `/va/`
- `docs/04-agent-team.md`: humans, agents, LLM pool, guardrails
- `docs/rfc/0001-stack.md`: stack decisions, owned by itsdeco
- `DESIGN.md`: design system, owned by the web-designer agent
- `docs/05-keyword-competitor-research.md`: Ahrefs + OpenRush demand and SERP data
- `docs/06-link-plan.md`: competitor backlink gap + progressive link rollout
- `docs/09-setup-log.md`: log of every account/tool setup step (GSC, GA4, Bing…)
- `docs/08-sources-of-truth.md`: official data, free APIs, news and event sources for content
- `docs/07-bt-recipes.md`: skills/recipes inherited from ../BT-Shared and ../BT-Tools (load them from there)
- **This repo is PUBLIC.** Never commit private business data (own-site network lists, outreach partners, client info, lead data). Keep it in `private/` (gitignored).
- `docs/rfc/0002-guardrails-best-practices.md`: guardrails, owned by itsdeco
- Subagents live in `.claude/agents/`. Agents merge to `main` only when a human asks in the session.
- The site is **indexable** since 2026-12-21 (Mike removed noindex): `robots: { index: true, follow: true }` in `app/data/siteMetadata.js`, `app/robots.js` allows all, no `X-Robots-Tag` header. Do not reintroduce noindex without Mike.

## #paintpoint: technical blockers go to itsdeco, not Mike

Mike is a builder, strategist, content planner and SEO/GEO specialist. **Never bring him database, env-var, secrets,
infra or code jargon.** Whenever any agent hits a technical blocker (database, env vars, secrets, server, DNS, deploy,
build failure, dependency, permissions), it automatically opens a GitHub issue for itsdeco:

```bash
gh issue create -R multilang2025/digitalvalencia --label paintpoint --assignee ItsDeco \
  --title "[paintpoint] <short problem>" --body "<what is blocked, why, what is needed, which file/var NAMES; never values>"
```

Then keep working on whatever is not blocked, and tell Mike in one plain-language line ("filed a technical ticket for itsdeco about X").
Check for an open duplicate first (`gh issue list -R multilang2025/digitalvalencia --label paintpoint`). Never put secret values in an issue.

## Editorial style and lessons (2026-12-20)
Writing rules, FAQ style, page recipe, sitemap and redirect rules taken from ValenciaMove: `docs/12-editorial-style.md`. Lessons: `docs/LESSONS-2026-12-20.md`. Read both before writing or editing copy.
