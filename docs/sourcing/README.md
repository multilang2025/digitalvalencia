# Sourcing work order — for Codex, Manus, ChatGPT or any agent with access to this folder

You are collecting **source-of-truth data** for digitalvalencia.com. You do not write website pages.

## How to work
1. Pick a brief below whose status is `open` (or the one Mike named). Change its status to `in progress (<your name>, <date>)` in this file.
2. Open the brief file. Follow the **RULES** block in it exactly, then do the **TASK** and output the **COLUMNS** listed.
3. Write results to `data/sourced/<ID>_<yyyy-mm-dd>.csv` (UTF-8, comma-separated, header row) and
   `data/sourced/<ID>_<yyyy-mm-dd>_method.md` (searches run, sources used, what you could not confirm).
4. Set the brief's status to `done (<date>, <n> rows)` here. Stop.

## Hard limits
- Only create or edit files in `data/sourced/` and this README's status table. Do **not** touch site code (`app/`, `proxy.js`, `next.config.js`, `public/`), other docs, or `private/`.
- Do **not** commit or push. Every push to `main` goes live in production; Mike or Claude reviews and pushes.
- Never invent a value. Empty cell + reason in `notes` is correct; a guess is not.
- Every row has `source_url`, `source_publisher`, `checked_on`. Primary sources first (official sites, BOE, DOGV, Red.es, INE, Generalitat, the company's own site).
- Businesses only: no personal data about private individuals. Don't copy website text; write your own short descriptions.
- If you hit something private (leads, partner terms, credentials), stop and leave a note in the method file. Never write secrets anywhere.
- Background on what the data feeds: `docs/10-cluster-plan.md` and `docs/08-sources-of-truth.md`.

## Briefs
| ID | File | Best tool | Status |
|---|---|---|---|
| B1 | [B1-agencias-manus.md](B1-agencias-manus.md) | Manus (browsing, list building) | cancelled (2026-12-20: no directory; competitor data stays private, never in this repo) |
| B2 | [B2-precios-chatgpt.md](B2-precios-chatgpt.md) | Deep research | done (2026-12-18, 18 rows) |
| B3 | [B3-ayudas-chatgpt.md](B3-ayudas-chatgpt.md) | Deep research | needs fix (investigación parcial; ver B3_2026-12-18_method.md) |
| B4 | [B4-ecosistema-startups-manus.md](B4-ecosistema-startups-manus.md) | Manus | needs fix (falta PDF oficial; ver B4_2026-12-18_method.md) |
| B5 | [B5-legal-web-chatgpt.md](B5-legal-web-chatgpt.md) | Deep research | done (2026-12-18, 12 rows) |
| B6 | [B6-ia-pymes-chatgpt.md](B6-ia-pymes-chatgpt.md) | Deep research | done (2026-12-18, 11 rows) |
| B7 | [B7-formacion-manus.md](B7-formacion-manus.md) | Manus | done (2026-12-18, 13 rows) |
| B8 | [B8-eventos-manus.md](B8-eventos-manus.md) | Manus (repeat monthly) | done (2026-12-18, 7 rows) |

## Production briefs (Skywork: no research, no website changes)
| ID | File | Tool | Status |
|---|---|---|---|
| S1 | [S1-skywork-precios-workbook.md](S1-skywork-precios-workbook.md) | Skywork | on hold (2026-12-20: to be redone on our own tariffs) |
