create table public.programmes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null
    check (char_length(btrim(title)) between 1 and 150),
  category_group text not null
    check (
      category_group in (
        'Traditional Arts & Crafts',
        'Fashion & Design',
        'Digital & Media Arts',
        'Music & Performing Arts'
      )
    ),
  short_description text not null
    check (char_length(btrim(short_description)) between 1 and 500),
  overview text not null
    check (char_length(btrim(overview)) between 1 and 10000),
  skills_taught text[] not null default array[]::text[],
  enterprise_pathways text[] not null default array[]::text[],
  image text not null
    check (char_length(btrim(image)) between 1 and 2048),
  image_alt text not null
    check (char_length(btrim(image_alt)) between 1 and 500),
  sort_order integer not null default 0
    check (sort_order >= 0),
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null
    check (char_length(btrim(title)) between 1 and 200),
  category text not null
    check (
      category in (
        'Fine Arts',
        'Wood Craft',
        'Pottery and Ceramics',
        'Fashion and Textile Design',
        'Leather Craft',
        'Metal Art',
        'Basketry',
        'Beadwork',
        'Recycling Art',
        'Digital Arts',
        'Music and Performing Arts'
      )
    ),
  medium text not null
    check (char_length(btrim(medium)) between 1 and 500),
  caption text not null
    check (char_length(btrim(caption)) between 1 and 1000),
  image text not null
    check (char_length(btrim(image)) between 1 and 2048),
  image_alt text not null
    check (char_length(btrim(image_alt)) between 1 and 500),
  aspect text not null
    check (aspect in ('wide', 'square', 'tall')),
  sort_order integer not null default 0
    check (sort_order >= 0),
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.news_events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  item_type text not null default 'news'
    check (item_type in ('news', 'event')),
  title text not null
    check (char_length(btrim(title)) between 1 and 200),
  category text not null
    check (
      category in (
        'Institutional Announcements',
        'Art Exhibitions',
        'Craft Markets',
        'Workshops',
        'Art Festivals',
        'Community Initiatives',
        'Partnership Announcements'
      )
    ),
  summary text not null
    check (char_length(btrim(summary)) between 1 and 1000),
  body text[] not null default array[]::text[],
  image text
    check (image is null or char_length(btrim(image)) <= 2048),
  image_alt text
    check (image_alt is null or char_length(btrim(image_alt)) <= 500),
  event_starts_at timestamptz,
  event_ends_at timestamptz,
  event_location text
    check (event_location is null or char_length(btrim(event_location)) <= 300),
  registration_url text
    check (registration_url is null or char_length(btrim(registration_url)) <= 2048),
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status <> 'published' or published_at is not null),
  check (event_ends_at is null or event_starts_at is not null),
  check (event_ends_at is null or event_ends_at >= event_starts_at),
  check (item_type = 'event' or (
    event_starts_at is null
    and event_ends_at is null
    and event_location is null
    and registration_url is null
  ))
);

create index programmes_category_sort_idx
  on public.programmes (category_group, sort_order)
  where is_published;

create index gallery_items_category_sort_idx
  on public.gallery_items (category, sort_order)
  where is_published;

create index news_events_published_at_idx
  on public.news_events (published_at desc)
  where status = 'published';

create index news_events_category_published_at_idx
  on public.news_events (category, published_at desc)
  where status = 'published';

create function public.set_site_content_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

revoke all on function public.set_site_content_updated_at() from public, anon, authenticated;

create trigger set_programmes_updated_at
before update on public.programmes
for each row
execute function public.set_site_content_updated_at();

create trigger set_gallery_items_updated_at
before update on public.gallery_items
for each row
execute function public.set_site_content_updated_at();

create trigger set_news_events_updated_at
before update on public.news_events
for each row
execute function public.set_site_content_updated_at();

alter table public.programmes enable row level security;
alter table public.gallery_items enable row level security;
alter table public.news_events enable row level security;

revoke all on table public.programmes, public.gallery_items, public.news_events
  from public, anon, authenticated;

grant select on table public.programmes, public.gallery_items, public.news_events
  to anon, authenticated;

create policy "Public can read published programmes"
  on public.programmes
  for select
  to anon, authenticated
  using (is_published);

create policy "Public can read published gallery items"
  on public.gallery_items
  for select
  to anon, authenticated
  using (is_published);

create policy "Public can read published news and events"
  on public.news_events
  for select
  to anon, authenticated
  using (status = 'published' and published_at <= pg_catalog.now());