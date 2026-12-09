insert into public.programmes (
  slug,
  title,
  category_group,
  short_description,
  overview,
  skills_taught,
  enterprise_pathways,
  image,
  image_alt,
  sort_order
)
values
  (
    'fine-arts',
    'Fine Arts',
    'Traditional Arts & Crafts',
    'Drawing, painting, sculpture and murals for personal, public and commissioned work.',
    'The proposed Fine Arts programme would introduce drawing, colour, painting and sculpture. Learners could apply these skills to portraits, murals and work shaped by Malawian stories and places.',
    array['Drawing', 'Painting', 'Sculpture', 'Murals']::text[],
    array[
      'Original canvas and mural commissions for public and hospitality spaces',
      'Exhibition curation and gallery representation',
      'Commercial illustration and art education facilitation'
    ]::text[],
    '/src/assets/images/craft_painting_studio_hands_1796198525863.jpg',
    'Illustrative scene of a young Malawian artist mixing red earth and ochre pigments on a palette beside a vibrant canvas',
    0
  ),
  (
    'wood-craft',
    'Wood Craft',
    'Traditional Arts & Crafts',
    'Furniture making, wood carving, joinery and finished timber products.',
    'This proposed discipline would teach the use of hand tools and woodworking equipment for furniture, household objects and carved designs. It would include care for materials and the construction methods needed for durable work.',
    array['Furniture', 'Carving', 'Decorative products']::text[],
    array[
      'Bespoke furniture and interior joinery workshops',
      'Hospitality and tourism carved homeware production',
      'Collaborative furniture design with upcycled and sustainable timber'
    ]::text[],
    '/src/assets/images/craft_wood_carving_hands_1796198522864.jpg',
    'Illustrative close-up of artisan hands carving intricate geometric relief into hardwood with a hand chisel',
    1
  ),
  (
    'pottery-and-ceramics',
    'Pottery and Ceramics',
    'Traditional Arts & Crafts',
    'Preparing clay and making practical or decorative pots, bowls and vessels.',
    'The proposed Pottery and Ceramics programme would cover clay preparation, hand-building and wheel throwing. Learners could practise glazing and firing, then make pieces for domestic use or exhibition.',
    array['Clay modelling', 'Pottery', 'Decorative ceramics', 'Kitchenware']::text[],
    array[
      'Tableware and ceramic vessel supply for lodges, restaurants, and homes',
      'Decorative architectural ceramics and planters',
      'Cooperative kiln sharing and craft market retail'
    ]::text[],
    '/hero/prog_pottery_ceramics_1795640095183.jpg',
    'Illustrative still life of hand-thrown terracotta clay vessels and glazed stoneware ceramics on a wooden shelf',
    2
  ),
  (
    'fashion-and-textile-design',
    'Fashion and Textile Design',
    'Fashion & Design',
    'Garment making, pattern drafting, fabric printing, dyeing and embroidery.',
    'The proposed Fashion and Textile Design programme would teach garment construction, sizing and pattern drafting. It would also include textile printing, tie and dye, embroidery and the making of coordinated clothing or accessories.',
    array[
      'Tailoring',
      'Garment making',
      'Fabric printing',
      'Tie and dye',
      'Embroidery',
      'Jewellery'
    ]::text[],
    array[
      'Independent tailoring studios and contemporary Malawian fashion labels',
      'Custom printed and hand-dyed textile yardage for interiors and apparel',
      'Seasonal lookbooks, craft market showcases, and creative commissions'
    ]::text[],
    '/src/assets/images/craft_indigo_chitenje_dye_1796198521632.jpg',
    'Illustrative courtyard dye scene showing deep indigo and marigold chitenje cloth lifted from a dye vat',
    3
  ),
  (
    'leather-craft',
    'Leather Craft',
    'Fashion & Design',
    'Cutting, stitching and finishing leather products such as bags, belts and shoes.',
    'The proposed Leather Craft programme would cover leather selection, pattern making and hand-stitching. Learners could practise edge finishing, fitting hardware and making consistent bags, belts, wallets or footwear.',
    array['Bags', 'Belts', 'Shoes', 'Wallets']::text[],
    array[
      'Small-batch leather accessory brands and corporate gift lines',
      'Footwear crafting, repair, and custom sizing services',
      'Export-ready travel and lifestyle goods'
    ]::text[],
    '/hero/prog_leather_beadwork_1795640095942.jpg',
    'Illustrative still life of handcrafted vegetable-tanned leather satchels, belts, and sandals on linen',
    4
  ),
  (
    'metal-art',
    'Metal Art',
    'Traditional Arts & Crafts',
    'Cutting, shaping and welding metal for sculpture, fittings and decorative objects.',
    'The proposed Metal Art programme would teach safe workshop practice, metal cutting and bending, welding and surface finishing. Learners could use these methods to make sculptures, furniture parts or architectural pieces.',
    array['Decorative metalwork', 'Welding art', 'Home décor']::text[],
    array[
      'Architectural grilles, lighting fixtures, and sculptural interior décor',
      'Commissioned public art and garden installations',
      'Mixed-material furniture frames paired with timber or woven elements'
    ]::text[],
    '/src/assets/images/prog_metal_art_1795640097184.jpg',
    'Illustrative scene of an African metal artist shaping sculptural iron and patinated bronze wall art',
    5
  ),
  (
    'basketry',
    'Basketry',
    'Traditional Arts & Crafts',
    'Natural-fibre basket weaving, pattern work and useful or decorative forms.',
    'The proposed Basketry programme would teach weaving with materials such as sisal and reed, including preparation, coiling and patterning. Learners could make storage baskets, trays and other items for homes or public spaces.',
    array['Traditional weaving', 'Modern basket designs']::text[],
    array[
      'Woven homeware, lighting shades, and storage collections',
      'Women- and youth-led weaving cooperatives',
      'Hotel, lodge, and export wholesale partnerships'
    ]::text[],
    '/src/assets/images/about_basket_weaving_1795640094024.jpg',
    'Illustrative close-up of artisan hands weaving a geometric natural reed basket in sunlight',
    6
  ),
  (
    'beadwork',
    'Beadwork',
    'Fashion & Design',
    'Beading, colour selection and finishing for jewellery and decorative objects.',
    'The proposed Beadwork programme would cover pattern planning, threading and wirework, and consistent finishing of beads. Learners could make necklaces, bracelets and small decorative pieces.',
    array['Necklaces', 'Bracelets', 'Home décor']::text[],
    array[
      'Boutique jewellery and fashion collaboration lines',
      'Tourism and cultural festival merchandise',
      'Combined leather-and-beadwork lifestyle products'
    ]::text[],
    '/src/assets/images/craft_beadwork_closeup_1796198525046.jpg',
    'Illustrative overhead close-up of hands threading bright red, cobalt, marigold, and green glass beads over a raffia mat',
    7
  ),
  (
    'recycling-art',
    'Recycling Art',
    'Fashion & Design',
    'Making useful objects and art from discarded plastic, glass, wood and other materials.',
    'The proposed Recycling Art programme would introduce ways to sort, clean and prepare reclaimed materials. Learners could practise joining, shaping and finishing waste materials for furniture, displays or everyday products.',
    array[
      'Plastic recycling',
      'Upcycled furniture',
      'Waste art',
      'Eco-friendly products'
    ]::text[],
    array[
      'Circular furniture and outdoor seating studios',
      'Eco-conscious corporate gifts and installation art',
      'Community environmental awareness and upcycling workshops'
    ]::text[],
    '/hero/prog_recycling_art_1795640096992.jpg',
    'Illustrative gallery view of upcycled furniture and lighting woven from reclaimed wood, glass, and recycled plastics',
    8
  ),
  (
    'graphic-design',
    'Graphic Design',
    'Digital & Media Arts',
    'Page layout, typography, image editing, logos and product packaging.',
    'The proposed Graphic Design programme would cover layout, typography and image editing using digital design software. Learners could practise creating logos, posters and clear packaging for local products.',
    array[
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Branding',
      'Product packaging'
    ]::text[],
    array[
      'Freelance brand identity and print production studios',
      'Packaging and labelling support for local artisan cooperatives',
      'Digital marketing assets for SMEs and cultural organisations'
    ]::text[],
    '/src/assets/images/craft_digital_media_studio_1796198523908.jpg',
    'Illustrative studio scene of a young African graphic designer reviewing woven product layouts and fabric swatches',
    9
  ),
  (
    'photography',
    'Photography',
    'Digital & Media Arts',
    'Camera use, composition, lighting and editing for portraits, products and events.',
    'The proposed Photography programme would teach exposure, composition and both natural and studio lighting. Learners could practise portrait, product and event photography, as well as image selection and basic editing.',
    array['Product photography', 'Studio photography', 'Event photography']::text[],
    array[
      'Product photography for craftspeople and fashion labels',
      'Community portrait studios and event documentation',
      'Editorial storytelling and visual journalism'
    ]::text[],
    '/illustrations/photography-studio.svg',
    'Illustrative product-photography setup with a camera, pottery, and woven crafts',
    10
  ),
  (
    'videography',
    'Videography',
    'Digital & Media Arts',
    'Planning, filming and editing documentaries, interviews and short commercial videos.',
    'The proposed Videography programme would cover scripting, camera movement, lighting and sound recording. Learners could practise editing short documentaries, event films and clear promotional videos.',
    array[
      'Documentary production',
      'Commercial videos',
      'Social media content creation'
    ]::text[],
    array[
      'Independent documentary and NGO storytelling production',
      'Commercial video reels for Malawian businesses and tourism',
      'Digital content creation and social media studio retainers'
    ]::text[],
    '/illustrations/videography-studio.svg',
    'Illustrative documentary video setup with a camera, viewfinder, and clapboard',
    11
  ),
  (
    'digital-arts',
    'Digital Arts',
    'Digital & Media Arts',
    'Digital painting, illustration, animation and screen-based visual storytelling.',
    'The proposed Digital Arts programme would teach digital drawing, painting and basic animation. Learners could work with tablets and drawing software to make illustrations and visual sequences for print or screen.',
    array[
      'Animation',
      'Illustration',
      'Digital painting',
      'Digital creative industries'
    ]::text[],
    array[
      'Animated explainers, educational media, and children’s book illustration',
      'Digital asset creation for regional creative agencies',
      'Original art prints and licensed visual merchandise'
    ]::text[],
    '/illustrations/digital-arts-studio.svg',
    'Illustrative digital-art workspace with a drawing tablet, stylus, and geometric artwork',
    12
  ),
  (
    'music-and-performing-arts',
    'Music and Performing Arts',
    'Music & Performing Arts',
    'Traditional dance, drama, poetry, live performance and music production.',
    'The proposed Music and Performing Arts programme would include movement, acting, spoken word and music recording. Learners could practise individual and ensemble performance using both Malawian traditions and contemporary stagecraft.',
    array[
      'Traditional dance',
      'Drama',
      'Poetry',
      'Music production'
    ]::text[],
    array[
      'Festival, theatre, and cultural tourism performance ensembles',
      'Community theatre for social dialogue and youth outreach',
      'Independent audio recording, sound design, and live event production'
    ]::text[],
    '/src/assets/images/craft_music_drums_courtyard_1796198523548.jpg',
    'Illustrative courtyard gathering of Malawian drummers, guitarist, and traditional dancers in golden sunlight',
    13
  );
