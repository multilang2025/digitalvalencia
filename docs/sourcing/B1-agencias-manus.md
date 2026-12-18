# B1 — Digital agencies in Valencia

Tool: **Manus** · Save result as `data/sourced/B1_<yyyy-mm-dd>.csv` + `B1_<yyyy-mm-dd>_method.md`.
Feeds: see `docs/10-cluster-plan.md` (Needs column = B1).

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
