# 04 — Agentic team & orchestration

## 1. Humans (decision owners)

| Who | Owns | Final say on |
|---|---|---|
| **Mike** | Business, source context, budget, publishing approval | Anything public, anything that costs money |
| **itsdeco** | Stack & infra (Hostinger VPS, Docker, deploy webhook, DNS/Cloudflare), **#paintpoint**, **secrets & environment variables** | Architecture, every `.env` value, every credential, server access |

Agents never hold, read, generate or paste secrets. When a task needs a new env var, the agent adds the **name** to
`.env.example`, opens a PR, and asks itsdeco to wire the value (and the Docker build arg if it is `NEXT_PUBLIC_*`).

## 2. Agent roster (Claude Code subagents in `.claude/agents/`)

| Agent | Mission | Owns (files) | Hands off to |
|---|---|---|---|
| `cto` | Architecture, code quality, CI, performance, security review, implements itsdeco's stack decision | `app/`, `lib/`, `next.config.js`, CI | itsdeco (infra/secrets), seo-technical |
| `marketing` | Source context, positioning, brand voice, offers, lead funnel, social & newsletter, KPIs | `docs/marketing/`, `content/brand-voice.md` | web-designer, seo-content |
| `web-designer` | **Owns the design system `.md`**: tokens, components, layouts, accessibility; turns Claude Design / Stitch explorations into the spec | `DESIGN.md`, `design/tokens.json`, `design/explorations/` | cto (implementation) |
| `seo-technical` | Crawlability, rendering, schema, hreflang, sitemaps, CWV, redirects, disavow, GSC | `seo/`, `app/sitemap*`, `app/robots*`, schema helpers | cto |
| `seo-content` | Topical map, briefs, LLM drafting pipeline, semantic QA, internal links, refreshes | `docs/02-topical-map.md`, `content/briefs/`, `content/` | marketing (voice), seo-technical |
| `seo-outreach` | Link reclamation, digital PR from studies, local citations, partnerships, event community | `seo/outreach/`, `seo/disavow.txt` (proposes) | Mike (sends anything external) |

**Orchestrator** = the main Claude Code session ("producer"). It reads this file, breaks work into tickets
(GitHub Issues labelled `agent:<name>`), dispatches subagents, and merges results through PRs. **No agent pushes to `main`**:
`main` deploys to production. Everything goes through a PR that Mike (content/public) or itsdeco (infra) approves.

## 3. External tools & LLM pool: who does what

| Tool | Role | Used by | Input → Output | Never |
|---|---|---|---|---|
| **Claude Code (Opus)** | Orchestrator, code, final editor, QA gate | all | tickets → PRs | push to main, touch secrets |
| **Claude Design** | UI exploration, high-fidelity prototypes, design-system drafts | web-designer | DESIGN.md + brief → prototypes → back into DESIGN.md | ship code directly |
| **Google Stitch** | Fast screen variants (mobile/desktop) from a prompt, export to Figma/HTML for reference | web-designer | DESIGN.md tokens → 3–5 variants per template | be the source of truth (DESIGN.md is) |
| **Pomelli** (Google Labs) | Brand DNA extraction + on-brand social/ad campaign assets once the site is live | marketing | live site URL → brand kit, campaign creatives | publish without Mike |
| **Manus** | Long-running web research: SERP/competitor sweeps, ecosystem entity lists (agencies, events, aceleradoras), outreach prospect lists | seo-content, seo-outreach | research ticket → CSV/MD in `research/` | contact anyone |
| **ChatGPT** | Second opinion: adversarial fact-check, headline/meta variants, hero images | seo-content, marketing | draft → review notes | final copy |
| **Z.ai (GLM)** | Low-cost bulk first drafts of outer-section articles from briefs; code assist on boilerplate | seo-content, cto | brief → draft | publish unreviewed |
| **Qwen** | Multilingual first pass ES↔EN↔VA, structured extraction (tables, FAQs) | seo-content | ES page → EN/VA draft | Valencian without human review |
| **Gemma (local, Ollama)** | Private/offline work: classify backlinks for disavow, entity/attribute coverage QA on drafts, process GSC/analytics exports, PII-safe tasks | seo-technical, seo-content | private data → labels/scores (stays on machine) | leave the machine; receive secrets |

Pipeline for one content page:
`brief (seo-content/Claude)` → `draft (GLM or Qwen)` → `EAV coverage + style lint (Gemma)` → `fact-check (ChatGPT)` →
`edit & internal links (Claude)` → `PR` → `Mike approves` → merge.

## 4. Cadence

- **Weekly**: orchestrator posts a status report (shipped / blocked / next) to the issue tracker; blockers on secrets/infra go to itsdeco via #paintpoint.
- **Per cluster**: seo-content opens one PR with the whole cluster (see topical momentum).
- **Monthly**: seo-technical crawl + GSC review; seo-outreach link report; marketing KPI report.

## 5. Guardrails

1. No secrets in any LLM prompt, any repo file, any issue. Only itsdeco handles values.
2. No link buying, PBNs or automated outreach. Outreach drafts are sent by a human.
3. No fake reviews, fake authors or invented statistics. Every number has a source or our own dataset.
4. No impersonation of the former site's organisers or brands.
5. AI-drafted content is always human-edited and carries a real author.
