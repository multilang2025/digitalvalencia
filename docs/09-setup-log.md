# 09 — Setup log (accounts, tools, verifications)

One line per action, newest last. Times CET. Never log passwords, API secrets or tokens here (IDs that end up public on the site are fine).

| Date | Tool | Action | Result / ID | By |
|---|---|---|---|---|
| 2026-12-18 | Google Search Console | Uploaded HTML verification file `public/google4d1c772b95ad5246.html`, pushed to main | Live at https://digitalvalencia.com/google4d1c772b95ad5246.html (HTTP 200). **Mike: click Verify in Search Console** | Claude |
| 2026-12-18 | GA4 | Created property "Digital Valencia (digitalvalencia.com)" in an existing GA account (which one: see `private/`) | Property ID **570886793** · Spain time (GMT+1) · EUR · Business & Industrial · Small · objectives: Generate leads + Understand web traffic | Claude |
| 2026-12-18 | GA4 | Created web data stream "digitalvalencia.com - web" (https://digitalvalencia.com), Enhanced measurement ON | Stream ID 16579006194 · **Measurement ID G-CHE8C2CHZH** | Claude |
| 2026-12-18 | GA4 | Tag not installed yet: needs a cookie-consent banner (GDPR, Consent Mode v2) and a build-time variable | #paintpoint issue for itsdeco: https://github.com/multilang2025/digitalvalencia/issues/2 | Claude |
| 2026-12-18 | GA4 | Tag + self-built ES/EN/VA cookie-consent banner (Consent Mode v2, analytics_storage denied by default, granted on accept) wired into `app/layout.js`; gated behind `NEXT_PUBLIC_GA_MEASUREMENT_ID` so builds without it load nothing. `.env.example` updated, Docker build arg set on the VPS. | Measurement ID **G-CHE8C2CHZH** wired as the server's build arg for `digitalvalencia`. Issue #2 closed. | itsdeco |
| 2026-12-18 | Bing Webmaster Tools | Opened, rejected optional cookies, reached sign-in choice (Microsoft / Google / Facebook) | **Waiting for Mike to sign in**; then add site via "Import from Google Search Console" (after GSC is verified) or XML file verification | Claude |
| 2026-12-18 | Search Console | Mike clicked Verify (HTML file method) | Done | Mike |
| 2026-12-18 | Bing Webmaster Tools | Mike signed in; added `https://digitalvalencia.com/`; verified with `msvalidate.01` meta tag (in `app/layout.js`) + `public/BingSiteAuth.xml` | **Verified.** Keep both files after launch | Claude |
| 2026-12-18 | GA4 | Started moving the property out of the BeTranslated.es account: new GA account "Digital Valencia" filled in (optional data sharing with Google products and business recommendations turned off) | **Waiting for Mike to accept Google's terms**; then use "Move property" to move 570886793 into it. Measurement ID G-CHE8C2CHZH stays the same | Claude |
| 2026-12-22 | GA4 + Ahrefs | Duplicate property 570953164 (stream 16579435864, "Digital Valencia" account) unlinked from Ahrefs Web Analytics and moved to the GA trash, at Mike's request | Kept: **570886793** / G-CHE8C2CHZH, still linked in Ahrefs. Restorable from the GA trash for 35 days | Claude |
| 2026-12-24 | GA4 | Property 570886793 moved from the "BeTranslated.es" account to the "Digital Valencia" account, existing permissions kept | Same property ID and data; terms confirmation accepted by Mike | Claude |

## Open
- [x] Mike: accept Google Analytics terms for the new "Digital Valencia" account; Claude then moves the property.
- [x] itsdeco: GA4 tag + consent banner (issue #2, closed).
- [ ] Later (seo-technical): submit sitemap to GSC and Bing at launch; IndexNow key (recipe in docs/07).

## Cloudflare redirects (2026-12-21)

Two Single Redirect rules on the zone (dashboard: Rules > Redirect Rules), both 301 and keeping the query string:

1. `www` or plain http, path without trailing slash or file extension: straight to `https://digitalvalencia.com<path>/`.
2. Any other `www` or plain http request: `https://digitalvalencia.com<path>`.

`/.well-known/` is excluded so server certificate renewal is untouched. They fix the `www` 302 (issue #3) and the two-hop http URL (issue #10). Rollback: disable the two rules.

## Quote form lead pipeline (2026-12-23)

Leads stay in `digitalvalencia_quote_submissions` (extended: `reference` DV-, `type`, `reply_status`, `admin_assignee`, Slack channel/ts). An AFTER INSERT trigger calls the new Edge Function `dv-lead-notifier`, which posts one card tagged `[Digital Valencia]` to the same Slack channel and bot as ValenciaMove (existing secrets). ValenciaMove's tables, dashboard, counters and Edge Functions are untouched. Spam-email check, Turnstile, honeypot, rate limit, Resend and optional Kapso are kept. Not built: Slack assign/reply/spam buttons (the interactivity handler belongs to ValenciaMove's `slack-lead-assign`; extending it needs a careful redeploy of that function).

### Slack card buttons (2026-12-23)
Edge Function `dv-lead-assign` handles `dv_` buttons on DV cards: assign (record and re-render only, nothing sent anywhere), Replied toggle, Send to spam (card stays, 🚫 banner; the app then drops new submissions from that email silently; `Send back to leads` undoes it). `dv-lead-notifier` v2 posts cards with these buttons. Slack has one Interactivity URL (ValenciaMove's `slack-lead-assign`), so that function needs a ~17-line shim forwarding `dv_` payloads to `dv-lead-assign` (raw body and Slack headers untouched). **Shim status: live since 2026-12-23 (`slack-lead-assign` v26, deployed with the Supabase CLI; live source = v25 + the shim only).** Rollback of the shim: redeploy the saved v25 source of `slack-lead-assign`.

## AI answers and schema pass (2026-12-24)

- Every service page has a key-facts table (what it is, price, area, languages, lead, terms). Definitions and tariffs: `app/data/service-facts.js`; a new service must be added there or the build stops.
- Schema: each page's `WebPage` points to its main Service, Article, Event or list (`mainEntity`); published "desde" tariffs are Offers; guide Articles cite their sources. Robots allow full snippets and large images.
- When page content changes, update `MODIFIED` in `app/data/seo.js` (also feeds the sitemap).

## Private page: competitor backlinks (2026-12-24)

`/api/privado/enlaces/`, password-protected, noindex, not linked anywhere. The code holds no data: the list lives in the `digitalvalencia_private_docs` table (migration `20261224000000`) and is loaded from `private/` with `scripts/push-private-doc.mjs`. Password: `PRIVATE_PAGE_PASSWORD`, server only. Keep it under `/api/`: the Cloudflare HTML cache rule skips only `/api/*`.
