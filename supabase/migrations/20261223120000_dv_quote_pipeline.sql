-- Applied via the Supabase connector 2026-12-23. Extends the quote table with what the lead card needs; DV- reference, spam flag, Slack refs.
create sequence if not exists public.dv_quote_ref_seq;
alter table public.digitalvalencia_quote_submissions
  add column if not exists reference text default ('DV-' || to_char(now() at time zone 'Europe/Madrid','YYMMDD') || '-' || lpad(nextval('public.dv_quote_ref_seq')::text,3,'0')),
  add column if not exists type text not null default 'lead',
  add column if not exists reply_status text not null default 'Not Replied',
  add column if not exists admin_assignee text,
  add column if not exists slack_lead_channel_id text,
  add column if not exists slack_lead_message_ts text;
alter table public.digitalvalencia_quote_submissions add constraint dv_quote_type_check check (type in ('lead','spam','service','client'));
create index if not exists dv_quote_email_idx on public.digitalvalencia_quote_submissions (email);
create trigger "dv-lead-notifier" after insert on public.digitalvalencia_quote_submissions
  for each row execute function supabase_functions.http_request('https://nlrpizplminaccqlaved.supabase.co/functions/v1/dv-lead-notifier','POST','{"Content-type":"application/json"}','{}','5000');
