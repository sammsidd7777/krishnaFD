export const beforeAfterCategories = [
  'Residential',
  'Living Room',
  'Bedroom',
  'Hotel',
  'Office',
  'Commercial Space',
] as const;

export type BeforeAfterCategory = (typeof beforeAfterCategories)[number];

export interface BeforeAfterProject {
  id: string;
  title: string;
  categories: BeforeAfterCategory[];
  description: string;
  location?: string;
  carpetType?: string;
  beforeImage: string | null;
  afterImage: string;
  beforeNote?: string;
  isDemo?: boolean;
}

export const beforeAfterProjects: BeforeAfterProject[] = [
  {
    id: 'residential-living-demo',
    title: 'Warm Sand SPC Lounge Study · Demo',
    categories: ['Residential', 'Living Room'],
    description:
      'Illustrative living room interior showing warm sand-oak rigid-core SPC flooring paired with modular cream seating. Not a completed Krishna Enterprises project or verified before-and-after pair.',
    carpetType: 'Warm Sand Rigid-Core SPC',
    beforeImage: null,
    afterImage: '/demoImg/spc-warm-living.jpg',
    beforeNote: 'Illustrative demo — no before photo',
    isDemo: true,
  },
  {
    id: 'executive-office-demo',
    title: 'Minimal Studio Carpet Tiles · Demo',
    categories: ['Office', 'Commercial Space'],
    description:
      'Illustrative commercial studio highlighting warm taupe textured modular carpet tiles. Not a completed Krishna Enterprises project.',
    carpetType: 'Textured Modular Carpet Tiles',
    beforeImage: null,
    afterImage: '/demoImg/studio-carpet-tiles.jpg',
    beforeNote: 'Illustrative demo — no before photo',
    isDemo: true,
  },
  {
    id: 'hotel-corridor-demo',
    title: 'Boutique Hotel Corridor · Demo',
    categories: ['Hotel', 'Commercial Space'],
    description:
      'Illustrative hospitality corridor visual displaying custom patterned Axminster broadloom under warm cove lighting. Not a completed Krishna Enterprises project.',
    carpetType: 'Patterned Axminster Broadloom',
    beforeImage: null,
    afterImage: '/demoImg/hotel-commercial-interior.jpg',
    beforeNote: 'Illustrative demo — no before photo',
    isDemo: true,
  },
  {
    id: 'kitchen-laminate-demo',
    title: 'Oak-Tone Kitchen Corridor · Demo',
    categories: ['Residential', 'Bedroom'],
    description:
      'Illustrative residential study featuring warm oak-tone laminate flooring in a bright minimalist interior. Not a completed Krishna Enterprises project.',
    carpetType: 'Oak-Tone Laminate Flooring',
    beforeImage: null,
    afterImage: '/demoImg/laminate-kitchen.jpg',
    beforeNote: 'Illustrative demo — no before photo',
    isDemo: true,
  },
];
