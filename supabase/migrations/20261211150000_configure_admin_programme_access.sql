revoke all on table public.programmes from public, anon, authenticated;
grant select on table public.programmes to anon, authenticated;
grant update on table public.programmes to authenticated;

drop policy if exists "Administrators can manage programmes" on public.programmes;
create policy "Administrators can manage programmes"
  on public.programmes
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Administrators can upload programme images" on storage.objects;
create policy "Administrators can upload programme images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'programme-images' and public.is_admin());

drop policy if exists "Administrators can update programme images" on storage.objects;
create policy "Administrators can update programme images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'programme-images' and public.is_admin())
  with check (bucket_id = 'programme-images' and public.is_admin());

drop policy if exists "Administrators can delete programme images" on storage.objects;
create policy "Administrators can delete programme images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'programme-images' and public.is_admin());
