# 07 — Recipes inherited from BT-Shared & BT-Tools

The BeTranslated sibling repos already solved many of our problems. Agents **load these skills from the sibling folders**
(they sit next to this repo: `../BT-Tools`, `../BT-Shared`). Read the SKILL.md, then adapt (most are written in French and
assume the BT layout). Do not copy BT-specific data (site lists, outreach partners, client prompts) into this public repo.

| # | Recipe | Source (relative to this repo) | Used by | When |
|---|---|---|---|---|
| 1 | **expired-domain-dd**: DR, RD profile, history, verdict | `../BT-Tools/.claude/skills/expired-domain-dd/SKILL.md` | seo-technical, seo-outreach | Done once (docs/01); rerun before launch |
| 2 | **topical-map-koray**: central entity → sections → URLs → bridges → 16-week order, xlsx + md | `../BT-Tools/.claude/skills/topical-map-koray/SKILL.md` | seo-content, marketing | Turn docs/02 into the xlsx deliverable |
| 3 | **seo-api-economy**: batch seeds, filter in query, limit 50–70, named Ahrefs tools | `../BT-Tools/.claude/skills/seo-api-economy/SKILL.md` | all SEO agents | **Before every Ahrefs/Semrush pull** |
| 4 | **post-launch-check**: robots/noindex, one-hop redirects, legacy URLs, sitemaps, schema, OG, CWV | `../BT-Tools/.claude/skills/post-launch-check/` | seo-technical | On the placeholder now; at launch |
| 5 | **technical-seo-pass**: bot 403s, canonicals, lastmod, `old-urls-check.mjs`, **IndexNow** workflow | `../BT-Shared/.claude/skills/technical-seo-pass/` | seo-technical, cto | Legacy 301 matrix (seo/legacy-redirects.csv); IndexNow at launch |
| 6 | **Hreflang master + validator** (JSON → reciprocity/x-default test that fails the build) | `../BT-Shared/data/hreflang-digital.json`, `../BT-Shared/tools/validate-hreflang-digital.mjs` | seo-technical, cto | Adapt for es-ES / en / ca-ES-valencia |
| 7 | **Deploy recipe**: VPS Docker + Traefik + deploy-webhook, standalone Next on node:22-alpine | `../BT-Shared/docs/hebergeurs.md` | cto → itsdeco | Matches our Dockerfile; itsdeco owns |
| 8 | **internal-link-opti**: tiered links (money pages, orphans, pos 11–20), report-only until `--apply` | `../BT-Tools/.claude/skills/internal-link-opti/SKILL.md` | seo-content | After first clusters ship |
| 9 | **backlink-opportunities**: audit → link competitors → RD buckets (free/exchange/paid) → risk filter → monthly | `../BT-Tools/.claude/skills/backlink-opportunities/SKILL.md` | seo-outreach | Monthly; feeds docs/06 |
| 10 | **link-outreach**: Gmail labels, batches of 20, **drafts only, Mike sends**, outreach log | `../BT-Shared/.claude/skills/link-outreach/SKILL.md` | seo-outreach | From month 1 |
| 11 | **gsc-expert**: near-miss keywords, CTR, cannibalisation, indexing | `../BT-Tools/.claude/skills/gsc-expert/SKILL.md` | seo-content, seo-technical | After launch |
| 12 | **metatag-pack**: title, 160-char description, slug, OG, X card, JSON-LD | `../BT-Tools/.claude/skills/metatag-pack/SKILL.md` | seo-content | Every page |
| 13 | **localisation-qa** + **locale-register** | `../BT-Tools/.claude/skills/localisation-qa/`, `locale-register/` | seo-content | Every /en/ and /va/ page |
| 14 | **bt-schema-auditor** agent (read-only JSON-LD audit) | `../BT-Shared/.claude/agents/bt-schema-auditor.md` | seo-technical | Template for our schema checks |
| 15 | **BlogPosting entities**: articleSection, wordCount, about/mentions with Wikidata sameAs (API-verified) | `../BT-Shared/docs/LESSONS-2026-12-16.md` §8 | seo-content | Entity SEO (Koray) |
| 16 | **QA scripts**: long words, glued text, H1 size, redirects, CLAUDE.md size < 15k chars | `../BT-Shared/qa/` | cto, web-designer | CI (RFC 0002) |
| 17 | **Design rules + PLAYBOOK-HUBS**: no "01" AI tells, harmonised cards, light+dark, 390/1440 captures, copy in data files | `../BT-Shared/RULES.md` (9–12, 23, 25, 32, 34 bis), `../BT-Shared/docs/PLAYBOOK-HUBS.md` | web-designer | Seed DESIGN.md |
| 18 | **og-engine**: 1200×630 OG cards via `ImageResponse` | `../BT-Shared/og-engine/` | web-designer, cto | Parametrise labels per language first |
| 19 | **Multi-LLM protocol**: Claude orchestrates; others propose on their own branches; target reservation `site\|URL\|locale\|file`; proof ladder proposed → committed → validated → deployed → verified | `../BT-Shared/docs/VEILLE-MULTI-LLM-2026-11-28.md` | orchestrator | Applied in docs/04 §3 |
| 20 | **Model tiers**: Haiku/Sonnet for collection and checks, Opus for fact audits and style | `../BT-Shared/CLAUDE.md`, `../BT-Tools/learn/pick-your-claude` | cto | Set `model:` on every agent call |
| 21 | **Claude Code config**: settings allowlist, PreToolUse read-only hook, `/ship-tool` checklist ending with live URL + unverified items | `../BT-Tools/.claude/settings.json`, `hooks/`, `commands/ship-tool.md` | cto | Mirror after RFC 0002 |
| 22 | **Official-sources registry**: every figure needs a read official source | `../BT-Shared/data/official-sources.json` | seo-content | Build ours: BOE, DOGV, Ajuntament de València, Red.es (Kit Digital), INE |

## House rules inherited (apply here too)
- **301, one hop**, never 302/307/308.
- Every figure has an official source (BT rule 3). No author byline without the person's consent (rule 21).
- SEO pages mention GEO (AI search) too, without promises (rule 5).
- No em dash in titles/metas (rule 12). Body opens on an H2 of 45–75 characters (rule 24).
- `npm run build && git commit -- <paths> && git push`, never `git add -A` in shared folders (LESSONS 2026-12-08).
- An approval does not carry over from one session to another (LESSONS §13).
- After every deploy, surface the live URL. Pull before editing.
- Ask Mike only multiple-choice questions, recommended option first. Never message anyone before 10:00 Madrid.
- A lesson that repeats becomes a rule or a QA check. Keep `docs/LESSONS-YYYY-MM-DD.md` here too.
- Times in CET/CEST.

## Where BT conventions do **not** apply (decided for digitalvalencia)
| BT convention | digitalvalencia |
|---|---|
| Rule 31: one batched push after 17:00 | Not adopted yet. itsdeco to decide in RFC 0002 (A7). Note: VPS build serialisation applies (see below) |
| Rule 15: merge only on Mike's explicit request in the turn | **Kept**: agents merge to `main` only when Mike asks in the session |
| "Claude only" vs multi-LLM | ChatGPT, Manus, Z.ai, Qwen **propose only** (drafts/branches/files); Claude edits and merges. Gemma local = private data only |
| WordPress connectors, client skills | Not applicable (Next.js) |
| French-only og-engine/media bucket | Parametrise before reuse |

## Watch-outs
- **Shared VPS**: BT runs several sites on the same Hostinger VPS, with one Docker build at a time per host. itsdeco must serialise our builds (RFC 0001 #1).
- **Topic overlap with Valenciamove** (relocation to Valencia, same owner): the `/en/living-working/` cluster must not cannibalise it. Split: Valenciamove = moving and relocation services; Digital Valencia = working and doing digital business. Link between them where it helps the reader.
