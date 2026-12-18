# B3 — Digitalisation subsidies open to Valencian businesses

Tool: **ChatGPT Deep Research** · Save result as `data/sourced/B3_<yyyy-mm-dd>.csv` + `B3_<yyyy-mm-dd>_method.md`.
Feeds: see `docs/10-cluster-plan.md` (Needs column = B3).

Copy everything in the box below into ChatGPT Deep Research:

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
List every current or announced subsidy/aid for digitalisation available to companies and autónomos in
Valencia (city), Comunitat Valenciana and national programmes: Kit Digital (current convocatoria and segments),
Kit Consulting, IVACE+i DIGITALIZA-CV, LABORA, Cámara Valencia programmes, Ajuntament de València / València Activa,
Diputació de València. Confirm amounts and deadlines on BOE, DOGV, Red.es or the official programme page.

COLUMNS
programme, administering_body, beneficiaries, company_size, amount_min_eur, amount_max_eur, what_it_covers,
status (abierta/cerrada/anunciada), open_date, close_date, official_bulletin_ref (BOE/DOGV id),
application_url, source_url, source_publisher, checked_on, notes
```
