---
version: "2027.1"
name: "Digital Valencia"
description: "Mediterranean editorial design system for Digital Valencia 2027: Crema Sol surfaces, Blau Marí ink and structure, Aigua de Mar for data, and one Taronger Viu CTA per viewport."
---

> Source: Digital Valencia brand book & 2027 design system generated in Google AI Studio (prompt: `design/prompts/ai-studio-brand-2027.md`), merged 2026-12-18 over Stitch v1 (`design/stitch/v1/`). Brand-book capture: `design/brand-2027/`. Implementation: CSS variables in `app/globals.css`; fonts via `next/font` in `app/layout.js`. Owner: web-designer agent. Contrast ratios below were recomputed (WCAG 2.2); several ratios printed in the AI Studio output were wrong and are not used.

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

- **Files:** `public/brand/` — `logo-horizontal.svg`, `logo-stacked.svg`, `logo-symbol.svg`, `favicon.svg` (also `app/icon.svg`, the browser-tab icon), `logo-mono-dark.svg`, `logo-mono-light.svg`. Redrawn by hand from the brand-book board (`design/brand-2027/ai-studio-brand-board.jpg`); the SVG code AI Studio exported did not match its own board and was not used. Header: emblem + "Digital Valencia" in Lato bold (HTML text). Social card: `app/og-card.js`.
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

### Social & Open Graph

OG 1200×630: Crema Sol background, Taronger Viu stripe on the left, logo top-left, headline in Cormorant Garamond bold (~52px), category + "Actualizado: <mes año>" badge, footer "Lo digital en Valencia, explicado y comparado · digitalvalencia.com". LinkedIn/Instagram: data infographics ("¿Cuánto cuesta…?") built only from approved datasets.

## Overview

Digital Valencia is an independent editorial guide to doing digital business in Valencia, Spain: price tables of published offers, an agency directory, Kit Digital and public-aid guidance, and a local events calendar.

The 2027 visual language is **warm, bright Mediterranean editorial**: Crema Sol surfaces (`#FFF9E6`), Blau Marí (`#0E1E38`) for text and structure, Aigua de Mar (`#00A499`) for data and comparisons, Horta Fresca (`#107C41`) for positive / open states, and a single **Taronger Viu** (`#FF6B1A`) CTA per viewport.

## Colors

Six brand colours from the 2027 capture, plus text-safe "ink" variants where a brand colour is too light for text on Crema Sol.

| Name | Hex | Role | Contrast (checked) |
|---|---|---|---|
| Taronger Viu | `#FF6B1A` | Primary CTA fill, emblem, highlights | 5.8:1 with Blau Marí text · **2.9:1 with white (never)** |
| Blau Marí | `#0E1E38` | Body text, headings, header/footer, dark sections | 15.8:1 on Crema Sol |
| Aigua de Mar | `#00A499` | Chart fills, icons, borders, badges (fill only) | 3.0:1 on Crema Sol: **not for text** |
| Aigua de Mar ink | `#00756B` | Links, secondary text, Kit Digital labels | 5.3:1 on Crema Sol |
| Horta Fresca | `#107C41` | Open calls, success, positive states | 5.0:1 on Crema Sol · 5.3:1 white on it |
| Crema Sol | `#FFF9E6` | Page background | — |
| Albufera Sunset | `#FF9E1B` | Secondary highlight fills, chart category (fill only) | 8.1:1 with Blau Marí text · 2.1:1 white (never) |
| Gris textos | `#3B4856` | Secondary text, metadata, sources | 8.9:1 on Crema Sol |

- **Accent (Taronger Viu):** at most **one element per viewport**, always with Blau Marí text (`on-accent`). Never white text on orange or on Albufera Sunset.
- **Text** is Blau Marí or Gris textos. Aigua de Mar and Albufera Sunset are never used for text; use `secondary` (Aigua de Mar ink) instead.
- **Answer box:** white card, 4px Taronger Viu left border, Blau Marí text (decorative border, so it does not count as the viewport's one orange element).
- **Dark mode** is derived from Blau Marí (deep navy surfaces), not charcoal.

```yaml
colors:
  brand:
    taronger-viu: "#FF6B1A"
    blau-mari: "#0E1E38"
    aigua-de-mar: "#00A499"
    horta-fresca: "#107C41"
    crema-sol: "#FFF9E6"
    albufera-sunset: "#FF9E1B"
  accent: "#FF6B1A"
  on-accent: "#0E1E38"
  accent-hover: "#FF8A45"
  success: "#107C41"
  on-success: "#FFFFFF"
  highlight: "#FF9E1B"
  on-highlight: "#0E1E38"
  warning: "#A84300"
  on-warning: "#FFFFFF"
  light:
    primary: "#0E1E38"
    on-primary: "#FFFFFF"
    primary-container: "#1A3A5C"
    on-primary-container: "#E6EDF6"
    blue-soft: "#E6EDF6"
    on-blue-soft: "#0E1E38"
    secondary: "#00756B"
    secondary-fill: "#00A499"
    on-secondary: "#FFFFFF"
    secondary-container: "#D5F3EF"
    on-secondary-container: "#00332E"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#FFF9E6"
    surface: "#FFF9E6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FBF3DA"
    surface-container: "#F5ECD0"
    surface-container-high: "#EFE5C6"
    on-surface: "#0E1E38"
    on-surface-variant: "#3B4856"
    outline: "#6B7785"
    outline-variant: "#E2D9BE"
    inverse-surface: "#0E1E38"
    inverse-on-surface: "#FFF9E6"
  dark:
    primary: "#A9C8F0"
    on-primary: "#0E1E38"
    primary-container: "#1A3A5C"
    on-primary-container: "#E6EDF6"
    blue-soft: "#16294A"
    on-blue-soft: "#E6EDF6"
    secondary: "#4FD1C2"
    secondary-fill: "#00A499"
    on-secondary: "#00332E"
    secondary-container: "#00504A"
    on-secondary-container: "#D5F3EF"
    error: "#FFB4AB"
    background: "#0A1628"
    surface: "#0A1628"
    surface-container-lowest: "#07101E"
    surface-container-low: "#0E1E38"
    surface-container: "#132644"
    surface-container-high: "#1A3050"
    on-surface: "#F3EEDD"
    on-surface-variant: "#B9C3CF"
    outline: "#7D8897"
    outline-variant: "#26395A"
    inverse-surface: "#FFF9E6"
    inverse-on-surface: "#0E1E38"
```

## Typography

Digital Valencia pairs **Cormorant Garamond** for editorial display and section headlines with **Lato** for scannable UI, pricing tables, and long-form Spanish prose, and **Source Code Pro** for metadata codes and tabular figures where monospace clarity helps.

Roles confirmed by the 2027 brand book: Cormorant Garamond = editorial headlines (credibility), Lato = body and UI (legible in dense tables), Source Code Pro = data and figures (exact alignment of prices and grant amounts).

- **Tabular Figures:** All price ranges, table figures, dates, and Kit Digital amounts must apply `tabular-nums` so columns align cleanly.
- **Line Length & Wrapping:** Body copy stays between 45 and 75 characters per line. Headings use balanced wrapping; buttons and chips never wrap mid-label.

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
```

## Elevation & Depth

Hierarchy is established primarily through **tonal sand layering** (`surface` → `surface-container-low` → `surface-container-lowest`) and crisp `1px` `outline-variant` hairline borders. Heavy drop shadows are avoided; only sticky headers and floating mobile CTAs use a subtle ambient shadow to separate from scrolling content.

## Shapes

Corners are crisp and editorial—subtle enough to feel journalistic, soft enough to feel approachable. Cards and answer boxes use `12px` (`md`), inputs and buttons use `8px` (`DEFAULT`), and status/filter chips use `full` pill radii.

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

Motion is restrained and purposeful. Interactive state changes (button hover, focus rings, chip toggles) respond in `120ms`. Focus states are always visibly rendered with a `2px` Mediterranean blue ring (`outline-offset: 2px`) for keyboard accessibility.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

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

Implemented as CSS classes in `app/globals.css` and React pieces in `app/components/`:

- **Header**: logo left, nav (Precios, Agencias, Ayudas, Eventos), ES/EN switcher (`aria-label="Idioma / Language"`, `aria-current`), one Taronger Viu CTA.
- **Button**: `.btn` + `.btn-accent` (one per viewport, Blau Marí text), `.btn-primary` (Blau Marí), `.btn-outline`, `.btn-ghost`. Min height 44px.
- **Card**: `.card`, `.card-link` (interactive, 12px radius, soft shadow on hover), `.select-card`.
- **Answer box**: `<AnswerBox>` (`.answer`): white card, 4px Taronger Viu left border, 2–3 sentence answer in Lato 18px, source and "Actualizado".
- **Price table / offer chart**: figures in tabular numerals, one row or dot per published offer, provider + source link per row.
- **Directory card**: name, services, area, source link. A "Verificado <fecha>" badge (Horta Fresca check) only when the fact was checked on a primary source and logged in the dataset.
- **Kit Digital guide**: requirements and amounts quoted from Red.es / BOE with the convocatoria and its status (open/closed). No personalised "estimate of your bono" while no call is open.
- **Chip / badge**: `.chip`, `.badge-verified`, `.badge-own`, `.badge-sample`.
- **Table**, **Input**, `<Breadcrumbs>`, `<Faq>`, `<AuthorBox>` (real authors only), `.timeline`, `.event` + `.date-block`, `.bars`, `.band`, `.sticky-cta`.

## Do's and Don'ts

- **Do** limit Taronger Viu to **one element per viewport**, always with Blau Marí text.
- **Do** keep all text at ≥ 4.5:1 (≥ 3:1 for text ≥ 24px or 18.66px bold). Use the ink variants, never Aigua de Mar or Albufera Sunset, for text.
- **Do** place the answer box immediately under the H1 on guide pages.
- **Do** apply `tabular-nums` to prices, ranges, dates and table columns.
- **Do** keep visible focus rings (2px Blau Marí, `outline-offset: 2px`; light colour in dark mode).
- **Do** respect `prefers-reduced-motion` (no reveal animations, no transitions).
- **Don't** use raw hex values in components; use the CSS variables.
- **Don't** name real agencies as ranked "best".
- **Don't** invent people, photos, reviews, ratings, sample sizes or statistics. Rejected from the AI Studio output: "datos agregados de 14 agencias", "presupuestos reales de 22 agencias", "85 % de la audiencia en español", "media del mercado", the contrast ratios printed on the colour swatches.
- **Don't** put the orange CTA anywhere the header's CTA is already visible (desktop). On mobile the sticky CTA is the one orange element.
