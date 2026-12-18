# 05 — Keyword & competitor research (Ahrefs + OpenRush)

Pulled 2026-12-18. Market: Spain (es). Volumes = Ahrefs monthly searches, KD = Ahrefs Keyword Difficulty (0–100),
CPC in USD. SERP = OpenRush live snapshot, location Valencia, Spain.

## 1. Demand map (validates the core section)

| Keyword | Vol | KD | CPC | Target URL | Priority |
|---|---|---|---|---|---|
| agencia seo valencia | 2,600 | 5 | 2.50 | /servicios/seo-valencia/ | **P1 #1** |
| coworking valencia | 2,100 | 67 | 1.10 | /ecosistema/coworkings-valencia/ | P2 (hard) |
| digital nomad visa spain | 1,400 | 12 | 0.40 | /en/living-working/digital-nomad-visa-spain/ | **P2 EN #1** |
| diseño web valencia | 700 | 10 | 1.70 | /servicios/diseno-web-valencia/ | **P1** |
| lanzadera valencia | 600 | 0 | 0.90 | /ecosistema/aceleradoras/lanzadera/ | P2 |
| seo valencia | 500 | 4 | 3.00 | /servicios/seo-valencia/ (same page) | P1 |
| consultor seo valencia | 300 | 4 | 2.50 | /servicios/seo-valencia/ (section) | P1 |
| autonomo spain | 300 | 8 | 2.50 | /en/living-working/autonomo-spain/ | P2 EN |
| agencia marketing digital valencia | 250 | 57 | 1.90 | /directorio/agencias-marketing-digital/ | P1 (directory) |
| agencia sem valencia | 250 | 0 | **8.00** | /servicios/google-ads-valencia/ | **P1 (highest CPC)** |
| cuanto cuesta una pagina web | 250 | 1 | 1.20 | /precios/precio-pagina-web-valencia/ | P1 |
| precio seo mensual | 200 | 2 | 1.00 | /precios/precio-seo/ | P1 |
| community manager valencia | 200 | 0 | 0.60 | /servicios/redes-sociales-valencia/ | P1 |
| agencias de marketing en valencia | 150 | 46 | 1.10 | /directorio/agencias-marketing-digital/ | P1 |
| kit digital valencia | 150 | 0 | 2.00 | /ecosistema/ayudas-subvenciones/kit-digital/ | P1 |
| precio tienda online | 150 | 0 | 1.30 | /precios/precio-tienda-online/ | P1 |
| redes sociales valencia | 150 | 0 | 1.00 | /servicios/redes-sociales-valencia/ | P1 |
| master marketing digital valencia | 100 | 5 | **6.00** | /ecosistema/formacion/master-marketing-digital/ | P2 (lead-gen for schools) |
| web design valencia | 100 | n/a | 0.90 | /en/services/web-design-valencia/ | P2 EN |
| cuanto cuesta google ads | 90 | 3 | 1.40 | /precios/precio-google-ads/ (TP 6,400) | P1 |
| paginas web valencia / branding / startups valencia | 90 each | 45–55 | — | services/ecosystem | P2 |
| analitica web valencia | 80 | — | — | /servicios/analitica-web-valencia/ | P1 (legacy GTM link) |
| valencia digital summit | 80 | 0 | — | /eventos/ (mention, third-party event) | P2 |
| email marketing / desarrollo apps valencia | 50–70 | — | 4.00 apps | services | P2 |
| "digital valencia" (brand) | 10 | — | — | home | brand |

**Takeaways**
- The money keywords are **easy**: SEO, web design, SEM and price queries all have KD ≤ 10. A new site with clean topical coverage can rank.
- **Price cluster** (`/precios/`) has KD 0–3 and high traffic potential (e.g. *cuanto cuesta google ads*, TP 6,400): fastest win.
- Agency-head terms (*agencia marketing digital valencia*, KD 57) are won by **directories/comparisons**, not agencies (see §2). This confirms the directory model.
- EN demand is concentrated in **digital nomad visa / autónomo**, not services: keep `/en/` as a living-and-working cluster plus core services.
- Valencian (`va`) queries have negligible volume, so it stays P3 as planned.

## 2. Who wins the SERP

Live SERP for *agencia marketing digital valencia* (Valencia): AI Overview, **local pack**, *compare sites*, People Also Ask.
Organic top 10 = **Sortlist ×3**, a chamber-of-commerce listing (cambramallorca OAP), 2 comparison articles, 4 agencies.

PAA to answer on directory/price pages:
- ¿Cuáles son las mejores agencias de marketing digital en Valencia?
- ¿Cuánto cobra / cuánto cuesta una agencia de marketing digital?

Competitors across 8 seed keywords (OpenRush, Spain):

| Type | Domains |
|---|---|
| Directories / marketplaces (**direct model rivals**) | sortlist.es, cronoshare.com, topioo.es, beedigital.es |
| Local agencies ranking broadly | idital.com, okisam.com, neuronadigital.es, xufa.es, dusnic.es, softalian.com, isocialweb.agency, tandemmarketingdigital.com, multiconversion.com, kinovo.es |
| Freelancers / personal brands | uncommunitymanager.es, begoromero.com, lidialandete.com |

Positioning gap: Sortlist is generic and pan-European. Nobody owns **Valencia-specific, data-backed** comparison + prices +
ecosystem + events. That is our source context.

## 3. Changes applied to the topical map
- P1 order: `/servicios/seo-valencia/` → `/precios/*` → `/servicios/google-ads-valencia/` → `/servicios/diseno-web-valencia/` → `/directorio/agencias-marketing-digital/` → `kit-digital`.
- Directory pages must answer "mejores agencias" with transparent criteria (methodology page), real data, no paid ranking disguised as editorial.
- Get a **Google Business Profile** for Digital Valencia (local pack is present on core SERPs). This needs a real address, so Mike decides.

## 4. Next research (seo-content / seo-outreach, via Manus + Ahrefs)
- Full keyword universe per service (matching terms, PAA) → `research/keywords-<service>.csv`
- Content gap vs sortlist.es and the top 3 agencies
- Event-organiser and ecosystem entity list (aceleradoras, coworkings, schools) for `/ecosistema/` and outreach
