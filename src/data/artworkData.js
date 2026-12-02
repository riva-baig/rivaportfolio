/* ============================================================
   ARTWORK DATA
   Easily replace titles, mediums, years, descriptions, and image
   URLs with your actual photographs and artworks.
   ============================================================ */

export const ART_CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'traditional', label: 'Traditional Art' },
  { id: 'digital', label: 'Digital Art' },
  { id: 'photography', label: 'Photography' },
  { id: 'painting', label: 'Painting & Illustrations' },
  { id: 'experiments', label: 'Creative Experiments' },
];

export const CATEGORY_SHOWCASE = [
  {
    id: 'traditional',
    title: 'Traditional Art',
    tagline: 'Pencil, ink, and charcoal explorations',
    gradient: 'linear-gradient(145deg, #641D35 0%, #171518 100%)',
    count: '14 Works',
  },
  {
    id: 'digital',
    title: 'Digital Art',
    tagline: 'Crafted pixel by pixel with intentional depth',
    gradient: 'linear-gradient(145deg, #801C38 0%, #29262A 100%)',
    count: '20 Works',
  },
  {
    id: 'photography',
    title: 'Photography',
    tagline: 'Capturing moments suspended in shadow and light',
    gradient: 'linear-gradient(145deg, #B68E9C 0%, #171518 100%)',
    count: '32 Studies',
  },
  {
    id: 'painting',
    title: 'Painting & Illustrations',
    tagline: 'Emotional palettes and fluid visual poetry',
    gradient: 'linear-gradient(145deg, #9D243B 0%, #641D35 100%)',
    count: '18 Pieces',
  },
  {
    id: 'experiments',
    title: 'Creative Experiments',
    tagline: 'Where algorithmic precision meets human intuition',
    gradient: 'linear-gradient(145deg, #C78D98 0%, #29262A 100%)',
    count: '11 Studies',
  },
];

export const FEATURED_ARTWORKS = [
  {
    id: 'feat-1',
    title: 'Crimson Reverie',
    medium: 'Ink & Watercolor on Cold-Pressed Cotton',
    year: '2024',
    dimensions: '22" × 30"',
    category: 'traditional',
    description:
      'A meditation on memory and transient emotion, rendered in rich crimsons, dusty mauves, and muted golds. This piece explores how forms dissolve into shadows at their periphery, leaving behind tactile impressions rather than rigid borders.',
    palette: ['#641D35', '#B68E9C', '#171518', '#F2EAE0'],
    gradient: 'linear-gradient(135deg, #641D35 0%, #801C38 45%, #171518 100%)',
  },
  {
    id: 'feat-2',
    title: 'Digital Horizons',
    medium: 'Digital Painting & Spatial Composition',
    year: '2024',
    dimensions: '4000 × 5200 px',
    category: 'digital',
    description:
      'An exploration of liminal states in digital medium — where physical architecture surrenders to ethereal gradients. Inspired by sunset skylines and atmospheric light dispersion.',
    palette: ['#9D243B', '#C78D98', '#29262A', '#D9D5DC'],
    gradient: 'linear-gradient(135deg, #801C38 0%, #9D243B 40%, #29262A 100%)',
  },
  {
    id: 'feat-3',
    title: 'Silent Echoes',
    medium: 'Acrylic & Mixed Media on Raw Canvas',
    year: '2023',
    dimensions: '36" × 48"',
    category: 'painting',
    description:
      'Part of an ongoing cycle analyzing urban solitude and nocturnal quietude. The restrained, deep palette reflects the contemplative tension inhabiting the quiet spaces between spoken thoughts.',
    palette: ['#171518', '#29262A', '#641D35', '#F2EAE0'],
    gradient: 'linear-gradient(135deg, #171518 0%, #641D35 50%, #29262A 100%)',
  },
  {
    id: 'feat-4',
    title: 'Synthesis No. 7',
    medium: 'Algorithmic Canvas & Ink Embellishment',
    year: '2023',
    dimensions: '30" × 30"',
    category: 'experiments',
    description:
      'Where programmatic iteration meets deliberate human touch. Code generates geometric flow fields and tension vectors, over which hand-drawn organic ink lines negotiate balance and harmony.',
    palette: ['#B68E9C', '#641D35', '#F2EAE0', '#171518'],
    gradient: 'linear-gradient(135deg, #29262A 0%, #B68E9C 50%, #641D35 100%)',
  },
];

export const GALLERY_ARTWORKS = [
  {
    id: 'art-1',
    title: 'Crimson Reverie',
    category: 'traditional',
    medium: 'Ink & Watercolor on Paper',
    year: '2024',
    description: 'Layered watercolor washes exploring density, depth, and atmospheric stillness.',
    gradient: 'linear-gradient(135deg, #641D35 0%, #801C38 50%, #171518 100%)',
  },
  {
    id: 'art-2',
    title: 'Digital Horizons',
    category: 'digital',
    medium: 'Digital Composition',
    year: '2024',
    description: 'Ethereal gradients capturing dusk light dissolving into cityscapes.',
    gradient: 'linear-gradient(135deg, #9D243B 0%, #C78D98 60%, #29262A 100%)',
  },
  {
    id: 'art-3',
    title: 'Golden Hour Silhouette',
    category: 'photography',
    medium: '35mm Film Photography',
    year: '2024',
    description: 'Natural low-angle sunlight carving architectural silhouettes against dramatic clouds.',
    gradient: 'linear-gradient(135deg, #801C38 0%, #B68E9C 50%, #171518 100%)',
  },
  {
    id: 'art-4',
    title: 'Silent Echoes',
    category: 'painting',
    medium: 'Acrylic on Heavy Linen',
    year: '2023',
    description: 'Textural exploration of nocturnal light and quiet architectural corridors.',
    gradient: 'linear-gradient(135deg, #171518 0%, #641D35 60%, #29262A 100%)',
  },
  {
    id: 'art-5',
    title: 'Fragments of Memory',
    category: 'experiments',
    medium: 'Mixed Media Collage & Film Negative',
    year: '2024',
    description: 'Layered gelatin silver negative cutouts interwoven with handmade cotton rag.',
    gradient: 'linear-gradient(135deg, #29262A 0%, #C78D98 40%, #641D35 100%)',
  },
  {
    id: 'art-6',
    title: 'Urban Whispers',
    category: 'photography',
    medium: 'High-Contrast Monochrome',
    year: '2023',
    description: 'Documentary street study in Mumbai capturing architectural solitude amidst motion.',
    gradient: 'linear-gradient(135deg, #171518 0%, #29262A 50%, #B68E9C 100%)',
  },
  {
    id: 'art-7',
    title: 'Nocturne in Mauve',
    category: 'digital',
    medium: 'Stylus & Vector Painting',
    year: '2024',
    description: 'Dreamlike digital color field using soft edges and deliberate chromatic restraint.',
    gradient: 'linear-gradient(135deg, #B68E9C 0%, #641D35 60%, #171518 100%)',
  },
  {
    id: 'art-8',
    title: 'Roots & Resilience',
    category: 'traditional',
    medium: 'Graphite & Carbon Pencil',
    year: '2023',
    description: 'Micro-detailed graphite rendering exploring tactile surfaces and natural anatomy.',
    gradient: 'linear-gradient(135deg, #29262A 0%, #171518 60%, #641D35 100%)',
  },
  {
    id: 'art-9',
    title: 'Ethereal Tides',
    category: 'painting',
    medium: 'Oil on Canvas Panel',
    year: '2024',
    description: 'Glazed oil transitions depicting undulating light across calm water.',
    gradient: 'linear-gradient(135deg, #641D35 0%, #9D243B 40%, #B68E9C 100%)',
  },
  {
    id: 'art-10',
    title: 'Synthesis No. 7',
    category: 'experiments',
    medium: 'Generative Code & Indian Ink',
    year: '2023',
    description: 'Dynamic vector fields printed on mulberry paper with calligraphic ink strokes.',
    gradient: 'linear-gradient(135deg, #801C38 0%, #171518 50%, #C78D98 100%)',
  },
  {
    id: 'art-11',
    title: 'Monsoon Cadence',
    category: 'photography',
    medium: 'Atmospheric Environmental Study',
    year: '2024',
    description: 'Rain-soaked twilight reflections catching neon signs and deep amber puddles.',
    gradient: 'linear-gradient(135deg, #171518 0%, #801C38 50%, #29262A 100%)',
  },
  {
    id: 'art-12',
    title: 'Dusk Over Harbor',
    category: 'traditional',
    medium: 'Charcoal & Soft Pastel on Toned Paper',
    year: '2024',
    description: 'Velvety charcoal gradients touched with gentle rose and ivory pastel highlights.',
    gradient: 'linear-gradient(135deg, #C78D98 0%, #641D35 50%, #171518 100%)',
  },
];

