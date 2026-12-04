export const STUDIO_INFO = {
  name: 'Paryavas Design Studio',
  address:
    'First Floor, Suyash Solitaire, 123, Near Podar School, Kudasan, Gandhinagar, Gujarat 382419, India.',
  shortAddress: 'Kudasan, Gandhinagar, Gujarat',
  phoneDisplay: '+91 94282 26624',
  phoneHref: 'tel:+919428226624',
  whatsappNumber: '919428226624',
  whatsappUrl: 'https://wa.me/919428226624',
  instagramHandle: '@paryavas_design_studio',
  instagramUrl: 'https://www.instagram.com/paryavas_design_studio/',
  mapsUrl: 'https://maps.app.goo.gl/b3gij4Jvj5MGDscLA',
} as const;

export const STUDIO_IMAGES = {
  heroLiving: '/src/assets/images/hero_luxury_living_1796402054182.jpg',
  beforeLiving: '/src/assets/images/before_bare_living_1796402054245.jpg',
  afterKitchen: '/src/assets/images/after_luxury_kitchen_1796402055525.jpg',
  beforeKitchen: '/src/assets/images/before_bare_kitchen_1796402055085.jpg',
  bedroom: '/src/assets/images/portfolio_luxury_bedroom_1796402055073.jpg',
  atelierDining: '/src/assets/images/portfolio_atelier_dining_1796402055567.jpg',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  scope: string;
  description: string;
  deliverables: string;
  image?: string;
  featured?: boolean;
}

/**
 * Editable proposed studio service categories.
 * Update or reorder items here as the studio's offerings evolve.
 */
export const STUDIO_SERVICES: ServiceItem[] = [
  {
    id: 'residential-interior-design',
    number: '01',
    title: 'Residential Interior Design',
    scope: 'Proposed Studio Offering · End-to-End Home',
    description:
      'Cohesive spatial planning and warm architectural styling tailored to the rhythm of daily family living.',
    deliverables: 'Layout Planning · Material Palette · Lighting Direction',
    image: STUDIO_IMAGES.heroLiving,
    featured: true,
  },
  {
    id: 'luxury-home-interiors',
    number: '02',
    title: 'Luxury Home Interiors',
    scope: 'Proposed Studio Offering · Villas & Residences',
    description:
      'Bespoke finishes, natural stone detailing, and layered textures crafted for refined residential sanctuaries.',
    deliverables: 'Bespoke Millwork · Stone & Veneer · Curated Styling',
    image: STUDIO_IMAGES.atelierDining,
    featured: true,
  },
  {
    id: 'living-room-design',
    number: '03',
    title: 'Living Room Design',
    scope: 'Proposed Studio Offering · Social & Gathering Spaces',
    description:
      'Balanced seating proportions, feature wall architecture, and warm ambient lighting for welcoming focal rooms.',
    deliverables: 'Feature Walls · Custom Seating · Acoustic Drapery',
  },
  {
    id: 'bedroom-interior-design',
    number: '04',
    title: 'Bedroom Interior Design',
    scope: 'Proposed Studio Offering · Private Suites',
    description:
      'Restful bedroom sanctuaries pairing bespoke wardrobes, upholstered headboards, and calm tonal layering.',
    deliverables: 'Wardrobe Systems · Soft Lighting · Tactile Textiles',
    image: STUDIO_IMAGES.bedroom,
  },
  {
    id: 'modular-kitchen-design',
    number: '05',
    title: 'Modular Kitchen Design',
    scope: 'Proposed Studio Offering · Culinary Architecture',
    description:
      'Ergonomic kitchen workflows integrating concealed storage, stone islands, and durable matte cabinetry.',
    deliverables: 'Work-Triangle Ergonomics · Stone Counters · Hardware Spec',
    image: STUDIO_IMAGES.afterKitchen,
  },
  {
    id: 'commercial-interior-design',
    number: '06',
    title: 'Commercial Interior Design',
    scope: 'Proposed Studio Offering · Retail & Hospitality',
    description:
      'Distinctive brand-aligned environments designed to leave a memorable impression on guests and clients.',
    deliverables: 'Spatial Identity · Reception Areas · Custom Display',
  },
  {
    id: 'office-interiors',
    number: '07',
    title: 'Office Interiors',
    scope: 'Proposed Studio Offering · Executive & Studio Workspaces',
    description:
      'Focused, composed work environments balancing acoustic comfort, natural daylight, and refined materiality.',
    deliverables: 'Workstation Zoning · Boardrooms · Task Lighting',
  },
  {
    id: 'space-planning',
    number: '08',
    title: 'Space Planning',
    scope: 'Proposed Studio Offering · Architectural Zoning',
    description:
      'Thoughtful circulation and furniture layout studies that unlock proportion, light, and usable square footage.',
    deliverables: '2D Floor Plans · Circulation Studies · Elevation Cuts',
  },
  {
    id: '3d-interior-visualization',
    number: '09',
    title: '3D Interior Visualization',
    scope: 'Proposed Studio Offering · Visual Previews',
    description:
      'Photorealistic perspective renders allowing you to experience lighting, finishes, and proportions before execution.',
    deliverables: '3D Perspectives · Material Previews · Lighting Moods',
  },
  {
    id: 'furniture-lighting-concepts',
    number: '10',
    title: 'Furniture & Lighting Concepts',
    scope: 'Proposed Studio Offering · Bespoke Elements',
    description:
      'Curated loose furniture silhouettes and layered ambient, task, and accent illumination schemes.',
    deliverables: 'Custom Furniture Briefs · Fixture Selection · Warmth Mapping',
  },
  {
    id: 'interior-styling-material-selection',
    number: '11',
    title: 'Interior Styling & Material Selection',
    scope: 'Proposed Studio Offering · Finishes & Objects',
    description:
      'Hands-on curation of stones, timber veneers, upholstery fabrics, ceramics, and final decorative layering.',
    deliverables: 'Sample Boards · Textile Curation · Art & Object Placement',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Living Rooms'
  | 'Bedrooms'
  | 'Modular Kitchens'
  | 'Luxury Homes'
  | 'Dining Areas'
  | 'Commercial Spaces'
  | 'Modern Minimal Interiors';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Living Rooms',
  'Bedrooms',
  'Modular Kitchens',
  'Luxury Homes',
  'Dining Areas',
  'Commercial Spaces',
  'Modern Minimal Interiors',
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  image: string;
  imagePosition?: string;
  aspectClass: string;
  palette: string;
  conceptNote: string;
  disclaimer: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'living-travertine-salon',
    title: 'Travertine & Fluted Walnut Salon',
    category: 'Living Rooms',
    image: STUDIO_IMAGES.heroLiving,
    aspectClass: 'md:col-span-2 md:row-span-2',
    palette: 'Warm Ivory · Fluted Walnut · Brushed Champagne',
    conceptNote:
      'A sunlit gathering space anchored by a honed travertine hearth, curved boucle seating, and sheer floor-to-ceiling linen drapery.',
    disclaimer: 'Conceptual Design Study · Illustrative Demo Visual',
  },
  {
    id: 'bedroom-alabaster-suite',
    title: 'Alabaster & Timber Primary Suite',
    category: 'Bedrooms',
    image: STUDIO_IMAGES.bedroom,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Oatmeal Linen · Smoked Walnut · Warm Alabaster',
    conceptNote:
      'Vertical walnut fluting frames a tailored upholstered headboard while diffused wall sconces cast soft evening warmth.',
    disclaimer: 'Conceptual Design Study · Illustrative Demo Visual',
  },
  {
    id: 'kitchen-calacatta-island',
    title: 'Bookmatched Stone Culinary Island',
    category: 'Modular Kitchens',
    image: STUDIO_IMAGES.afterKitchen,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Calacatta Gold · Matte Taupe · Smoked Oak',
    conceptNote:
      'Clean handleless cabinetry paired with a monolithic veined stone island and recessed warm task illumination.',
    disclaimer: 'Conceptual Design Study · Illustrative Demo Visual',
  },
  {
    id: 'dining-arched-pavilion',
    title: 'Arched Plaster & Travertine Dining',
    category: 'Dining Areas',
    image: STUDIO_IMAGES.atelierDining,
    aspectClass: 'md:col-span-2 md:row-span-1',
    palette: 'Limewash Plaster · Raw Travertine · Woven Leather',
    conceptNote:
      'Sculptural stone dining furniture sits beneath exposed timber beams and a softly backlit architectural wall niche.',
    disclaimer: 'Conceptual Design Study · Illustrative Demo Visual',
  },
  {
    id: 'luxury-villa-living',
    title: 'Double-Light Residence Lounge',
    category: 'Luxury Homes',
    image: STUDIO_IMAGES.heroLiving,
    imagePosition: 'object-right',
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Honed Limestone · Antique Brass · Raw Silk',
    conceptNote:
      'Layered natural textures and generous circulation lines designed for effortless residential entertaining.',
    disclaimer: 'Conceptual Design Study · Illustrative Demo Visual',
  },
  {
    id: 'commercial-atelier-gallery',
    title: 'Boutique Studio & Client Pavilion',
    category: 'Commercial Spaces',
    image: STUDIO_IMAGES.atelierDining,
    imagePosition: 'object-left',
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Hand-Troweled Lime · Bronze Trim · Limestone',
    conceptNote:
      'A gallery-inspired commercial reception environment balancing warm hospitality with architectural clarity.',
    disclaimer: 'Conceptual Design Study · Illustrative Demo Visual',
  },
  {
    id: 'minimal-serene-retreat',
    title: 'Quiet Minimalist Sanctuary',
    category: 'Modern Minimal Interiors',
    image: STUDIO_IMAGES.bedroom,
    imagePosition: 'object-right',
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Chalk Plaster · Bleached Oak · Boucle',
    conceptNote:
      'Restrained architectural geometry allowing natural morning daylight and tactile fabrics to define the room.',
    disclaimer: 'Conceptual Design Study · Illustrative Demo Visual',
  },
];

export interface TransformationPair {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  beforeImage: string;
  afterImage: string;
  beforeCaption: string;
  afterCaption: string;
}

export const TRANSFORMATION_PAIRS: TransformationPair[] = [
  {
    id: 'living',
    label: 'Living Room Transformation',
    title: 'From Raw Concrete Shell to Warm Architectural Salon',
    subtitle:
      'Illustrative demo comparison showcasing spatial zoning, timber wall cladding, cove lighting, and custom upholstery.',
    beforeImage: STUDIO_IMAGES.beforeLiving,
    afterImage: STUDIO_IMAGES.heroLiving,
    beforeCaption: 'Unfinished bare structural shell',
    afterCaption: 'Conceptual luxury living finish',
  },
  {
    id: 'bedroom',
    label: 'Bedroom Transformation',
    title: 'From Empty Structural Envelope to Serene Private Suite',
    subtitle:
      'Illustrative demo comparison demonstrating acoustic timber fluting, upholstered millwork, and balanced daylighting.',
    beforeImage: STUDIO_IMAGES.beforeLiving,
    afterImage: STUDIO_IMAGES.bedroom,
    beforeCaption: 'Bare pre-interior room envelope',
    afterCaption: 'Conceptual serene bedroom suite',
  },
  {
    id: 'kitchen',
    label: 'Kitchen Transformation',
    title: 'From Exposed Masonry Utility Space to Bespoke Modular Kitchen',
    subtitle:
      'Illustrative demo comparison highlighting concealed appliance integration, waterfall stone island, and under-cabinet lighting.',
    beforeImage: STUDIO_IMAGES.beforeKitchen,
    afterImage: STUDIO_IMAGES.afterKitchen,
    beforeCaption: 'Raw masonry & exposed utilities',
    afterCaption: 'Conceptual modular stone kitchen',
  },
  {
    id: 'complete-home',
    label: 'Complete Home Transformation',
    title: 'From Blank Architectural Canvas to Cohesive Residence',
    subtitle:
      'Illustrative demo comparison showing holistic material continuity from limewash arches to limestone flooring.',
    beforeImage: STUDIO_IMAGES.beforeLiving,
    afterImage: STUDIO_IMAGES.atelierDining,
    beforeCaption: 'Unfurnished residence shell',
    afterCaption: 'Conceptual full-home pavilion',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const DESIGN_PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Initial Consultation',
    description:
      'An introductory conversation to understand your space, timeline, functional priorities, and aesthetic aspirations.',
  },
  {
    number: '02',
    title: 'Understanding Your Vision',
    description:
      'Exploring lifestyle habits, spatial mood preferences, and practical requirements so every decision feels personal.',
  },
  {
    number: '03',
    title: 'Space Planning & Concepts',
    description:
      'Developing thoughtful furniture layouts, circulation flow, and foundational architectural zoning concepts.',
  },
  {
    number: '04',
    title: 'Material & Design Selection',
    description:
      'Curating natural stones, veneers, fabrics, hardware, and lighting fixtures that harmonize in tone and texture.',
  },
  {
    number: '05',
    title: 'Design Development & Visualization',
    description:
      'Refining proportions, joinery details, and 3D interior perspectives so the atmosphere is clear before execution.',
  },
  {
    number: '06',
    title: 'Final Design Presentation',
    description:
      'Delivering a comprehensive, cohesive design package ready to guide your project forward with clarity.',
  },
];

export interface StudioValue {
  number: string;
  title: string;
  description: string;
}

export const STUDIO_VALUES: StudioValue[] = [
  {
    number: '01',
    title: 'Thoughtful Design Approach',
    description:
      'Every architectural line and surface transition is considered for calm proportion, longevity, and quiet elegance.',
  },
  {
    number: '02',
    title: 'Personalized Design Concepts',
    description:
      'Interiors shaped around the people who inhabit them—never copy-pasted formulas or fleeting decorative trends.',
  },
  {
    number: '03',
    title: 'Functional Space Planning',
    description:
      'Beauty works hand in hand with comfort, storage intelligence, natural light flow, and effortless movement.',
  },
  {
    number: '04',
    title: 'Attention to Detail',
    description:
      'From shadow gaps and stone veining to warm luminaire color temperatures, small refinements define the experience.',
  },
  {
    number: '05',
    title: 'Aesthetic Excellence',
    description:
      'A disciplined curation of organic materials, muted earthy palettes, and tactile finishes that age gracefully.',
  },
  {
    number: '06',
    title: 'Client-Focused Communication',
    description:
      'Clear, responsive dialogue at every stage so design choices remain transparent, collaborative, and enjoyable.',
  },
];

export const STUDIO_HOURS = [
  {day: 'Monday', hours: '10:00 AM – 8:00 PM', closed: false},
  {day: 'Tuesday', hours: '10:00 AM – 8:00 PM', closed: false},
  {day: 'Wednesday', hours: '10:00 AM – 8:00 PM', closed: false},
  {day: 'Thursday', hours: '10:00 AM – 8:00 PM', closed: false},
  {day: 'Friday', hours: '10:00 AM – 8:00 PM', closed: false},
  {day: 'Saturday', hours: '10:00 AM – 8:00 PM', closed: false},
  {day: 'Sunday', hours: 'CLOSED', closed: true},
] as const;

export const SUGGESTED_TIME_SLOTS = [
  '10:00 AM – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '12:00 PM – 1:00 PM',
  '2:00 PM – 3:00 PM',
  '3:00 PM – 4:00 PM',
  '4:00 PM – 5:00 PM',
  '5:00 PM – 6:00 PM',
  '6:00 PM – 7:00 PM',
  '7:00 PM – 8:00 PM',
] as const;

export const CONSULTATION_TYPES = [
  'In-Studio Consultation (Gandhinagar)',
  'On-Site Space Walkthrough',
  'Virtual Video Consultation',
] as const;

export const INSTAGRAM_GALLERY = [
  {
    id: 'ig-1',
    image: STUDIO_IMAGES.heroLiving,
    caption: 'Warm travertine & curved boucle living composition',
    category: 'Living Concept',
  },
  {
    id: 'ig-2',
    image: STUDIO_IMAGES.bedroom,
    caption: 'Fluted walnut & alabaster lighting study',
    category: 'Bedroom Suite',
  },
  {
    id: 'ig-3',
    image: STUDIO_IMAGES.afterKitchen,
    caption: 'Bookmatched Calacatta island & matte taupe joinery',
    category: 'Modular Kitchen',
  },
  {
    id: 'ig-4',
    image: STUDIO_IMAGES.atelierDining,
    caption: 'Sculptural limestone dining & backlit plaster niche',
    category: 'Dining Pavilion',
  },
] as const;
