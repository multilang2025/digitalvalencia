# B6 — AI adoption in Spanish and Valencian SMEs

Tool: **ChatGPT Deep Research** · Save result as `data/sourced/B6_<yyyy-mm-dd>.csv` + `B6_<yyyy-mm-dd>_method.md`.
Feeds: see `docs/10-cluster-plan.md` (Needs column = B6).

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
Find the latest official figures on AI use by companies: INE (Encuesta sobre el uso de TIC y comercio
electrónico en las empresas), Eurostat (isoc_eb_ai, region ES52 if available), ONTSI. Give Spain and
Comunitat Valenciana values where they exist, split by company size.

COLUMNS
indicator, geography, company_size, value, unit, reference_year, table_id, source_url, source_publisher, checked_on, notes
```
