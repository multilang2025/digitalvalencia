# B2 — Prices of digital services in Valencia and Spain

Tool: **ChatGPT Deep Research** · Save result as `data/sourced/B2_<yyyy-mm-dd>.csv` + `B2_<yyyy-mm-dd>_method.md`.
Feeds: see `docs/10-cluster-plan.md` (Needs column = B2).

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
