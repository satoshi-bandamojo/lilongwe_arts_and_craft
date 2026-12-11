insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'event-news-images',
  'event-news-images',
  true,
  10485760,
  array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'image/gif',
    'image/svg+xml'
  ]::text[]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

update public.programmes
set image = case
  when image ~ '/storage/v1/object/public/programme-images/' then
    substring(image from '/storage/v1/object/public/programme-images/(.*)$')
  when image ~ '^/?programme-images/' then
    regexp_replace(image, '^/?programme-images/', '')
  else
    regexp_replace(
      regexp_replace(
        regexp_replace(image, '^/src/assets/images/', ''),
        '^/hero/',
        ''
      ),
      '^/illustrations/',
      ''
    )
end
where image is not null;

update public.gallery_items
set image = case
  when image ~ '/storage/v1/object/public/gallery-images/' then
    substring(image from '/storage/v1/object/public/gallery-images/(.*)$')
  when image ~ '^/?gallery-images/' then
    regexp_replace(image, '^/?gallery-images/', '')
  else
    image
end
where image is not null;

update public.news_events
set image = case
  when image ~ '/storage/v1/object/public/(event-news-images|news-event-images)/' then
    regexp_replace(
      image,
      '^.*?/storage/v1/object/public/(event-news-images|news-event-images)/',
      ''
    )
  when image ~ '^/?(event-news-images|news-event-images)/' then
    regexp_replace(image, '^/?(event-news-images|news-event-images)/', '')
  else
    image
end
where image is not null;
