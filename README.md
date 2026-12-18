# DigitalValencia.com

Next.js site for digitalvalencia.com. Deployed automatically to production on every push to `main` — no manual deploy step, no server access needed.

## Requirements for this repo

- Next.js with `output: 'standalone'` set in `next.config.js` (required by the `Dockerfile`)
- App must listen on port **3000** in production (the `Dockerfile` already sets this)
- Don't delete or rename the `Dockerfile` at the repo root — the deploy pipeline builds from it as-is

## Local development

```bash
npm install   # or yarn / pnpm, matching whatever lockfile you commit
cp .env.example .env.local
npm run dev
```

## Environment variables

- `.env.example` lists every variable the app expects (names only, no values).
- Real values are **never committed**. Runtime secrets and API keys live in a `.env` file on the server, managed outside this repo.
- Need a new variable added or changed in production? Message itsdeco with the exact key name(s); itsdeco adds them server-side. You don't have (and don't need) direct server access.
- `NEXT_PUBLIC_*` variables are baked in at **build time** (not runtime) — if you add one, it also needs to be passed as a Docker build arg. Tell itsdeco when you add a new `NEXT_PUBLIC_*` var so the build step picks it up.

## Deploying

Just push to `main`:

```bash
git push origin main
```

The server picks up the push via a webhook, runs `git fetch && docker compose build && docker compose up -d`, and the new version is live within a couple minutes. Check the deployed version anytime via the build's `GIT_SHA`/`BUILD_TIME` (baked into the image at build time).

No staging environment exists yet — everything pushed to `main` goes straight to production. Workflow: no pull requests, work is merged straight to `main`. Technical blockers go to itsdeco as `paintpoint` issues (see CLAUDE.md).

## See also

- `CLAUDE.md` — project conventions and guardrails for working with Claude Code in this repo.
