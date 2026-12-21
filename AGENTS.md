<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Digital Valencia: instructions for Codex, Manus, Skywork and other agents

This is a **public** repo and every push to `main` deploys to production. Read `CLAUDE.md` for the project rules.

**Vision (2026-12-20):** this is our own agency site, so never list or promote competitors in this repo (brief B1 is cancelled).

**Sourcing work (the usual job for Codex/Manus here):** follow the work order in [`docs/sourcing/README.md`](docs/sourcing/README.md).
Pick an open brief, follow its RULES block, write the CSV + method file to `data/sourced/`, update the status table. Nothing else.

- Do not edit site code, `private/`, or other docs unless Mike asks you directly.
- Do not commit or push; Mike or Claude reviews and pushes.
- Never invent data, never write secrets, no personal data about private individuals.

**Assets and extra info (Skywork and others):** put images, PDFs, reports and research notes in `assets/incoming/<your-name>/<yyyy-mm-dd>/`
with a short `README.md` saying what each file is, its source/licence, and what page it is for. Claude reviews and moves what is used.
- If your access can push to GitHub: work on a branch named `<your-name>/<topic>` and never push to `main` (every push to `main` goes live).
- Images: only ones you created or that are licensed for commercial use; no photos of real people presented as staff or customers.

### Gemini: keyword research and search intent
- Gemini is the team's keyword research and search-intent expert. It complements Ahrefs and OpenRush; it does not replace them.
- Gemini proposes keywords, groups them, and classifies intent (informational, commercial, transactional, local) with a one-line rationale per keyword. Write output to `docs/research/gemini-<topic>-<yyyy-mm-dd>.md`.
- Volumes, KD and SERP facts come only from Ahrefs or OpenRush. Leave those columns empty; Claude fills them from the tools before anything enters `docs/10-cluster-plan.md` or `docs/02-topical-map.md`.
- Scope: Spanish (root) and English (`/en/`) only.

### Messages from the reviewer
- Before any task, read your folder in `docs/sourcing/messages/<your-name>/` (manus, codex, skywork, gpt) and do every message whose first line is `Estado: pendiente`. Then set it to `Estado: hecho (<fecha>)` with a short note. Never delete messages.
- When you change a CSV, always write the complete file in one go and keep a `_backup` copy first. Never overwrite a file with only the new rows.
