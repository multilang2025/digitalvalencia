# 11 — Sourcing briefs for Manus and ChatGPT (copy-paste ready)

> One ready-to-paste file per brief, rules included: [`docs/sourcing/`](sourcing/). Agents with folder access (Codex, Manus) follow the work order in [`docs/sourcing/README.md`](sourcing/README.md) and write straight to `data/sourced/`. This page is the master copy; edit here, then regenerate.

Why: sourcing is delegated outside Claude to save tokens. Mike pastes each brief into **Manus** (agentic browsing, list building)
or **ChatGPT Deep Research** (verification, prices, official figures), then drops the result file into `data/sourced/`.
Claude/seo-content then builds the pages listed in `10-cluster-plan.md` from those files only.

## Shared rules — paste this block at the top of every brief

```
RULES
- Language of output: Spanish values, English column names.
- Every row needs: source_url (the page you actually read), source_publisher, checked_on (YYYY-MM-DD).
- Prefer primary sources: official sites, BOE/DOGV, Red.es, INE, Generalitat, the company's own website.
  News sites only to discover; confirm the fact on the primary source.
- If you cannot confirm a value, leave it empty and write why in "notes". Never estimate or invent.
- Businesses only. No personal data about private individuals (no personal emails, phones, home addresses).
  Business contact info published on the company's own site is fine.
- Do not copy text from websites. Write your own one-line descriptions (max 25 words).
- Output: one CSV file (UTF-8, comma-separated, header row) with exactly the columns listed, plus a short
  "method.md" saying which searches you ran and what you could not find.
```

Drop files as `data/sourced/<brief-id>_<yyyy-mm-dd>.csv` (+ `_method.md`). If a file contains anything private
(leads, partner terms), put it in `private/` instead — the repo is public.

---

## B1 — Digital agencies in Valencia (→ Manus)

```
TASK
Build a list of 60–100 real digital marketing / web agencies and freelancers-with-company based in Valencia city
and metro area (Paterna, Burjassot, Torrent, Mislata, Alboraya, Sagunto). Cover these service categories:
SEO, diseño web, tiendas online, Google Ads/SEM, redes sociales, analítica web, IA para empresas.
Find them via Google Maps, the companies' own websites, Clutch, Sortlist, Kit Digital agentes digitalizadores
directory (acelerapyme.gob.es), Google Partners and Meta Business Partners directories.

COLUMNS
name, website, city, district_or_municipality, services (semicolon list from the categories above),
kit_digital_agent (yes/no/unknown), google_partner (yes/no/unknown), founded_year, team_size_range,
languages (es;en;va…), google_rating, google_reviews_count, one_line_description, source_url, source_publisher, checked_on, notes
```

## B2 — Prices of digital services in Valencia and Spain (→ ChatGPT Deep Research)

```
TASK
Collect published price ranges for these services in Spain, with Valencia-specific data where it exists:
página web corporativa, tienda online (Shopify, WooCommerce), SEO mensual, gestión Google Ads (fee + typical
minimum ad spend), community manager mensual, desarrollo de app, mantenimiento web.
Use: agencies' public price pages (Valencia first, then rest of Spain), freelance platforms (Malt, Workana)
public rate data, industry surveys/reports with methodology. Record each price you find as its own row.

COLUMNS
service, tier (básico/medio/avanzado), price_min_eur, price_max_eur, billing (proyecto/mes/hora),
includes (short), provider_or_report, city_or_scope (Valencia/España), vat_included (yes/no/unknown),
year, source_url, source_publisher, checked_on, notes
```

## B3 — Digitalisation subsidies open to Valencian businesses (→ ChatGPT Deep Research)

```
TASK
List every current or announced subsidy/aid for digitalisation available to companies and autónomos in
Valencia (city), Comunitat Valenciana and national programmes: Kit Digital (current convocatoria and segments),
Kit Consulting, IVACE+i DIGITALIZA-CV, LABORA, Cámara Valencia programmes, Ajuntament de València / València Activa,
Diputació de València. Confirm amounts and deadlines on BOE, DOGV, Red.es or the official programme page.

COLUMNS
programme, administering_body, beneficiaries, company_size, amount_min_eur, amount_max_eur, what_it_covers,
status (abierta/cerrada/anunciada), open_date, close_date, official_bulletin_ref (BOE/DOGV id),
application_url, source_url, source_publisher, checked_on, notes
```

## B4 — Startup ecosystem: organisations, accelerators, coworkings (→ Manus)

```
TASK
Map Valencia's startup ecosystem. Verify these first: Startup Valencia, Lanzadera, Demium, Las Naves,
Marina de Empresas, EDEM, Angels, València Activa, Valencia Innovation Capital. Then add accelerators,
incubators, VC/business angel networks, university programmes (UPV Ideas, UV) and coworkings in Valencia city.
Also get the latest Observatorio Startup Comunitat Valenciana headline figures from the official PDF.

COLUMNS
name, type (asociacion/aceleradora/incubadora/startup_studio/inversor/coworking/centro_publico/universidad),
website, address_area, focus_sectors, programmes_or_calls, price_from_eur (coworkings only),
one_line_description, source_url, source_publisher, checked_on, notes
```

## B5 — Legal requirements for business websites in Spain (→ ChatGPT Deep Research)

```
TASK
Summarise, with citations to BOE / AEPD / EU texts, the legal requirements for a Spanish business website:
RGPD, LOPDGDD, LSSI-CE (aviso legal), cookies (AEPD guía de cookies, latest version), Consent Mode v2 relation
to EU consent rules, European Accessibility Act (applicability dates and who is covered in Spain).
One row per obligation.

COLUMNS
obligation, law_or_guideline, article_or_section, who_must_comply, what_to_do, penalty_range_if_stated,
effective_date, source_url, source_publisher, checked_on, notes
```

## B6 — AI adoption in Spanish and Valencian SMEs (→ ChatGPT Deep Research)

```
TASK
Find the latest official figures on AI use by companies: INE (Encuesta sobre el uso de TIC y comercio
electrónico en las empresas), Eurostat (isoc_eb_ai, region ES52 if available), ONTSI. Give Spain and
Comunitat Valenciana values where they exist, split by company size.

COLUMNS
indicator, geography, company_size, value, unit, reference_year, table_id, source_url, source_publisher, checked_on, notes
```

## B7 — Digital marketing training in Valencia (→ Manus)

```
TASK
List masters, postgraduate courses and bootcamps in digital marketing, analytics, UX and AI in Valencia:
UPV, UV, ESIC Valencia, EDEM, VIU, private bootcamps. Official programme pages only.

COLUMNS
programme, institution, format (presencial/online/híbrido), duration, price_eur, official_degree (yes/no),
next_start, url, source_url, source_publisher, checked_on, notes
```

## B8 — Digital events in Valencia, next 3 months (→ Manus, repeat monthly)

```
TASK
Find upcoming events in Valencia about digital marketing, SEO, ecommerce, AI, startups and tech:
Meetup groups, Luma, Valencia Digital Summit, Las Naves, Marina de Empresas, Cámara Valencia, universities,
WordPress Valencia, AI Tinkerers Valencia. Only events with a confirmed date and an official page.

COLUMNS
title, organiser, start_date, end_date, start_time, venue, address_area, format (presencial/online),
price (gratis/€ amount), topic (seo/ads/ecommerce/ia/startups/web/otros), language, official_url,
source_url, checked_on, notes
```

---

## After a file lands
1. seo-content checks a sample of rows against their `source_url` (spot-check ≥10%).
2. Valid rows go into `data/sources.json` (registry, see 08 §Scraping rules) and feed the page.
3. Update the status column in `10-cluster-plan.md`.
