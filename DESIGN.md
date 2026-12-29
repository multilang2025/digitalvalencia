---
version: "2027.2.0"
name: "Digital Valencia"
description: "Mediterranean editorial design system for Digital Valencia 2027: Crema Sol surfaces, Blau Marí ink and structure, Aigua de Mar for data, and one Taronger Viu CTA per viewport."
---

> **Redesign 2026-12-20 (owner, supersedes the palette and fonts below):** **dark theme only** (owner, 2026-12-21: light theme and theme switch removed), aubergine `#160E26` ("sombre tech"), no numbering on cards; fonts Bricolage Grotesque (headings), Onest (body), Geist Mono (labels), via `next/font` in `app/components/RootShell.js`; button style D (dark fill, orange-to-amber gradient border, glow and sliding arrow on hover); header with logo and menu on one line; card title on the same line as its Lucide icon; right-side drawer and bottom action bar on phones (WhatsApp and phone numbers from `app/data/legal.js`); hero with fine grid, orange glow, animated SVG chart and the Higgsfield clip (`app/data/hero-video.js`, hosted in the public Supabase bucket `digitalvalencia-assets`). Tokens live in `app/globals.css`.

> **Void art (owner, 2026-12-25: "add dynamic SVG to fill the voids"):** `app/components/VoidArt.js` draws decorative animated SVG in areas that stay empty on wide screens: `HeadArt` beside a page heading (`.head-row`), `SideArt` in the two margins of a narrow reading column (first child of its `.container`, with `col` = the column's max width), `BlockArt` under a heading or a short card (also under every pain-point heading). Six shapes: `signal`, `map`, `orbit`, `grants`, `calendar`, `people`. Shapes only, no text or figures; `aria-hidden`; hidden under 1100px (margins: under 1360px) where nothing is empty; colours from the tokens; motion stops with `prefers-reduced-motion`. Not on the quote form or the legal pages.

> Source: Mike's Brand Book & Design System v2.0.0 (functional tokens, components, accessibility), the 2027 brand boards in `design/brand-2027/` (logo, brand palette) and the brand book generated in Google AI Studio (prompt: `design/prompts/ai-studio-brand-2027.md`), merged 2026-12-18 over Stitch v1 (`design/stitch/v1/`). Brand-book capture: `design/brand-2027/`. Implementation: CSS variables in `app/globals.css`; fonts via `next/font` in `app/layout.js`. Owner: web-designer agent. Contrast ratios below were recomputed (WCAG 2.2); several ratios printed in the AI Studio output were wrong and are not used.

## Brand

- **Purpose:** help Valencia's businesses, autónomos and startups make informed, transparent digital decisions, without commercial bias.
- **Positioning:** an independent editorial guide to digital business, public aid and digital providers in Valencia, based on dated, sourced data.
- **Audience:** local SMEs and shops (first website, SEO, Kit Digital), autónomos, startups and scaleups, marketing/tech decision-makers at SMEs.
- **Values:** independence and rigour; local roots; radical clarity (no buzzwords, answer in the first paragraph); Mediterranean vitality (warm, bright, never grey-corporate).
- **Is / is not:** useful, not academic; independent, not an institutional bulletin or advertorial; close and transparent, not condescending; energetic, not grey.
- **Tagline (recommended):** "Lo digital en Valencia, explicado y comparado." Alternatives kept on file: "La guía independiente del negocio digital en Valencia" · "Precios, agencias y ayudas digitales en Valencia, sin rodeos."
- **Independence:** never suggest a link with the Ajuntament de València, the Generalitat or any public body. No official symbols (coat of arms, rat penat, Senyera, institutional flags).
- **Co-branding:** "Un proyecto editorial del grupo BeTranslated" in the footer (Lato 12px, grey or monochrome). Legal owner data only from `app/data/legal.js`.

### Logo

Concept: a geometric "D" + "V" emblem read as an open sail / Mediterranean sunrise, in Taronger Viu and Blau Marí, beside the "Digital Valencia" wordmark (horizontal lockup, stacked lockup, emblem alone, favicon).

- **Files:** `public/brand/`: `logo-horizontal.svg` / `logo-horizontal-en.svg`, `logo-mono-dark(-en).svg`, `logo-mono-light(-en).svg` (ES tagline "Lo digital en Valencia, explicado y comparado", EN tagline "Digital in Valencia, explained and compared"), `logo-stacked.svg` (no tagline, both languages), `logo-symbol.svg`, `favicon.svg` (also `app/icon.svg`). Emblem traced from Mike's master logo `design/brand-2027/logo-reference.jpg` (orange `#FF6B1A`, amber `#FF9E1B`, navy `#0E1E38`); AI Studio's exported SVG code was not used. Header: emblem + "Digital Valencia" in Lato bold (HTML text). Social card: `app/og-card.js`.
- **Clear space:** 1 × the cap height of the wordmark "D" on all sides.
- **Minimum size:** horizontal 140px (38 mm print), stacked 90px, emblem 24px (8 mm print), favicon 16/32px.
- **Colour versions:** full colour on Crema Sol or white; mono Blau Marí on light backgrounds; mono white (or white + Taronger Viu) on Blau Marí.
- **Don'ts:** no stretching, no colours outside the palette or gradients, no other typefaces, no shadows/3D/bevels, no rotating or moving the emblem, no low-contrast or busy photo backgrounds, no extra frames or containers, no official symbols.

### Voice

- Plain, direct Spanish (Spain). Name the source of every figure ("Fuente: Red.es, convocatoria …"). Cut "disruptivo", "holístico", "sinergia", "360º".
- Prefer: guía independiente, ayudas públicas, Kit Digital, ofertas publicadas, consultar convocatoria. Avoid: canal oficial, listado patrocinado, tarifa oficial, precio garantizado, precio de mercado.
- CTAs say what happens: "Ver tabla de precios", "Ver requisitos del Kit Digital".
- 404: "No encontramos esa página. Puede que la guía haya cambiado de dirección. Vuelve al inicio o explora el directorio."
- Valencian place names keep their official form (València in proper nouns where used officially, Russafa/Ruzafa as the source writes it). The site itself is ES + EN only (VA out of scope).

### Imagery

Real Valencia places in natural Mediterranean light (barrios, coworkings, local shops, real events). No generic stock offices or posed models; no AI-generated people. Illustrations: clean vector lines, limited palette (Taronger Viu, Blau Marí, Aigua de Mar), used to explain processes (Kit Digital steps, how a shop is built). Icons: line icons, 2px stroke on a 24px grid (lucide, `strokeWidth` 1.75–2).

### Featured images (guides and services)

Higgsfield renders (`nano_banana_3`, 16:9): one object per page, matte black and brushed metal with warm orange accents, dark aubergine-black background, faint grid floor. No people, hands, text, numbers or logos. Masters in `assets/images/{guides,services}/`, resized with `scripts/optimize-images.mjs`, stored in Supabase under a new name each time, alt text per language in `app/data/{guide,service}-images.js`. Service pages show it beside the answer on desktop and under the first CTA on phones.

### Social & Open Graph

OG 1200×630: Crema Sol background, Taronger Viu stripe on the left, logo top-left, headline in Cormorant Garamond bold (~52px), category + "Actualizado: <mes año>" badge, footer "Lo digital en Valencia, explicado y comparado · digitalvalencia.com". LinkedIn/Instagram: data infographics ("¿Cuánto cuesta…?") built only from approved datasets.

## Overview

Digital Valencia is an independent editorial guide to doing digital business in Valencia, Spain: price tables of published offers, an agency directory, Kit Digital and public-aid guidance, and a local events calendar.

The 2027 visual language is **warm, bright Mediterranean editorial**: Crema Sol surfaces (`#FFF9E6`), Blau Marí (`#0E1E38`) for text and structure, Aigua de Mar (`#00A499`) for data and comparisons, Horta Fresca (`#107C41`) for positive / open states, and a single **Taronger Viu** (`#FF6B1A`) CTA per viewport.

## Colors

Two layers. **Brand palette** (logo, illustration, charts) from the 2027 boards, and **functional tokens** (backgrounds, text, links, states) from Design System v2.0.0. Contrast ratios recomputed (WCAG 2.2); the ratios printed in the boards and in v2 are not used where they differ.

| Name | Hex | Role | Contrast (checked) |
|---|---|---|---|
| Crema Sol | `#FFFBF2` | Page background (`bg-primary`) | — |
| Gris de l'Albufera | `#F1F4F8` | Tables, secondary blocks (`bg-secondary`) | — |
| Blanco | `#FFFFFF` | Cards (`bg-card`) | — |
| Blau Marí | `#0E1E38` | Text, headings, header/footer | 16.1:1 on Crema Sol |
| Gris textos | `#3B4856` | Secondary text, metadata, sources | 9.1:1 on Crema Sol |
| Taronger Viu | `#FF6B1A` | Primary CTA, accents, emblem | 5.8:1 with Blau Marí text · **2.9:1 with white: never white text** |
| Albufera Sunset (hover) | `#E06000` | CTA hover | 4.6:1 with Blau Marí text · 3.6:1 with white (never for normal text) |
| Aigua de Mar (info) | `#008276` | Links, badges, Kit Digital labels | 4.6:1 on Crema Sol, 4.7:1 on white · 4.3:1 on `#F1F4F8`: no small link text on grey blocks |
| Horta Fresca (success) | `#12733C` | Verified, open calls, success | 5.7:1 on Crema Sol · 5.9:1 white on it |
| Gris borde | `#DCE3EB` | Borders, dividers (decorative) | — |
| Brand only: Aigua de Mar bright `#00A499`, Horta Fresca `#107C41`, Albufera amber `#FF9E1B`, Crema `#FFF9E6` | | Logo (amber petal), illustrations, chart fills | Not for text |

- **Accent:** at most **one Taronger Viu CTA per viewport**, always with Blau Marí text (`on-accent`).
- **Focus:** v2 asks for `outline: 2px solid #FF6B1A`. Orange alone is 2.8:1 on Crema Sol, below the 3:1 WCAG needs for a focus indicator, so the ring is orange **plus** a 2px Blau Marí inner ring (`box-shadow`), which keeps the orange look and passes.
- **Dark mode:** v2 dark tokens (deep Blau Marí surfaces).

```yaml
colors:
  primary: "#160E26"
  brand:
    taronger-viu: "#FF6B1A"
    blau-mari: "#0E1E38"
    aigua-de-mar: "#00A499"
    horta-fresca: "#107C41"
    crema-sol: "#FFF9E6"
    albufera-sunset: "#FF9E1B"
  light:
    bg-primary: "#FFFBF2"
    bg-secondary: "#F1F4F8"
    bg-card: "#FFFFFF"
    text-primary: "#0E1E38"
    text-secondary: "#3B4856"
    accent-primary: "#FF6B1A"
    on-accent: "#0E1E38"
    accent-hover: "#E06000"
    success: "#12733C"
    info: "#008276"
    border: "#DCE3EB"
    border-focus: "#FF6B1A"
  dark:
    bg-primary: "#0A1424"
    bg-secondary: "#121F33"
    bg-card: "#16263D"
    text-primary: "#F8FAFC"
    text-secondary: "#94A3B8"
    accent-primary: "#FF7D33"
    on-accent: "#0E1E38"
    accent-hover: "#FF914D"
    success: "#1DB954"
    info: "#00B4A4"
    border: "#263952"
```

## Typography

Digital Valencia pairs **Cormorant Garamond** for editorial display and section headlines with **Lato** for scannable UI, pricing tables, and long-form Spanish prose, and **Source Code Pro** for metadata codes and tabular figures where monospace clarity helps.

Roles confirmed by the 2027 brand book: Cormorant Garamond = editorial headlines (credibility), Lato = body and UI (legible in dense tables), Source Code Pro = data and figures (exact alignment of prices and grant amounts).

- **Tabular Figures:** All price ranges, table figures, dates, and Kit Digital amounts must apply `tabular-nums` so columns align cleanly.
- **Line Length & Wrapping:** Body copy stays between 45 and 75 characters per line. Headings use balanced wrapping; buttons and chips never wrap mid-label.

**Scale (v2):** h1 40px / 1.2 Cormorant Garamond Bold · h2 30px / 1.25 SemiBold · h3 24px / 1.3 Medium · body-lg 18px / 1.6 Lato · body 16px / 1.6 · small 14px / 1.5 · tabular 14px / 1.4 Source Code Pro. The yaml below keeps the detailed roles; where sizes differ, the v2 scale wins.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Lato"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Lato"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Lato"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The desktop layout uses a **12-column Fixed-Max-Width Grid** (`max-w-[1280px]` centered within 1440px viewports) with `24px` gutters and `64px` vertical section rhythm. On mobile (`390px`), content collapses to a single fluid column with `16px` page margins and `40px` section spacing. All interactive touch targets meet a minimum `44px` height on mobile and form controls.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 40px
  section: 64px
  page-margin: 24px
  page-margin-mobile: 16px
  xxl: 48px
```

## Elevation & Depth

Hierarchy is established primarily through **tonal sand layering** (`surface` → `surface-container-low` → `surface-container-lowest`) and crisp `1px` `outline-variant` hairline borders. Heavy drop shadows are avoided; only sticky headers and floating mobile CTAs use a subtle ambient shadow to separate from scrolling content.

```yaml
elevation:
  none: none
  sm: "0 1px 3px rgba(14, 30, 56, 0.06)"
  md: "0 4px 12px rgba(14, 30, 56, 0.08)"
  lg: "0 12px 24px rgba(14, 30, 56, 0.12)"
```

Cards and directory cards use `sm`; hovered cards `lg`.

## Shapes

Corners are crisp and editorial—subtle enough to feel journalistic, soft enough to feel approachable. Cards use `8px` (`DEFAULT`) on white with a subtle shadow (2027 components board), answer boxes `12px` (`md`), inputs and buttons `8px`, and status/filter chips use `full` pill radii.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained and purposeful. Interactive state changes (button hover, focus rings, chip toggles) respond in `150ms` (v2 `fast`; `normal` 250ms, easing `cubic-bezier(0.4, 0, 0.2, 1)`). Focus: `outline: 2px solid #FF6B1A; outline-offset: 2px` plus a 2px Blau Marí inner ring. `prefers-reduced-motion: reduce` disables animations and transitions.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
```

### Micro-interactions (owner, 2026-12-22)

Eleven named effects. Rules for all of them: CSS first, 150 to 450ms, easing `cubic-bezier(0.4, 0, 0.2, 1)`; hover effects sit inside `@media (hover: hover)` and have a `:focus-visible` equivalent where the element takes focus; `prefers-reduced-motion` removes the movement; one effect per element, and never one that hides text or delays an action.

| # | Name | What happens | Where to use it | Status |
|---|---|---|---|---|
| 1 | Arrow relay | The arrow leaves to the right, a second one arrives from the left | Buttons with an arrow (`<Cta>`, `.btn-arrow`) | Applied |
| 2 | Letter roll | Letters roll up one after another to show a copy | Short desktop nav labels only; keep one accessible name | Not applied |
| 3 | Square fill | A small square grows until it fills the button | `.btn-outline` | Applied |
| 4 | Tracing line | A line draws around the border as it scrolls into view (hover as fallback) | One highlighted block per page: `.trace` | Applied (service closing band) |
| 5 | Lift and tilt | The card rises 4px and tilts 0.6 degrees | `.card-link` | Applied |
| 6 | Brackets | Two corner brackets close in | Figure tiles and short text tiles (`.proof-item`, `.lens`, `.brackets`) | Applied |
| 7 | To Sent | The send button turns into a sent state with a check | Quote form, only after the server confirms | Not applied |
| 8 | Selection hop | The selected marker jumps to the new option | ES/EN switch, form steps, filters | Not applied |
| 9 | Plus to cross | The plus rotates into a cross | FAQ accordion (`.faq summary`) | Applied |
| 10 | Pen underline | A hand-drawn stroke is written under the link | Every text link: menu, breadcrumbs, body copy, sources, lists, footer (owner, 2026-12-29). Not on buttons, cards, chips, logo, phone drawer or bottom bar | Applied |
| 11 | Cursor ring | A ring opens around the pointer over an action | Desktop only, primary action; needs JavaScript | Not applied |

#### Which effect for which page and intent

Standing rule (owner, 2026-12-22): whenever a page is built or changed, propose the effects that fit its type and the visitor's intent, say why in one line, and name what to leave out. Start from this table. Never more than one "attention" effect (4, 7, 11) per screen.

| Page | Visitor intent | Suggest | Leave out |
|---|---|---|---|
| Home `/`, `/en/` | Understand the offer, take the first step | 1 Arrow relay on CTAs, 6 Brackets on figures and "miradas", 11 Cursor ring on the main CTA (desktop) | 4 Tracing line next to the hero |
| Service page | Decide whether to ask for a quote | 1, 9 Plus to cross on the FAQ, 4 Tracing line on the closing band | 2 Letter roll in body copy |
| Services hub | Compare and pick a service | 5 Lift and tilt on cards, 8 Selection hop if filters appear | 6 on the same cards |
| Pricing | Compare amounts | 4 Tracing line on one tier only, 6 on figures | 5 tilt on price tables: figures must stay still |
| Quote form | Finish and send | 8 Selection hop on steps and choices, 7 To Sent after the server confirms | 4, 5, 11: nothing that distracts |
| Guides, legal | Read | 10 Pen underline on lists of links, 9 on FAQ | everything that moves cards or text |
| Events, ecosystem | Browse and leave with a date or link | 5 on event cards, 10 on source links | 3 on every button of a long list |

On phones there is no hover: suggest effects that answer a tap (7, 8, 9) and keep the others as desktop polish.

## Data visualisation

- **Categorical order:** Blau Marí `#0E1E38`, Taronger Viu `#FF6B1A`, Aigua de Mar `#00A499`, Horta Fresca `#107C41`, Albufera Sunset `#FF9E1B`.
- **Price data:** one dot (or bar) per published offer, labelled with provider and row id, as in the S1 workbook. Show the sample size and the date checked ("18 ofertas publicadas, consultadas el …").
- **No averages, medians, "typical price" or "market" markers** unless an approved dataset genuinely supports them. The AI Studio "media del mercado" marker is rejected.
- **Unknown values:** "No disponible" or "—" in Gris textos with a short reason; never simulated figures. Unknown VAT = hollow marker, amount not converted.
- Figures in Source Code Pro or Lato with `tabular-nums`; source line under every chart.

## Voice & Content Strategy

- **Language:** natural **Spanish (Spain)** at the root and English under `/en/`. Header language switcher **ES / EN** only (Valencian and French are not in scope).
- **Tone of Voice:** independent, transparent, local-first. Avoid hype or superlatives; never rank real agencies as "la mejor".
- **Capitalisation:** sentence case for headings, navigation, buttons and table headers.
- **Numbers & Dates:** European Spanish formatting (`1.200 € – 3.500 €`, space before `€`, period for thousands), lowercase months (`diciembre 2026`).
- **Disclosure & Sources:** own-company listings carry a visible "Propiedad de Digital Valencia" label; every data table and Kit Digital figure cites its source.

## Components

> Reference boards: `design/brand-2027/palette-typography.jpg` (same six colours and three typefaces as above; its printed contrast ratios are wrong, use the table in Colors) and `design/brand-2027/components.jpg`. From the components board: cards on white, 8px radius, subtle shadow; price chart in Aigua de Mar shades with grey for unknown; event calendar with the selected day in Taronger Viu. Not adopted: the Kit Digital programme logo (it belongs to the Government / Red.es and would suggest an official link; use a neutral icon and the text "Kit Digital"), the "K" mark on the social card (use the Digital Valencia emblem), "agencias locales verificadas" (only with logged verification), "Low / High" range bars without real data.

Implemented as CSS classes in `app/globals.css` and React pieces in `app/components/`:

- **Header**: logo left, nav (Precios, Agencias, Ayudas, Eventos), ES/EN switcher (`aria-label="Idioma / Language"`, `aria-current`), one Taronger Viu CTA.
- **Button**: `.btn` + `.btn-accent` (one per viewport, Blau Marí text), `.btn-primary` (Blau Marí), `.btn-outline`, `.btn-ghost`. Min height 44px.
- **Card**: `.card`, `.card-link` (interactive, 12px radius, soft shadow on hover), `.select-card`.
- **Card rows (hard rule, owner, 2026-12-21):** split cards by type, and never leave a card alone on a row (no 3 + 1) on any screen of 768px or more. `.grid-2` and `.grid-3` fill every row by themselves (4 cards = 2 + 2, 5 = 3 + 2); do not set other column counts for cards. Services use `<ServiceGroups>` with the types in `app/data/service-groups.js`; a new service is added to a type there or the build stops.
- **Answer box**: `<AnswerBox>` (`.answer`): white card, 4px Taronger Viu left border, 2–3 sentence answer in Lato 18px, source and "Actualizado".
- **Price table / offer chart**: figures in tabular numerals, one row or dot per published offer, provider + source link per row.
- **Directory card**: name, services, area, source link. A "Verificado <fecha>" badge (Horta Fresca check) only when the fact was checked on a primary source and logged in the dataset.
- **Kit Digital guide**: requirements and amounts quoted from Red.es / BOE with the convocatoria and its status (open/closed). No personalised "estimate of your bono" while no call is open.
- **Chip / badge**: `.chip`, `.badge-verified`, `.badge-own`, `.badge-sample`.
- **Table**, **Input**, `<Breadcrumbs>`, `<Faq>`, `<AuthorBox>` (real authors only), `.timeline`, `.event` + `.date-block`, `.bars`, `.band`, `.sticky-cta`.

### v2 component spec (Mike, Design System 2.0.0)

- **Header:** logo → `/`; target navigation **Guías, Directorio, Subvenciones, Eventos**; ES | EN toggle with visible focus; one CTA. v2's CTA "Buscar Guías" needs site search (pagefind) first; until then the CTA stays "Pide presupuesto". The nav switch drops "Precios" and "Kit Digital" from the top bar: pending Mike's go-ahead.
- **Answer box:** under the H1, Crema Sol background (on white cards where the page is Crema), 4px Taronger Viu left border, 18px answer, "Actualizado" badge.
- **Price table:** figures in Source Code Pro, tabular. v2's range bar with "media del mercado" is **not used**: the price data are published offers, not a market sample (see Data visualisation). Each table shows sample size and check date.
- **Directory card:** 8px radius, `sm` shadow, service filters, price range only from sourced data, secondary action. "Verificado <mes año>" in Horta Fresca `#12733C` only when the check is logged in the dataset.
- **Every price, aid and directory component shows its "última verificación" date.** Kit Digital, IVACE and LABORA aid are re-checked every quarter.
- **Independence:** Digital Valencia is a project of BeTranslated SL (stated in the legal notice). It does not sell agency services and the group does not influence price tables or rankings. Do not write "100% independiente del grupo" or "la única guía"; say "guía editorial independiente".
- **Not adopted from v2:** `established: 2003` as a brand claim (2003 is the domain's age, not this project's), contrast ratios printed in v2 that do not match the colours, "Comprobar mi Kit Digital" as a CTA while no call is open.

## Do's and Don'ts

- **Do** limit Taronger Viu to **one element per viewport**, always with Blau Marí text.
- **Do** keep all text at ≥ 4.5:1 (≥ 3:1 for text ≥ 24px or 18.66px bold). Use the ink variants, never Aigua de Mar or Albufera Sunset, for text.
- **Do** place the answer box immediately under the H1 on guide pages.
- **Do** apply `tabular-nums` to prices, ranges, dates and table columns.
- **Do** keep visible focus rings (2px Taronger Viu outline + 2px Blau Marí inner ring, `outline-offset: 2px`).
- **Do** respect `prefers-reduced-motion` (no reveal animations, no transitions).
- **Don't** use raw hex values in components; use the CSS variables.
- **Don't** name real agencies as ranked "best".
- **Don't** invent people, photos, reviews, ratings, sample sizes or statistics. Rejected from the AI Studio output: "datos agregados de 14 agencias", "presupuestos reales de 22 agencias", "85 % de la audiencia en español", "media del mercado", the contrast ratios printed on the colour swatches.
- **Don't** put the orange CTA anywhere the header's CTA is already visible (desktop). On mobile the sticky CTA is the one orange element.
