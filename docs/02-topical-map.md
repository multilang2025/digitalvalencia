# 02 — Topical map & semantic content network (Koray Tuğberk GÜBÜR method)

> **Note 2026-12-20:** the vision changed (see CLAUDE.md → Vision). Directory and competitor-comparison pages are dropped; this plan is to be rewritten around our own services, tariffs and case studies. Sections about the directory, `mejores agencias` queries and B1 are obsolete.


Status: **proposal: Mike must confirm the Source Context (§1) before content production starts.**
Owner: seo-content agent. Reviewers: marketing, seo-technical.

---

> Data behind the priorities: [`05-keyword-competitor-research.md`](05-keyword-competitor-research.md). Top P1 targets: *agencia seo valencia* (2.6k, KD 5), the `/precios/` cluster (KD 0–3), *agencia sem valencia* (CPC $8).

## 1. Source Context: why the site exists and how it makes money

Koray's rule: the topical map comes from the **source context** (business model and monetisation), not from keyword lists.

**Proposed source context:**
> *Digital Valencia is the independent reference hub for doing digital business in Valencia: choosing and hiring
> digital services (web, SEO, ads, AI, localisation), keeping up with the local digital ecosystem, and learning digital marketing
> with a Valencian lens.*

Monetisation (in order): (1) qualified **lead generation** for digital services (quote requests routed to vetted
providers or our own network), (2) **featured listings** in the providers directory, (3) **events/sponsorship**, which brings back the
historic community angle, (4) newsletter sponsorship.

Why this one: it matches the domain's **historical topical relevance** (Valencia + digital marketing + events, see
`01-domain-history.md`), so surviving legit links (meetup.com, cac.es, emprenemjunts.es, kschool.com…) are on-topic.

| Koray component | Definition for digitalvalencia.com |
|---|---|
| **Central Entity** | *Valencia's digital business ecosystem* (Valencia ↔ digital marketing/services) |
| **Central Search Intent** | "find / choose / understand digital services and opportunities in Valencia" |
| **Core Section** (monetised, high-intent) | Services in Valencia + providers directory + quote flow |
| **Outer Section** (authority, informational) | Guides, ecosystem, events, studies, doing-business-in-Valencia (EN) |
| **Contextual bridges** | Every outer page links to ≥1 core page through an attribute they share (e.g. guide "GA4 migration" → service "analítica web Valencia") |

## 2. Entity–Attribute map (EAV) for the core entity "servicio digital en Valencia"

Every service page must cover these **attributes** in this order (root → rare → unique):

1. Definition / scope (root)
2. Price ranges in Valencia (€/month, €/project), with **original data** from our quote requests and provider survey
3. How to choose a provider (criteria checklist)
4. Process & timelines
5. Common mistakes / risks
6. Local specifics: Valencian market, sectors (turismo, agro, cerámica, logística-puerto, startups), subsidies (Kit Digital, IVACE)
7. Providers in Valencia (directory block → core conversion)
8. FAQs from real People-Also-Ask + our lead forms
9. **Unique** attribute: Valencia-only data point (survey, salary, case study) → Knowledge-Based Trust

## 3. Topical map (hierarchy = URL = internal-link flow)

Root language at `/` = **Spanish** (see `03-language-strategy.md`). Counts are the planned page counts per phase.

### CORE SECTION

```
/servicios/                                   ← hub (P1)
  seo-valencia/                               (P1)
  diseno-web-valencia/                        (P1)
  tiendas-online-ecommerce-valencia/          (P1)
  google-ads-valencia/                        (P1)
  redes-sociales-valencia/                    (P1)
  analitica-web-valencia/                     (P1)  ← historic GTM/analytics event links land near here
  inteligencia-artificial-empresas-valencia/  (P1)
  traduccion-localizacion-web-valencia/       (P2)  ← contextual bridge to multilingual sites
  email-marketing-valencia/                   (P2)
  branding-valencia/                          (P2)
  desarrollo-apps-valencia/                   (P2)
  consultoria-transformacion-digital/         (P2)
  <servicio>-<municipio>/                     (P3, ONLY where we have ≥3 real providers + local data:
                                               Paterna, Torrent, Gandia, Sagunto, Alzira, Castellón*, Alicante*)
/directorio/                                  ← providers directory (P1 skeleton, P2 populated)
  <categoria>/  <empresa>/                    (Organization/LocalBusiness schema, reviews only if genuine)
/presupuesto/                                 ← quote request flow (conversion)
/precios/                                     ← "cuánto cuesta…" cluster (P1: 6 pages, high commercial intent)
  precio-pagina-web-valencia/ precio-seo/ precio-google-ads/ precio-tienda-online/ precio-community-manager/ precio-app/
```

### OUTER SECTION

```
/guias/                                       ← learning hub (P1)
  seo/            (keyword research, SEO local, Google Business Profile, SEO técnico, link building, SEO para IA/AIO)
  publicidad/     (google-ads, meta-ads, tiktok-ads, linkedin-ads)
  analitica-web/  (ga4, google-tag-manager, looker-studio, consent-mode-v2)
  web/            (wordpress, headless, velocidad/core-web-vitals, accesibilidad, legal: RGPD/LSSI/cookies)
  ecommerce/      (shopify, woocommerce, marketplaces)
  ia/             (IA para pymes, automatizaciones, agentes, prompts para marketing)
  redes-sociales/ (instagram, linkedin, tiktok para negocios locales)
/ecosistema/                                  ← Valencia ecosystem (P1–P2)
  startups-valencia/  aceleradoras/ (Lanzadera, Demium, Startup Valencia…)  coworkings-valencia/
  ayudas-subvenciones/ (Kit Digital, IVACE, Ayuntamiento)  formacion/ (UPV, UV, bootcamps, másteres)
  empleo-digital-valencia/ + salarios-marketing-digital-valencia/ (annual study → linkable asset)
/eventos/                                     ← historic continuity: calendar + archive (P1 calendar, recurring)
  <año>/<evento>/   (Event schema; legacy /eventos/* 301 here)
/estudios/                                    ← original research (P2, outreach fuel)
  estado-digital-pymes-valencianas-2027/  precios-servicios-digitales-valencia-2027/
/actualidad/                                  ← news (only ecosystem news; low volume, freshness signal)
/sobre-nosotros/ /metodologia/ /autores/<autor>/ /contacto/   ← E-E-A-T + KBT pages (P1)
```

### EN section (`/en/`): different audience, not a 1:1 copy

```
/en/                       hub: "Doing digital business in Valencia"
/en/services/…             mirrors core P1 services (hreflang pairs)
/en/living-working/        digital nomad visa Spain, autónomo setup, coworkings, cost of living for remote workers
/en/startup-ecosystem/     for foreign founders/investors
/en/events/                English-friendly events
```

## 4. Query templates (for briefs and programmatic patterns)

| Template | Example | Section |
|---|---|---|
| `[servicio] en Valencia` | agencia SEO en Valencia | core |
| `precio/cuánto cuesta [servicio] (en Valencia)` | cuánto cuesta una página web en Valencia | core/precios |
| `mejores [proveedores] Valencia` | mejores agencias de marketing digital Valencia | directorio |
| `[servicio] para [sector]` | marketing digital para restaurantes Valencia | core P2 |
| `cómo [tarea] [herramienta]` | cómo instalar GA4 con Tag Manager | guías |
| `eventos [tema] Valencia [mes/año]` | eventos marketing digital Valencia enero 2027 | eventos |
| `ayudas [digitalización] Comunitat Valenciana` | ayudas Kit Digital Valencia 2027 | ecosistema |
| `[tema] salary/visa/coworking Valencia` | digital nomad visa Valencia | EN |

## 5. Internal linking rules (contextual flow)

1. Outer → Core: every guide has ≥1 contextual link to its service page, with anchor = the shared attribute (never "click here").
2. Core → Outer: service pages link only to the 2–4 **most relevant** guides (keeps PageRank concentrated on core).
3. Hubs link to all children; children link to hub + 2–3 siblings (same attribute group).
4. Homepage links to: core hubs, latest study, events calendar, top 6 money pages. Nothing else.
5. Anchor text variety: semantically close variants, max 1 exact-match per page.
6. Breadcrumbs everywhere (BreadcrumbList schema) mirror the URL hierarchy.

## 6. Publishing plan (topical momentum)

| Phase | Window | Pages | Focus |
|---|---|---|---|
| P0 | Weeks 0–2 | 0 public (noindex placeholder live) | GSC, disavow, redirects, design system, stack decision |
| P1 | Weeks 3–10 | ~45 | Core hubs + 7 services + 6 precios + guides seeds + E-E-A-T pages + events calendar |
| P2 | Months 3–5 | +80 | Remaining services, directory populated, sector pages, ecosystem, EN core, first study |
| P3 | Months 6–12 | +150 | Guides depth, municipio pages (data-gated), recurring events, annual studies, Valencian (`/va/`) core |

Publish in **batches per cluster** (whole cluster at once), not one random article at a time, which signals topical completeness.
Steady cadence after launch: ≥3 pages/week. Never let a cluster sit half-done for months.

## 7. Content brief format (every page)

`/content/briefs/<slug>.md` frontmatter:
```yaml
url: /servicios/seo-valencia/
section: core            # core | outer
central_entity: SEO en Valencia
macro_context: elegir y contratar SEO en Valencia
search_intent: commercial
attributes: [definicion, precio, como-elegir, proceso, errores, especificidades-locales, proveedores, faq, dato-unico]
query_templates: ["agencia seo valencia", "precio seo valencia", "consultor seo valencia"]
heading_vector: [H1, H2…]            # ordered, question-led H2s
internal_links_out: [/precios/precio-seo/, /guias/seo/seo-local/]
entities_to_mention: [Google Business Profile, Kit Digital, Ruzafa…]
unique_data: "encuesta proveedores 2027 – precio medio mensual"
author: <real person>
llm_pool: draft=GLM|Qwen, edit=Claude, factcheck=ChatGPT, qa=Gemma
```

Writing rules: answer first (first sentence after each H2 answers the H2), one macro context per page,
no fluff/intros, numbers with sources, Spanish from Spain (tú, € with space: `1.200 €`), dates absolute.
