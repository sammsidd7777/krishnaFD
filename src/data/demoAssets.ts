/**
 * Centralized Demo Image & Visual Asset Library
 * ==============================================
 * SINGLE SOURCE OF TRUTH for all 31 curated showroom photographs.
 *
 * HOW TO REPLACE WITH REAL KRISHNA ENTERPRISES PHOTOGRAPHY LATER:
 * 1. Overwrite any file inside `public/demoImg/` using the exact same filename, OR
 * 2. Update the `src` path below and set `isDemo: false`.
 * No React components or CSS files need to be modified.
 *
 * IMPORTANT HONESTY NOTE:
 * Entries marked `isDemo: true` are curated illustrative showroom visuals sourced
 * from workspace demo photography. They are NOT represented as completed Krishna
 * Enterprises client installations or verified live dye-lot swatches.
 */

export interface DemoAssetEntry {
  id: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  category:
    | 'Hero'
    | 'Luxury Carpets'
    | 'Wooden Flooring'
    | 'Bamboo Flooring'
    | 'Vinyl & SPC'
    | 'Artificial Grass'
    | 'Outdoor Decking'
    | 'Bedroom'
    | 'Office'
    | 'Hotel & Commercial'
    | 'Texture Close-Up'
    | 'Material Samples'
    | 'Project Showcase';
  aspectRatio: '16/9' | '4/3' | '3/4' | '1/1';
  isDemo: boolean;
  attribution: string;
}

export const DEMO_ATTRIBUTION_NOTE =
  'Illustrative demo visual — not a completed Krishna Enterprises project.';

export const DEMO_ASSETS = {
  heroParisianLiving: {
    id: 'hero-parisian-living',
    src: '/demoImg/hero-parisian-living.jpg',
    fallbackSrc: '/demoImg/hero-luxury-living.jpg',
    alt: 'Grand Parisian architectural living room with arched floor-to-ceiling windows, sculptural boucle sofa, hand-woven wool area rug, and wide-plank dark walnut hardwood flooring',
    category: 'Hero',
    aspectRatio: '16/9',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  macroOiledParquet: {
    id: 'macro-oiled-parquet',
    src: '/demoImg/macro-oiled-parquet.jpg',
    fallbackSrc: '/demoImg/flooring-material-samples.jpg',
    alt: 'Dramatic golden-lit macro photograph of warm oiled solid oak and walnut parquet wood blocks showing fine grain texture',
    category: 'Material Samples',
    aspectRatio: '16/9',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  wovenChevronGold: {
    id: 'woven-chevron-gold',
    src: '/demoImg/woven-chevron-gold.jpg',
    fallbackSrc: '/demoImg/carpet-texture-closeup.jpg',
    alt: 'High-resolution macro texture of champagne-gold, warm ivory, and charcoal woven chevron upholstery and carpet textile',
    category: 'Texture Close-Up',
    aspectRatio: '16/9',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  heroLuxuryLiving: {
    id: 'hero-luxury-living',
    src: '/demoImg/hero-luxury-living.jpg',
    fallbackSrc: '/productImg/slider1.jpg',
    alt: 'Modern architectural living room featuring a textured wool area rug, warm leather seating, sculptural coffee table, and golden sunlight',
    category: 'Hero',
    aspectRatio: '16/9',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  heroModernApartment: {
    id: 'hero-modern-apartment',
    src: '/demoImg/hero-modern-apartment.jpg',
    fallbackSrc: '/productImg/slider2.jpg',
    alt: 'Contemporary charcoal living space with tall sunlit windows, warm oak plank flooring, and plush dark textured area rug',
    category: 'Hero',
    aspectRatio: '16/9',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  naturalOakLiving: {
    id: 'natural-oak-living',
    src: '/demoImg/natural-oak-living.jpg',
    fallbackSrc: '/demoImg/hero-luxury-living.jpg',
    alt: 'Sunlit European living room showcasing natural matte wide-plank oak engineered wood flooring and a woven neutral rug',
    category: 'Wooden Flooring',
    aspectRatio: '4/3',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  luxuryCarpetCollection: {
    id: 'luxury-carpet-collection',
    src: '/demoImg/luxury-carpet-collection.jpg',
    fallbackSrc: '/productImg/Axminister Carpet 2.jpeg',
    alt: 'Classic drawing room featuring geometric wall-to-wall woven carpet in soft taupe and warm ivory tones',
    category: 'Luxury Carpets',
    aspectRatio: '1/1',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  handTuftedRug: {
    id: 'hand-tufted-rug',
    src: '/demoImg/hand-tufted-rug.jpg',
    fallbackSrc: '/productImg/hand tufted.jpeg',
    alt: 'Sculptural hand-tufted wool rug in warm ivory and champagne sand tones inside a minimalist lounge',
    category: 'Luxury Carpets',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  carpetTextureCloseup: {
    id: 'carpet-texture-closeup',
    src: '/demoImg/carpet-texture-closeup.jpg',
    fallbackSrc: '/demoImg/hand-tufted-rug.jpg',
    alt: 'Macro close-up photograph of carved champagne-beige and ivory hand-tufted carpet pile texture in natural directional light',
    category: 'Texture Close-Up',
    aspectRatio: '1/1',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  modernWoodenFlooring: {
    id: 'modern-wooden-flooring',
    src: '/demoImg/modern-wooden-flooring.jpg',
    fallbackSrc: '/productImg/Hard Wood (1).jpeg',
    alt: 'Warm walnut herringbone solid hardwood flooring in a serene contemporary living space',
    category: 'Wooden Flooring',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  engineeredWoodPlank: {
    id: 'engineered-wood-plank',
    src: '/demoImg/engineered-wood-plank.jpg',
    fallbackSrc: '/productImg/Engg wood (2).jpeg',
    alt: 'Natural oak engineered wood wide planks showing authentic grain variation and satin matte finish',
    category: 'Wooden Flooring',
    aspectRatio: '1/1',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  laminateKitchen: {
    id: 'laminate-kitchen',
    src: '/demoImg/laminate-kitchen.jpg',
    fallbackSrc: '/productImg/LAMINATE FLOORING (4).jpeg',
    alt: 'Bright minimalist modern kitchen corridor featuring warm oak-tone laminate flooring',
    category: 'Wooden Flooring',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  bambooFlooring: {
    id: 'bamboo-flooring',
    src: '/demoImg/bamboo-flooring.jpg',
    fallbackSrc: '/productImg/Stand woven Bamboo flooring (1).jpeg',
    alt: 'Minimalist sunlit suite with warm caramel strand-woven bamboo flooring beneath angled skylights',
    category: 'Bamboo Flooring',
    aspectRatio: '1/1',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  vinylFlooring: {
    id: 'vinyl-flooring',
    src: '/demoImg/vinyl-flooring.jpg',
    fallbackSrc: '/productImg/Spc flooring (4).jpeg',
    alt: 'Double-height luxury residence with wide-plank smoked taupe waterproof vinyl and SPC flooring',
    category: 'Vinyl & SPC',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  spcChevronLounge: {
    id: 'spc-chevron-lounge',
    src: '/demoImg/spc-chevron-lounge.jpg',
    fallbackSrc: '/productImg/Spc flooring (1).jpeg',
    alt: 'Light Nordic herringbone SPC flooring inside an airy contemporary living room',
    category: 'Vinyl & SPC',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  spcWarmLiving: {
    id: 'spc-warm-living',
    src: '/demoImg/spc-warm-living.jpg',
    fallbackSrc: '/productImg/Spc flooring (2).jpeg',
    alt: 'Warm sand-oak rigid-core SPC flooring paired with minimalist cream modular seating',
    category: 'Vinyl & SPC',
    aspectRatio: '1/1',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  spcWalnutPenthouse: {
    id: 'spc-walnut-penthouse',
    src: '/demoImg/spc-walnut-penthouse.jpg',
    fallbackSrc: '/productImg/Spc flooring (3).jpeg',
    alt: 'Rich dark walnut waterproof SPC planks in a skyline penthouse living room',
    category: 'Vinyl & SPC',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  artificialGrass: {
    id: 'artificial-grass',
    src: '/demoImg/artificial-grass.jpg',
    fallbackSrc: '/collectionImg/dacking2.jpg',
    alt: 'Architectural courtyard terrace featuring lush artificial turf grass, warm travertine stepping pavers, and backlit timber deck',
    category: 'Artificial Grass',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  outdoorTimberDeck: {
    id: 'outdoor-timber-deck',
    src: '/demoImg/outdoor-timber-deck.jpg',
    fallbackSrc: '/collectionImg/dacking1.jpg',
    alt: 'Contemporary courtyard residence with weather-resistant warm timber exterior decking',
    category: 'Outdoor Decking',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  bedroomFlooring: {
    id: 'bedroom-flooring',
    src: '/demoImg/bedroom-flooring.jpg',
    fallbackSrc: '/productImg/Hard Wood (3).jpeg',
    alt: 'Sunlit serene bedroom and reading corner featuring warm European oak plank flooring and woven rug',
    category: 'Bedroom',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  officeFlooring: {
    id: 'office-flooring',
    src: '/demoImg/office-flooring.jpg',
    fallbackSrc: '/collectionImg/Wall To Wall Carpet 1.jpg',
    alt: 'Executive commercial workspace showcasing linear charcoal-and-taupe modular acoustic carpet tiles with leather armchairs',
    category: 'Office',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  officeOpenFloor: {
    id: 'office-open-floor',
    src: '/demoImg/office-open-floor.jpg',
    fallbackSrc: '/collectionImg/carpet2.jpeg',
    alt: 'Daylit open-plan corporate office fitted with geometric grey modular carpet tiles',
    category: 'Office',
    aspectRatio: '1/1',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  studioCarpetTiles: {
    id: 'studio-carpet-tiles',
    src: '/demoImg/studio-carpet-tiles.jpg',
    fallbackSrc: '/collectionImg/Wall To Wall Carpet 2.jpg',
    alt: 'Minimal ivory panelled studio featuring warm taupe textured modular carpet tiles and modern lounge chair',
    category: 'Office',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  livingModularTiles: {
    id: 'living-modular-tiles',
    src: '/demoImg/living-modular-tiles.jpg',
    fallbackSrc: '/productImg/Tile Carpet 3.jpeg',
    alt: 'Warm living lounge with alternating sand and charcoal modular ribbed carpet tiles',
    category: 'Luxury Carpets',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  hotelCommercialInterior: {
    id: 'hotel-commercial-interior',
    src: '/demoImg/hotel-commercial-interior.jpg',
    fallbackSrc: '/productImg/axminister Carpet.jpeg',
    alt: 'Boutique hotel corridor with warm recessed cove lighting and custom woven patterned Axminster broadloom carpet',
    category: 'Hotel & Commercial',
    aspectRatio: '1/1',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  hotelBanquetHall: {
    id: 'hotel-banquet-hall',
    src: '/demoImg/hotel-banquet-hall.jpg',
    fallbackSrc: '/productImg/Axminister Carpet 4.jpeg',
    alt: 'Grand chandelier hotel banquet hall fitted with wall-to-wall patterned Axminster hospitality carpet',
    category: 'Hotel & Commercial',
    aspectRatio: '4/3',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  flooringMaterialSamples: {
    id: 'flooring-material-samples',
    src: '/demoImg/flooring-material-samples.jpg',
    fallbackSrc: '/demoImg/engineered-wood-plank.jpg',
    alt: 'Close-up editorial study of arranged natural hardwood flooring material blocks showing distinct wood grain finishes',
    category: 'Material Samples',
    aspectRatio: '4/3',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  architecturalTimberShadows: {
    id: 'architectural-timber-shadows',
    src: '/demoImg/architectural-timber-shadows.jpg',
    fallbackSrc: '/demoImg/modern-wooden-flooring.jpg',
    alt: 'Architectural slatted timber surface illuminated by dramatic afternoon window light and botanical shadows',
    category: 'Material Samples',
    aspectRatio: '16/9',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  architecturalProjectGallery: {
    id: 'architectural-project-gallery',
    src: '/demoImg/architectural-project-gallery.jpg',
    fallbackSrc: '/collectionImg/wooden1.jpg',
    alt: 'Contemporary architectural gallery lounge with dramatic two-tone chevron herringbone wooden flooring',
    category: 'Project Showcase',
    aspectRatio: '4/3',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  oakBayKitchen: {
    id: 'oak-bay-kitchen',
    src: '/demoImg/oak-bay-kitchen.jpg',
    fallbackSrc: '/productImg/Hard Wood (2).jpeg',
    alt: 'Traditional sunlit bay-window interior featuring wide-plank brushed European oak flooring',
    category: 'Wooden Flooring',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
  walnutDiningHall: {
    id: 'walnut-dining-hall',
    src: '/demoImg/walnut-dining-hall.jpg',
    fallbackSrc: '/productImg/Engg wood (1).jpeg',
    alt: 'Minimalist dining space with warm walnut engineered hardwood planks stretching toward a mullioned window',
    category: 'Wooden Flooring',
    aspectRatio: '3/4',
    isDemo: true,
    attribution: DEMO_ATTRIBUTION_NOTE,
  },
} as const satisfies Record<string, DemoAssetEntry>;

export type DemoAssetKey = keyof typeof DEMO_ASSETS;
export const DEMO_ASSET_LIST: DemoAssetEntry[] = Object.values(DEMO_ASSETS);

export function getDemoAsset(key: DemoAssetKey): DemoAssetEntry {
  return DEMO_ASSETS[key];
}

const OPTIMIZED_AVIF_RESPONSIVE_STEMS = new Set([
  'hero-parisian-living',
  'hero-luxury-living',
  'natural-oak-living',
  'hero-modern-apartment',
  'office-flooring',
  'luxury-carpet-collection',
  'studio-carpet-tiles',
  'modern-wooden-flooring',
  'vinyl-flooring',
  'bamboo-flooring',
  'artificial-grass',
  'outdoor-timber-deck',
  'carpet-texture-closeup',
  'spc-walnut-penthouse',
  'oak-bay-kitchen',
  'hotel-commercial-interior',
  'woven-chevron-gold',
  'macro-oiled-parquet',
  'architectural-timber-shadows',
  'flooring-material-samples',
  'architectural-project-gallery',
  'hotel-banquet-hall',
]);

const OPTIMIZED_WIDTH_MAP: Record<string, number> = {
  'hero-parisian-living': 1600,
  'hero-luxury-living': 1600,
  'natural-oak-living': 1600,
  'hero-modern-apartment': 1600,
  'office-flooring': 948,
  'luxury-carpet-collection': 1200,
  'studio-carpet-tiles': 801,
  'modern-wooden-flooring': 800,
  'vinyl-flooring': 872,
  'bamboo-flooring': 1177,
  'artificial-grass': 800,
  'outdoor-timber-deck': 800,
  'carpet-texture-closeup': 761,
  'spc-walnut-penthouse': 800,
  'oak-bay-kitchen': 960,
  'hotel-commercial-interior': 1200,
  'woven-chevron-gold': 1800,
  'macro-oiled-parquet': 1600,
  'architectural-timber-shadows': 2000,
  'flooring-material-samples': 2000,
  'architectural-project-gallery': 1400,
  'hotel-banquet-hall': 1200,
};

export interface OptimizedImageSources {
  avifSrc?: string;
  webpSrcSet: string;
}

/**
 * Returns verified local AVIF + responsive WebP srcset URLs for /demoImg/*.jpg assets.
 * Returns null for external or non-demoImg paths so no 404 <source> requests are emitted.
 */
export function getOptimizedImageSources(src: string): OptimizedImageSources | null {
  const match = src.match(/^\/demoImg\/([a-z0-9-]+)\.jpg$/i);
  if (!match) return null;
  const stem = match[1];
  const fullW = OPTIMIZED_WIDTH_MAP[stem];

  if (OPTIMIZED_AVIF_RESPONSIVE_STEMS.has(stem) && fullW) {
    const candidates: string[] = [];
    if (fullW > 640) candidates.push(`/demoImg/${stem}-640w.webp 640w`);
    if (fullW > 1024) candidates.push(`/demoImg/${stem}-1024w.webp 1024w`);
    candidates.push(`/demoImg/${stem}.webp ${fullW}w`);
    return {
      avifSrc: `/demoImg/${stem}.avif`,
      webpSrcSet: candidates.join(', '),
    };
  }

  return {
    webpSrcSet: `/demoImg/${stem}.webp`,
  };
}

/**
 * Illustrative Architectural Concepts for gallery presentation.
 * Explicitly tagged `isDemo: true` so the UI clearly marks them as demo studies
 * rather than actual completed Krishna Enterprises client projects.
 */
export const DEMO_PROJECT_CONCEPTS = [
  {
    _id: 'demo-concept-1',
    title: 'Chevron Gallery Residence Study',
    location: 'Illustrative Demo Concept',
    year: 'Demo',
    category: 'Residential',
    description:
      'Illustrative architectural concept demonstrating two-tone chevron hardwood paired with warm plaster surfaces and natural daylight. Not a completed Krishna Enterprises project.',
    carpetOrFlooringType: 'Two-Tone Chevron Engineered Oak',
    beforeImages: [] as string[],
    afterImages: [
      DEMO_ASSETS.architecturalProjectGallery.src,
      DEMO_ASSETS.modernWoodenFlooring.src,
      DEMO_ASSETS.oakBayKitchen.src,
    ],
    images: [
      DEMO_ASSETS.architecturalProjectGallery.src,
      DEMO_ASSETS.modernWoodenFlooring.src,
    ],
    isDemo: true,
  },
  {
    _id: 'demo-concept-2',
    title: 'Hospitality Corridor & Banquet Study',
    location: 'Illustrative Demo Concept',
    year: 'Demo',
    category: 'Hospitality',
    description:
      'Illustrative hospitality study showcasing patterned woven Axminster carpet across grand reception and corridor spaces. Not a completed Krishna Enterprises project.',
    carpetOrFlooringType: 'Woven Axminster Hospitality Broadloom',
    beforeImages: [] as string[],
    afterImages: [
      DEMO_ASSETS.hotelBanquetHall.src,
      DEMO_ASSETS.hotelCommercialInterior.src,
      DEMO_ASSETS.luxuryCarpetCollection.src,
    ],
    images: [
      DEMO_ASSETS.hotelBanquetHall.src,
      DEMO_ASSETS.hotelCommercialInterior.src,
    ],
    isDemo: true,
  },
  {
    _id: 'demo-concept-3',
    title: 'Executive Workplace Acoustic Study',
    location: 'Illustrative Demo Concept',
    year: 'Demo',
    category: 'Commercial',
    description:
      'Illustrative corporate interior concept showing modular acoustic carpet tiles for open workspaces and executive lounges. Not a completed Krishna Enterprises project.',
    carpetOrFlooringType: 'Modular Linear Acoustic Carpet Tiles',
    beforeImages: [] as string[],
    afterImages: [
      DEMO_ASSETS.officeOpenFloor.src,
      DEMO_ASSETS.officeFlooring.src,
      DEMO_ASSETS.studioCarpetTiles.src,
    ],
    images: [
      DEMO_ASSETS.officeOpenFloor.src,
      DEMO_ASSETS.officeFlooring.src,
    ],
    isDemo: true,
  },
  {
    _id: 'demo-concept-4',
    title: 'Courtyard Turf & Decking Study',
    location: 'Illustrative Demo Concept',
    year: 'Demo',
    category: 'Outdoor',
    description:
      'Illustrative exterior living study blending architectural artificial turf with travertine stepping pavers and warm timber decking. Not a completed Krishna Enterprises project.',
    carpetOrFlooringType: 'Artificial Turf & Composite Timber Deck',
    beforeImages: [] as string[],
    afterImages: [
      DEMO_ASSETS.artificialGrass.src,
      DEMO_ASSETS.outdoorTimberDeck.src,
    ],
    images: [
      DEMO_ASSETS.artificialGrass.src,
      DEMO_ASSETS.outdoorTimberDeck.src,
    ],
    isDemo: true,
  },
];
