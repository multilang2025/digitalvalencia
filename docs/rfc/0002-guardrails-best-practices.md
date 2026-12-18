# RFC 0002: Guardrails & best practices (clean slate)

**Decision owner: itsdeco** · Approver: Mike · Status: **DECIDED**

itsdeco, Mike wants to start from a **clean slate**: one set of rules that every human and every agent
(Claude Code subagents, Claude Design, Stitch, Pomelli, Manus, ChatGPT, Z.ai, Qwen, local Gemma) follows from day one.
Please define them here. The items below are **questions and defaults**, not decisions. Replace, cut or add.
Once you approve, the cto agent turns them into CLAUDE.md rules, CI checks and git hooks.

## Workflow already decided by Mike
- **No pull requests. Work is merged straight to `main`.**
- `main` auto-deploys to production (webhook → `docker compose build && up -d`).
- Because of that, the safety net has to live **before** the merge (local checks, hooks, CI on push) and **after** it (fast rollback).

## A. Git & release

| # | Question | Default proposal | Decision (itsdeco) |
|---|---|---|---|
| A1 | Who may merge to `main`? | Mike, itsdeco, the orchestrator session (on Mike's request) | Accepted. |
| A2 | Branch use | Short-lived local branches, fast-forward/squash into `main`; no long-lived branches | Accepted. |
| A3 | Commit convention | Conventional Commits (`feat:`, `fix:`, `content:`, `seo:`, `docs:`, `chore:`) | Accepted. |
| A4 | Pre-merge checks (local) | `lint + typecheck + build` must pass; husky/lefthook pre-push hook | Accepted: lefthook (simpler config, no Node postinstall step) over husky. |
| A5 | CI on push to `main` | GitHub Actions: build, Lighthouse CI, link check, secret scan; alert on failure | Accepted. |
| A6 | Rollback | Tag every deploy; documented `git revert` + redeploy in < 5 min; keep last N images on VPS | Accepted: tag every deploy `deploy-YYYYMMDD-HHMM`, keep last 5 images on the VPS. |
| A7 | Deploy freeze | No merges Fri after 16:00 / before holidays? | Accepted as a soft rule (not enforced in CI) — avoid non-trivial merges Friday after 16:00 and the day before a holiday. |
| A8 | Content vs code | Content-only commits (`content/`, `docs/`) allowed any time; code changes need the checks | Accepted. |

## B. Secrets & environment (owned by itsdeco)

| # | Question | Default proposal | Decision |
|---|---|---|---|
| B1 | Where secrets live | Server `.env` only (+ GitHub Actions secrets for CI). Never in repo, issues, chats or LLM prompts | Accepted. |
| B2 | Secret scanning | gitleaks in pre-commit + CI; GitHub push protection on | Accepted. |
| B3 | Request flow | Agent adds the var **name** to `.env.example` + RFC 0001 inventory → pings itsdeco in **#paintpoint** → itsdeco wires value (+ Docker build arg for `NEXT_PUBLIC_*`) | Accepted. |
| B4 | Rotation | On any suspected leak, and every 12 months | Accepted. |
| B5 | Account access | Named accounts, 2FA everywhere (GitHub, Hostinger, Cloudflare, GSC, GA4, Ahrefs); no shared passwords; password manager | Accepted. |
| B6 | Local LLM data | Which data may go to cloud LLMs vs only to local Gemma (GSC/GA exports, lead data = local only?) | Lead/contact data (quote form submissions, PII) and raw GSC/GA export dumps stay local-only (Gemma); aggregated/anonymised metrics and content drafts may go to cloud LLMs. |

## C. Agents & LLMs

| # | Question | Default proposal | Decision |
|---|---|---|---|
| C1 | What agents may do unattended | Read, research, draft, edit repo files, run local builds. **Not**: deploy, send email/messages, buy anything, change DNS/server | Accepted. |
| C2 | Merge rights for agents | Orchestrator merges to `main` only on explicit human request in the session | Accepted. |
| C3 | Permission mode for Claude Code | Project `.claude/settings.json` allowlist (git, npm, read-only shell); deny `ssh`, `scp`, `.env*` reads | Accepted. |
| C4 | Cost control | Monthly API/credit budget per tool (Ahrefs units, Manus, OpenAI, Z.ai, Qwen) | Accepted; itsdeco sets initial budgets, revisit after month 1 of real usage. |
| C5 | Provenance | Commit trailer or frontmatter `llm_pool:` on AI-drafted content; human editor named | Accepted. |
| C6 | Forbidden | Link buying, PBNs, fake reviews/authors/stats, scraping behind logins, impersonating people or brands (incl. former site organisers) | Accepted. |

## D. Code quality

| # | Question | Default proposal | Decision |
|---|---|---|---|
| D1 | Language | TypeScript strict | Accepted. |
| D2 | Lint/format | ESLint (next config) + Prettier; or Biome | Accepted: ESLint + Prettier (matches other BT sites' tooling). |
| D3 | Package manager / lockfile | One only (npm today: `package-lock.json`) | Accepted: npm. |
| D4 | Dependencies | Renovate weekly, pinned majors, `npm audit` in CI | Accepted. |
| D5 | Tests | Playwright smoke tests (home, service, quote form) + unit tests for lib/ | Accepted. |
| D6 | Performance budget | LCP < 2.0 s, CLS < 0.05, INP < 200 ms mobile; JS/route < 120 kB gz; CI fails above | Accepted. |
| D7 | Accessibility | WCAG 2.2 AA; axe in CI | Accepted. |
| D8 | Folder structure | `app/`, `components/`, `lib/`, `content/`, `design/`, `seo/`, `docs/` | Accepted. |

## E. SEO safety (because main = production)

| # | Question | Default proposal | Decision |
|---|---|---|---|
| E1 | Indexing switch | Site stays `noindex` until Mike says launch; CI fails if noindex is removed without a `LAUNCH=1` flag | Accepted. |
| E2 | Redirect changes | Only via `seo/` files, reviewed by seo-technical | Accepted. |
| E3 | robots.txt / sitemap / hreflang | Generated, never hand-edited in production; CI validates | Accepted. |
| E4 | URL changes | Never change a live URL without a 301 in the same commit | Accepted. |

## F. Ops

| # | Question | Default proposal | Decision |
|---|---|---|---|
| F1 | Backups | DB + media daily, off-VPS, restore tested monthly | Accepted. |
| F2 | Monitoring/alerts | Uptime + error tracking → which channel? (#paintpoint?) | Routine alerts (uptime, errors) notify itsdeco directly (email/Slack, not GitHub); a `paintpoint` issue is only opened when the alert needs Mike-visible follow-up or a decision. |
| F3 | Incident process | Who is on call, how Mike is notified | itsdeco is on call for this site. Mike is only notified for incidents affecting site availability/reputation, in plain language, not technical detail. |
| F4 | Logs & privacy | No PII in logs; GDPR-compliant analytics/consent | Accepted. |

## What Mike needs back from itsdeco
1. This file with every **Decision** column filled. — Done, see above.
2. RFC 0001 (stack) filled. — Done.
3. A one-line definition of **#paintpoint**: a GitHub issue label (`paintpoint`) on this repo, assigned to itsdeco, used by any agent/human to flag a technical blocker (env var, secret, infra, deploy, build failure) without routing it through Mike.
