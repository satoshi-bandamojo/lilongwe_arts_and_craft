create table public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null
    check (char_length(btrim(full_name)) between 2 and 120),
  email text not null
    check (char_length(btrim(email)) between 3 and 320),
  phone text
    check (phone is null or char_length(btrim(phone)) <= 40),
  category text not null
    check (
      category in (
        'Programme enquiry',
        'General enquiry',
        'Partnership opportunity',
        'Sponsorship',
        'Volunteering',
        'Other'
      )
    ),
  programme_slug text
    check (programme_slug is null or char_length(btrim(programme_slug)) <= 100),
  message text not null
    check (char_length(btrim(message)) between 15 and 5000),
  status text not null default 'new'
    check (status in ('new', 'in_progress', 'responded', 'closed')),
  admin_note text
    check (admin_note is null or char_length(btrim(admin_note)) <= 5000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index contact_enquiries_created_at_idx
  on public.contact_enquiries (created_at desc);

create index contact_enquiries_status_created_at_idx
  on public.contact_enquiries (status, created_at desc);

create function public.set_contact_enquiry_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

revoke all on function public.set_contact_enquiry_updated_at() from public, anon, authenticated;

create trigger set_contact_enquiry_updated_at
before update on public.contact_enquiries
for each row
execute function public.set_contact_enquiry_updated_at();

alter table public.contact_enquiries enable row level security;

revoke all on table public.contact_enquiries from public, anon, authenticated;

grant insert (full_name, email, phone, category, programme_slug, message)
  on table public.contact_enquiries to anon, authenticated;

create policy "Allow public enquiry submissions"
  on public.contact_enquiries
  for insert
  to anon, authenticated
  with check (true);