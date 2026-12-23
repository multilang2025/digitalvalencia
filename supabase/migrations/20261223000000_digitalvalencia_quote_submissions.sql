-- digitalvalencia.com quote form (app/api/quote/route.js). Same shape as the betranslated_xx_quote_submissions
-- tables: own table, public schema with a site prefix (this Supabase project's PostgREST exposes public/ops/ticketing
-- and is shared with other apps), service role only. The lead is also mirrored into ops.leads (dashboard + Slack).
create table if not exists public.digitalvalencia_quote_submissions (
  id uuid primary key default gen_random_uuid(),
  received_at timestamptz not null default now(),
  locale text,
  name text not null,
  email text not null,
  company text,
  service text,
  budget integer,
  timing text,
  consent boolean not null,
  details jsonb not null default '{}'::jsonb,
  ip text
);

create index if not exists digitalvalencia_quote_submissions_ip_received_idx
  on public.digitalvalencia_quote_submissions (ip, received_at);

alter table public.digitalvalencia_quote_submissions enable row level security;

-- Writes only through the service role key from app/api/quote/route.js; no public access.
revoke all on public.digitalvalencia_quote_submissions from anon, authenticated;
