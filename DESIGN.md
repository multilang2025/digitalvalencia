# DESIGN.md — Digital Valencia design system

**Owner: `web-designer` agent.** Single source of truth for UI. Claude Design / Google Stitch outputs live in
`design/explorations/` and only become real when folded in here. Implementation (cto) uses token names only.

Status: skeleton. To fill in P0 (weeks 0–2).

## 1. Brand feel
- Keywords: _local, expert, open, Mediterranean light, data-backed_ (to be confirmed by marketing)
- Avoid: generic agency gradients, stock photos of handshakes

## 2. Tokens (`design/tokens.json`)
- Color: `color.bg`, `color.surface`, `color.text`, `color.text-muted`, `color.brand`, `color.accent`, `color.success|warning|danger`; light + dark
- Type: family (one variable font, self-hosted), scale `step--1 … step-5` (fluid clamp), line-heights
- Space: 4-pt scale `space-1 … space-12`; radius; shadow; motion (respect `prefers-reduced-motion`)

## 3. Layout
- Grid, max widths (content 70ch, wide 1200px), breakpoints

## 4. Components
For each: purpose · anatomy · tokens · states · responsive · a11y (WCAG 2.2 AA) · content rules
- Header / nav / language switcher (no auto-redirect, see docs/03)
- Breadcrumbs · Footer
- Answer box (answer-first summary under H1) · Key-facts table · FAQ (visible) · Author box · Sources list
- Service hero + CTA · Price range table · Provider card · Directory filters
- Event card · Study/data highlight · Newsletter signup · Quote form (multi-step)

## 5. Templates (P1)
home · service · price · guide · hub · directory list · company profile · event · study · author · quote

## 6. Imagery & iconography
## 7. Voice in UI (microcopy, ES first)
## 8. Changelog
