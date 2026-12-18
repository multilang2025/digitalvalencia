# CLAUDE.md

Guidance for Claude Code (or any agent) working in this repo.

## What this project is

Next.js site for `digitalvalencia.com`. Deploys automatically to production on every push to `main` via a webhook on the hosting VPS — there is no manual deploy step and this repo has no access to, and should never need access to, the production server.

## Hard constraints

- **Never commit secrets.** Real API keys, DB URLs, etc. are not stored in this repo. Local dev values go in `.env.local` (gitignored); production values live on the server and are managed by itsdeco outside of git.
- **Keep `output: 'standalone'` in `next.config.js`.** The `Dockerfile` depends on the standalone build output — removing it breaks the production image.
- **Don't delete, rename, or restructure the `Dockerfile`** without understanding the deploy pipeline (see README.md → Deploying). It's intentionally close to a shared template used across sibling projects; keep changes minimal and justified.
- **Every push to `main` ships to production immediately.** There's no staging environment. Prefer a PR + review before merging anything non-trivial.
- Adding a new `NEXT_PUBLIC_*` env var requires a build-arg change on the server side (these are baked in at build time, not read at runtime) — flag this explicitly when asking itsdeco to wire one up, don't assume a `.env` addition alone is enough.

## Conventions

- Keep `.env.example` up to date with every env var the app reads — names only, never values. This is the single source of truth for what the deploy needs wired up.
- Lockfile: commit whichever one matches your package manager (`package-lock.json`, `yarn.lock`, or `pnpm-lock.yaml`) and don't mix multiple lockfiles in the repo — the `Dockerfile` auto-detects by checking for each in order and will use the first one found.

## When you need something from the server side

You (the agent) cannot and should not attempt to reach the production server directly. If a task requires a new environment variable, a new build arg, a new subdomain/route at the infra level, or anything else outside this repo, stop and tell the user to ask itsdeco (who owns the stack, VPS/Cloudflare, secrets and env vars) — don't try to work around it.

## Team & planning docs

- `docs/01-domain-history.md`: what the domain was, spam cleanup, legacy URLs
- `docs/02-topical-map.md`: Koray topical map / content network (source of truth for content)
- `docs/03-language-strategy.md`: Spanish at root, `/en/`, `/va/`
- `docs/04-agent-team.md`: humans, agents, LLM pool, guardrails
- `docs/rfc/0001-stack.md`: stack decisions, owned by itsdeco
- `DESIGN.md`: design system, owned by the web-designer agent
- Subagents live in `.claude/agents/`. No agent pushes to `main`.
- The site is **noindex** until launch (next.config.js header + layout metadata). Only Mike removes it.
