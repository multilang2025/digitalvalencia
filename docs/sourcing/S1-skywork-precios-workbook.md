# S1 — Skywork: workbook "Precios digitales en Valencia 2027"

Owner: **Skywork** (production). Reviewer: Claude. Approver: Mike.
Status: draft brief, 2026-12-18. Input dataset B2 is **not yet approved by Mike**: everything Skywork delivers is a draft (`BORRADOR`) until he does.

## What Skywork does and does not do
- Does: turn an approved dataset into an editable, source-traceable workbook and charts.
- Does not: research, add or change data rows, guess missing values, edit the website, commit or push.
  If a value looks wrong or missing, list it in the `Incidencias` sheet; don't fix it.

## Inputs (attach all four)
1. `data/sourced/B2_2026-12-18.csv` (18 rows, published offers by named providers)
2. `data/sourced/B2_2026-12-18_method.md` (method and limits; must be respected)
3. `data/sourced/REVIEW_2026-12-18.md` (Claude's verification notes)
4. `DESIGN.md` (colours and fonts)

## What the data is, and is not
- Each row is **one published offer from one provider**, checked on 2026-12-18. It is **not** a market average.
- Tiers (básico/medio/avanzado) are relative **within each provider**, not comparable across providers.
- Price-list year is unknown for every row. VAT is mixed: `yes`, `no`, `unknown`.
- Montedra (Shopify) is a Spain-wide provider, not Valencia.
- **Never** write or chart averages, medians, "precio típico", "precio de mercado" or "precios en Valencia" as a market claim. Allowed framing: "ofertas publicadas por proveedores que trabajan en Valencia (muestra no representativa)".

## Workbook (one .xlsx, Spanish, formulas live, no pasted results)
| Sheet | Content |
|---|---|
| `Léeme` | Purpose, date, status BORRADOR, the framing sentence above, how to update |
| `Ofertas_origen` | B2 exactly as delivered, untouched, plus a `row_id` (B2-01…B2-18) |
| `Normalizado` | One row per offer, with formulas referencing `Ofertas_origen` (see rules) |
| `Fuentes` | row_id → provider, URL, publisher, checked_on, VAT status, geography (Valencia / España) |
| `Limitaciones` | Bullet list from the method file + any found by Skywork |
| `Incidencias` | Anything inconsistent or missing; never silently corrected |
| `Gráficos` | Charts below, each with title, subtitle, source line and alt text in a cell |

## Normalisation rules (formulas, documented in `Léeme`)
- `precio_sin_iva`: if `vat_included = yes` → price / 1.21; if `no` → price; if `unknown` → leave empty and flag `IVA desconocido`. VAT rate 21% in one named cell (`IVA`), not hard-coded.
- `precio_con_iva`: `precio_sin_iva × (1 + IVA)`; empty when unknown.
- Keep **one-off (proyecto)** and **monthly (mes)** prices in separate columns; never add them together in the main columns.
- `coste_primer_año` (only where the notes state a linked monthly fee, e.g. Aureum 59 €/mes or 99 €/mes, NuXXia 250 € set-up): one-off + 12 × monthly, formula visible, with the note quoted. Leave empty where nothing is stated.
- "Desde" offers (empty `price_max_eur`): keep the maximum empty and label `desde`; don't invent a ceiling.
- Advertising spend (Google Ads, social) is **excluded**; keep the recommended spend only as a note.

## Charts (only these; decision-useful, no decoration)
1. **Ofertas publicadas por servicio (sin IVA)**: dot plot, one dot per offer, grouped by service, separate panels for one-off and monthly. Label each dot with the provider. Offers with unknown VAT shown hollow and labelled.
2. **Coste del primer año, web corporativa y tienda**: horizontal bars for rows where it can be calculated, with the formula in the subtitle.
No pies, no 3D, no averages lines. Every chart has the source line "Fuente: webs de los proveedores, consultadas el 18-12-2026. Muestra no representativa."

## Style and accessibility
- Colours from DESIGN.md: primary `#003752`, data/teal `#006A63`, surface `#FDF9F1`. Don't use orange `#F97316` (reserved for the website CTA). Never rely on colour alone (use shape/label).
- Fonts: Lato for text, Cormorant Garamond only for titles.
- Alt text for every chart (one sentence saying what it shows and the main spread). Minimum 12 pt in exported images.
- Spanish (Spain), plain language; numbers in Spanish format (1.290 €, 79,98 €).

## Delivery
Put files in `assets/incoming/skywork/<yyyy-mm-dd>/` (or hand them to Mike):
- `precios-digitales-valencia-2027_BORRADOR.xlsx`
- `grafico-1-ofertas.svg` + `.png`, `grafico-2-primer-ano.svg` + `.png`
- `README.md`: what each file is, input files used, tool, licence (own work), target page `/precios/precio-pagina-web-valencia/`, open issues.

## Review checklist (Claude)
Every number traces to a row_id and URL · formulas recalculate when `IVA` changes · no average/market wording · unknown VAT not converted · Spanish quality · alt text present · colours/fonts per DESIGN.md.
