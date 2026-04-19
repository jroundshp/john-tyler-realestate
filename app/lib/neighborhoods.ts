export interface Neighborhood {
  slug: string;
  name: string;
  tagline: string;
  heroImg: string;
  priceRange: string;
  medianPrice: string;
  propertyTypes: string[];
  description: string[];
  lifestyle: string;
  whoItsFor: string;
  highlights: string[];
}

export const neighborhoods: Neighborhood[] = [
  {
    slug: 'east-vail',
    name: 'East Vail',
    tagline: 'Dramatic Gore Range views, trail access, and a quieter side of the valley.',
    heroImg: 'DumeSMuXgao',
    priceRange: '$800K – $14M+',
    medianPrice: '$2.1M',
    propertyTypes: ['Single-Family Homes', 'Condominiums', 'Townhomes'],
    description: [
      'East Vail is the quieter, more residential end of the Vail corridor — closer to the Gore Range and offering some of the most dramatic mountain views in the valley. It attracts buyers who want to be in Vail proper but prefer a more subdued environment, with direct access to world-class hiking and biking terrain.',
      'The neighborhood has exceptional access to trails, including the Gore Creek Trail that runs directly through it. Potato Patch, one of East Vail\'s most prestigious addresses, features large estate homes on private parcels with unobstructed ski mountain and Gore Range views. Winter brings easy access to Vail Mountain via the free bus system, while summer turns East Vail into one of the best base camps for outdoor recreation in the state.',
      'Prices here offer meaningful value relative to the resort village, with inventory ranging from affordable condominiums to significant estate properties on private land.',
    ],
    lifestyle: 'Trail access from your door, dramatic mountain and Gore Range views, and a genuine residential neighborhood feel. Less foot traffic, more stars at night. Excellent base for outdoor recreation year-round.',
    whoItsFor: 'Outdoor enthusiasts, full-time residents, and buyers who want the Vail address and outdoor access without paying resort village prices. Potato Patch and the upper East Vail benchlands attract serious estate buyers.',
    highlights: ['Gore Range & ski mountain views', 'Direct trail access', 'Potato Patch estate addresses', 'Better value than resort village', 'Strong summer outdoor recreation'],
  },
  {
    slug: 'vail',
    name: 'Vail',
    tagline: 'The heart of the valley — world-class skiing, iconic alpine village, and unmatched resort living.',
    heroImg: '63SRrsiWFYk',
    priceRange: '$1M – $30M+',
    medianPrice: '$5.4M',
    propertyTypes: ['Condominiums', 'Penthouses', 'Townhomes', 'Ski-in/Ski-out Chalets'],
    description: [
      'Vail Village and Lionshead together form the core of the Vail resort — a pedestrian-friendly alpine environment modeled after the great ski towns of Europe. Built in 1962, the village has evolved into one of the most sought-after addresses in North America, combining ski-in/ski-out convenience with world-class dining, shopping, and nightlife.',
      'Properties in the village range from slope-side condominiums to grand ski chalets, with many commanding direct access to Vail Mountain\'s legendary Back Bowls and Blue Sky Basin. Lionshead, anchored by the Eagle Bahn Gondola and the Arrabelle at Vail Square, offers a slightly more contemporary feel at price points that often represent better relative value.',
      'Inventory is permanently constrained — you cannot build more Vail Village. Values have appreciated consistently over four decades and ski-in/ski-out properties in particular command durable premiums supported by genuine scarcity.',
    ],
    lifestyle: 'Steps from the gondola, surrounded by Michelin-caliber restaurants, world-class art galleries, and boutique shopping. The Bravo! Vail music festival, Vail Jazz Festival, and Gerald R. Ford Amphitheater make summer equally vibrant.',
    whoItsFor: 'Buyers seeking maximum ski access, a prestige address, and rental income potential. The best option for those who want to be at the center of everything Vail offers year-round.',
    highlights: ['Ski-in/ski-out access', 'Pedestrian village setting', 'World-class dining & shopping', 'Strong rental income potential', 'Permanent inventory scarcity'],
  },
  {
    slug: 'west-vail',
    name: 'West Vail',
    tagline: 'More space, more value, and the same Vail address.',
    heroImg: '1506905925346-21bda4d32df4',
    priceRange: '$700K – $5M',
    medianPrice: '$1.6M',
    propertyTypes: ['Single-Family Homes', 'Condominiums', 'Townhomes', 'Duplexes'],
    description: [
      'West Vail is the residential backbone of the Vail community — a neighborhood of locals, long-time residents, and value-focused buyers who want the Vail address without the resort village premium. It offers meaningfully more space per dollar than the village, with easy bus and bike access to the mountain.',
      'The neighborhood has its own commercial district with grocery stores, restaurants, and services that the village\'s tourist economy doesn\'t prioritize. For full-time residents and families, this is often the most practical and livable part of Vail proper.',
      'Property types range from affordable condominiums and townhomes to single-family homes on larger lots. The north side of West Vail offers some particularly appealing residential streets with mountain views.',
    ],
    lifestyle: 'Neighborhood living in Vail proper. Walk to local restaurants, bike to the mountain, and enjoy the resort without living inside it. Popular with families, local professionals, and full-time Vail residents.',
    whoItsFor: 'Full-time residents, families, and buyers prioritizing space and value within the Vail town limits. Also strong for long-term rental investors targeting the local workforce housing market.',
    highlights: ['Best value within Vail town limits', 'Local neighborhood feel', 'Bike and bus access to mountain', 'Local commercial amenities', 'Strong long-term rental demand'],
  },
  {
    slug: 'eaglevail',
    name: 'EagleVail',
    tagline: 'Valley-floor community living with golf, trails, and mountain access.',
    heroImg: '1531971589569-0d9370cbe1e5',
    priceRange: '$600K – $4M',
    medianPrice: '$1.4M',
    propertyTypes: ['Single-Family Homes', 'Townhomes', 'Condominiums'],
    description: [
      'EagleVail sits in the valley floor between Vail and Beaver Creek — a full-time residential community that offers Vail Valley living at price points significantly below the resort villages. It is home to a mix of local families, remote workers, and value-conscious buyers who want mountain access without the resort premium.',
      'The community has excellent amenities including a golf course, pool, tennis courts, and direct access to the valley\'s extensive trail system. Commutes to both Vail Village and Beaver Creek are under 15 minutes, and the free valley bus system connects residents to both resorts year-round.',
      'EagleVail represents the best value proposition in the Vail Valley for buyers who prioritize square footage, community amenities, and year-round livability.',
    ],
    lifestyle: 'Authentic mountain community living. Trail running, cycling, and golf in your backyard. Families, dogs, and a neighborhood feel that the resort villages can\'t replicate.',
    whoItsFor: 'Full-time residents, families, and buyers seeking the most space and amenities per dollar in the Vail Valley. Strong for long-term rental investors targeting the local workforce housing market.',
    highlights: ['Golf course community', 'Pool & tennis courts', 'Best value in the corridor', 'Easy access to both resorts', 'Strong long-term rental demand'],
  },
  {
    slug: 'avon',
    name: 'Avon',
    tagline: 'Gateway to Beaver Creek with a growing downtown and strong investment appeal.',
    heroImg: '1564069114553-7215e1ff1890',
    priceRange: '$400K – $6M+',
    medianPrice: '$1.2M',
    propertyTypes: ['Condominiums', 'Townhomes', 'Single-Family Homes', 'Commercial'],
    description: [
      'Avon is the commercial and residential hub of the mid-valley, situated at the base of Beaver Creek resort and serving as the primary town center for the Eagle County corridor. It has undergone a significant revitalization over the past decade, with a growing downtown, an expanded arts and events calendar, and new residential development.',
      'The town hosts NotchUp, an annual outdoor music and arts festival, and Avon\'s outdoor performance pavilion anchors a summer events program that draws visitors from across the valley. The Beaver Creek ski bus runs directly from Avon, making it accessible to resort skiers without resort prices.',
      'From an investment perspective, Avon offers one of the strongest combinations of price point and rental demand in the valley — particularly for short-term vacation rental properties within walking distance of the transit center.',
    ],
    lifestyle: 'Town living with mountain access. Coffee shops, restaurants, and events walkable from home, with the Beaver Creek ski bus at your door. An increasingly desirable full-time address as downtown Avon continues to develop.',
    whoItsFor: 'Investors, first-time Vail Valley buyers, and full-time residents seeking value and growing downtown amenities. Strong short-term rental market for properties near the transit center.',
    highlights: ['Gateway to Beaver Creek', 'Growing downtown core', 'Strong short-term rental market', 'Best entry price point in the valley', 'NotchUp festival & events'],
  },
  {
    slug: 'edwards',
    name: 'Edwards',
    tagline: 'The valley\'s residential hub — full-time community living with easy access to everything.',
    heroImg: '1544550581-5f7ceaf7f992',
    priceRange: '$500K – $8M+',
    medianPrice: '$1.8M',
    propertyTypes: ['Single-Family Homes', 'Condominiums', 'Townhomes', 'Ranch Properties'],
    description: [
      'Edwards is the most complete full-time community in the Eagle River Valley — a genuine town with local schools, medical facilities, restaurants, and services that support year-round residential life independent of the resort economy. It serves as the primary residential hub for many of the valley\'s local professionals, teachers, and service industry workers.',
      'The area encompasses several distinct sub-markets: the Edwards corridor along Highway 6, the benchlands above town with expansive valley and mountain views, Singletree and Wildridge for golf and community amenity buyers, and the upper valley toward Cordillera and Red Sky Ranch for luxury estate buyers.',
      'Edwards offers the most diverse inventory in the valley — from sub-$500K condominiums to multi-million dollar estate properties — making it accessible to the widest range of buyers.',
    ],
    lifestyle: 'Full community living. Local schools, medical services, restaurants, and shopping without driving to the resort towns. Summer brings outdoor concerts, farmers markets, and festival events.',
    whoItsFor: 'Full-time residents and families who want the Vail Valley lifestyle with genuine community infrastructure. Also the best market for buyers seeking estate properties with valley views at prices below the resort villages.',
    highlights: ['Most complete full-time community', 'Local schools & services', 'Widest inventory range in valley', 'Singletree & Wildridge golf communities', 'Best estate value per acre'],
  },
  {
    slug: 'eagle',
    name: 'Eagle',
    tagline: 'The county seat — authentic Colorado town living with Eagle County Airport access.',
    heroImg: '1478827536114-da961b7f86d2',
    priceRange: '$350K – $2.5M',
    medianPrice: '$780K',
    propertyTypes: ['Single-Family Homes', 'Condominiums', 'Land', 'Commercial'],
    description: [
      'Eagle is the Eagle County seat and the most affordable full-service community in the valley. Located approximately 30 minutes west of Vail, it offers genuine small-town Colorado living with a historic downtown, local events, and a growing residential population drawn by its relative affordability and quality of life.',
      'The town is also home to Eagle County Regional Airport (EGE), which provides direct flight access to major hubs and is the closest airport to the Vail Valley for travelers arriving from the coasts. Several airlines serve Eagle seasonally, making it a practical choice for part-time property owners who fly in and out regularly.',
      'Eagle\'s real estate market serves primarily full-time residents and local workforce buyers, with meaningful land and development opportunities for buyers interested in the valley\'s long-term growth story.',
    ],
    lifestyle: 'Small-town Colorado at its most authentic. Historic downtown, community events, and a pace of life distinct from the resort corridor. The airport next door is a practical advantage for part-time residents.',
    whoItsFor: 'Buyers seeking the most affordable entry point into Eagle County, local workforce buyers, and those interested in land or development opportunities. Also practical for frequent flyers who value airport proximity.',
    highlights: ['Eagle County Airport (EGE)', 'Most affordable entry point', 'Historic downtown', 'Strong community events', 'Best land availability'],
  },
  {
    slug: 'gypsum',
    name: 'Gypsum',
    tagline: 'Affordable valley living with outdoor access and room to grow.',
    heroImg: '1551524559-8af4e6624178',
    priceRange: '$300K – $1.5M',
    medianPrice: '$620K',
    propertyTypes: ['Single-Family Homes', 'Land', 'Agricultural', 'Condominiums'],
    description: [
      'Gypsum is the westernmost community in the Eagle River Valley — a primarily residential town that offers the most affordable home prices in Eagle County while still providing access to the valley\'s outdoor recreation and proximity to the mountain resorts.',
      'The town sits at the confluence of the Eagle River and Gypsum Creek, offering river access and outdoor recreation opportunities. Families and local workforce buyers make up the majority of the market here, drawn by larger lot sizes, newer construction, and price points significantly below the resort corridor.',
      'For buyers who work in the valley but prioritize home ownership affordability over resort proximity, Gypsum represents the best value proposition in Eagle County.',
    ],
    lifestyle: 'Affordable Colorado living with room to breathe. Larger lots, newer construction, and a growing local community. River access and outdoor recreation without the resort crowd.',
    whoItsFor: 'First-time buyers, local workforce buyers, and families seeking the most affordable path to Eagle County home ownership. Also worth considering for buyers seeking land or agricultural properties in the valley.',
    highlights: ['Most affordable prices in Eagle County', 'Larger lots & newer construction', 'Eagle River access', 'Growing local community', 'Best value for first-time buyers'],
  },
];

export function getNeighborhood(slug: string): Neighborhood | undefined {
  return neighborhoods.find(n => n.slug === slug);
}
