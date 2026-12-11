create table public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role = 'admin'),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

revoke all on table public.admin_users from public, anon, authenticated;
grant select (id, user_id, role, created_at) on table public.admin_users to authenticated;

create policy "Administrators can read their own admin record"
  on public.admin_users
  for select
  to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
set row_security = off
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public, anon, authenticated;
grant execute on function public.is_admin() to authenticated;

alter table public.gallery_items add column if not exists is_featured boolean not null default false;

revoke all on table public.gallery_items, public.news_events, public.contact_enquiries
  from public, anon, authenticated;

grant select on table public.gallery_items to anon, authenticated;
grant insert, update, delete on table public.gallery_items to authenticated;

grant select on table public.news_events to anon, authenticated;
grant insert, update, delete on table public.news_events to authenticated;

grant insert (full_name, email, phone, category, programme_slug, message)
  on table public.contact_enquiries to anon, authenticated;
grant select, update on table public.contact_enquiries to authenticated;

drop policy if exists "Administrators can manage gallery items" on public.gallery_items;
create policy "Administrators can manage gallery items"
  on public.gallery_items
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Administrators can manage news and events" on public.news_events;
create policy "Administrators can manage news and events"
  on public.news_events
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Administrators can read enquiries" on public.contact_enquiries;
create policy "Administrators can read enquiries"
  on public.contact_enquiries
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Administrators can update enquiries" on public.contact_enquiries;
create policy "Administrators can update enquiries"
  on public.contact_enquiries
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Administrators can upload gallery images" on storage.objects;
create policy "Administrators can upload gallery images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'gallery-images' and public.is_admin());

drop policy if exists "Administrators can update gallery images" on storage.objects;
create policy "Administrators can update gallery images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'gallery-images' and public.is_admin())
  with check (bucket_id = 'gallery-images' and public.is_admin());

drop policy if exists "Administrators can delete gallery images" on storage.objects;
create policy "Administrators can delete gallery images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'gallery-images' and public.is_admin());

drop policy if exists "Administrators can upload news and event images" on storage.objects;
create policy "Administrators can upload news and event images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'event-news-images' and public.is_admin());

drop policy if exists "Administrators can update news and event images" on storage.objects;
create policy "Administrators can update news and event images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'event-news-images' and public.is_admin())
  with check (bucket_id = 'event-news-images' and public.is_admin());

drop policy if exists "Administrators can delete news and event images" on storage.objects;
create policy "Administrators can delete news and event images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'event-news-images' and public.is_admin());
