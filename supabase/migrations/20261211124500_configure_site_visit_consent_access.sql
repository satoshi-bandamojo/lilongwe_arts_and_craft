-- Access repair migration:
-- Reapplies RLS, column grants, and the insert policy if the consent table
-- was created before access configuration was complete.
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
