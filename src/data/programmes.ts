import type { Programme, ProgrammeCategoryGroup } from '../types/lcac';

export const PROGRAMME_CATEGORIES: ProgrammeCategoryGroup[] = [
  'Traditional Arts & Crafts',
  'Fashion & Design',
  'Digital & Media Arts',
  'Music & Performing Arts',
];

export const PROGRAMMES: Programme[] = [
  {
    id: 'fine-arts',
    slug: 'fine-arts',
    numberLabel: '01',
    title: 'Fine Arts',
    categoryGroup: 'Traditional Arts & Crafts',
    shortDescription:
      'Drawing, painting, sculpture and murals for personal, public and commissioned work.',
    overview:
      'The proposed Fine Arts programme would introduce drawing, colour, painting and sculpture. Learners could apply these skills to portraits, murals and work shaped by Malawian stories and places.',
    skillsTaught: ['Drawing', 'Painting', 'Sculpture', 'Murals'],
    enterprisePathways: [
      'Original canvas and mural commissions for public and hospitality spaces',
      'Exhibition curation and gallery representation',
      'Commercial illustration and art education facilitation',
    ],
    image: '/src/assets/images/prog_fine_arts_1795640094759.jpg',
    imageAlt: 'Illustrative scene of African fine artists painting expressive canvases and charcoal studies in a daylight studio',
  },
  {
    id: 'wood-craft',
    slug: 'wood-craft',
    numberLabel: '02',
    title: 'Wood Craft',
    categoryGroup: 'Traditional Arts & Crafts',
    shortDescription:
      'Furniture making, wood carving, joinery and finished timber products.',
    overview:
      'This proposed discipline would teach the use of hand tools and woodworking equipment for furniture, household objects and carved designs. It would include care for materials and the construction methods needed for durable work.',
    skillsTaught: ['Furniture', 'Carving', 'Decorative products'],
    enterprisePathways: [
      'Bespoke furniture and interior joinery workshops',
      'Hospitality and tourism carved homeware production',
      'Collaborative furniture design with upcycled and sustainable timber',
    ],
    image: '/src/assets/images/prog_wood_carving_1795640095936.jpg',
    imageAlt: 'Illustrative scene of a Malawian woodcarver shaping a hardwood chair and carved relief panel with chisels',
  },
  {
    id: 'pottery-and-ceramics',
    slug: 'pottery-and-ceramics',
    numberLabel: '03',
    title: 'Pottery and Ceramics',
    categoryGroup: 'Traditional Arts & Crafts',
    shortDescription:
      'Preparing clay and making practical or decorative pots, bowls and vessels.',
    overview:
      'The proposed Pottery and Ceramics programme would cover clay preparation, hand-building and wheel throwing. Learners could practise glazing and firing, then make pieces for domestic use or exhibition.',
    skillsTaught: ['Clay modelling', 'Pottery', 'Decorative ceramics', 'Kitchenware'],
    enterprisePathways: [
      'Tableware and ceramic vessel supply for lodges, restaurants, and homes',
      'Decorative architectural ceramics and planters',
      'Cooperative kiln sharing and craft market retail',
    ],
    image: '/src/assets/images/prog_pottery_ceramics_1795640095183.jpg',
    imageAlt: 'Illustrative scene of hand-thrown terracotta clay vessels and glazed stoneware ceramics on a wooden studio shelf',
  },
  {
    id: 'fashion-and-textile-design',
    slug: 'fashion-and-textile-design',
    numberLabel: '04',
    title: 'Fashion and Textile Design',
    categoryGroup: 'Fashion & Design',
    shortDescription:
      'Garment making, pattern drafting, fabric printing, dyeing and embroidery.',
    overview:
      'The proposed Fashion and Textile Design programme would teach garment construction, sizing and pattern drafting. It would also include textile printing, tie and dye, embroidery and the making of coordinated clothing or accessories.',
    skillsTaught: [
      'Tailoring',
      'Garment making',
      'Fabric printing',
      'Tie and dye',
      'Embroidery',
      'Jewellery',
    ],
    enterprisePathways: [
      'Independent tailoring studios and contemporary Malawian fashion labels',
      'Custom printed and hand-dyed textile yardage for interiors and apparel',
      'Seasonal lookbooks, craft market showcases, and creative commissions',
    ],
    image: '/src/assets/images/prog_fashion_textiles_1795640095971.jpg',
    imageAlt: 'Illustrative scene of an African textile designer draping patterned garments and natural tie-dye fabrics',
  },
  {
    id: 'leather-craft',
    slug: 'leather-craft',
    numberLabel: '05',
    title: 'Leather Craft',
    categoryGroup: 'Fashion & Design',
    shortDescription:
      'Cutting, stitching and finishing leather products such as bags, belts and shoes.',
    overview:
      'The proposed Leather Craft programme would cover leather selection, pattern making and hand-stitching. Learners could practise edge finishing, fitting hardware and making consistent bags, belts, wallets or footwear.',
    skillsTaught: ['Bags', 'Belts', 'Shoes', 'Wallets'],
    enterprisePathways: [
      'Small-batch leather accessory brands and corporate gift lines',
      'Footwear crafting, repair, and custom sizing services',
      'Export-ready travel and lifestyle goods',
    ],
    image: '/src/assets/images/prog_leather_beadwork_1795640095942.jpg',
    imageAlt: 'Illustrative still life of handcrafted vegetable-tanned leather satchels, belts, and sandals on linen',
  },
  {
    id: 'metal-art',
    slug: 'metal-art',
    numberLabel: '06',
    title: 'Metal Art',
    categoryGroup: 'Traditional Arts & Crafts',
    shortDescription:
      'Cutting, shaping and welding metal for sculpture, fittings and decorative objects.',
    overview:
      'The proposed Metal Art programme would teach safe workshop practice, metal cutting and bending, welding and surface finishing. Learners could use these methods to make sculptures, furniture parts or architectural pieces.',
    skillsTaught: ['Decorative metalwork', 'Welding art', 'Home décor'],
    enterprisePathways: [
      'Architectural grilles, lighting fixtures, and sculptural interior décor',
      'Commissioned public art and garden installations',
      'Mixed-material furniture frames paired with timber or woven elements',
    ],
    image: '/src/assets/images/prog_metal_art_1795640097184.jpg',
    imageAlt: 'Illustrative scene of an African metal artist welding sculptural iron and patinated bronze wall art',
  },
  {
    id: 'basketry',
    slug: 'basketry',
    numberLabel: '07',
    title: 'Basketry',
    categoryGroup: 'Traditional Arts & Crafts',
    shortDescription:
      'Natural-fibre basket weaving, pattern work and useful or decorative forms.',
    overview:
      'The proposed Basketry programme would teach weaving with materials such as sisal and reed, including preparation, coiling and patterning. Learners could make storage baskets, trays and other items for homes or public spaces.',
    skillsTaught: ['Traditional weaving', 'Modern basket designs'],
    enterprisePathways: [
      'Woven homeware, lighting shades, and storage collections',
      'Women- and youth-led weaving cooperatives',
      'Hotel, lodge, and export wholesale partnerships',
    ],
    image: '/src/assets/images/about_basket_weaving_1795640094024.jpg',
    imageAlt: 'Illustrative close-up of African artisan hands weaving a geometric natural reed basket in sunlight',
  },
  {
    id: 'beadwork',
    slug: 'beadwork',
    numberLabel: '08',
    title: 'Beadwork',
    categoryGroup: 'Fashion & Design',
    shortDescription:
      'Beading, colour selection and finishing for jewellery and decorative objects.',
    overview:
      'The proposed Beadwork programme would cover pattern planning, threading and wirework, and consistent finishing of beads. Learners could make necklaces, bracelets and small decorative pieces.',
    skillsTaught: ['Necklaces', 'Bracelets', 'Home décor'],
    enterprisePathways: [
      'Boutique jewellery and fashion collaboration lines',
      'Tourism and cultural festival merchandise',
      'Combined leather-and-beadwork lifestyle products',
    ],
    image: '/src/assets/images/prog_leather_beadwork_1795640095942.jpg',
    imageAlt: 'Illustrative composition featuring intricate geometric African beadwork necklaces and bracelets alongside leather craft',
  },
  {
    id: 'recycling-art',
    slug: 'recycling-art',
    numberLabel: '09',
    title: 'Recycling Art',
    categoryGroup: 'Fashion & Design',
    shortDescription:
      'Making useful objects and art from discarded plastic, glass, wood and other materials.',
    overview:
      'The proposed Recycling Art programme would introduce ways to sort, clean and prepare reclaimed materials. Learners could practise joining, shaping and finishing waste materials for furniture, displays or everyday products.',
    skillsTaught: [
      'Plastic recycling',
      'Upcycled furniture',
      'Waste art',
      'Eco-friendly products',
    ],
    enterprisePathways: [
      'Circular furniture and outdoor seating studios',
      'Eco-conscious corporate gifts and installation art',
      'Community environmental awareness and upcycling workshops',
    ],
    image: '/src/assets/images/prog_recycling_art_1795640096992.jpg',
    imageAlt: 'Illustrative gallery view of upcycled furniture and lighting woven from reclaimed wood, glass, and recycled plastics',
  },
  {
    id: 'graphic-design',
    slug: 'graphic-design',
    numberLabel: '10',
    title: 'Graphic Design',
    categoryGroup: 'Digital & Media Arts',
    shortDescription:
      'Page layout, typography, image editing, logos and product packaging.',
    overview:
      'The proposed Graphic Design programme would cover layout, typography and image editing using digital design software. Learners could practise creating logos, posters and clear packaging for local products.',
    skillsTaught: [
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Branding',
      'Product packaging',
    ],
    enterprisePathways: [
      'Freelance brand identity and print production studios',
      'Packaging and labelling support for local artisan cooperatives',
      'Digital marketing assets for SMEs and cultural organisations',
    ],
    image: '/src/assets/images/prog_digital_arts_1795640109143.jpg',
    imageAlt: 'Illustrative studio scene of a young African graphic designer working on brand packaging at a workstation',
  },
  {
    id: 'photography',
    slug: 'photography',
    numberLabel: '11',
    title: 'Photography',
    categoryGroup: 'Digital & Media Arts',
    shortDescription:
      'Camera use, composition, lighting and editing for portraits, products and events.',
    overview:
      'The proposed Photography programme would teach exposure, composition and both natural and studio lighting. Learners could practise portrait, product and event photography, as well as image selection and basic editing.',
    skillsTaught: ['Product photography', 'Studio photography', 'Event photography'],
    enterprisePathways: [
      'Product photography for craftspeople and fashion labels',
      'Community portrait studios and event documentation',
      'Editorial storytelling and visual journalism',
    ],
    image: '/src/assets/images/prog_photography_video_1795640106739.jpg',
    imageAlt: 'Illustrative scene of young Malawian photographers setting up a craft product shoot with camera and reflector',
  },
  {
    id: 'videography',
    slug: 'videography',
    numberLabel: '12',
    title: 'Videography',
    categoryGroup: 'Digital & Media Arts',
    shortDescription:
      'Planning, filming and editing documentaries, interviews and short commercial videos.',
    overview:
      'The proposed Videography programme would cover scripting, camera movement, lighting and sound recording. Learners could practise editing short documentaries, event films and clear promotional videos.',
    skillsTaught: [
      'Documentary production',
      'Commercial videos',
      'Social media content creation',
    ],
    enterprisePathways: [
      'Independent documentary and NGO storytelling production',
      'Commercial video reels for Malawian businesses and tourism',
      'Digital content creation and social media studio retainers',
    ],
    image: '/src/assets/images/prog_photography_video_1795640106739.jpg',
    imageAlt: 'Illustrative studio production scene of a young Malawian videographer framing a cinema camera on tripod',
  },
  {
    id: 'digital-arts',
    slug: 'digital-arts',
    numberLabel: '13',
    title: 'Digital Arts',
    categoryGroup: 'Digital & Media Arts',
    shortDescription:
      'Digital painting, illustration, animation and screen-based visual storytelling.',
    overview:
      'The proposed Digital Arts programme would teach digital drawing, painting and basic animation. Learners could work with tablets and drawing software to make illustrations and visual sequences for print or screen.',
    skillsTaught: [
      'Animation',
      'Illustration',
      'Digital painting',
      'Digital creative industries',
    ],
    enterprisePathways: [
      'Animated explainers, educational media, and children’s book illustration',
      'Digital asset creation for regional creative agencies',
      'Original art prints and licensed visual merchandise',
    ],
    image: '/src/assets/images/prog_digital_arts_1795640109143.jpg',
    imageAlt: 'Illustrative scene of a young African digital artist sketching with a stylus and graphic tablet',
  },
  {
    id: 'music-and-performing-arts',
    slug: 'music-and-performing-arts',
    numberLabel: '14',
    title: 'Music and Performing Arts',
    categoryGroup: 'Music & Performing Arts',
    shortDescription:
      'Traditional dance, drama, poetry, live performance and music production.',
    overview:
      'The proposed Music and Performing Arts programme would include movement, acting, spoken word and music recording. Learners could practise individual and ensemble performance using both Malawian traditions and contemporary stagecraft.',
    skillsTaught: [
      'Traditional dance',
      'Drama',
      'Poetry',
      'Music production',
    ],
    enterprisePathways: [
      'Festival, theatre, and cultural tourism performance ensembles',
      'Community theatre for social dialogue and youth outreach',
      'Independent audio recording, sound design, and live event production',
    ],
    image: '/src/assets/images/prog_performing_arts_1795640097839.jpg',
    imageAlt: 'Illustrative golden-hour courtyard gathering featuring African drummers, guitarist, poet, and contemporary dancer',
  },
];
