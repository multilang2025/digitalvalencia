# 12 - Editorial style (recipes taken from ValenciaMove, adapted to an agency site)

Source: the ValenciaMove repo (`AGENTS.md` rules 3, 13, 27, 29, 35, 36, 43 and the title-variety, positive-wording, FAQ and
house-style notes). Taken over because ValenciaMove is Mike's most mature content site and its rules came from real mistakes.
Left out on purpose: relocation facts, locale gating (ES/NL/IT), Supabase assets, the "Wikipedia of Valencia" mission.
Digital Valencia is a sales site first: every page has a reader who might hire us.

## Writing rules (apply to every page and every locale: ES first, EN second)
0. **Client first, never "nosotros / nuestros" (owner, 2026-12-20).** Every page opens on the pain point of the reader ("¿Tu web no te trae consultas desde Google?") and says what the reader gets or does, in the second person (tú / you). Avoid "somos, nuestro, empezamos, te ayudamos, we are, our, we help" in headlines, cards, lead paragraphs and CTAs; say what happens for the client ("empiezas con una auditoría gratuita", "recibes un informe mensual"). Legal pages and a person's own bio are the exception.
1. **No em or en dashes in user-visible text.** Hyphens only, including number ranges ("1-3 meses", "30 € - 150 €").
2. **Positive wording.** Say what the reader gets, not what a thing is not ("Plan por escrito y sin permanencia", not "no es un
   servicio genérico"). Scope limits the reader must know (what a service excludes) stay, phrased positively where possible.
3. **No walls of text.** Paragraphs of 2 to 4 sentences. Break anything longer.
4. **Every H1 matches a search intent** (the target keyword of the page, see `docs/10-cluster-plan.md`). Every H2 and H3 is a
   complete unit of meaning that reads unambiguously on its own, 45 to 75 characters for the first H2 of a body.
5. **Titles vary.** Not every title is "keyword + en Valencia". Money pages keep the keyword; guides and stories use an angle, a
   number or a question taken from the page. No single title pattern for more than a quarter of a set.
6. **Facts carry their source where they sit**: the figure or claim is the link anchor (BOE, Red.es, INE, Ayuntamiento,
   Google documentation). No "Sources" list at the bottom. External links open in a new tab with `rel="noopener"`.
7. **Numbers are checked, never recomputed from memory.** Prices are "desde" figures Mike confirmed; amounts and deadlines in
   guides (Kit Digital etc.) need the official source and the date checked. A rewrite or "humanizer" pass never changes a sourced
   figure or a legal claim.
8. **No numbering tells** ("01, 02, 03") on cards or sections (owner, 2026-12-20).
9. **No hyphenation or mid-word breaks** (`hyphens: auto` and `overflow-wrap: anywhere` are banned on prose and headings).
   Buttons hug their label; a CTA that would wrap gets tighter padding, not a full-width box.
10. **Copy lives in data files** (`app/data/*.js`), never inside component JSX. ES is the reference text; EN keeps the same claims.
11. **Real material only**: real clients (anonymised as in `CASES`), real tools, real results from mikebastin.com. Nothing invented.
12. **Every page has inbound links** (ValenciaMove rule 8): a new page is linked from its hub, from a related page and from the
13. **Soft on time and price (owner, 2026-12-21).** The audience is mostly Spanish-speaking and time is relaxed: no fixed delivery dates, no "X semanas" promises, no response-time promises ("24 horas"), no "precio cerrado / fixed price", no notice periods in days. Say "alcance y presupuesto por escrito", "sin permanencia", "avisando con tiempo", "el ritmo se acuerda contigo". Only the existing "desde" tariffs stay as figures. Never hold a deploy or a push to confirm this kind of wording; soften it instead.
    sitemap before it ships. A page that only links out is an orphan.

## FAQ house style (ValenciaMove `docs/FAQ_STYLE.md`, short form)
- 4 to 8 real questions, most searched first, one FAQ section per page, placed after the main content and before the final CTA.
- Section title is an H2 that names the subject ("Auditoría SEO en Valencia: tus preguntas, resueltas"), never a bare "FAQ".
- A question stands alone, ends with "?", 6 to 15 words, sentence case, no numbering.
- The answer's first sentence answers (yes, no, a number, a time); 40 to 90 words; at most one internal link; sources inline.
- No `FAQPage` JSON-LD at all (removed from the `Faq` component, owner, 2026-12-20; Google limits that rich result). Use `Service`, `Article`, `BreadcrumbList`, `Organization`.
- Use one accordion component for all FAQs; never hand-build a `<details>` card on a page.

## Page recipe for a service page
H1 with the keyword -> a 40 to 60 word direct answer (what it is, for whom, what you get) -> what is included -> how we work
(`WAY_OF_WORKING`) -> a real case (`CASES`) -> "desde" price block -> FAQ -> closing CTA to `/presupuesto/`.
The hero fits above the fold on a phone (390 x 700, with room for the bottom action bar).
Cases: a service page shows only the cases that prove that service, with a text written for it (`cases` on the service in
`app/data/services.js`). No fitting case: no section. The full list (`CASES`) appears only on `/servicios/` and `/en/services/`.
`WAY_OF_WORKING` stays shared.

## Sitemaps (ValenciaMove rule 35)
`app/data/sitemap-pages.js` is the single registry behind `/sitemap.xml` and the HTML sitemap (`/mapa-del-sitio/`, `/en/sitemap/`).
A new page is added there in the same change, in every language it ships. `app/data/i18n.js` holds the ES/EN pairs for hreflang.

## Redirects
Every removed or renamed URL gets a 301 (never `permanent: true`, which is a 308) to the closest live page, in one hop, listed in
`next.config.js` and `seo/legacy-redirects.csv`. A removed page is never left as a 404 when it had links.

## One keyword, one page (cannibalisation rule, owner, 2026-12-20)
Two pages must never target the same head term. Current map (change it here first):
| Page | Head term | Notes |
|---|---|---|
| `/` and `/en/` | agencia SEO Valencia / SEO agency Valencia | H1, title, meta and OG card say it. Links to the service use a descriptive anchor ("ver el servicio de SEO"), never the head term. |
| `/sobre-nosotros/` and `/en/about/` | consultor SEO Valencia / SEO consultant Valencia | Mike's decision, 2026-12-25. The home keeps "agencia SEO Valencia"; no other page uses "consultor SEO" in its title or H1. |
| `/servicios/` | agencia de marketing digital Valencia / agencia de marketing Valencia | ES hub (Search Console, 2026-12-24). The home keeps "agencia SEO Valencia". |
| `/guias/publicidad/google-ads/` | Google Ads para negocios locales | Informational. "Agencia Google Ads Valencia" belongs to `/servicios/google-ads-valencia/`. |
| `/ecosistema/ayudas-subvenciones/kit-digital/` | Kit Digital Valencia | Always say it is closed. |
| `/en/services/` | digital marketing agency Valencia / marketing agency in Valencia | EN hub (Search Console, 2026-12-24). `/en/` keeps "SEO agency Valencia"; `/en/guides/` must not carry "Valencia" in its title. |
| `/servicios/seo-valencia/` | servicio de SEO en Valencia | Links back to the home with the head term as anchor ("agencia SEO en Valencia"). |
| `/servicios/seo-tecnico/`, `/seo-para-ia-geo/`, `/seo-internacional/`, `/google-ads-valencia/`, `/analitica-web-valencia/` | their own terms | Do not repeat "agencia SEO" in their H1 or title. |
| `/servicios/seo-local-valencia/` | seo local valencia | Commercial page. The guide `/guias/seo/seo-local/` keeps the informational term "seo local" and links to it. |
| `/guias/seo/seo-local/` | seo local | Ranking factors, service and area pages on the website, mentions elsewhere, measuring. Listing set-up is only linked, never repeated. |
| `/guias/seo/google-business-profile/` | google business profile / ficha de Google | Listing only: verification, name, categories, service area, photos, reviews, performance. Ranking factors are only linked, never repeated. |
| `/servicios/consultoria-ia-valencia/` | consultoría ia valencia | Not "SEO para IA": that term stays on `/servicios/seo-para-ia-geo/`. |
| `/servicios/automatizacion-de-procesos/` | automatización de procesos con ia | |
| `/servicios/desarrollo-software-a-medida-valencia/` | desarrollo de software a medida valencia | |
| `/servicios/diseno-web-valencia/` | diseño web Valencia | The pricing page keeps "precio página web". |
| `/servicios/odoo-valencia/` | Odoo Valencia | |
| `/servicios/consultoria-marketing-digital-valencia/` | consultor marketing digital valencia | ES only |
| `/servicios/consultoria-transformacion-digital/` | asesoría en transformación digital valencia | Also: digitalización de empresas / pymes (`docs/research/ahrefs-kw-digitalizacion.csv`). EN: `/en/services/digital-transformation-valencia/`, "digital transformation consulting Valencia" |
| `/servicios/agencia-publicidad-valencia/` | agencia de publicidad en valencia | ES only |
| `/servicios/tienda-online-valencia/` | empresa ecommerce valencia | ES only |
| `/servicios/redes-sociales-valencia/` | agencia redes sociales valencia | ES only |
| `/servicios/generacion-leads-valencia/` | captación de leads valencia | ES only |
| `/servicios/branding-valencia/` | agencia branding valencia | ES only |
| `/servicios/marketing-contenidos-valencia/` | marketing de contenidos valencia | ES only |
| `/servicios/email-marketing-valencia/` | email marketing valencia | ES only |
| `/blog/` and `/blog/temas/...` | blog de SEO y GEO | Articles moved from mikebastin.com/es/ keep the term they had there; `app/data/content-index.json` lists them. |
| `/casos-de-exito/` | casos de éxito SEO | One page per client. |
| `/servicios/seo-aleman/`, `/seo-frances/`, `/seo-ingles/`, `/seo-italiano/`, `/seo-neerlandes/`, `/seo-portugues/` | SEO en + language | `/servicios/seo-internacional/` keeps "SEO internacional" and "SEO multilingüe". |
| `/servicios/publicidad-multilingue/` | publicidad multilingüe | "Google Ads Valencia" stays on `/servicios/google-ads-valencia/`. |
| `/servicios/traduccion-profesional/` | traducción jurada Valencia | |
| `/servicios/redaccion-seo-multilingue/`, `/posedicion-de-ia/`, `/traduccion-de-paginas-web/`, `/localizacion-de-aplicaciones/` | their own terms | |
| `/checklist-analisis-de-competencia/` | checklist análisis de competencia | |
| `/precios/...` | precio SEO / precio página web Valencia | |
Check before every new page: grep the title, H1 and anchors for the head term of another row.

## Structured data and social cards
- Site-wide graph (`OrganizationJsonLd`, in the page's language): Organization + ProfessionalService (Digital Valencia), Person (Mike Bastin, author of every Article), parent Organization (BeTranslated SL), WebSite.
- Every page: `export const metadata = pageMeta({...})` (`app/data/seo.js`: canonical, og:url, type, locale, card, X card) and `<PageJsonLd meta={metadata} />` (WebPage, or CollectionPage / AboutPage / ContactPage), plus `Breadcrumbs` with `path`. Services add Service (SEO adds the "desde" offer), hubs add ItemList, guides and informational pages add Article, VDS adds Event. All of them point back to the page node. No FAQPage.
- Article dates: a new guide or informational page is added to `PUBLISHED` in `app/data/seo.js`.
- Social cards: one per page, drawn at build time as `/og/<page path>.jpg` (JPEG under 150 KB so WhatsApp shows it). Title and kicker live in `app/data/og-cards.js`; a service or any page listed in `sitemap-pages.js` gets a card automatically. No `opengraph-image.js` / `twitter-image.js` files.
- Internal links: every guide, price and grant page ends with `RelatedLinks` (services, guides, prices); each service page links to its guide, to the prices and back to the home. Related services and supporting pages per service: `app/data/internal-links.js` (each service needs links from at least two other services). Links inside the copy go in the data files as `[text](/path/)`, on words that describe the target.

## Outside links (owner, 2026-12-29)

Links to official and other outside sources are `rel="nofollow noopener"`. Our own sites (BeTranslated, mikebastin.com, ValenciaMove) stay followed. Links written as `[text](https://...)` in the data files get this by themselves (`outRel` in `app/components/Rich.js`); add it by hand in page files.

Exception (owner, 2026-12-30): the pages moved from mikebastin.com/es/ keep every outside link with the `rel` it had there.
