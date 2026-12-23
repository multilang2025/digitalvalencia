# 13 - Quote form (storage, email, Slack)

`app/api/quote/route.js` receives the form at `/presupuesto/` and `/en/quote/`. It copies the pattern of the btvibe-xx sites
(`btvibe-nl` `app/api/contact`), over plain `fetch` (no extra dependencies).

Flow: honeypot -> validation -> Cloudflare Turnstile (when `TURNSTILE_SECRET_KEY` is set) -> per-IP rate limit (5 per 10 minutes, counted in the
own table) -> insert into `public.digitalvalencia_quote_submissions` -> own table only (reference `DV-YYMMDD-NNN`); its insert trigger runs the `dv-lead-notifier` Edge Function, which posts one card tagged `[Digital Valencia]` to the same Slack channel as ValenciaMove. Nothing is written to ValenciaMove's tables, so the ValenciaMove dashboard and counters never include these leads;
reference `BTMMDDYYYY-NNN-D-DV`; an email already marked spam there is dropped silently) -> Slack lead card (same bot and channel as the BT sites)
-> Resend emails (team notice to `NOTIFY_EMAIL`, confirmation to the visitor) -> optional Kapso WhatsApp (docs/13-kapso-whatsapp.md).
Every step after the first insert is best-effort. If nothing stored or delivered the request, the API answers 502/503 and the form offers WhatsApp or email.

- Table: `supabase/migrations/20261223000000_digitalvalencia_quote_submissions.sql` (service role only, RLS on, no anon access). Supabase project shared with the BT sites.
- Variable names: `.env.example`. Values live in `/docker/digitalvalencia/.env` on the server, never in git. `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is a Docker build arg (Dockerfile + compose).
- `FROM_EMAIL` must be on a domain verified in Resend. Until `digitalvalencia.com` is verified there, emails are rejected (logged, the request itself still succeeds via the table, Slack and the dashboard).
- Copy of the emails: `app/data/quote-email.js` (no dates or response times, rule 13).
- Privacy policy names Supabase, Resend, Slack, Cloudflare Turnstile and Kapso/Meta (updated 2026-12-23).
- Test environment: set `LEADS_DASHBOARD=off` to keep a test out of the table and Slack.

## Slack buttons
Cards carry an assign picker, a Replied toggle and Send to spam (handled by the `dv-lead-assign` Edge Function, buttons prefixed `dv_`). Spam keeps the card and flags the row `type = 'spam'`; the quote route then drops new submissions from that (lowercased) email with a normal-looking success, without storing, notifying or emailing. Checked 2026-12-23 with SQL: a spam-marked email matches the route's `email=eq.<lowercase>&type=eq.spam` lookup.
