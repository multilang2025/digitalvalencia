# 10 — Cluster plan: every P1 page, its query, links and data needs

> **Note 2026-12-20:** the vision changed (see CLAUDE.md → Vision). Directory and competitor-comparison pages are dropped; this plan is to be rewritten around our own services, tariffs and case studies. Sections about the directory, `mejores agencias` queries and B1 are obsolete.


Owner: seo-content. Source: `02-topical-map.md` (structure), `research/ahrefs-serp-es-digital-valencia.md` + `research/gemini-user-intent-digital-valencia.md` (brand-query intents), `05-keyword-competitor-research.md` (demand), `08-sources-of-truth.md` (data).
This is the production backlog. A page is **built** only when its data rows exist in `data/sourced/` (see `11-sourcing-briefs.md`).

Status: ✅ live (real content) · 🟡 live as prototype (sample data) · ⬜ to build.
"Needs" = the sourcing file(s) the page waits for (brief ID in `11-sourcing-briefs.md`).

## Linking rules recap (from 02 §5)
Guide → its service page (anchor = shared attribute). Service → 2–4 guides max. Hub ↔ all children. Child → hub + 2–3 siblings.

---

## Cluster A — Servicios (core, money pages)

Hub `/servicios/` ⬜ · Every service page follows the EAV order in 02 §2 (definition → precio → cómo elegir → proceso → errores → local → proveedores → FAQ → dato único).

| URL | Main query | Status | Links out (guides) | Needs |
|---|---|---|---|---|
| /servicios/seo-valencia/ | agencia seo valencia | 🟡 | guias/seo/seo-local, guias/seo/google-business-profile, precios/precio-seo | B1, B2 |
| /servicios/diseno-web-valencia/ | diseño web valencia | ⬜ | guias/web/wordpress, guias/web/core-web-vitals, precios/precio-pagina-web-valencia | B1, B2 |
| /servicios/tiendas-online-ecommerce-valencia/ | tienda online valencia | ⬜ | guias/ecommerce/shopify, guias/ecommerce/woocommerce, precios/precio-tienda-online | B1, B2 |
| /servicios/google-ads-valencia/ | agencia sem valencia | ⬜ | guias/publicidad/google-ads ✅, precios/precio-google-ads | B1, B2 |
| /servicios/redes-sociales-valencia/ | community manager valencia | ⬜ | guias/redes-sociales/instagram, precios/precio-community-manager | B1, B2 |
| /servicios/analitica-web-valencia/ | analítica web valencia | ⬜ | guias/analitica-web/google-tag-manager ✅, guias/analitica-web/ga4 | B1 |
| /servicios/inteligencia-artificial-empresas-valencia/ | ia para empresas valencia | ⬜ | guias/ia/ia-para-pymes, guias/ia/automatizaciones | B1, B6 |

## Cluster B — Precios (core, highest commercial intent, KD 0–3)

Hub `/precios/` ⬜ · Each page: price table by tier, factors, what's included, Valencia vs Spain, sources line. Never publish a price without a source row.

| URL | Main query | Status | Links to service | Needs |
|---|---|---|---|---|
| /precios/precio-pagina-web-valencia/ | cuánto cuesta una página web en valencia | 🟡 | diseno-web-valencia | B2 |
| /precios/precio-seo/ | precio seo | ⬜ | seo-valencia | B2 |
| /precios/precio-google-ads/ | precio google ads | ⬜ | google-ads-valencia | B2 |
| /precios/precio-tienda-online/ | precio tienda online | ⬜ | tiendas-online-ecommerce-valencia | B2 |
| /precios/precio-community-manager/ | precio community manager | ⬜ | redes-sociales-valencia | B2 |
| /precios/precio-app/ | precio app | ⬜ | desarrollo-apps-valencia (P2) | B2 |

## Cluster C — Directorio (core conversion)

| URL | Status | Needs |
|---|---|---|
| /directorio/ + /directorio/<empresa>/ | 🟡 (6 sample profiles) | B1 (real agencies), Mike's own businesses with "Propiedad de Digital Valencia" badge |
| /directorio/<categoria>/ (seo, diseno-web, google-ads, redes-sociales, ecommerce, ia) | ⬜ | B1 |

## Cluster D — Guías (outer, authority)

Hub `/guias/` ✅ (seed) · Each guide: answer box, steps, mistakes, FAQ, 1 contextual link to its service.

| URL | Main query | Status | Links to service | Needs |
|---|---|---|---|---|
| /guias/analitica-web/google-tag-manager/ | google tag manager | ✅ | analitica-web-valencia | — |
| /guias/analitica-web/ga4/ | google analytics 4 | ⬜ | analitica-web-valencia | — (Google docs) |
| /guias/analitica-web/consent-mode-v2/ | consent mode v2 | ⬜ | analitica-web-valencia | B5 (legal sources) |
| /guias/publicidad/google-ads/ | google ads | ✅ | google-ads-valencia | — |
| /guias/publicidad/meta-ads/ | meta ads | ⬜ | redes-sociales-valencia | — |
| /guias/seo/seo-local/ | seo local | ⬜ | seo-valencia | — |
| /guias/seo/google-business-profile/ | google business profile | ⬜ | seo-valencia | — |
| /guias/seo/seo-para-ia/ | seo para ia / aio | ⬜ | seo-valencia | — |
| /guias/web/rgpd-lssi-cookies/ | aviso legal cookies web | ⬜ | diseno-web-valencia | B5 |
| /guias/web/core-web-vitals/ | core web vitals | ⬜ | diseno-web-valencia | — |
| /guias/ia/ia-para-pymes/ | ia para pymes | ⬜ | inteligencia-artificial-empresas-valencia | B6 |

## Cluster E — Ecosistema (outer, local authority + PR)

Hub `/ecosistema/` ⬜

| URL | Main query | Status | Needs |
|---|---|---|---|
| /ecosistema/ayudas-subvenciones/ (hub) | ayudas digitalización valencia | ✅ 2026-12-20 (IVACE Digitaliza-CV inside the hub; re-check ivace.es for the next call) | B3 |
| /ecosistema/ayudas-subvenciones/kit-digital/ | kit digital valencia | 🟡 (amounts to verify) | B3 |
| /ecosistema/ayudas-subvenciones/ivace-digitaliza/ | ayudas ivace digitalización | ⬜ (own page once a new call is published) | B3 |
| /ecosistema/startups-valencia/ | startups valencia | 🟡 (descriptions to verify) | B4 |
| /ecosistema/aceleradoras/ | aceleradoras valencia | ✅ 2026-12-20 (Lanzadera, Demium, VIC 2025 programmes; re-check calls yearly) | B4 |
| /ecosistema/coworkings-valencia/ | coworking valencia | ⬜ | B4 |
| /ecosistema/formacion/ | máster marketing digital valencia | ⬜ | B7 |

## Cluster F — Eventos (historic continuity)

| URL | Status | Needs |
|---|---|---|
| /eventos/ | 🟡 (5 sample events) | B8 (monthly) |
| /eventos/valencia-digital-summit/ | ✅ (VDS 2027, 20–21 oct; facts from vds.tech, re-check quarterly) | — |
| /eventos/<año>/<evento>/ | ⬜ (Event schema) | B8 |

## Cluster G — E-E-A-T pages (required before launch)

/sobre-nosotros/ · /metodologia/ · /autores/<autor>/ · /contacto/ — all ⬜. Needs: Mike (real author names, bios, photo). No invented people.

---

## Build order (P1)
1. Precios cluster (B2) → quickest wins, KD 0–3.
2. Servicios SEO, diseño web, Google Ads (B1 + B2).
3. Kit Digital + ayudas hub (B3) — time-sensitive.
4. Directory with real agencies (B1).
5. Guides that need no sourcing (GA4, SEO local, GBP, Core Web Vitals) — fill gaps between data drops.
6. E-E-A-T pages as soon as Mike gives author details.

---

## Services built 2026-12-20 (real content, from mikebastin.com/services/*)

Content lives in `app/data/services.js`, rendered by `app/components/ServicePage.js`. Volumes: Ahrefs, Spain, 2026-12-20 (CPC in USD).

| URL | Main keyword (vol / KD) | Also targets |
|---|---|---|
| /servicios/ | marketing digital valencia (350 / 40) | hub |
| /servicios/seo-valencia/ | servicio seo valencia (head term 'agencia seo valencia' 2,600 / 5 now belongs to the HOME, see 12-editorial-style.md) | seo valencia 500, consultor seo valencia 300 / 4, posicionamiento seo valencia 500 / 32, seo local valencia 600 / 42, auditoría seo gratis 250 / 27 |
| /servicios/seo-tecnico/ | seo técnico (250 / 1) | auditoría técnica, migraciones |
| /servicios/seo-para-ia-geo/ | posicionamiento en chatgpt (700 / 0) | geo seo 450 / 6, seo para ia 300 |
| /servicios/seo-internacional/ | seo internacional (250 / 0) | seo multilingüe 80 |
| /servicios/google-ads-valencia/ | agencia sem valencia (250 / 0, CPC $8) | agencia ads valencia 300 |
| /servicios/analitica-web-valencia/ | analítica web valencia (80) | configurar ga4 150 / 2 |

Built 2026-12-21 (ES + EN, content from mikebastin.com/es and globaprom.com/es, no prices published): `/servicios/seo-local-valencia/` (seo local 1600 / seo local valencia 600), `/servicios/automatizacion-de-procesos/` (automatización de procesos con ia 900 / sin ia 600), `/servicios/desarrollo-software-a-medida-valencia/` (software a medida 800 / desarrollo de software a medida 450 / ... valencia 60), `/servicios/consultoria-ia-valencia/` (consultoría inteligencia artificial 200, consultoría ia 90, ... valencia 50). Ahrefs Spain, checked 2026-12-21. Open: diseño web (diseño web valencia 700) and redes sociales pages are not built (not confirmed as services). Prices are not published until Mike supplies "desde" tariffs. Case studies are unnamed or public ones from mikebastin.com, no figures.


## Guides built 2026-12-20 (cluster D, ES + EN, from Google's own documentation)

Data: `app/data/guides.js`, rendered by `app/components/GuidePage.js`. Each fact links to the official source where it sits.

| ES URL | EN URL | Source checked |
|---|---|---|
| /guias/seo/seo-local/ | /en/guides/seo/local-seo/ | Google Business Profile help, "Improve your local ranking" |
| /guias/seo/google-business-profile/ | /en/guides/seo/google-business-profile/ | same |
| /guias/web/core-web-vitals/ | /en/guides/web/core-web-vitals/ | web.dev, "Web Vitals" (LCP 2.5 s, INP 200 ms, CLS 0.1, 75th percentile) |
| /guias/analitica-web/ga4/ | /en/guides/web-analytics/ga4/ | Google Analytics help: set up for a website, key events |

Next in the backlog (no sourcing needed): Meta Ads, SEO para IA (guide; the service page already owns "posicionamiento en chatgpt"), consent mode v2 (needs legal sources), IVACE ayudas (needs B3), coworkings and aceleradoras (need B4).
Every new guide: add the pair in `i18n.js`, the row in `sitemap-pages.js`, the card in the `/guias/` hubs, and link it from its service in `GUIDE_FOR` (ServicePage.js).
