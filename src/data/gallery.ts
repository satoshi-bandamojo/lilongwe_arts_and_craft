import type { GalleryCategory, GalleryItem } from '../types/lcac';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Fine Arts',
  'Wood Craft',
  'Pottery and Ceramics',
  'Fashion and Textile Design',
  'Leather Craft',
  'Metal Art',
  'Basketry',
  'Beadwork',
  'Recycling Art',
  'Graphic Design',
  'Photography',
  'Videography',
  'Digital Arts',
  'Music and Performing Arts',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Red Earth & Ochre Palette Study',
    category: 'Fine Arts',
    medium: 'Earth pigments & oil/acrylic on canvas (Illustrative studio visual)',
    caption:
      'Illustrative studio image showing palette preparation with red earth and marigold ochre pigments.',
    image: '/src/assets/images/craft_painting_studio_hands_1796198525863.jpg',
    imageAlt: 'Illustrative scene of a young Malawian painter mixing red earth and ochre pigments on a wooden palette',
    aspect: 'wide',
  },
  {
    id: 'gal-02',
    title: 'Natural Reed & Sisal Coiled Basketry',
    category: 'Basketry',
    medium: 'Woven natural sisal and reed fibres (Illustrative craft visual)',
    caption:
      'Illustrative craft study highlighting geometric Malawian reed and sisal basket weaving.',
    image: '/hero/about_basket_weaving_1795640094024.jpg',
    imageAlt: 'Illustrative close-up of artisan hands weaving a patterned natural reed basket',
    aspect: 'square',
  },
  {
    id: 'gal-03',
    title: 'Terracotta & Glazed Stoneware Vessels',
    category: 'Pottery and Ceramics',
    medium: 'Wheel-thrown clay and mineral glazes (Illustrative craft visual)',
    caption:
      'Illustrative pottery study showcasing functional kitchenware and decorative ceramic forms.',
    image: '/hero/prog_pottery_ceramics_1795640095183.jpg',
    imageAlt: 'Illustrative photograph of terracotta clay bowls and glazed ceramic mugs on a timber shelf',
    aspect: 'tall',
  },
  {
    id: 'gal-04',
    title: 'Hand-Chiselled Hardwood Relief',
    category: 'Wood Craft',
    medium: 'Hand-carved hardwood & chisel joinery (Illustrative craft visual)',
    caption:
      'Illustrative woodworking study showing traditional hand-carved relief patterns in progress.',
    image: '/src/assets/images/craft_wood_carving_hands_1796198522864.jpg',
    imageAlt: 'Illustrative close-up of artisan hands carving geometric hardwood relief with a chisel',
    aspect: 'square',
  },
  {
    id: 'gal-05',
    title: 'Indigo & Marigold Chitenje Dye Vat',
    category: 'Fashion and Textile Design',
    medium: 'Resist-dyed cotton chitenje textile (Illustrative craft visual)',
    caption:
      'Illustrative courtyard dyeing process pairing deep indigo vats with geometric marigold motifs.',
    image: '/src/assets/images/craft_indigo_chitenje_dye_1796198521632.jpg',
    imageAlt: 'Illustrative photograph of artisan hands lifting dyed indigo and marigold chitenje cloth from a vat',
    aspect: 'wide',
  },
  {
    id: 'gal-06',
    title: 'Chitenje Draping & Tailored Silhouettes',
    category: 'Digital Arts',
    medium: 'Surface pattern & garment tailoring (Illustrative studio visual)',
    caption:
      'Illustrative textile atelier piece combining printed patterns with tailored silhouettes.',
    image: '/hero/prog_fashion_textiles_1795640095971.jpg',
    imageAlt: 'Illustrative image of an African fashion designer draping patterned fabric on a dress form',
    aspect: 'tall',
  },
  {
    id: 'gal-07',
    title: 'Hand-Stitched Leather Satchels & Footwear',
    category: 'Leather Craft',
    medium: 'Vegetable-tanned leather with brass hardware (Illustrative craft visual)',
    caption:
      'Illustrative leather craft display featuring hand-stitched bags, belts, and leather sandals.',
    image: '/hero/prog_leather_beadwork_1795640095942.jpg',
    imageAlt: 'Illustrative still life of handcrafted leather bags, sandals, and belts',
    aspect: 'square',
  },
  {
    id: 'gal-08',
    title: 'Primary Glass Seed Beadwork',
    category: 'Beadwork',
    medium: 'Glass seed beads threaded on natural raffia mat (Illustrative craft visual)',
    caption:
      'Illustrative close-up of crimson, cobalt, marigold, and malachite beadwork in progress.',
    image: '/src/assets/images/craft_beadwork_closeup_1796198525046.jpg',
    imageAlt: 'Illustrative overhead photograph of hands threading bright red, blue, yellow, and green seed beads',
    aspect: 'square',
  },
  {
    id: 'gal-09',
    title: 'Craft Catalogue & Brand Layout',
    category: 'Graphic Design',
    medium: 'Editorial layout, swatch curation & packaging (Illustrative studio visual)',
    caption:
      'Illustrative design studio scene demonstrating packaging and brand presentation for local craft.',
    image: '/src/assets/images/craft_digital_media_studio_1796198523908.jpg',
    imageAlt: 'Illustrative photograph of a young African designer reviewing craft layouts and textile swatches',
    aspect: 'wide',
  },
  {
    id: 'gal-10',
    title: 'Material Swatches & Studio Documentation',
    category: 'Photography',
    medium: 'Product styling & studio documentation (Illustrative studio visual)',
    caption:
      'Illustrative documentation setup showing camera gear and woven textile swatches.',
    image: '/src/assets/images/craft_digital_media_studio_1796198523908.jpg',
    imageAlt: 'Illustrative studio desk with camera lens, colour swatches, and design notebook',
    aspect: 'square',
  },
  {
    id: 'gal-11',
    title: 'Courtyard Rhythm, Dance & Spoken Word',
    category: 'Music and Performing Arts',
    medium: 'Hand drums, acoustic guitar & traditional dance (Illustrative visual)',
    caption:
      'Illustrative courtyard gathering reflecting LCAC’s proposed music, poetry, drama, and dance discipline.',
    image: '/src/assets/images/craft_music_drums_courtyard_1796198523548.jpg',
    imageAlt: 'Illustrative golden-hour courtyard gathering with Malawian drummers, guitarist, and dancers',
    aspect: 'wide',
  },
  {
    id: 'gal-12',
    title: 'Sculptural Metalwork & Ironcraft',
    category: 'Metal Art',
    medium: 'Forged & welded iron and bronze wall art (Illustrative craft visual)',
    caption:
      'Illustrative workshop visual representing decorative metalwork and sculptural homeware.',
    image: '/hero/prog_metal_art_1795640097184.jpg',
    imageAlt: 'Illustrative scene of an artist creating sculptural metal artwork',
    aspect: 'square',
  },
  {
    id: 'gal-13',
    title: 'Upcycled Timber & Reclaimed Plastics',
    category: 'Recycling Art',
    medium: 'Reclaimed hardwood, glass, and woven plastic strips (Illustrative visual)',
    caption:
      'Illustrative circular design showcase combining carpentry craft with reclaimed materials.',
    image: '/hero/prog_recycling_art_1795640096992.jpg',
    imageAlt: 'Illustrative display of furniture and lighting made from reclaimed wood and recycled materials',
    aspect: 'tall',
  },
  {
    id: 'gal-14',
    title: 'Documentary Courtyard Storytelling',
    category: 'Videography',
    medium: 'Performance documentation & cultural film (Illustrative visual)',
    caption:
      'Illustrative cultural scene suited to documentary film and community visual storytelling.',
    image: '/src/assets/images/craft_music_drums_courtyard_1796198523548.jpg',
    imageAlt: 'Illustrative courtyard performance scene for documentary video storytelling',
    aspect: 'wide',
  },
];
