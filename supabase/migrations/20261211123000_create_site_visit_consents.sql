-- Creates the consent table and its public insert-only access policy.
-- This migration is idempotent and may be followed by an access repair migration.
create table if not exists public.site_visit_consents (
  id uuid primary key default gen_random_uuid(),
  visit_id uuid not null unique,
  terms_version text not null
    check (char_length(btrim(terms_version)) between 1 and 50),
  privacy_policy_version text not null
    check (char_length(btrim(privacy_policy_version)) between 1 and 50),
  consented_at timestamptz not null default now()
);

alter table public.site_visit_consents enable row level security;

revoke all on table public.site_visit_consents
  from public, anon, authenticated;

grant insert (visit_id, terms_version, privacy_policy_version)
  on table public.site_visit_consents to anon, authenticated;

drop policy if exists "Allow public consent records"
  on public.site_visit_consents;

create policy "Allow public consent records"
  on public.site_visit_consents
  for insert
  to anon, authenticated
  with check (true);
