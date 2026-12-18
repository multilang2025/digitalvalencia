# Prompt: Google AI Studio — Digital Valencia brand book, logo and 2027 design system

Use in Google AI Studio (Gemini, with image generation enabled). Attach `DESIGN.md` from this repo.
Results go back to the web-designer agent, who merges approved parts into `DESIGN.md` (still the source of truth). Nothing is published from AI Studio directly.

---

```text
ROLE
You are a senior brand designer and design-systems lead. Create a vibrant brand book, a logo and a 2027 design system for Digital Valencia. Work from the attached DESIGN.md (the current system): keep what works, make it bolder and more alive, and explain every change.

THE BRAND
- Name: Digital Valencia (domain digitalvalencia.com, online since 2003, relaunched in 2026).
- What it is: an independent editorial guide to doing digital business in Valencia, Spain: verified prices, an agency directory, Kit Digital and public subsidies, the startup ecosystem, and a local events calendar.
- Who it serves: owners and managers of SMEs, shops, startups and freelancers in Valencia who need to buy digital services (web, SEO, ads, AI) or get funding, and want clear, sourced answers.
- Owner: a project of the BeTranslated group (BeTranslated SL, Valencia). Not a public body, not an agency.
- Languages: Spanish (main) and English. All brand copy and examples in Spanish (Spain), with English equivalents for key lines.
- Personality: useful, honest, local, energetic. Editorial credibility with Mediterranean light and optimism. Never corporate-grey, never startup cliché.
- Promise: "Lo digital en Valencia, explicado y comparado" (you may propose better taglines; give 5 options with a rationale).

HARD CONSTRAINTS
- Do not use or imitate official symbols: the Ayuntamiento de València or Generalitat coats of arms, the Senyera stripes as a logo device, the "lo rat penat" bat, or logos of Startup Valencia, VDS, Las Naves or any real company.
- Do not copy or evoke the previous Digital Valencia identity or any former organisers.
- No stock photos of real people presented as staff, customers or authors.
- Accessibility: WCAG 2.2 AA minimum. Every colour pair you specify for text must state its contrast ratio (≥ 4.5:1 for body text, ≥ 3:1 for large text and UI). Never rely on colour alone.
- Keep the editorial role of DESIGN.md: data tables, price comparisons, answer boxes under H1, FAQ, breadcrumbs, event cards, directory cards. The system must make numbers and sources easy to read.
- One primary call to action per viewport (keep or justify changing the current Valencia orange rule).
- Web fonts must be free for commercial use (Google Fonts). Current: Cormorant Garamond (headings), Lato (body), Source Code Pro (data). You may propose a change, with reasons.

DELIVERABLE 1 — BRAND BOOK (markdown, in Spanish)
1. Brand essence: purpose, positioning (one sentence), audience, values (3–4), personality traits with "es / no es" pairs.
2. Voice and tone: principles, vocabulary to use and avoid, 6 before/after rewrites (headline, meta description, CTA, error message, newsletter subject, social post).
3. Taglines: 5 options with rationale; recommend one.
4. Logo usage: clear space, minimum sizes, colour versions, what not to do (8 don'ts).
5. Colour: the 2027 palette with names inspired by Valencia (light, sea, Huerta, orange groves, Ciutat de les Arts), hex values, roles and contrast pairs.
6. Typography: families, scale, pairing rules, numeric/tabular figures for prices.
7. Imagery and illustration: art direction for photos (places, objects, light; no real people as fake staff), an illustration style for data and concepts, iconography rules.
8. Data visualisation: chart palette (categorical, sequential, diverging), how to show price ranges and sources, empty/unknown values.
9. Social and OG cards: layouts for LinkedIn, Instagram, X and 1200×630 Open Graph.
10. Co-branding: how "Un proyecto del grupo BeTranslated" appears, and how partner logos sit next to ours.

DELIVERABLE 2 — LOGO
- Concept: 3 distinct directions (name, idea, why it fits), then develop the strongest one.
- Deliver as clean, hand-editable SVG code (no embedded raster, no text-as-font: convert lettering to paths or use a specified Google Font), in these versions: horizontal lockup, stacked lockup, symbol only, favicon (works at 16×16 and 32×32), one-colour dark, one-colour light (reversed).
- viewBox and colours must use the palette hex values. Explain the construction grid.
- Also generate one image preview per direction (logo on light, on dark, as a favicon, on a social card).

DELIVERABLE 3 — 2027 DESIGN SYSTEM (DESIGN.md-compatible)
Use the same structure as the attached DESIGN.md (front matter, Overview, Colors, Typography, Layout & Spacing, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts) so it can replace or merge into it.
- Tokens in YAML: colors (light and dark mode, with on-colours), typography scale, spacing, radii, elevation, motion durations and easings.
- Components to specify (states, sizes, accessibility notes): header and language switch ES/EN, footer, buttons (primary/secondary/ghost), links, answer box, price table and price-range bar, comparison card, directory card with source and checked-date, event card, Kit Digital eligibility checker, FAQ accordion, breadcrumbs, badges (verified, sample, unknown VAT), consent banner, newsletter signup, quote form steps, charts.
- A "Changes from v1" table: token or rule, v1 value, 2027 value, reason.
- Dark mode rules and a short motion policy (respect prefers-reduced-motion).

OUTPUT FORMAT
- Section A: brand book (markdown).
- Section B: logo concepts, then SVG code blocks, one per version, each labelled with its file name (logo-horizontal.svg, logo-stacked.svg, logo-symbol.svg, favicon.svg, logo-mono-dark.svg, logo-mono-light.svg).
- Section C: the full 2027 DESIGN.md in one markdown code block.
- Section D: open questions and assumptions you made.
Be specific: real hex codes, real sizes, real contrast ratios. Do not invent facts about the business (prices, partners, audience numbers).
```
