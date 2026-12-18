---
version: alpha
name: Digital Valencia
description: Independent reference hub for doing digital business in Valencia. Mediterranean light, editorial calm, data-backed. Spanish first.
colors:
  primary: "#0B4F8A"
  primary-hover: "#083D6B"
  primary-soft: "#E6EFF8"
  accent: "#E8731A"
  accent-strong: "#B8540B"
  accent-soft: "#FDF0E5"
  teal: "#0E7C7B"
  ink: "#14202E"
  text: "#1F2A37"
  text-muted: "#5A6472"
  border: "#E4DED3"
  bg: "#FBF8F3"
  surface: "#FFFFFF"
  success: "#1E7F4F"
  warning: "#B26B00"
  danger: "#B42318"
  dark:
    bg: "#0B1220"
    surface: "#131C2E"
    text: "#EEF2F7"
    text-muted: "#A7B1C0"
    border: "#26324A"
    primary: "#6FB1F0"
    accent: "#F28C3C"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontSize: 3.5rem
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.02em
  h1:
    fontFamily: Bricolage Grotesque
    fontSize: 2.5rem
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.015em
  h2:
    fontFamily: Bricolage Grotesque
    fontSize: 1.75rem
    fontWeight: 600
    lineHeight: 1.2
  h3:
    fontFamily: Bricolage Grotesque
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.3
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  label-md:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.01em
  caption:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.45
  data:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "\"tnum\" 1"
rounded:
  sm: 6px
  md: 10px
  lg: 16px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 96px
motion:
  quick:
    duration: 120ms
    timingFunction: ease-out
  standard:
    duration: 200ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px 20px
    height: 44px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px 20px
    height: 44px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px 20px
    height: 44px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: 24px
  answer-box:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.lg}"
    padding: 24px
  chip:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-strong}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: 4px 12px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 10px 14px
    height: 44px
  nav:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.label-md}"
    height: 64px
---

# Digital Valencia design system

Owner: `web-designer` agent. This file follows Google's DESIGN.md format (alpha), so it imports straight into
Google Stitch. The YAML tokens above are the source of truth; the prose explains how to use them. Stitch and
Claude Design explorations go in `design/explorations/` and only become real when folded back in here.

## Overview

Digital Valencia is an independent guide and directory for doing digital business in Valencia: services, prices,
providers, Kit Digital, events, ecosystem. It must read as **a trustworthy local reference, not an agency**.

- Feel: Mediterranean light, editorial, calm, precise. Lots of air, real data, real places.
- Keywords: local, expert, open, sunlit, data-backed.
- Avoid: agency neon gradients, 3D blobs, stock handshakes, dark-mode-only "tech" looks, emoji icons.

**Legacy brand:** the 2016–19 Digital Valencia community site is gone and no logo or colour file survives in
any source we can reach (the web archive is not accessible from this setup). This system is therefore a clean
start. If Mike has the old logo, check it against the palette below before reusing anything; the domain history
is a link asset, not a visual one.

## Colors

Inspired by the city: deep Mediterranean sea (primary), Valencia orange (accent), azulejo teal (supporting),
on warm sand paper (background).

- **primary `#0B4F8A`**: links, primary buttons, key headings accents. 8:1 on white.
- **accent `#E8731A`** (Valencia orange): highlights, badges, the quote CTA. Only with **ink** text on it,
  never white text (contrast). For orange text on light backgrounds use **accent-strong `#B8540B`**.
- **teal `#0E7C7B`**: charts and data series, secondary category tags.
- **bg `#FBF8F3`** warm sand page; **surface `#FFFFFF`** for cards; **border `#E4DED3`**.
- **text `#1F2A37`**, **text-muted `#5A6472`** (both AA on bg and surface).
- Status: success, warning, danger only for states, never decoration.
- Dark mode uses the `dark.*` set; the placeholder already uses `dark.bg #0B1220`.

Rule of thumb: 80% sand/white, 15% blue, at most 5% orange per screen.

## Typography

- **Bricolage Grotesque** (headings): characterful, a little editorial, distinct from the BeTranslated sites
  (which use Fraunces). **Inter** for body, UI and tables.
- Scale: display 56 → h1 40 → h2 28 → h3 20 → body 16–18. On mobile, display and h1 scale down ~30%.
- Body copy max 70 characters per line. Tabular figures (`data` style) for every price and statistic.
- Sentence case everywhere. No em dash in titles. No ALL CAPS except tiny labels.

## Layout

- Content width 70ch for articles; wide container 1200px; 12-column grid with 24px gutters.
- Breakpoints: 390 (mobile reference), 768, 1024, 1440 (desktop reference). Design and capture at 390 and 1440.
- Spacing on the 4/8 scale above; sections separated by `2xl`–`3xl`.
- Every page opens with H1 + a short **answer box** (the direct answer first), then content.

## Elevation & Depth

Flat by default. Cards use a 1px border, not shadows. One soft shadow
(`0 8px 24px rgba(20,32,46,0.08)`) is allowed only for sticky header, menus and modals.

## Shapes

Radius `md 10px` for buttons and inputs, `lg 16px` for cards and boxes, `pill` for chips and filters.
A recurring motif may echo Valencian **azulejo tiles**: a subtle 8px square pattern or tile-corner detail, used
sparingly (hero corner, section dividers), never as a full background.

## Motion & Micro-interaction

Short and functional: 120–200ms on hover, focus, open/close. No parallax, no autoplay. Respect
`prefers-reduced-motion` (turn movement off, keep state changes).

## Voice & Content Strategy

Spanish first (`/en/` and `/va/` later). Direct, helpful, neutral: "Cuánto cuesta una web en Valencia en 2027"
not marketing slogans. Numbers always with source and date. CTAs are verbs: "Pide presupuesto", "Compara
agencias", "Ver requisitos". No fake urgency, no invented reviews or authors.

## Components

Core set for P1 (each needs default, hover, focus-visible, disabled, and dark variants; WCAG 2.2 AA; 44px
minimum touch targets):

- **Header / nav** with language switcher (ES · EN · VA, no auto-redirect), search, "Pide presupuesto" button.
- **Breadcrumbs**, **footer** (sitemap columns, legal, newsletter).
- **Answer box**: blue-soft panel under the H1 with the 2–3 sentence direct answer + "Actualizado: fecha".
- **Key-facts table** and **price range table** (min / typical / max, tabular figures, source line).
- **Provider card** (directory): logo, name, services chips, district, price range, verified badge, CTA.
- **Directory filters**: pill chips for service, district, budget; result count.
- **Service hero + CTA**, **FAQ accordion** (visible content), **author box**, **sources list**.
- **Event card** (date block, venue, free/paid chip), **study highlight** (big stat in `data` style + chart in teal/blue).
- **Newsletter signup**, **multi-step quote form** (3 steps: service → budget/timing → contact).

## Do's and Don'ts

- Do keep orange rare: one orange element per viewport, usually the quote CTA.
- Do show real Valencia photography (Ciutat de les Arts, Turia, Ruzafa, Marina) and real people with consent.
- Do put the answer first, then detail.
- Don't put white text on orange, or orange text on sand below 4.5:1.
- Don't use "01 / 02 / 03" step numbers, glassmorphism, or AI-looking gradient blobs.
- Don't use 4+3 card grids; prefer 3, 2 or 1 columns.
- Don't copy the visual identity of the former Digital Valencia organisers or of competitors.

## Changelog

- 2026-12-18: first full draft in DESIGN.md (Stitch) format. Palette, type, tokens, components. Legacy colours not recoverable.
