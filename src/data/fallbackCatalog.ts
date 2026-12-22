import { productsData } from './productData.js';
import { DEMO_ASSETS, DEMO_PROJECT_CONCEPTS } from './demoAssets';

export interface FallbackCategory {
  _id: string;
  name: string;
  slug: string;
  group: 'Carpets' | 'Flooring';
  subtitle: string;
  description: string;
  coverImage: string;
  productCount: number;
  isDemo?: boolean;
}

export interface FallbackProduct {
  _id: string;
  name: string;
  slug: string;
  sku: string;
  category: {
    _id: string;
    name: string;
    slug: string;
    group: 'Carpets' | 'Flooring';
  };
  subcategory: string;
  shortDescription: string;
  description: string;
  material: string;
  color: string;
  texture: string;
  tileSize?: string;
  rollWidth?: string;
  thickness: string[];
  availableColors: string[];
  availableSizes: string[];
  features: string[];
  usage: string[];
  applications: string[];
  priceRange: string;
  images: string[];
  textureImages: string[];
  roomImages: string[];
  isFeatured: boolean;
  isPublished: boolean;
  isDemo?: boolean;
}

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeImagePath(src: string): string {
  if (!src) return '';
  if (src === '/productImg/Axminister Carpet.jpeg') {
    return '/productImg/axminister Carpet.jpeg';
  }
  return src;
}

function parseFeatureMap(features: string[] = []): Record<string, string> {
  const map: Record<string, string> = {};
  for (const line of features) {
    const idx = line.indexOf(':');
    if (idx > 0) {
      map[line.slice(0, idx).trim().toLowerCase()] = line.slice(idx + 1).trim();
    }
  }
  return map;
}

const CATEGORY_META: Record<
  string,
  { name: string; group: 'Carpets' | 'Flooring'; subtitle: string; description: string; coverImage: string }
> = {
  'carpet-tiles': {
    name: 'Carpet Tiles',
    group: 'Carpets',
    subtitle: 'Modular Acoustic Close-Up Textures',
    description:
      'Precision 50cm × 50cm modular carpet tiles with refined linear woven texture for acoustic comfort and modern interiors.',
    coverImage: DEMO_ASSETS.officeFlooring.src,
  },
  'wall-to-wall-carpets': {
    name: 'Wall-to-Wall Carpets',
    group: 'Carpets',
    subtitle: 'Luxury Residential Broadloom Interiors',
    description:
      'Architectural broadloom, woven Axminster, and plush hand-tufted carpets curated for refined living rooms, suites, and banquets.',
    coverImage: DEMO_ASSETS.luxuryCarpetCollection.src,
  },
  'office-carpets': {
    name: 'Office Carpets',
    group: 'Carpets',
    subtitle: 'Modern Commercial Workspace Flooring',
    description:
      'Durable, sound-absorbing commercial carpet systems engineered for executive studios, boardrooms, and open-plan workplaces.',
    coverImage: DEMO_ASSETS.studioCarpetTiles.src,
  },
  'wooden-flooring': {
    name: 'Wooden Flooring',
    group: 'Flooring',
    subtitle: 'Engineered Wood, Solid Hardwood & Laminate',
    description:
      'Refined European oak, walnut herringbone, and high-density laminate planks bringing timeless architectural warmth underfoot.',
    coverImage: DEMO_ASSETS.modernWoodenFlooring.src,
  },
  'vinyl-flooring': {
    name: 'Vinyl Flooring',
    group: 'Flooring',
    subtitle: 'Elegant SPC & Waterproof Vinyl Flooring',
    description:
      'Dimensional stability and waterproof stone-plastic composite and luxury vinyl finishes tailored for modern Indian climates.',
    coverImage: DEMO_ASSETS.vinylFlooring.src,
  },
  'bamboo-flooring': {
    name: 'Bamboo Flooring',
    group: 'Flooring',
    subtitle: 'Strand Woven & Carbonised Planks',
    description:
      'Sustainable strand-woven and carbonised bamboo flooring offering remarkable density and clean organic grain.',
    coverImage: DEMO_ASSETS.bambooFlooring.src,
  },
  'artificial-grass': {
    name: 'Artificial Grass',
    group: 'Flooring',
    subtitle: 'Realistic All-Weather Landscape Turf',
    description:
      'Low-maintenance UV-stabilized synthetic turf for rooftop lounges, terraces, balconies, and landscaped courtyards.',
    coverImage: DEMO_ASSETS.artificialGrass.src,
  },
  'outdoor-decking': {
    name: 'Outdoor Decking',
    group: 'Flooring',
    subtitle: 'IPE, WPC & Bamboo Exterior Boards',
    description:
      'Weather-resistant natural hardwood, composite WPC, and bamboo decking boards built for terraces, balconies, and resorts.',
    coverImage: DEMO_ASSETS.outdoorTimberDeck.src,
  },
};

function resolveCategorySlug(raw: any): string {
  const name = String(raw.name || '').toLowerCase();
  const cat = String(raw.category || '').toLowerCase();
  if (name.includes('tile carpet')) return 'carpet-tiles';
  if (cat.includes('carpet')) return 'wall-to-wall-carpets';
  if (name.includes('spc')) return 'vinyl-flooring';
  if (cat.includes('decking')) return 'outdoor-decking';
  if (cat.includes('bamboo')) return 'bamboo-flooring';
  return 'wooden-flooring';
}

function inferMaterial(name: string, cat: string): string {
  const n = name.toLowerCase();
  if (n.includes('axmin')) return 'Wool / Nylon Woven Axminster';
  if (n.includes('hand tufted')) return 'Hand-Tufted Wool Blend';
  if (n.includes('nylon')) return 'Solution-Dyed Nylon Fiber';
  if (n.includes('spc')) return 'Stone Plastic Composite (SPC)';
  if (n.includes('engineered')) return 'Multi-Ply Engineered Hardwood';
  if (n.includes('hard wood')) return 'Solid Natural Hardwood';
  if (n.includes('laminate')) return 'High-Density Fiberboard (HDF)';
  if (n.includes('wpc')) return 'Wood Plastic Composite (WPC)';
  if (n.includes('ipe')) return 'Solid IPE Exterior Hardwood';
  if (n.includes('bamboo')) return 'Strand-Woven Natural Bamboo';
  if (cat.toLowerCase().includes('carpet')) return 'Commercial Carpet Fiber';
  return 'Architectural Timber Surface';
}

function cleanDisplayName(name: string): string {
  return name
    .replace('Axmin ster Carpet', 'Axminster Carpet')
    .replace(/^oll /, 'Roll ')
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

/** Curated demo imagery overrides mapped by product ID so cards never repeat */
const PRODUCT_DEMO_GALLERY: Record<number, { images: string[]; texture: string[]; rooms: string[] }> = {
  1: {
    images: [DEMO_ASSETS.livingModularTiles.src, DEMO_ASSETS.studioCarpetTiles.src, DEMO_ASSETS.officeFlooring.src, DEMO_ASSETS.officeOpenFloor.src],
    texture: [DEMO_ASSETS.studioCarpetTiles.src],
    rooms: [DEMO_ASSETS.officeOpenFloor.src],
  },
  4: {
    images: [DEMO_ASSETS.hotelCommercialInterior.src, DEMO_ASSETS.hotelBanquetHall.src, DEMO_ASSETS.luxuryCarpetCollection.src, DEMO_ASSETS.carpetTextureCloseup.src],
    texture: [DEMO_ASSETS.carpetTextureCloseup.src],
    rooms: [DEMO_ASSETS.hotelBanquetHall.src],
  },
  5: {
    images: [DEMO_ASSETS.handTuftedRug.src, DEMO_ASSETS.carpetTextureCloseup.src, DEMO_ASSETS.heroLuxuryLiving.src],
    texture: [DEMO_ASSETS.carpetTextureCloseup.src],
    rooms: [DEMO_ASSETS.heroLuxuryLiving.src],
  },
  8: {
    images: [DEMO_ASSETS.bambooFlooring.src, DEMO_ASSETS.flooringMaterialSamples.src],
    texture: [DEMO_ASSETS.flooringMaterialSamples.src],
    rooms: [DEMO_ASSETS.bambooFlooring.src],
  },
  13: {
    images: [DEMO_ASSETS.laminateKitchen.src, DEMO_ASSETS.oakBayKitchen.src],
    texture: [DEMO_ASSETS.flooringMaterialSamples.src],
    rooms: [DEMO_ASSETS.laminateKitchen.src],
  },
  14: {
    images: [DEMO_ASSETS.engineeredWoodPlank.src, DEMO_ASSETS.naturalOakLiving.src, DEMO_ASSETS.walnutDiningHall.src],
    texture: [DEMO_ASSETS.engineeredWoodPlank.src],
    rooms: [DEMO_ASSETS.naturalOakLiving.src],
  },
  15: {
    images: [DEMO_ASSETS.oakBayKitchen.src, DEMO_ASSETS.bedroomFlooring.src, DEMO_ASSETS.architecturalProjectGallery.src],
    texture: [DEMO_ASSETS.flooringMaterialSamples.src],
    rooms: [DEMO_ASSETS.bedroomFlooring.src],
  },
  16: {
    images: [DEMO_ASSETS.spcWalnutPenthouse.src, DEMO_ASSETS.spcChevronLounge.src, DEMO_ASSETS.spcWarmLiving.src, DEMO_ASSETS.vinylFlooring.src],
    texture: [DEMO_ASSETS.spcWarmLiving.src],
    rooms: [DEMO_ASSETS.vinylFlooring.src],
  },
};

export const FALLBACK_PRODUCTS: FallbackProduct[] = productsData.map((raw: any, index: number) => {
  const numericId = Number(raw.id || index + 1);
  const catSlug = resolveCategorySlug(raw);
  const meta = CATEGORY_META[catSlug] || CATEGORY_META['wooden-flooring'];
  const featureMap = parseFeatureMap(raw.features);
  const displayName = cleanDisplayName(String(raw.name || 'Flooring Specification'));
  const slug = toSlug(displayName);
  const curated = PRODUCT_DEMO_GALLERY[numericId];
  const rawImgs = Array.from(
    new Set((Array.isArray(raw.images) ? raw.images : []).map(normalizeImagePath).filter(Boolean))
  );
  const images = curated?.images ?? rawImgs;
  const colorRaw = featureMap.colors || 'Custom finishes available';
  const usageRaw = featureMap.usage || 'Residential & Commercial Interiors';
  const thicknessVal = featureMap.thickness || '';

  return {
    _id: `local-${numericId}`,
    name: displayName,
    slug,
    sku: `KE-${String(numericId).padStart(3, '0')}`,
    category: {
      _id: `cat-${catSlug}`,
      name: meta.name,
      slug: catSlug,
      group: meta.group,
    },
    subcategory: raw.category || meta.name,
    shortDescription: raw.description || '',
    description: raw.description || '',
    material: inferMaterial(displayName, String(raw.category || '')),
    color: colorRaw.split(',')[0]?.trim() || colorRaw,
    availableColors: colorRaw.split(',').map((s) => s.trim()).filter(Boolean),
    texture:
      featureMap.finish ||
      (meta.group === 'Carpets' ? 'Cut & Loop Architectural Pile' : 'Brushed Matte Grain'),
    tileSize: featureMap['tile size'] || featureMap['plank size'] || featureMap['board size'] || undefined,
    rollWidth: featureMap['roll width'] || undefined,
    thickness: thicknessVal ? [thicknessVal] : [],
    availableSizes: featureMap['plank size']
      ? [featureMap['plank size']]
      : featureMap['tile size']
        ? [featureMap['tile size']]
        : featureMap['board size']
          ? [featureMap['board size']]
          : ['Custom Sizes Available'],
    features: Array.isArray(raw.features) ? raw.features : [],
    usage: usageRaw.split(',').map((s) => s.trim()).filter(Boolean),
    applications: usageRaw.split(',').map((s) => s.trim()).filter(Boolean),
    priceRange: raw.priceRange || 'Price on request',
    images,
    textureImages: curated?.texture ?? images.slice(1, 2),
    roomImages: curated?.rooms ?? images.slice(2),
    isFeatured: [1, 4, 5, 14, 15, 16].includes(numericId),
    isPublished: true,
    isDemo: Boolean(curated),
  };
});

export const FALLBACK_CATEGORIES: FallbackCategory[] = Object.entries(CATEGORY_META).map(
  ([slug, meta]) => ({
    _id: `cat-${slug}`,
    name: meta.name,
    slug,
    group: meta.group,
    subtitle: meta.subtitle,
    description: meta.description,
    coverImage: meta.coverImage,
    productCount: FALLBACK_PRODUCTS.filter((p) => p.category.slug === slug).length,
    isDemo: true,
  })
);

/** Illustrative demo concepts only — never misrepresented as completed client projects */
export const FALLBACK_PROJECTS = DEMO_PROJECT_CONCEPTS;
