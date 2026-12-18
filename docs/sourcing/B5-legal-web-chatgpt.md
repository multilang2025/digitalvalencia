# B5 — Legal requirements for business websites in Spain

Tool: **ChatGPT Deep Research** · Save result as `data/sourced/B5_<yyyy-mm-dd>.csv` + `B5_<yyyy-mm-dd>_method.md`.
Feeds: see `docs/10-cluster-plan.md` (Needs column = B5).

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
Summarise, with citations to BOE / AEPD / EU texts, the legal requirements for a Spanish business website:
RGPD, LOPDGDD, LSSI-CE (aviso legal), cookies (AEPD guía de cookies, latest version), Consent Mode v2 relation
to EU consent rules, European Accessibility Act (applicability dates and who is covered in Spain).
One row per obligation.

COLUMNS
obligation, law_or_guideline, article_or_section, who_must_comply, what_to_do, penalty_range_if_stated,
effective_date, source_url, source_publisher, checked_on, notes
```
