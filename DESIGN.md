---
version: alpha
name: "Digital Valencia"
description: "Editorial Mediterranean design system for Digital Valencia: warm sand surfaces, deep Mediterranean blue authority, and a single Valencia-orange CTA."
---

> Source: Google Stitch export v1 (Mike, 2026-12-18), adopted as the system of record. Raw export and mockups: `design/stitch/v1/`. Implementation: CSS variables in `app/globals.css`; fonts via `next/font` in `app/layout.js`. Owner: web-designer agent.

## Overview

Digital Valencia is an independent editorial guide to doing digital business in Valencia, Spain. The interface balances journalistic authority with practical comparison tools—clear price tables, verified agency directories, Kit Digital guidance, and local event calendars.

The visual language pairs **warm editorial minimalism** with **Mediterranean clarity**: sun-bleached sand surfaces (`#FDF9F1`), deep Mediterranean blue (`#003752`) for structure and trust, teal (`#006A63`) for data comparisons, and a single **Valencia orange** (`#F97316`) reserved strictly for the primary call to action in each viewport.

## Colors

The palette is anchored in warm sand neutrals and deep Mediterranean blue, with teal for comparative data and Valencia orange used with extreme restraint.

- **Primary (Mediterranean Blue):** Conveys editorial independence and institutional trust. Used for headings, primary navigation accents, and key interactive states.
- **Secondary (Mediterranean Teal):** Supports comparative charts, verified status indicators, and secondary data callouts.
- **Accent (Valencia Orange):** Strictly limited to **one element per viewport** (the primary conversion CTA such as "Pide presupuesto"). **Never place white text on Valencia orange**—always pair `accent` (`#F97316`) with `on-accent` (`#1C1C17`) to guarantee accessible contrast.
- **Blue Soft (`blue-soft`):** Tinted Mediterranean blue surface used exclusively for direct answer boxes under H1 headings and key-fact summaries.
- **Surfaces:** Warm sand tiers (`surface`, `surface-container-low`, `surface-container`) replace sterile white/grey backgrounds in light mode, and transition to deep warm charcoal (`#14130F`) in dark mode.

```yaml
colors:
  accent: "#F97316"
  on-accent: "#1C1C17"
  accent-hover: "#EA580C"
  success: "#15803D"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#003752"
    on-primary: "#FFFFFF"
    primary-container: "#0B4F71"
    on-primary-container: "#E5F2FF"
    blue-soft: "#E5F2FF"
    on-blue-soft: "#001E2F"
    secondary: "#006A63"
    on-secondary: "#FFFFFF"
    secondary-container: "#D2F5F0"
    on-secondary-container: "#003733"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FDF9F1"
    on-background: "#1C1C17"
    surface: "#FDF9F1"
    surface-dim: "#DDDAD2"
    surface-bright: "#FDF9F1"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F3EB"
    surface-container: "#F1EDE6"
    surface-container-high: "#ECE8E0"
    surface-container-highest: "#E6E2DA"
    on-surface: "#1C1C17"
    on-surface-variant: "#41484E"
    outline: "#71787E"
    outline-variant: "#C1C7CE"
    inverse-surface: "#31302B"
    inverse-on-surface: "#F4F0E8"
  dark:
    primary: "#97CDF4"
    on-primary: "#00344D"
    primary-container: "#0B4F71"
    on-primary-container: "#E5F2FF"
    blue-soft: "#0B2C3F"
    on-blue-soft: "#E5F2FF"
    secondary: "#80D5CB"
    on-secondary: "#003733"
    secondary-container: "#00504A"
    on-secondary-container: "#D2F5F0"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#14130F"
    on-background: "#E6E2DA"
    surface: "#14130F"
    surface-dim: "#0F0E0A"
    surface-bright: "#3A3934"
    surface-container-lowest: "#0F0E0A"
    surface-container-low: "#1C1C17"
    surface-container: "#20201B"
    surface-container-high: "#2B2A25"
    surface-container-highest: "#363530"
    on-surface: "#E6E2DA"
    on-surface-variant: "#C1C7CE"
    outline: "#8B9198"
    outline-variant: "#41484E"
    inverse-surface: "#E6E2DA"
    inverse-on-surface: "#31302B"
```

## Typography

Digital Valencia pairs **Cormorant Garamond** for editorial display and section headlines with **Lato** for scannable UI, pricing tables, and long-form Spanish prose, and **Source Code Pro** for metadata codes and tabular figures where monospace clarity helps.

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

## Voice & Content Strategy

- **Language:** All interface copy, navigation, tables, and microcopy are written in natural **Spanish (Spain)**, with an explicit `ES / EN / VA` language switcher in the header.
- **Tone of Voice:** Independent, transparent, and local-first. Avoid hype or superlatives; never rank real agencies as "la mejor".
- **Capitalisation:** Sentence case for all headings, navigation items, buttons, and table headers ("Pide presupuesto", "Precios 2027", "Agentes digitalizadores").
- **Numbers & Dates:** European Spanish formatting for currency (`1.200 € – 3.500 €`, space before `€`, period for thousands) and lowercase months (`diciembre 2026`).
- **Disclosure & Sources:** Own-company listings carry a visible `"Propiedad de Digital Valencia"` disclosure label; data tables and Kit Digital figures cite their source (e.g., `"Fuente: Red.es"`).

## Components

The Stitch export referenced a `components/` sticker sheet that was not included. Components are implemented as CSS classes in `app/globals.css` and React pieces in `app/components/`:

- **Button**: `.btn` + `.btn-accent` (one per viewport), `.btn-primary`, `.btn-outline`, `.btn-ghost`. Min height 44px.
- **Card**: `.card`, `.card-link` (interactive), `.select-card` (quote form choice).
- **Answer box**: `<AnswerBox>` (`.answer`, blue-soft, under every H1 on guide pages, with "Actualizado").
- **Chip / badge**: `.chip` (filters, `aria-pressed`), `.badge-verified`, `.badge-own` ("Propiedad de Digital Valencia"), `.badge-sample` (prototype data).
- **Table**: `.table-wrap` + `table`, tabular numbers, right-aligned figures (`.r`), `.source` line under data.
- **Input**: `.field` + `.input`, `aria-invalid` error state, `.error-text`.
- **Other**: `<Breadcrumbs>`, `<Faq>` (details/summary), `<AuthorBox>` (real authors only), `.timeline`, `.event` + `.date-block`, `.bars`, `.band`, `.sticky-cta`.

## Do's and Don'ts

- **Do** limit Valencia orange (`accent`) to **at most one element per viewport**.
- **Do** pair `accent` (`#F97316`) exclusively with dark ink (`on-accent`, `#1C1C17`). **Never** place white text on orange.
- **Do** place a `blue-soft` direct answer box immediately under the H1 on informational/guide pages.
- **Do** apply `tabular-nums` to all prices, ranges, dates, and table columns.
- **Do** keep focus rings (`focus-visible:ring-2`) clearly visible on all interactive elements.
- **Don't** use generic Tailwind color classes (`bg-blue-500`, `text-gray-600`) or arbitrary hex values in HTML screens.
- **Don't** name real-world agencies as ranked "best" in placeholder directory data.
- **Don't** invent people, photos, reviews, ratings or statistics. Stitch generated an author ("Laura Navarro" with an AI photo) and a figure ("34 agencias"): both were dropped. Use clearly labelled placeholders until real data exists.
- **Don't** put the orange CTA anywhere the header's "Pide presupuesto" is already visible (desktop). On mobile the sticky CTA is the one orange element.
