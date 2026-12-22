# 08 — Sources of truth, free APIs and news feeds (Valencia digital business)

Owner: seo-content (editorial use) · cto (any automated fetching) · researched 2026-12-18.
Rule (inherited from BT rule 3): **every figure published needs a primary source that was actually read**, with date.
News is for *discovering* stories; the number we publish must come from tier 1 or 2.

Status legend: ✅ endpoint confirmed in official docs · 🔎 exists, exact endpoint/table still to verify · 🔑 needs a key/OAuth (→ #paintpoint for itsdeco, variable NAME only)

## Tier 1 — Official data (publishable facts)

| Source | What it gives us | Access | Status | Feeds cluster |
|---|---|---|---|---|
| **Ajuntament de València – Dades Obertes** (opendata.vlci.valencia.es) | City datasets: businesses/activities, districts, population, events, mobility | CKAN API (`/api/3/action/package_search?q=`) | ✅ CKAN · attribution required: "Fuente: Ajuntament de València – Dades Obertes" + date | ecosistema, barrios, estudios |
| **Ajuntament – Oficina d'Estadística** (valencia.es/estadistica) | DIRCE companies in the city, by year; socio-economic indicators (PDF/XLS) | Download | 🔎 | estudios, precios context |
| **Generalitat – Dades Obertes GVA** (dadesobertes.gva.es) | Regional datasets: subsidies, business registers, IVACE, LABORA | CKAN API `https://dadesobertes.gva.es/api/3/action/…` (anonymous read) | ✅ | ayudas, ecosistema |
| **Portal Estadístic GVA (PEGV)** | Regional statistics by province/municipality | Web + downloads | 🔎 API not confirmed | estudios |
| **INE** (ine.es) | DIRCE (companies by province, size, sector), ICT use in companies (TIC-E) by community, e-commerce, AI adoption | JSON API (`servicios.ine.es/wstempus/js/…`) + CSV per table (e.g. datos.gob.es "Empresas por provincia y estrato de asalariados", API id 39374) | ✅ API · 🔎 confirm table IDs and Valencia province code | estudios, guías, precios |
| **Red.es – Kit Digital** (red.es, kitdigital.red.es "Kit Digital 360°") | Kit Digital beneficiaries/amounts by region, rules, convocatorias, agentes digitalizadores | Open-data portal + PDFs | 🔎 regional breakdown to verify (a Nov-2025 ministry deck shows "Comunidad Valenciana +91.000", unit unclear: don't publish until confirmed) | **Kit Digital hub** |
| **BOE API** (boe.es/datosabiertos) | Laws, Kit Digital bases, official orders | REST JSON/XML, no key | ✅ | Kit Digital, legal guides |
| **BORME API** (`/datosabiertos/api/borme/sumario/{AAAAMMDD}`) | Daily Registro Mercantil acts: new companies (constituciones) in Valencia | REST, from 2009; filter Valencia + "Constitución" ourselves by parsing Section A docs | ✅ | monthly "nuevas empresas digitales en Valencia" study |
| **DOGV** (dogv.gva.es) | Regional subsidies (IVACE+i DIGITALIZA-CV, LABORA, Conselleria) | Web + PDF; RSS 🔎 | 🔎 | ayudas |
| **IVACE+i** (ivace.es) | Digitalisation subsidies for pymes (DIGITALIZA-CV calls, amounts, deadlines) | Web | 🔎 (2026 call reported closed; check next call) | ayudas |
| **Eurostat API** | ICT usage in enterprises, NUTS2 ES52 (Comunitat Valenciana) vs EU | JSON-stat REST, no key | ✅ (standard Eurostat API) | estudios (comparatives) |
| **ONTSI / Red.es** | Digitalisation of pymes reports by community | PDFs | 🔎 latest edition | estudios |
| **Cámara Valencia** | Business surveys, TICNegocios, ayudas summaries | PDFs/web | 🔎 | ayudas, ecosistema |

## Tier 2 — Credible ecosystem reports (quote with attribution)

| Source | Use |
|---|---|
| **Observatorio Startup Comunitat Valenciana** (Startup Valencia + Conselleria; 2026 ed. reports 1,852 startups, 23,250 jobs, €234M raised Jan–Sep 2026) | Ecosystem study, startup map. Get the official PDF before citing; media versions differ |
| **Ecosistema Startup** tech-companies report (1,103 companies, other methodology) | Only with methodology note; not comparable with the Observatorio |
| **Valencia Digital Summit (VDS)**, Lanzadera/Marina de Empresas, Las Naves, València Activa, Valencia Innovation Capital | Events, programmes, calls |
| **AMETIC** Barómetro Economía Digital, UPV Cátedra TME (digitalización empresarial CV, INE-based) | Regional digitalisation analysis |
| **Universities** (UPV, UV, VIU, ESIC, ESIC Valencia) | Courses list (formación cluster), expert quotes |

## Tier 3 — News & discovery (never the source of a number)

| Outlet / tool | Beat | Access |
|---|---|---|
| **Valencia Plaza** (Plaza Innovación, Economía) | Startups, investment, local tech | Web; RSS 🔎 (check `/feed` per section) |
| **El Referente** | Startups, VC, ecosystem reports | WordPress → RSS `/feed/` likely 🔎 |
| **Economía 3** | Regional business | Web/RSS 🔎 |
| **Valencia News**, **elperiodic.com** (has RSS), **Levante-EMV**, **Las Provincias**, **À Punt** | General + economy | RSS 🔎 |
| **GDELT DOC 2.0 API** | Free full-text news search, 65 languages incl. Spanish (e.g. `"kit digital" valencia`), timelines | ✅ free, no key; keep ≈1 request / 5 s |
| **Google Alerts → RSS** | Alerts for "Kit Digital Valencia", "startup valenciana", "agencia marketing Valencia" | Free, set up by Mike's Google account |
| **Google Trends** | Seasonality of our keywords (Kit Digital, nómada digital) | Web (no official free API) |

## Events (for `/eventos/`)

| Source | Access | Status |
|---|---|---|
| **Meetup GraphQL API** (`api.meetup.com/gql-ext`, `keywordSearch` / `eventsSearch`) | OAuth2, 500 points/min | 🔑 needs an app + token → #paintpoint when we build the events feed |
| **Eventbrite** | Public search API shut down (2019–20); only own-org events | ❌ for discovery; manual curation or organiser submissions |
| **Luma**, community calendars (WordPress Valencia, Mautic Meetup València, AI Tinkerers Valencia, VDS) | Manual / organiser submission form | 🔎 |
| **Club para la Innovación de la Comunitat Valenciana (CICV)** (clubinnovacioncv.com/eventos) | HTML, monthly check | ✅ own events only; skip Alicante/Castellón and members-only; dates sometimes conflict, confirm with the organiser |
| **València Innovation Capital** (valenciainnovationcapital.com/program-category/evento/) | HTML, monthly check | ✅ city programme incl. La Harinera and Las Naves; skip family/culture items; the date is often only on the event page |
| **Cámara Valencia** (camaravalencia.com/agenda-de-actividades) | HTML, monthly check; filters "IA & Digital Skills", "Marketing y Ventas" | ✅ best fit for SMEs (Tic Negocios sessions); many are online, mark the format |
| **Meetup groups** `ai-tinkerers-valencia`, `wordpress-valencia-meetup`, `producttank-valencia`, `valencia-digitalnomads-club` | `meetup.com/<group>/events/ical/` | ✅ every two weeks |
| **AI Tinkerers Valencia** (valencia.aitinkerers.org) | HTML event pages | ✅ about two events a month |
| **Eventbrite** organiser pages (València Innovation Capital and others), city search | HTML with JSON-LD dates | ✅ for discovery; filter other provinces |
| **CEEI Valencia** (ceeivalencia.emprenemjunts.es) | HTML; blocks some automated requests | 🔎 |
| **Lanzadera / Marina de Empresas** | No dated events page found (checked 2026-12-22) | ❌ check by hand |
| **Meetup city search** | `meetup.com/find/?location=es--Valencia&source=EVENTS&keywords=…` | ✅ discovery; some noise, many results are online |
| **Eventbrite city search** | `eventbrite.es/d/spain--valencia/<topic>/?start_date=…&end_date=…` | ✅ discovery; filter Alicante |
| **Cámara Valencia** sub-agendas | `ticnegocios.camaravalencia.com/agenda/`, `negociosostenible.camaravalencia.com/agenda/` | 🔎 mostly courses |
| **Palacio de Congresos** | `palcongres-vlc.com/es/agenda/` | 🔎 few relevant events |
| **CEV** (employers' confederation) | `cev.es/agenda/` | 🔎 few relevant events |
| **EDEM** (Marina de Empresas) | `edem.eu/eventos/` | 🔎 pages often omit the year: confirm before listing |
| **Club de Marketing del Mediterráneo**, **GDG Valencia**, **INCIBE**, **WordCamp**, **RootedCON** | Organiser sites | 🔎 no 2027 Valencia date found yet (2026-12-22) |
| **Luma** calendars | Organiser calendar pages | 🔎 |
| **ITI – Instituto Tecnológico de Informática** (iti.es/eventos/) | RSS `www.iti.es/eventos/feed/`, or HTML | ✅ AI, data, cybersecurity; also lists events elsewhere in Spain, check the city |
| **Feria Valencia** (feriavalencia.com/calendario-proximos-eventos/) | HTML, monthly check | ✅ trade-fair calendar; keep only digital, business and startup fairs |

## Scraping rules (cto + seo-content)
1. Prefer API → open-data download → RSS → HTML scrape, in that order.
2. Respect robots.txt and terms; identify with a generic user agent; ≤1 request/second per host; cache.
3. Never republish articles: headline + 1-line summary + link at most; our value is the analysis.
4. Store raw pulls in `research/raw/<source>/<date>` (gitignored if large) and the cited figure in a sources registry (`data/sources.json` to create, modelled on BT `official-sources.json`: `id, publisher, title, url, accessed, figure, note`).
5. Personal data (BORME names of administrators, event attendees): do not publish individuals' data; aggregate only.

## Content these sources unlock (first ideas)
- **Monthly**: "Nuevas empresas en Valencia" (BORME constituciones, aggregated by sector keyword) → `/estudios/`.
- **Kit Digital Valencia**: beneficiaries and amounts by province (Red.es portal) + how-to → Kit Digital hub.
- **Estado digital de la pyme valenciana 2027**: INE TIC-E + Eurostat ES52 vs Spain/EU → flagship PR study (link plan docs/06).
- **Mapa del ecosistema startup valenciano**: Observatorio figures + Ajuntament/GVA datasets → `/ecosistema/`.
- **Ayudas abiertas este mes**: DOGV + BOE + IVACE + Cámara → `/ecosistema/ayudas-subvenciones/` (with deadline table).
- **Agenda digital de Valencia**: curated events (Meetup API once keyed).

## Next steps
- seo-content: verify each 🔎 item (exact endpoint/table/feed URL), then mark ✅ here.
- cto: when the first automated feed is built (BORME or GDELT), keep it in a scheduled job owned by itsdeco; Meetup token via #paintpoint.
