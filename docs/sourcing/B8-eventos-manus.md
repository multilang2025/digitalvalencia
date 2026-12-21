# B8 — Digital events in Valencia, next 3 months

Tool: **Manus, repeat monthly** · Save result as `data/sourced/B8_<yyyy-mm-dd>.csv` + `B8_<yyyy-mm-dd>_method.md`.
Feeds: see `docs/10-cluster-plan.md` (Needs column = B8).

Copy everything in the box below into Manus:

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

TASK
Find upcoming events in Valencia about digital marketing, SEO, ecommerce, AI, startups and tech:
Meetup groups, Luma, Valencia Digital Summit, Las Naves, Marina de Empresas, Cámara Valencia, universities,
WordPress Valencia, AI Tinkerers Valencia. Only events with a confirmed date and an official page.

Always check these organiser agendas, and say in method.md which had nothing suitable:
- https://www.clubinnovacioncv.com/eventos (Club para la Innovación de la Comunitat Valenciana)
- https://valenciainnovationcapital.com/program-category/evento/ (València Innovation Capital)
- https://www.camaravalencia.com/agenda-de-actividades (Cámara Valencia)
- https://www.iti.es/eventos/ (ITI, Instituto Tecnológico de Informática)
- https://www.feriavalencia.com/calendario-proximos-eventos/ (Feria Valencia)
Skip events held outside the Valencia area, members-only meetings, and family or cultural activities.
Online events count only if a Valencia organisation runs them. Open each event's own page to confirm the
date; if two dates conflict, leave start_date empty and explain in notes.

COLUMNS
title, organiser, start_date, end_date, start_time, venue, address_area, format (presencial/online),
price (gratis/€ amount), topic (seo/ads/ecommerce/ia/startups/web/otros), language, official_url,
source_url, checked_on, notes
```
