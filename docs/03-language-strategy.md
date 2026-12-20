# 03 — Language strategy: what lives in the root

**Decision (confirmed by Mike, 2026-12-18): Spanish (es-ES) lives in the root `/`. Current scope is ES + EN only.**
French (`/fr/`) is planned later; Valencian (`/va/`) stays deferred. Don't build either until Mike reopens them.

| Path | Language | hreflang | Phase | Scope |
|---|---|---|---|---|
| `/` | Spanish (Spain) | `es-ES` + `x-default` | P1 | Full site |
| `/en/` | English | `en` | P2 | Core services + EN-only "doing business in Valencia" cluster (not a 1:1 copy) |
| `/va/` | Valencian | `ca-ES-valencia` (fallback `ca`) | Later (deferred) | Core services, ayudas/subvenciones, public-sector topics |
| `/fr/` | French | `fr` | Later (planned) | To scope when Mike reopens it |

## Why Spanish in the root

1. **Historical signals**: every legitimate legacy backlink and anchor is Spanish (`/eventos/`, `/noticias/`, `/organizadores/`, cac.es, elmundo.es, emprenemjunts.es). The root keeps that equity.
2. **Central search intent is local**: "agencia SEO Valencia", "diseño web Valencia", "precio página web" are Spanish queries. Most of the commercial value is there.
3. **Root concentrates authority**: the language in `/` gets the homepage's PageRank directly. It must be the money language.
4. English is a **different audience** (expats, nomads, foreign founders), so it gets its own cluster, not translations of every Spanish guide.
5. Valencian (valencià) is valuable for trust and the public sector but has low search volume. Add it later, core only, with **human-reviewed** translation (never raw MT).

## Rules (seo-technical enforces)

- Subfolders, not subdomains or parameters. One language per URL.
- **Slugs are translated** (`/en/services/seo-valencia/`, `/va/serveis/seo-valencia/`).
- Reciprocal hreflang on **every** paired page + self-reference; `x-default` → Spanish root.
- **No automatic redirects** by IP or Accept-Language. Show a dismissible language banner instead.
- Pages without a translation have no hreflang to a non-existent URL (never point to the home of the other language).
- `<html lang>` matches: `es`, `en`, `ca-ES-valencia`.
- Separate sitemaps per language (`/sitemap-es.xml`, `/sitemap-en.xml`, `/sitemap-va.xml`) in a sitemap index.
- Audit with the `hreflang-audit` skill before every language launch.

## EN built 2026-12-20
`/en/` home, `/en/services/` hub, 6 service pages (translated slugs, content in `app/data/services-en.js`), `/en/quote/`.
hreflang pairs in `app/data/i18n.js` (es-ES, en, x-default = Spanish). Header, footer, consent banner and prototype bar follow the URL.
Not translated yet: legal pages, guides, Kit Digital, prices, events (Spanish-only by design; EN footer links to the Spanish legal pages).
Structure: route groups `app/(es)` and `app/(en)`, each with its own root layout (`<html lang>` correct in the server HTML). Shared shell in `app/components/RootShell.js`, metadata in `app/data/siteMetadata.js`. EN social images live in `app/(en)/en/`.
