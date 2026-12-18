# 01 — What digitalvalencia.com was (domain history audit)

Source: Ahrefs Site Explorer, pulled 2026-12-18 (backlinks, anchors, referring domains, linked pages).
Wayback Machine could not be queried from the agent environment; a human should spot-check
https://web.archive.org/web/*/digitalvalencia.com before launch (owner: seo-technical).

## Snapshot today

| Metric | Value |
|---|---|
| Domain Rating | 2.1 |
| Live referring domains | 1,111 (1,483 all-time) |
| Live backlinks | 1,168 (2,179 all-time) |
| Share of live links that are spam | **~95 %** (see §3) |

High link count + DR 2 = the profile is dominated by worthless/toxic links.

## 1. Timeline (reconstructed from links)

| Period | What the domain was | Evidence |
|---|---|---|
| ~2003 | **DIVA 2003** – "Digital Valencia" event/festival, linked from the Ciutat de les Arts i les Ciències | anchor "DIVA 2003" from `cac.es` (93 links), page `/diva.html` |
| 2013–2014 | **Digital Asesores Valencia** – local advisory business with phone in anchor; press mentions | `vulka.es` directory, `elmundo.es`, `computerworld.es` |
| 2016–2019 | **Digital Valencia** – a digital‑marketing **community / events organiser** in Valencia: workshops, talks, meetups | `meetup.com` (15 links), `eventbrite.es`, `ticketea.com`, `emprenemjunts.es` (72), `clubmarketingmediterraneo.com` (35), `kschool.com`, `elreferente.es`, `economia3.com`, `wpvalencia.org` |
| ~2020–2024 | Dead / parked (robots.txt and sitemap.xml crawled, no content links) | — |
| 2024–2026 | Expired domain hammered by **automated link-seller spam** (SEO packages, PBN, "casino/crypto" anchors) | 650+ domains with one spam anchor since Apr 2026, `*.shop` link farms |

### Legacy URL structure (2016–2019 WordPress site)

- `/eventos/<slug>/` – events: *Análisis web 2016: no sin GTM*, *Novedades Google AdWords*, *Taller SEO Valencia*, *Marketing digital en realidad virtual y startups*
- `/noticias/<slug>/` – news (e.g. *taller-seo-valencia*)
- `/organizadores/<name>/` – speaker/organiser profiles (6 people)
- `/digital-valencia/<slug>/`, `/diva.html`

→ Full 301 map in [`seo/legacy-redirects.csv`](../seo/legacy-redirects.csv).

## 2. What is worth keeping

The **topical relevance** is a gift: the legitimate links say *Valencia + digital marketing + events/community*.
Building the new site around that same theme lets the surviving good links count (Koray: historical data + topical consistency).

Legit referring domains to reclaim/refresh (owner: seo-outreach): `meetup.com`, `cac.es`, `elmundo.es`,
`computerworld.es`, `eventbrite.es`, `elreferente.es`, `economia3.com`, `emprenemjunts.es`,
`clubmarketingmediterraneo.com`, `kschool.com`, `wpvalencia.org`, `vulka.es`.

**Do not** reuse the names of former organisers (people in `/organizadores/`) as authors or imply continuity
with them; we bought a domain, not their brand. If we want them involved, outreach asks them.

## 3. What must be cleaned before launch

1. **Disavow file** (domain-level) for the 2024–2026 spam. Owner: seo-technical, classifier pass by local Gemma, human review.
   Seed list from Ahrefs (`is_spam=true`): the specific `*.pages.dev` / `*.za.com` subdomains (disavow the subdomain, never the whole platform), `factmags.com`, `rank-your.site`,
   `itxoft.com`, `rankva.com`, `rank-top.click`, `dsnylu.com`, every `*seo*.shop` / `*rank*.shop` / `*link*.shop`,
   `thebacklinks.shop`, `agile-footer-link-system-link-baron.store`, `skylinkseo.com` … (export the full list from Ahrefs).
2. Verify GSC **Domain property** first, check *Manual actions* and *Security issues* before uploading disavow.
3. Check the domain is not on Spamhaus / Google Safe Browsing lists.
4. Spam links all point at `/` – nothing to 410; legacy legit URLs get 301s.
