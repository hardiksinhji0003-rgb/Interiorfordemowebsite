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

export const FOUNDER_INFO = {
  name: 'A.R Darshan Solanki',
  phoneDisplay: '+91 94282 26624',
  phoneHref: 'tel:+919428226624',
  whatsappUrl: 'https://wa.me/919428226624',
  instagramHandle: '@ar.darshan_',
  instagramUrl:
    'https://www.instagram.com/ar.darshan_?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==',
  portrait: '/assets/aistudio/image_6fb1dcf5.png',
} as const;

/**
 * All 16 user-provided studio photographs, interior renders, architectural facades, and spatial diagrams.
 */
export const USER_STUDIO_MEDIA = {
  doubleHeightDining: '/assets/aistudio/image_4d24f8c6.png',
  oliveReceptionLounge: '/assets/aistudio/image_04b2da6b.png',
  brickJaaliVeranda: '/assets/aistudio/image_3799734c.png',
  sageTeaCounter: '/assets/aistudio/image_9609bdc2.png',
  studioConferenceTable: '/assets/aistudio/image_2ecff079.png',
  studioWorkstationMap: '/assets/aistudio/image_35fea014.png',
  sageLivingMediaWall: '/assets/aistudio/image_5b2e142b.png',
  cantileverConcreteVilla: '/assets/aistudio/image_09ad9f00.png',
  studioBoardsDesk: '/assets/aistudio/image_3f73bb51.png',
  brickLoungeCognac: '/assets/aistudio/image_3df2abea.png',
  studioGreenPartition: '/assets/aistudio/image_a6d39247.png',
  pastelUrbanFacade: '/assets/aistudio/image_e7077a6b.png',
  brickUrbanFacade: '/assets/aistudio/image_1af77ec9.png',
  isometricVillaMassing: '/assets/aistudio/image_13275600.png',
  livingStaircaseGallery: '/assets/aistudio/image_db8f1dd2.png',
  explodedFloorPlan: '/assets/aistudio/image_b3ead86b.png',
} as const;

export const HERO_SLIDES = [
  {
    src: USER_STUDIO_MEDIA.doubleHeightDining,
    alt: 'Double-height exposed brick and warm plaster residence dining and kitchen volume',
    caption: 'Double-Height Brick & Plaster Residence',
  },
  {
    src: USER_STUDIO_MEDIA.livingStaircaseGallery,
    alt: 'Exposed brick living lounge opening into floating staircase and double-height dining',
    caption: 'Open-Plan Living & Floating Staircase',
  },
  {
    src: USER_STUDIO_MEDIA.brickJaaliVeranda,
    alt: 'Brick jaali courtyard veranda entrance with dappled sunlight and lush foliage',
    caption: 'Brick Jaali Courtyard Entry',
  },
] as const;

export const STUDIO_ATELIER_GALLERY = [
  {
    id: 'atelier-conference',
    src: USER_STUDIO_MEDIA.studioConferenceTable,
    title: 'Client Consultation Table',
    caption: 'Laser-cut urban context map & warm linen sconces inside our Gandhinagar studio',
    spanClass: 'sm:col-span-1 sm:row-span-2',
  },
  {
    id: 'atelier-boards',
    src: USER_STUDIO_MEDIA.studioBoardsDesk,
    title: 'Design Pin-Up & 3D Desk',
    caption: 'Project elevation boards, 3D visualization workstation & VR spatial preview setup',
    spanClass: 'sm:col-span-2 sm:row-span-1',
  },
  {
    id: 'atelier-partition',
    src: USER_STUDIO_MEDIA.studioGreenPartition,
    title: 'Studio Material Partition',
    caption: 'Signature forest-green joinery, walnut cabinetry & physical site models',
    spanClass: 'sm:col-span-1 sm:row-span-1',
  },
  {
    id: 'atelier-workstation',
    src: USER_STUDIO_MEDIA.studioWorkstationMap,
    title: 'Architectural Modeling Bay',
    caption: 'Physical masterplan craft paired with real-time digital interior modeling',
    spanClass: 'sm:col-span-1 sm:row-span-1',
  },
] as const;

export const SHELL_BEFORE_IMAGES = {
  beforeLiving: '/src/assets/images/before_bare_living_1796402054245.jpg',
  beforeKitchen: '/src/assets/images/before_bare_kitchen_1796402055085.jpg',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  scope: string;
  description: string;
  deliverables: string;
  image?: string;
  containImage?: boolean;
}

/**
 * Editable proposed studio service categories.
 */
export const STUDIO_SERVICES: ServiceItem[] = [
  {
    id: 'residential-interior-design',
    number: '01',
    title: 'Residential Interior Design',
    scope: 'Proposed Studio Offering · Complete Homes',
    description:
      'Cohesive double-height volumes, exposed brick warmth, and custom cabinetry shaped around everyday family living.',
    deliverables: 'Spatial Layout · Material Palette · Lighting Direction',
    image: USER_STUDIO_MEDIA.doubleHeightDining,
  },
  {
    id: 'luxury-home-interiors',
    number: '02',
    title: 'Luxury Home Interiors & Facades',
    scope: 'Proposed Studio Offering · Villas & Townhomes',
    description:
      'Harmonizing exterior architectural massing, recessed terraces, and brick-jaali courtyards with serene interior volumes.',
    deliverables: 'Elevation Design · Courtyard Integration · Bespoke Finishes',
    image: USER_STUDIO_MEDIA.brickUrbanFacade,
  },
  {
    id: 'living-room-design',
    number: '03',
    title: 'Living Room Design',
    scope: 'Proposed Studio Offering · Gathering Spaces',
    description:
      'Anchored media walls, vertical louver partitions, and warm tactile upholstery calibrated for conversation and calm.',
    deliverables: 'Feature Walls · Louver Partitions · Custom Seating',
    image: USER_STUDIO_MEDIA.livingStaircaseGallery,
  },
  {
    id: 'space-planning',
    number: '04',
    title: 'Space Planning & Multi-Level Zoning',
    scope: 'Proposed Studio Offering · Architectural Flow',
    description:
      'Floor-by-floor volumetric planning uniting parking courts, double-height social zones, private bedroom suites, and terrace decks.',
    deliverables: '2D Plans · Axonometric Zoning · Circulation Studies',
    image: USER_STUDIO_MEDIA.explodedFloorPlan,
    containImage: true,
  },
  {
    id: 'bedroom-interior-design',
    number: '05',
    title: 'Bedroom Interior Design',
    scope: 'Proposed Studio Offering · Private Suites',
    description:
      'Restful private suites with integrated full-height wardrobes, acoustic drapery, and gentle cove lighting.',
    deliverables: 'Wardrobe Millwork · Soft Lighting · Textile Layering',
  },
  {
    id: 'modular-kitchen-design',
    number: '06',
    title: 'Modular Kitchen & Dining Design',
    scope: 'Proposed Studio Offering · Culinary Architecture',
    description:
      'Matte taupe and sage cabinetry paired with seamless tea counters, backlit stone niches, and ergonomic workflows.',
    deliverables: 'Work-Triangle Planning · Stone Counters · Hardware Spec',
    image: USER_STUDIO_MEDIA.sageTeaCounter,
  },
  {
    id: 'commercial-interior-design',
    number: '07',
    title: 'Commercial Interior Design',
    scope: 'Proposed Studio Offering · Lounges & Reception',
    description:
      'Distinctive olive-toned client lounges, feature clocks, and sculptural furniture crafted for memorable hospitality.',
    deliverables: 'Reception Styling · Acoustic Drapery · Custom Display',
    image: USER_STUDIO_MEDIA.oliveReceptionLounge,
  },
  {
    id: 'office-interiors',
    number: '08',
    title: 'Office & Studio Interiors',
    scope: 'Proposed Studio Offering · Workspaces',
    description:
      'Purpose-built creative offices pairing forest-green partitions, warm task lighting, and collaborative pin-up walls.',
    deliverables: 'Workstation Zoning · Storage Walls · Task Illumination',
  },
  {
    id: '3d-interior-visualization',
    number: '09',
    title: '3D Interior & Architectural Visualization',
    scope: 'Proposed Studio Offering · Perspective & VR Previews',
    description:
      'Photorealistic renders, isometric massing studies, and VR walkthroughs that bring light and materiality to life before site execution.',
    deliverables: '3D Perspectives · Isometric Massing · VR Walkthroughs',
  },
  {
    id: 'furniture-lighting-concepts',
    number: '10',
    title: 'Furniture & Lighting Concepts',
    scope: 'Proposed Studio Offering · Bespoke Elements',
    description:
      'Curated loose furniture silhouettes, pendant statements, and warm cove-lit wall grazers that sculpt texture.',
    deliverables: 'Custom Furniture Briefs · Fixture Selection · Warmth Mapping',
  },
  {
    id: 'interior-styling-material-selection',
    number: '11',
    title: 'Interior Styling & Material Selection',
    scope: 'Proposed Studio Offering · Bricks, Veneers & Textiles',
    description:
      'Hands-on curation of terracotta brick, sage laminates, smoked timber veneers, indoor planters, and framed botanicals.',
    deliverables: 'Material Sample Boards · Botanicals · Final Art Styling',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Living & Lounges'
  | 'Dining & Kitchens'
  | 'Architecture & Facades'
  | 'Space Planning & 3D'
  | 'Inside Our Studio';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Living & Lounges',
  'Dining & Kitchens',
  'Architecture & Facades',
  'Space Planning & 3D',
  'Inside Our Studio',
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  image: string;
  aspectClass: string;
  containImage?: boolean;
  palette: string;
  conceptNote: string;
  badgeLabel: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'double-height-dining-kitchen',
    title: 'Double-Height Brick & Taupe Dining Hall',
    category: 'Dining & Kitchens',
    image: USER_STUDIO_MEDIA.doubleHeightDining,
    aspectClass: 'md:col-span-2 md:row-span-2',
    palette: 'Wire-Cut Terracotta Brick · Matte Taupe Joinery · Charcoal Steel',
    conceptNote:
      'A soaring two-story dining court bridging an open modular kitchen and botanical artwork illuminated by twin perforated pendants.',
    badgeLabel: 'Interior Render · Residence Concept',
  },
  {
    id: 'living-lounge-staircase',
    title: 'Open-Plan Lounge & Floating Staircase',
    category: 'Living & Lounges',
    image: USER_STUDIO_MEDIA.livingStaircaseGallery,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Exposed Clay Brick · Terrazzo Steps · Powder-Coated Steel',
    conceptNote:
      'Seamless visual flow from the textured media lounge past a suspended shelving screen into the sunlit staircase and dining bay.',
    badgeLabel: 'Interior Render · Residence Concept',
  },
  {
    id: 'sage-media-louver-living',
    title: 'Sage Olive Media Wall & Vertical Louvers',
    category: 'Living & Lounges',
    image: USER_STUDIO_MEDIA.sageLivingMediaWall,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Sage Olive Lacquer · Pale Stone Brick · Matte Black Louvers',
    conceptNote:
      'A floating sage-green console and backlit display ledges framed by crisp vertical louvers that preserve sightlines.',
    badgeLabel: 'Interior Render · Living Room',
  },
  {
    id: 'olive-velvet-reception',
    title: 'Olive & Stone Brick Reception Lounge',
    category: 'Living & Lounges',
    image: USER_STUDIO_MEDIA.oliveReceptionLounge,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Moss Olive Upholstery · Pale Masonry · Smoked Tinted Glass',
    conceptNote:
      'Tailored low-profile seating anchored by floor-to-ceiling olive drapery, minimalist wall clock, and indirect ceiling coves.',
    badgeLabel: 'Interior Render · Commercial Lounge',
  },
  {
    id: 'sage-brick-tea-bar',
    title: 'Backlit Brick & Sage Tea Counter',
    category: 'Dining & Kitchens',
    image: USER_STUDIO_MEDIA.sageTeaCounter,
    aspectClass: 'md:col-span-2 md:row-span-1',
    palette: 'Sage Monolith · Washed Stone Brick · Warm Bronze Dome',
    conceptNote:
      'An intimate breakfast and tea island tucked beneath a skylight slope with linear cove grazing across textured masonry.',
    badgeLabel: 'Interior Render · Kitchen & Dining',
  },
  {
    id: 'cognac-brick-waiting-lounge',
    title: 'Terracotta Brick & Cognac Sofa Salon',
    category: 'Living & Lounges',
    image: USER_STUDIO_MEDIA.brickLoungeCognac,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Warm Clay Brick · Cognac Leatherette · Brushed Bronze Doors',
    conceptNote:
      'Clean architectural proportions bathed in crisp afternoon light, paired with framed botanical prints and indoor palms.',
    badgeLabel: 'Interior Render · Lounge Study',
  },
  {
    id: 'brick-jaali-veranda',
    title: 'Brick Jaali & Concrete Arrival Veranda',
    category: 'Architecture & Facades',
    image: USER_STUDIO_MEDIA.brickJaaliVeranda,
    aspectClass: 'md:col-span-2 md:row-span-1',
    palette: 'Perforated Brick Jaali · Raw Plaster · Black Steel Framing',
    conceptNote:
      'A shaded transitional porch filtering harsh Gujarat sunlight through staggered brick screens onto cool stone paving.',
    badgeLabel: 'Architectural Render · Exterior Porch',
  },
  {
    id: 'brick-urban-townhome',
    title: 'Exposed Brick & Recessed Balcony Facade',
    category: 'Architecture & Facades',
    image: USER_STUDIO_MEDIA.brickUrbanFacade,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Red Clay Masonry · Smooth Sand Plaster · Corten Gate',
    conceptNote:
      'Three-story urban residential elevation balancing deep shaded sit-outs, brick bands, and a planted rooftop pergola.',
    badgeLabel: 'Architectural Elevation · Residence',
  },
  {
    id: 'pastel-cantilever-facade',
    title: 'Polychrome Cantilevered Urban Residence',
    category: 'Architecture & Facades',
    image: USER_STUDIO_MEDIA.pastelUrbanFacade,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Muted Terracotta · Dusty Slate Blue · Soft Sage Planters',
    conceptNote:
      'Layered projecting balcony volumes softened by cascading greenery and crisp whitewashed brick textures.',
    badgeLabel: 'Architectural Elevation · Concept',
  },
  {
    id: 'cantilever-concrete-villa',
    title: 'Cantilevered Monolith Concrete Villa',
    category: 'Architecture & Facades',
    image: USER_STUDIO_MEDIA.cantileverConcreteVilla,
    aspectClass: 'md:col-span-1 md:row-span-1',
    containImage: true,
    palette: 'Board-Formed Concrete · Anodized Black Frames · Cypress Green',
    conceptNote:
      'Sculptural cantilevered upper glass gallery hovering cleanly over a shaded arrival court and vertical slot window.',
    badgeLabel: 'Architectural Elevation · Villa Study',
  },
  {
    id: 'isometric-villa-massing',
    title: 'Isometric Courtyard Residence Massing',
    category: 'Space Planning & 3D',
    image: USER_STUDIO_MEDIA.isometricVillaMassing,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Terracotta Stucco · Timber Louver Screen · Terrace Planters',
    conceptNote:
      'Bird’s-eye volumetric composition illustrating stepped roof terraces, perimeter gardens, and privacy louver screens.',
    badgeLabel: '3D Architectural Visualization',
  },
  {
    id: 'exploded-floor-plan-axonometric',
    title: 'Four-Level Exploded Spatial Diagram',
    category: 'Space Planning & 3D',
    image: USER_STUDIO_MEDIA.explodedFloorPlan,
    aspectClass: 'md:col-span-1 md:row-span-1',
    containImage: true,
    palette: 'Ground Arrival · Living Core · Private Suites · Roof Deck',
    conceptNote:
      'Complete vertical circulation study mapping furniture placement, staircase connectivity, wardrobes, and open-to-sky terraces.',
    badgeLabel: 'Spatial Zoning · Axonometric Plan',
  },
  {
    id: 'studio-conference-room',
    title: 'Paryavas Consultation & Map Room',
    category: 'Inside Our Studio',
    image: USER_STUDIO_MEDIA.studioConferenceTable,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Bronze-Toned Table · Laser-Cut Urban Map · Warm Linen Sconces',
    conceptNote:
      'Our Gandhinagar meeting space centered around an engraved city-fabric artwork and warm diffused wall lighting.',
    badgeLabel: 'Studio Photograph · Gandhinagar',
  },
  {
    id: 'studio-boards-vr-desk',
    title: 'Project Pin-Up Wall & 3D Visualization Bay',
    category: 'Inside Our Studio',
    image: USER_STUDIO_MEDIA.studioBoardsDesk,
    aspectClass: 'md:col-span-2 md:row-span-1',
    palette: 'Forest Green Laminate · Backlit Plaster · Warm Oak Desk',
    conceptNote:
      'Where architectural concept sheets, physical material pairings, and VR spatial walkthroughs come together.',
    badgeLabel: 'Studio Photograph · Gandhinagar',
  },
  {
    id: 'studio-bauhaus-partition',
    title: 'Studio Storage & Color-Block Partition',
    category: 'Inside Our Studio',
    image: USER_STUDIO_MEDIA.studioGreenPartition,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Deep Pine Green · Teak Veneer · Slate, Terracotta & Ivory Panels',
    conceptNote:
      'Custom studio millwork integrating louvered sightlines, site massing models, and tactile color accents.',
    badgeLabel: 'Studio Photograph · Gandhinagar',
  },
  {
    id: 'studio-modeling-station',
    title: 'Physical Site Model & CAD Workstation',
    category: 'Inside Our Studio',
    image: USER_STUDIO_MEDIA.studioWorkstationMap,
    aspectClass: 'md:col-span-1 md:row-span-1',
    palette: 'Raw Linen Pinboard · Laser-Cut Timber Model · Warm LED Cove',
    conceptNote:
      'Daily design studio workflow uniting tactile scaled urban models with live 3D interior modeling.',
    badgeLabel: 'Studio Photograph · Gandhinagar',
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
    title: 'From Raw Concrete Shell to Exposed Brick & Staircase Lounge',
    subtitle:
      'Illustrative shell-to-finish comparison showcasing open-plan zoning, exposed brick cladding, and custom steel-and-terrazzo circulation.',
    beforeImage: SHELL_BEFORE_IMAGES.beforeLiving,
    afterImage: USER_STUDIO_MEDIA.livingStaircaseGallery,
    beforeCaption: 'Unfinished bare structural shell',
    afterCaption: 'Brick & terrazzo living lounge finish',
  },
  {
    id: 'dining',
    label: 'Double-Height Dining',
    title: 'From Blank Masonry Volume to Double-Height Brick & Plaster Court',
    subtitle:
      'Illustrative comparison highlighting double-height brick texture, warm cove lighting, and integrated modular kitchen alignment.',
    beforeImage: SHELL_BEFORE_IMAGES.beforeLiving,
    afterImage: USER_STUDIO_MEDIA.doubleHeightDining,
    beforeCaption: 'Bare pre-interior room envelope',
    afterCaption: 'Double-height brick & taupe dining finish',
  },
  {
    id: 'kitchen',
    label: 'Tea Bar & Kitchen',
    title: 'From Exposed Utility Wall to Backlit Brick & Sage Counter',
    subtitle:
      'Illustrative comparison demonstrating matte sage monolithic joinery, warm linear masonry grazing, and sculptural pendant lighting.',
    beforeImage: SHELL_BEFORE_IMAGES.beforeKitchen,
    afterImage: USER_STUDIO_MEDIA.sageTeaCounter,
    beforeCaption: 'Raw masonry & exposed utilities',
    afterCaption: 'Sage counter & backlit brick finish',
  },
  {
    id: 'lounge',
    label: 'Commercial Lounge',
    title: 'From Unfinished Shell to Olive & Stone Reception Sanctuary',
    subtitle:
      'Illustrative comparison showing acoustic full-height drapery, tailored olive seating, and indirect ceiling cove lighting.',
    beforeImage: SHELL_BEFORE_IMAGES.beforeLiving,
    afterImage: USER_STUDIO_MEDIA.oliveReceptionLounge,
    beforeCaption: 'Unfurnished commercial shell',
    afterCaption: 'Olive lounge & stone masonry finish',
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
      'An introductory meeting in our Gandhinagar studio or on-site to understand your plot, spatial needs, and aspirations.',
  },
  {
    number: '02',
    title: 'Understanding Your Vision',
    description:
      'Exploring lifestyle rhythms, natural light orientation, and material sensibilities so every choice feels personal.',
  },
  {
    number: '03',
    title: 'Space Planning & Concepts',
    description:
      'Structuring multi-level floor zoning, furniture circulation, and architectural massing with clarity.',
  },
  {
    number: '04',
    title: 'Material & Design Selection',
    description:
      'Curating wire-cut bricks, mineral plasters, timber veneers, sage laminates, and warm lighting fixtures.',
  },
  {
    number: '05',
    title: 'Design Development & Visualization',
    description:
      'Crafting photorealistic 3D interior perspectives, elevation studies, and VR walkthroughs before execution.',
  },
  {
    number: '06',
    title: 'Final Design Presentation',
    description:
      'Delivering coordinated architectural and interior presentation boards ready to guide site implementation.',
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
      'Every architectural line, brick course, and shadow gap is considered for proportion, daylight, and enduring calm.',
  },
  {
    number: '02',
    title: 'Personalized Design Concepts',
    description:
      'Spaces shaped around the people who inhabit them—never copy-pasted templates or fleeting visual clutter.',
  },
  {
    number: '03',
    title: 'Functional Space Planning',
    description:
      'Multi-level circulation, storage clarity, and climate-responsive jaali screens work seamlessly with beauty.',
  },
  {
    number: '04',
    title: 'Attention to Detail',
    description:
      'From stair stringer geometry and cove grazing to hardware alignment, small refinements elevate the whole space.',
  },
  {
    number: '05',
    title: 'Aesthetic Excellence',
    description:
      'An honest material palette of clay brick, warm sage, smoked timber, and lime plaster that ages with grace.',
  },
  {
    number: '06',
    title: 'Client-Focused Communication',
    description:
      'Clear 3D visualizations, exploded floor studies, and transparent studio dialogue at every milestone.',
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
    image: USER_STUDIO_MEDIA.sageLivingMediaWall,
    caption: 'Sage olive media unit & vertical matte louvers',
    category: 'Living Room',
  },
  {
    id: 'ig-2',
    image: USER_STUDIO_MEDIA.sageTeaCounter,
    caption: 'Backlit stone masonry & monolithic sage island',
    category: 'Dining & Kitchen',
  },
  {
    id: 'ig-3',
    image: USER_STUDIO_MEDIA.brickUrbanFacade,
    caption: 'Exposed brick elevation with recessed balconies',
    category: 'Architecture',
  },
  {
    id: 'ig-4',
    image: USER_STUDIO_MEDIA.brickLoungeCognac,
    caption: 'Sunlit terracotta masonry & tailored lounge',
    category: 'Interior Study',
  },
] as const;
