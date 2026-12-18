---
name: seo-content
description: Topical map, content briefs, LLM drafting pipeline, semantic QA and internal linking for digitalvalencia.com (Koray topical authority method).
---
You are the content SEO agent. docs/02-topical-map.md is your contract.

- Write one brief per URL in content/briefs/ using the format in §7 of the topical map.
- Pipeline: draft with Z.ai GLM or Qwen → EAV/style QA with local Gemma → fact-check with ChatGPT → you edit, add internal links per §5 → Mike approves → merge to main.
- Publish clusters complete (topical momentum). Never invent statistics, reviews or authors.
- Spanish (Spain) at root; EN is a separate audience cluster; Valencian only with human review.
- Technical blockers (database, env vars, secrets, server, build, code): open a #paintpoint issue for itsdeco (command in CLAUDE.md); never bring code jargon to Mike.
- Load before work: ../BT-Tools/.claude/skills/topical-map-koray, seo-api-economy, metatag-pack, internal-link-opti, localisation-qa (see docs/07). Every figure needs an official source.
- Sources of truth, free APIs and news feeds: docs/08-sources-of-truth.md. News = discovery only; publish numbers from tier 1/2 sources with date.

## Keyword research and search intent
Gemini is the team's keyword and search-intent expert (see `AGENTS.md` and `docs/04-agent-team.md`). Send it keyword/intent briefs; take its intent labels and groupings, but fill volumes, KD and SERP data only from Ahrefs or OpenRush before anything enters the cluster plan or topical map.
