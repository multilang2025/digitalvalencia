-- Private documents shown on password-protected pages (app/api/privado/enlaces/route.js). One row per document.
-- The content is confidential: it is loaded with scripts/push-private-doc.mjs and never committed to this public repo.
create table if not exists public.digitalvalencia_private_docs (
  slug text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.digitalvalencia_private_docs enable row level security;

-- Service role only; no public access.
revoke all on public.digitalvalencia_private_docs from anon, authenticated;
