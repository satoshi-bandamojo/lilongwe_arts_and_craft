update public.gallery_items as gallery_items
set aspect = artwork.aspect
from (
  values
    (
      'videography-studio.svg',
      'wide'
    ),
    (
      'wood-craft.svg',
      'square'
    ),
    (
      'photography-studio.svg',
      'wide'
    ),
    (
      'music-performing-arts.svg',
      'tall'
    ),
    (
      'metal-art.svg',
      'square'
    ),
    (
      'graphic-design.svg',
      'wide'
    ),
    (
      'fine-arts.svg',
      'square'
    ),
    (
      'digital-arts-studio.svg',
      'square'
    ),
    (
      'beadwork.svg',
      'tall'
    ),
    (
      'basketry.svg',
      'tall'
    )
) as artwork(image, aspect)
where gallery_items.image = artwork.image;
