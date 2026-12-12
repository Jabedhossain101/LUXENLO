import type {
  AgencyRecord,
  AgentRecord,
  DestinationRecord,
  JournalArticle,
  PropertyRecord,
  TestimonialRecord,
} from '@luxenlo/types';

export const DEMO_AGENCIES: readonly AgencyRecord[] = [
  {
    id: 'agency-varenna',
    slug: 'varenna-architectural-estates',
    name: 'Varenna Architectural Estates',
    tagline: 'Lombardy, Côte d’Azur & Provençal Heritage Residences',
    headquarters: 'Milan & Lake Como, Italy',
    country: 'Italy',
    regions: ['Lake Como', 'Monaco', 'Provence', 'Milan'],
    foundedYear: 2014,
    overview:
      'Demonstration advisory practice focused on lakeside modernist villas, restored stone country estates, and architectural waterfront compounds across Northern Italy and Southern France.',
    philosophy:
      'Every commission is evaluated for site permanence, natural light orientation, material integrity, and long-term architectural stewardship.',
    specialties: [
      'Lakeside Modernist Villas',
      'Restored Heritage Domains',
      'Private Waterfront Compounds',
      'Architectural Advisory',
    ],
    heroImage: '/images/prop-villa-como.jpg',
    agentSlugs: ['elena-marchetti'],
    isDemo: true,
  },
  {
    id: 'agency-belgravia',
    slug: 'belgravia-riviera-private-office',
    name: 'Belgravia & Riviera Private Office',
    tagline: 'Prime Metropolitan Penthouses & International Capitals',
    headquarters: 'Mayfair, London',
    country: 'United Kingdom',
    regions: ['London', 'Paris', 'Dubai'],
    foundedYear: 2011,
    overview:
      'Demonstration international brokerage model representing lateral prime residences, turnkey penthouses, and trophy waterfront pavilions across London, Paris, and Dubai.',
    philosophy:
      'Discreet cross-border representation combining architectural curation with transparent capital-market intelligence.',
    specialties: [
      'Mayfair & Knightsbridge Penthouses',
      'Haussmannian Lateral Apartments',
      'Cross-Border Private Leases',
      'Turnkey Waterfront Pavilions',
    ],
    heroImage: '/images/prop-penthouse-london.jpg',
    agentSlugs: ['julian-ashford'],
    isDemo: true,
  },
  {
    id: 'agency-helvetia',
    slug: 'helvetia-heritage-advisory',
    name: 'Helvetia Heritage Advisory',
    tagline: 'Swiss Alpine Sanctuary & Institutional Flagship Assets',
    headquarters: 'Zurich & Gstaad, Switzerland',
    country: 'Switzerland',
    regions: ['Zurich', 'Gstaad', 'Geneva'],
    foundedYear: 2016,
    overview:
      'Demonstration Swiss real estate workspace showcasing alpine timber-and-stone residences alongside institutional prime commercial heritage addresses.',
    philosophy:
      'Precision stewardship for generational family offices, alpine sanctuaries, and prime European commercial holdings.',
    specialties: [
      'Alpine Timber Residences',
      'Flagship Commercial Assets',
      'Family Office Real Estate',
      'Long-Term Portfolio Stewardship',
    ],
    heroImage: '/images/prop-commercial-zurich.jpg',
    agentSlugs: ['claire-delacroix'],
    isDemo: true,
  },
];

export const DEMO_AGENTS: readonly AgentRecord[] = [
  {
    id: 'agent-elena',
    slug: 'elena-marchetti',
    name: 'Matteo Marchetti',
    roleTitle: 'Senior Architectural Advisor (Demo)',
    specialization: 'Mediterranean Waterfront & Italian Lakes',
    location: 'Lake Como & Monaco',
    languages: ['English', 'Italian', 'French'],
    email: 'matteo.marchetti@demo.luxenlo.example',
    phone: '+39 02 0000 1120',
    portraitImage: '/images/agent-advisor-1.jpg',
    bio: [
      'Illustrated demonstration advisor profile representing waterfront architectural residences across Lake Como, Monaco, and Provence.',
      'Structured to demonstrate multi-lingual international representation, curated portfolio assignment, and private client viewing workflows ahead of Phase 04 backend integration.',
    ],
    agencySlug: 'varenna-architectural-estates',
    featured: true,
    isDemo: true,
  },
  {
    id: 'agent-julian',
    slug: 'julian-ashford',
    name: 'Julian Ashford',
    roleTitle: 'Managing Partner, Prime Capitals (Demo)',
    specialization: 'London Penthouses, Paris & Dubai Residences',
    location: 'London & Dubai',
    languages: ['English', 'French', 'Arabic'],
    email: 'julian.ashford@demo.luxenlo.example',
    phone: '+44 20 0000 4410',
    portraitImage: '/images/agent-julian.jpg',
    bio: [
      'Illustrated demonstration managing partner profile focused on prime metropolitan penthouses, Haussmannian residences, and turnkey waterfront villas.',
      'Demonstrates how agency principals coordinate international listings and cross-currency inquiries within Luxenlo.',
    ],
    agencySlug: 'belgravia-riviera-private-office',
    featured: true,
    isDemo: true,
  },
  {
    id: 'agent-claire',
    slug: 'claire-delacroix',
    name: 'Laurent Delacroix',
    roleTitle: 'Director of Alpine & Institutional Assets (Demo)',
    specialization: 'Swiss Alpine Chalets & Commercial Flagships',
    location: 'Zurich & Gstaad',
    languages: ['English', 'French', 'German'],
    email: 'laurent.delacroix@demo.luxenlo.example',
    phone: '+41 44 000 7890',
    portraitImage: '/images/agent-advisor-3.jpg',
    bio: [
      'Illustrated demonstration director profile representing Swiss alpine retreats and institutional-grade commercial holdings.',
      'Showcases tenant-scoped advisor attribution across both private residential leases and flagship acquisitions.',
    ],
    agencySlug: 'helvetia-heritage-advisory',
    featured: true,
    isDemo: true,
  },
];

export const DEMO_PROPERTIES: readonly PropertyRecord[] = [
  {
    id: 'prop-villa-bellagio',
    slug: 'villa-bellagio-lake-como',
    title: 'Villa Serbelloni Horizon',
    subtitle: 'Cantilevered lakeside limestone pavilion with private boat slip',
    intent: 'buy',
    category: 'luxury-villas',
    location: 'Lake Como',
    city: 'Bellagio',
    country: 'Italy',
    regionLabel: 'Lake Como, Italy',
    price: 12800000,
    currency: 'EUR',
    usdEquivalent: 13850000,
    bedrooms: 6,
    bathrooms: 7,
    areaSqm: 840,
    lotAreaSqm: 3200,
    yearBuilt: 2023,
    featured: true,
    heroImage: {
      src: '/images/prop-villa-como.jpg',
      alt: 'Modernist pale limestone lakeside villa in Lake Como with infinity mirror pool at golden hour',
      caption: 'South-west lakeside elevation and 22-meter heated infinity reflection pool',
    },
    gallery: [
      {
        src: '/images/prop-villa-como.jpg',
        alt: 'Villa Serbelloni Horizon exterior facade and reflection pool',
        caption: 'Honed Vicenza limestone facade overlooking Lake Como',
      },
      {
        src: '/images/interior-kitchen-marble.jpg',
        alt: 'Sculptural Calacatta Viola marble kitchen island and smoked oak cabinetry',
        caption: 'Bespoke culinary pavilion in Calacatta Viola marble and smoked oak',
      },
      {
        src: '/images/interior-suite-terrace.jpg',
        alt: 'Primary bedroom suite opening to private limestone terrace at sunrise',
        caption: 'Primary lake-view suite with bronze-framed sliding glazing',
      },
    ],
    summary:
      'Set above a quiet promontory in Bellagio, this new-build limestone residence pairs serene geometric restraint with uninterrupted panoramic water views.',
    description: [
      'Conceived as a tranquil study in stone, water, and natural light, Villa Serbelloni Horizon unfolds across three terraced levels anchored directly into the lakeshore topography. Floor-to-ceiling bronze-anodized glazing retracts cleanly into wall pockets, uniting the double-height drawing room with a 22-meter heated infinity pool.',
      'Inside, wide-plank European oak, custom Calacatta Viola stone joinery, and acoustic plaster ceilings create an atmosphere of museum-grade stillness. A private cedar-lined wellness spa, climate-controlled wine vault, and sheltered boat dock complete this illustrative demonstration residence.',
    ],
    highlights: [
      'Direct private shoreline access with covered timber boat mooring',
      '22-meter heated salt-water infinity pool and limestone sun loggia',
      'Geothermal radiant climate control and acoustic double-skin glazing',
      'Dedicated guest pavilion and subterranean 4-car gallery garage',
    ],
    amenities: [
      'Private Boat Dock',
      'Infinity Reflection Pool',
      'Calacatta Marble Kitchen',
      'Cedar Wellness Spa',
      'Wine Vault (800 Bottles)',
      'Geothermal Heating',
      'Elevator Across All Levels',
      'Staff Quarters',
    ],
    floorPlans: [
      {
        id: 'como-ground',
        label: 'Ground Pavilion',
        areaSqm: 460,
        imageSrc: '/images/floorplans/villa-ground.svg',
        notes:
          'Illustrative ground level plan showing atrium foyer, grand salon, culinary pavilion, and infinity pool terrace.',
      },
      {
        id: 'como-upper',
        label: 'Upper Suites',
        areaSqm: 380,
        imageSrc: '/images/floorplans/penthouse-residence.svg',
        notes:
          'Illustrative upper sleeping level featuring dual-exposure primary suite and panoramic loggia.',
      },
    ],
    agentSlug: 'elena-marchetti',
    agencySlug: 'varenna-architectural-estates',
    publishedAt: '2026-11-18',
    isDemo: true,
  },
  {
    id: 'prop-mayfair-penthouse',
    slug: 'mayfair-penthouse-grosvenor',
    title: 'Grosvenor Crescent Sky Penthouse',
    subtitle: 'Full-floor lateral sanctuary with wrap-around Mayfair terrace',
    intent: 'buy',
    category: 'penthouses',
    location: 'London',
    city: 'Mayfair, London',
    country: 'United Kingdom',
    regionLabel: 'London, United Kingdom',
    price: 18500000,
    currency: 'GBP',
    usdEquivalent: 23400000,
    bedrooms: 4,
    bathrooms: 5,
    areaSqm: 520,
    yearBuilt: 2024,
    featured: true,
    heroImage: {
      src: '/images/prop-penthouse-london.jpg',
      alt: 'Mayfair London luxury penthouse salon with herringbone oak and travertine fireplace at dusk',
      caption: 'South-facing reception salon with bespoke bronze glazing over Mayfair',
    },
    gallery: [
      {
        src: '/images/prop-penthouse-london.jpg',
        alt: 'Mayfair penthouse reception room at twilight',
        caption: 'Monolithic Roman travertine hearth and herringbone European oak floors',
      },
      {
        src: '/images/interior-kitchen-marble.jpg',
        alt: 'Sculptural marble kitchen island and bronze hardware',
        caption: 'Show kitchen and concealed private catering pantry',
      },
      {
        src: '/images/interior-suite-terrace.jpg',
        alt: 'Minimalist primary bedroom suite with private terrace access',
        caption: 'West wing primary suite opening onto landscaped sky terrace',
      },
    ],
    summary:
      'Commanding a full upper floor above Mayfair, this lateral penthouse combines private key-coded lift arrival with 142 square meters of landscaped sky terraces.',
    description: [
      'Accessible directly via twin private lifts, Grosvenor Crescent Sky Penthouse delivers effortless horizontal living across a continuous 24-meter facade overlooking central London rooftops. Every principal room opens onto deeply recessed bronze-framed terraces.',
      'Tailored in smoked oak, honed travertine, and hand-rubbed brass hardware, the interior balances formal entertaining proportions with hushed residential privacy, supported by 24-hour concierge services in this demonstration listing.',
    ],
    highlights: [
      'Direct private lift landing into limestone gallery foyer',
      '142 m² wrap-around landscaped terrace with integrated lighting',
      'Dual kitchens: gallery show kitchen plus concealed service scullery',
      '24-hour porterage and two secure underground valet bays',
    ],
    amenities: [
      'Private Lift Access',
      'Wrap-Around Sky Terrace',
      '24-Hour Concierge',
      'Formal Dining Salon',
      'Home Cinema Library',
      'Air Purification System',
      'Valet Parking (2 Spaces)',
      'Temperature-Controlled Cellar',
    ],
    floorPlans: [
      {
        id: 'london-penthouse',
        label: 'Penthouse Floor',
        areaSqm: 520,
        imageSrc: '/images/floorplans/penthouse-residence.svg',
        notes:
          'Illustrative lateral floor plan illustrating central drawing room, private lift lobby, and wrap-around terrace.',
      },
    ],
    agentSlug: 'julian-ashford',
    agencySlug: 'belgravia-riviera-private-office',
    publishedAt: '2026-11-24',
    isDemo: true,
  },
  {
    id: 'prop-monaco-waterfront',
    slug: 'residence-cap-ferrat-horizon',
    title: 'Terrasses du Cap Waterfront',
    subtitle: 'Sea-level Mediterranean residence with panoramic travertine deck',
    intent: 'buy',
    category: 'waterfront-residences',
    location: 'Monaco',
    city: 'Monte Carlo',
    country: 'Monaco',
    regionLabel: 'Monaco & Riviera',
    price: 24000000,
    currency: 'EUR',
    usdEquivalent: 25950000,
    bedrooms: 5,
    bathrooms: 6,
    areaSqm: 690,
    lotAreaSqm: 1450,
    yearBuilt: 2022,
    featured: true,
    heroImage: {
      src: '/images/prop-waterfront-monaco.jpg',
      alt: 'Monaco cliffside waterfront residence travertine terrace overlooking the Mediterranean at sunset',
      caption: 'Cantilevered sea-facing terrace suspended above the Mediterranean',
    },
    gallery: [
      {
        src: '/images/prop-waterfront-monaco.jpg',
        alt: 'Mediterranean sunset view from travertine waterfront terrace',
        caption: 'Uninterrupted horizon line across the Côte d’Azur coastline',
      },
      {
        src: '/images/interior-suite-terrace.jpg',
        alt: 'Sea-facing primary suite opening onto terrace',
        caption: 'Corner horizon bedroom suite with natural linen drapery',
      },
      {
        src: '/images/interior-kitchen-marble.jpg',
        alt: 'Marble island kitchen with warm gallery lighting',
        caption: 'Custom Italian stone kitchen overlooking the terrace',
      },
    ],
    summary:
      'Suspended above the Ligurian Sea, Terrasses du Cap offers frameless horizon glazing, private sea-deck access, and serene coastal materiality.',
    description: [
      'Engineered to sit lightly against the coastal limestone bluff, Terrasses du Cap Waterfront pairs expansive outdoor living decks with a hushed interior palette of pale travertine, bleached walnut, and brushed champagne bronze.',
      'Designed as an illustrative coastal trophy residence, the layout separates social oceanfront reception salons from a secluded lower wellness level featuring a thalassotherapy plunge pool and hammam.',
    ],
    highlights: [
      '270-degree uninterrupted Mediterranean exposure from every suite',
      'Private coastal promenade staircase and sea-access platform',
      'Thalassotherapy plunge pool, steam hammam, and fitness studio',
      'Acoustic hurricane-rated sliding glass facades',
    ],
    amenities: [
      'Direct Sea Access',
      'Panoramic Sea Terrace',
      'Hammam & Plunge Pool',
      'Smart Shading & Lighting',
      'Private Security Gate',
      'Outdoor Summer Kitchen',
      '3-Car Private Garage',
      'Guest Suite',
    ],
    floorPlans: [
      {
        id: 'monaco-main',
        label: 'Horizon Pavilion',
        areaSqm: 410,
        imageSrc: '/images/floorplans/villa-ground.svg',
        notes: 'Illustrative waterfront deck and reception salon plan.',
      },
    ],
    agentSlug: 'elena-marchetti',
    agencySlug: 'varenna-architectural-estates',
    publishedAt: '2026-12-01',
    isDemo: true,
  },
  {
    id: 'prop-provence-estate',
    slug: 'domaine-des-cypres-provence',
    title: 'Domaine des Cyprès',
    subtitle: 'Restored Provençal limestone bastide amidst private olive groves',
    intent: 'buy',
    category: 'estates',
    location: 'Provence',
    city: 'Gordes, Luberon',
    country: 'France',
    regionLabel: 'Provence, France',
    price: 9400000,
    currency: 'EUR',
    usdEquivalent: 10150000,
    bedrooms: 7,
    bathrooms: 7,
    areaSqm: 980,
    lotAreaSqm: 42000,
    yearBuilt: 1840,
    featured: true,
    heroImage: {
      src: '/images/prop-estate-provence.jpg',
      alt: 'Restored Provençal pale limestone country estate with cypress trees and stone reflecting pool',
      caption: 'Eighteenth-century limestone bastide framed by manicured cypress alleys',
    },
    gallery: [
      {
        src: '/images/prop-estate-provence.jpg',
        alt: 'Provençal estate exterior facade and reflecting basin',
        caption: 'Dry-stone terracing and century-old olive parkland',
      },
      {
        src: '/images/brand-story-atrium.jpg',
        alt: 'Double-height travertine gallery atrium with indoor olive tree',
        caption: 'Restored contemporary stone gallery wing',
      },
      {
        src: '/images/interior-suite-terrace.jpg',
        alt: 'Calm linen bedroom suite opening to garden terrace',
        caption: 'East garden primary suite in natural limewash and linen',
      },
    ],
    summary:
      'Set across 4.2 hectares of lavender fields and terraced olive groves in the Luberon, this restored limestone estate unites heritage craftsmanship with contemporary restraint.',
    description: [
      'Carefully reimagined by heritage preservation architects, Domaine des Cyprès honors its original hand-cut Provençal stone masonry while introducing gallery-scale interior light and geothermal comfort.',
      'Beyond the main bastide, two independent guest cottages, a shaded pergola dining pavilion, and a 25-meter stone lap basin anchor this illustrative country domain.',
    ],
    highlights: [
      '4.2 hectares of private olive groves, lavender terraces, and cypress walks',
      'Main bastide plus two self-contained architectural guest houses',
      '25-meter heated natural stone swimming basin and pool pavilion',
      'Organic vineyard parcel and private art studio barn',
    ],
    amenities: [
      '4.2 Hectare Grounds',
      '2 Guest Cottages',
      '25m Stone Lap Pool',
      'Art Studio Barn',
      'Shaded Pergola Dining',
      'Borehole Irrigation',
      'Helipad Clearance',
      'Heritage Wine Cellar',
    ],
    floorPlans: [
      {
        id: 'provence-ground',
        label: 'Main Bastide Ground',
        areaSqm: 540,
        imageSrc: '/images/floorplans/villa-ground.svg',
        notes: 'Illustrative main bastide ground level and courtyard loggia.',
      },
    ],
    agentSlug: 'elena-marchetti',
    agencySlug: 'varenna-architectural-estates',
    publishedAt: '2026-11-12',
    isDemo: true,
  },
  {
    id: 'prop-paris-apartment',
    slug: 'salon-saint-germain-paris',
    title: 'Résidence Université Saint-Germain',
    subtitle: 'Piano nobile Haussmannian apartment for private long-term lease',
    intent: 'rent',
    category: 'apartments',
    location: 'Paris',
    city: '7th Arrondissement, Paris',
    country: 'France',
    regionLabel: 'Paris, France',
    price: 28000,
    currency: 'EUR',
    usdEquivalent: 30200,
    rentPeriod: 'month',
    bedrooms: 3,
    bathrooms: 4,
    areaSqm: 310,
    yearBuilt: 1885,
    featured: false,
    heroImage: {
      src: '/images/prop-apartment-paris.jpg',
      alt: 'Grand Parisian Haussmannian apartment living salon with tall French windows and chevron parquet',
      caption: 'Double reception salon with 3.9-meter ceilings and wrought-iron balconies',
    },
    gallery: [
      {
        src: '/images/prop-apartment-paris.jpg',
        alt: 'Parisian Haussmannian salon with chevron parquet and sculpted moldings',
        caption: 'Restored original plasterwork paired with contemporary travertine furnishings',
      },
      {
        src: '/images/interior-kitchen-marble.jpg',
        alt: 'Marble island culinary kitchen',
        caption: 'Atelier kitchen crafted in veined marble and brushed brass',
      },
      {
        src: '/images/interior-suite-terrace.jpg',
        alt: 'Quiet courtyard-facing primary bedroom suite',
        caption: 'Silent courtyard primary bedroom suite',
      },
    ],
    summary:
      'Located on a tree-lined Left Bank street in the 7th Arrondissement, this furnished piano nobile residence is presented for discreet executive leasing.',
    description: [
      'Occupying the entire noble second floor of a finely dressed limestone building, Résidence Université pairs classic Haussmannian symmetry—chevron oak parquet, marble fireplaces, and 3.9-meter ceilings—with quiet modern comfort.',
      'Available as an illustrative private lease demonstration listing, the apartment comes fully curated with museum-grade acoustic glazing and private courtyard security.',
    ],
    highlights: [
      'Full 3.9-meter ceiling heights across enfilade reception rooms',
      'Four tall French balconies overlooking Rue de l’Université',
      'Dedicated library study and silent courtyard-facing sleeping wing',
      'Turnkey executive lease curation with private concierge option',
    ],
    amenities: [
      '3.9m Ceiling Height',
      'Chevron Oak Parquet',
      'Private Courtyard Security',
      'Library Study',
      'Acoustic Glazing',
      'Lift Access',
      'Furnished Turnkey Option',
      'Climate Control',
    ],
    floorPlans: [
      {
        id: 'paris-piano-nobile',
        label: 'Piano Nobile',
        areaSqm: 310,
        imageSrc: '/images/floorplans/apartment-salon.svg',
        notes: 'Illustrative Haussmannian enfilade reception and quiet courtyard bedroom layout.',
      },
    ],
    agentSlug: 'julian-ashford',
    agencySlug: 'belgravia-riviera-private-office',
    publishedAt: '2026-12-03',
    isDemo: true,
  },
  {
    id: 'prop-dubai-pavilion',
    slug: 'pavilion-palm-crescent-dubai',
    title: 'Crescent Limestone Pavilion',
    subtitle: 'Architectural beachfront villa with shaded travertine courts',
    intent: 'buy',
    category: 'luxury-villas',
    location: 'Dubai',
    city: 'Palm Jumeirah, Dubai',
    country: 'United Arab Emirates',
    regionLabel: 'Dubai, UAE',
    price: 16200000,
    currency: 'USD',
    usdEquivalent: 16200000,
    bedrooms: 6,
    bathrooms: 8,
    areaSqm: 1120,
    lotAreaSqm: 1850,
    yearBuilt: 2025,
    featured: false,
    heroImage: {
      src: '/images/prop-villa-dubai.jpg',
      alt: 'Contemporary desert-modernist pale limestone waterfront pavilion in Dubai at dusk with reflection pool',
      caption: 'Cantilevered shaded limestone terraces overlooking private beachfront',
    },
    gallery: [
      {
        src: '/images/prop-villa-dubai.jpg',
        alt: 'Crescent Limestone Pavilion exterior at twilight',
        caption: 'Deep-set architectural overhangs engineered for coastal climate control',
      },
      {
        src: '/images/brand-story-atrium.jpg',
        alt: 'Double-height travertine entrance atrium',
        caption: 'Double-height travertine gallery entrance',
      },
      {
        src: '/images/interior-kitchen-marble.jpg',
        alt: 'Monolithic marble show kitchen',
        caption: 'Gallery show kitchen and private entertainment bar',
      },
    ],
    summary:
      'A climate-responsive beachfront villa designed around shaded stone courtyards, a 28-meter mirror pool, and uninterrupted twilight horizon views.',
    description: [
      'Departing from ornate excess in favor of serene desert modernism, Crescent Limestone Pavilion layers monolithic stone planes, deep shaded loggias, and cross-ventilated water courts.',
      'An expansive private beachfront, rooftop sunset lounge, and climate-controlled underground automotive gallery define this demonstration waterfront estate.',
    ],
    highlights: [
      '55 meters of private white-sand beachfront frontage',
      '28-meter mirror lap pool and sunken limestone fire court',
      'Subterranean 6-car gallery lounge and private wellness suite',
      'Rooftop sky deck calibrated for sunset entertaining',
    ],
    amenities: [
      'Private Beach Frontage',
      '28m Mirror Pool',
      '6-Car Gallery Garage',
      'Rooftop Sunset Lounge',
      'Private Gym & Cold Plunge',
      'Service Kitchen',
      'Automated Shading',
      'Staff Wing',
    ],
    floorPlans: [
      {
        id: 'dubai-ground',
        label: 'Beachfront Pavilion',
        areaSqm: 640,
        imageSrc: '/images/floorplans/villa-ground.svg',
        notes: 'Illustrative ground pavilion plan opening directly onto pool and private beach.',
      },
    ],
    agentSlug: 'julian-ashford',
    agencySlug: 'belgravia-riviera-private-office',
    publishedAt: '2026-12-05',
    isDemo: true,
  },
  {
    id: 'prop-gstaad-chalet',
    slug: 'chalet-oberbort-gstaad',
    title: 'Chalet Oberbort Sanctuary',
    subtitle: 'Contemporary Swiss alpine timber & slate residence for seasonal lease',
    intent: 'rent',
    category: 'estates',
    location: 'Gstaad',
    city: 'Oberbort, Gstaad',
    country: 'Switzerland',
    regionLabel: 'Gstaad, Switzerland',
    price: 45000,
    currency: 'CHF',
    usdEquivalent: 51000,
    rentPeriod: 'month',
    bedrooms: 5,
    bathrooms: 6,
    areaSqm: 620,
    lotAreaSqm: 2100,
    yearBuilt: 2021,
    featured: false,
    heroImage: {
      src: '/images/prop-chalet-gstaad.jpg',
      alt: 'Contemporary Swiss Alpine brushed timber and stone luxury chalet in Gstaad overlooking snow peaks',
      caption: 'Brushed larch facade and double-height hearth glazing facing the Bernese Oberland',
    },
    gallery: [
      {
        src: '/images/prop-chalet-gstaad.jpg',
        alt: 'Gstaad alpine chalet twilight exterior',
        caption: 'Private alpine garden overlooking the Saanenland valley',
      },
      {
        src: '/images/interior-suite-terrace.jpg',
        alt: 'Alpine primary suite with terrace doors',
        caption: 'Warm timber and natural wool primary sanctuary',
      },
      {
        src: '/images/interior-kitchen-marble.jpg',
        alt: 'Stone island kitchen',
        caption: 'Bespoke chef kitchen and ski-room hospitality bar',
      },
    ],
    summary:
      'Set on the quiet sunlit plateau of Oberbort, this architectural chalet pairs traditional Simmental timber craft with contemporary alpine wellness amenities.',
    description: [
      'Positioned moments from Gstaad’s promenade yet shielded by mature evergreens, Chalet Oberbort Sanctuary reinterprets alpine architecture through clean horizontal lines, dark Vals stone, and weathered larch.',
      'Available in this demonstration catalog as a winter or annual private lease, complete with heated ski boot room, indoor stone pool, and panoramic hearth room.',
    ],
    highlights: [
      'Elevated Oberbort position with unobstructed southern alpine views',
      'Indoor Vals quartzite swimming pool and Finnish sauna',
      'Heated ski preparation room with direct private garage access',
      'Wood-burning double-sided hearth in main timber salon',
    ],
    amenities: [
      'Indoor Quartzite Pool',
      'Finnish Sauna & Steam',
      'Heated Ski Room',
      'Panoramic Alpine Terrace',
      'Private Wine Cellar',
      'Elevator',
      'Underground Heated Garage',
      'Staff Bedroom',
    ],
    floorPlans: [
      {
        id: 'gstaad-salon',
        label: 'Main Alpine Level',
        areaSqm: 340,
        imageSrc: '/images/floorplans/villa-ground.svg',
        notes: 'Illustrative main living level with hearth salon and wrap-around mountain deck.',
      },
    ],
    agentSlug: 'claire-delacroix',
    agencySlug: 'helvetia-heritage-advisory',
    publishedAt: '2026-11-28',
    isDemo: true,
  },
  {
    id: 'prop-zurich-commercial',
    slug: 'bahnhofstrasse-maison-zurich',
    title: 'Bahnhofstrasse Heritage Maison',
    subtitle: 'Institutional prime mixed-use stone building in central Zurich',
    intent: 'buy',
    category: 'commercial-properties',
    location: 'Zurich',
    city: 'Kreis 1, Zurich',
    country: 'Switzerland',
    regionLabel: 'Zurich, Switzerland',
    price: 32000000,
    currency: 'CHF',
    usdEquivalent: 36300000,
    bedrooms: 2,
    bathrooms: 6,
    areaSqm: 1480,
    lotAreaSqm: 620,
    yearBuilt: 1912,
    featured: false,
    heroImage: {
      src: '/images/prop-commercial-zurich.jpg',
      alt: 'Neoclassical limestone and dark bronze flagship commercial building facade in central Zurich at dusk',
      caption: 'Restored limestone corner facade off Zurich’s premier financial avenue',
    },
    gallery: [
      {
        src: '/images/prop-commercial-zurich.jpg',
        alt: 'Zurich flagship commercial stone facade',
        caption: 'Double-height ground flagship gallery and four upper private office floors',
      },
      {
        src: '/images/brand-story-atrium.jpg',
        alt: 'Travertine interior gallery staircase',
        caption: 'Reconfigured interior stone circulation core',
      },
      {
        src: '/images/prop-penthouse-london.jpg',
        alt: 'Top floor private boardroom and residence salon',
        caption: 'Top-floor private family office & executive pied-à-terre suite',
      },
    ],
    summary:
      'An institutional-grade corner heritage building combining ground-level flagship retail/gallery frontage with four upper private office suites and a top-floor residence.',
    description: [
      'Occupying a rare corner parcel steps from Paradeplatz, Bahnhofstrasse Heritage Maison underwent a comprehensive structural and mechanical restoration in 2024 while preserving its carved Jura limestone exterior.',
      'Included in the Luxenlo demonstration catalog to illustrate institutional commercial and mixed-use asset presentation alongside private residential portfolios.',
    ],
    highlights: [
      'Prime Kreis 1 corner frontage with dual street entrances',
      'Double-height ground flagship gallery (340 m²)',
      'Three floors of Column-free family office suites plus top-floor residence',
      'Minergie-certified concealed HVAC and triple-glazed heritage windows',
    ],
    amenities: [
      'Double-Height Flagship Floor',
      'Private Executive Lift',
      'Top-Floor Residence Suite',
      'Minergie Climate System',
      'Vaulted Basement Archive',
      '24/7 Access Control',
      'Rooftop Terrace',
      'Fiber Redundancy',
    ],
    floorPlans: [
      {
        id: 'zurich-floor',
        label: 'Typical Office & Gallery Floor',
        areaSqm: 360,
        imageSrc: '/images/floorplans/apartment-salon.svg',
        notes:
          'Illustrative floor plate suitable for flagship gallery or private family office configuration.',
      },
    ],
    agentSlug: 'claire-delacroix',
    agencySlug: 'helvetia-heritage-advisory',
    publishedAt: '2026-11-30',
    isDemo: true,
  },
];

export const DEMO_DESTINATIONS: readonly DestinationRecord[] = [
  {
    slug: 'lake-como',
    name: 'Lake Como',
    country: 'Italy',
    subtitle: 'Rationalist lakeside villas & private boat moorings',
    imageSrc: '/images/prop-villa-como.jpg',
    locationQuery: 'Lake Como',
    isDemo: true,
  },
  {
    slug: 'london',
    name: 'London',
    country: 'United Kingdom',
    subtitle: 'Mayfair penthouses & Belgravia lateral residences',
    imageSrc: '/images/prop-penthouse-london.jpg',
    locationQuery: 'London',
    isDemo: true,
  },
  {
    slug: 'monaco',
    name: 'Monaco',
    country: 'Principality of Monaco',
    subtitle: 'Cliffside sea decks & Mediterranean horizons',
    imageSrc: '/images/prop-waterfront-monaco.jpg',
    locationQuery: 'Monaco',
    isDemo: true,
  },
  {
    slug: 'provence',
    name: 'Provence',
    country: 'France',
    subtitle: 'Restored limestone bastides & vineyard estates',
    imageSrc: '/images/prop-estate-provence.jpg',
    locationQuery: 'Provence',
    isDemo: true,
  },
  {
    slug: 'paris',
    name: 'Paris',
    country: 'France',
    subtitle: 'Left Bank Haussmannian salons & private courts',
    imageSrc: '/images/prop-apartment-paris.jpg',
    locationQuery: 'Paris',
    isDemo: true,
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    subtitle: 'Minimalist Palm beachfront architectural pavilions',
    imageSrc: '/images/prop-villa-dubai.jpg',
    locationQuery: 'Dubai',
    isDemo: true,
  },
];

export const DEMO_JOURNAL_ARTICLES: readonly JournalArticle[] = [
  {
    slug: 'architecture-of-quiet-permanence',
    title: 'The Architecture of Quiet Permanence',
    category: 'Architecture',
    excerpt:
      'Why leading residential architects across Europe and the Gulf are replacing visual excess with honed stone, proportion, and natural daylight.',
    readTimeMinutes: 5,
    publishedAt: '2026-12-01',
    authorName: 'Luxenlo Editorial Desk',
    authorRole: 'Architectural Perspectives (Demo)',
    coverImage: '/images/brand-story-atrium.jpg',
    body: [
      'Across Lake Como, Provence, and Palm Jumeirah, a notable shift has taken hold in high-craft residential design. Rather than competing for attention with ornate surfaces or theatrical facades, enduring residences increasingly rely on disciplined proportion, honest regional stone, and carefully framed light.',
      'When limestone is left honed rather than polished, and bronze is allowed to patina quietly against sea air, a residence gains permanence from day one. Generous negative space inside a salon invites calm rather than spectacle.',
      'For international buyers evaluating generational real estate, architectural clarity has also become a practical marker of long-term value: timeless geometry outlasts stylistic cycles and adapts gracefully across decades of stewardship.',
    ],
    isDemo: true,
  },
  {
    slug: 'cross-border-stewardship-2027',
    title: 'Cross-Border Residential Stewardship in 2027',
    category: 'Market Insights',
    excerpt:
      'How modern multi-tenant advisory platforms are streamlining multi-currency discovery, private viewings, and agency coordination.',
    readTimeMinutes: 4,
    publishedAt: '2026-11-22',
    authorName: 'Luxenlo Advisory Research',
    authorRole: 'Platform Insights (Demo)',
    coverImage: '/images/prop-commercial-zurich.jpg',
    body: [
      'International property acquisition rarely happens within a single jurisdiction or currency. A principal evaluating residences across London, Zurich, and the French Riviera expects coherent presentation, verified architectural documentation, and direct coordination with specialist local offices.',
      'Traditional listing portals treat every brokerage as an undifferentiated feed. By contrast, a multi-tenant platform purpose-built for boutique luxury agencies preserves each firm’s identity, private portfolio boundaries, and client confidentiality.',
      'This editorial essay illustrates the Luxenlo Journal experience ahead of live editorial publishing workflows in future phases.',
    ],
    isDemo: true,
  },
  {
    slug: 'material-honesty-calacatta-and-oak',
    title: 'Material Honesty: Travertine, Smoked Oak & Warm Bronze',
    category: 'Luxury Lifestyle',
    excerpt:
      'Inside the tactile material palette shaping contemporary private residences from Mayfair penthouses to alpine sanctuaries.',
    readTimeMinutes: 4,
    publishedAt: '2026-11-10',
    authorName: 'Luxenlo Design Atelier',
    authorRole: 'Editorial Essay (Demo)',
    coverImage: '/images/interior-kitchen-marble.jpg',
    body: [
      'Touch defines how a space is remembered long after the first impression fades. Unlacquered champagne brass, brushed European larch, and deeply veined Calacatta Viola stone invite tactile engagement at every threshold.',
      'In culinary pavilions and private suites alike, bespoke millwork increasingly conceals utilitarian appliances behind continuous timber planes, preserving the serenity of a gallery while supporting effortless hospitality.',
      'Thoughtful lighting—warm, indirect, and free of harsh glare—allows these natural materials to transition seamlessly from morning clarity to evening intimacy.',
    ],
    isDemo: true,
  },
  {
    slug: 'living-on-the-waterline-mediterranean',
    title: 'Living on the Waterline: Engineering Coastal Serenity',
    category: 'Architecture',
    excerpt:
      'Balancing open Mediterranean horizons with acoustic tranquility, marine-grade glazing, and geothermal thermal comfort.',
    readTimeMinutes: 6,
    publishedAt: '2026-10-28',
    authorName: 'Luxenlo Editorial Desk',
    authorRole: 'Architectural Perspectives (Demo)',
    coverImage: '/images/prop-waterfront-monaco.jpg',
    body: [
      'Building directly along coastal bluffs and alpine lakes demands far more than scenic orientation. Salt mist, seasonal winds, and intense solar reflection require marine-grade bronze profiles, recessed loggias, and triple-laminated acoustic glass.',
      'The finest waterfront homes appear effortless precisely because their structural engineering is invisible—cantilevered decks casting crisp shadows, still reflection pools extending the visual horizon, and mechanical systems operating in near silence.',
    ],
    isDemo: true,
  },
];

export const DEMO_TESTIMONIALS: readonly TestimonialRecord[] = [
  {
    id: 'test-1',
    quote:
      'A serene digital gallery that lets architectural photography, provenance, and floor plans speak before a single sales call is ever placed.',
    attribution: 'Illustrative Agency Principal Perspective',
    context: 'Demonstration Design Benchmark · Multi-Tenant Agency Experience',
    isDemo: true,
  },
  {
    id: 'test-2',
    quote:
      'Evaluating residences across Lake Como, London, and Zurich in one restrained, fast interface transforms how international principals shortlist homes.',
    attribution: 'Illustrative Private Buyer Perspective',
    context: 'Demonstration User Journey · Cross-Border Property Discovery',
    isDemo: true,
  },
  {
    id: 'test-3',
    quote:
      'Unifying curated listings, advisor attribution, and private viewing scheduling inside one agency workspace removes friction for boutique offices.',
    attribution: 'Illustrative Managing Partner Perspective',
    context: 'Demonstration SaaS Concept · Agency Operations Roadmap',
    isDemo: true,
  },
];

export interface PricingTier {
  id: string;
  name: string;
  eyebrow: string;
  priceMonthly: string;
  description: string;
  features: string[];
  highlighted: boolean;
  ctaLabel: string;
}

export const DEMO_PRICING_TIERS: readonly PricingTier[] = [
  {
    id: 'atelier',
    name: 'Atelier',
    eyebrow: 'Boutique Offices',
    priceMonthly: '$390 / mo (Illustrative)',
    description:
      'Designed for independent architectural brokerages curating a focused international portfolio.',
    features: [
      'Up to 5 advisor seats within one agency workspace',
      'Up to 25 active luxury listings with full galleries',
      'Branded agency & advisor public showcase pages',
      'Structured viewing request & lead inbox (Phase 06)',
    ],
    highlighted: false,
    ctaLabel: 'Inquire About Atelier',
  },
  {
    id: 'private-office',
    name: 'Private Office',
    eyebrow: 'Recommended · Multi-Market',
    priceMonthly: '$890 / mo (Illustrative)',
    description:
      'Built for established luxury real estate agencies operating across multiple cities and currencies.',
    features: [
      'Up to 25 advisor seats with role-based permissions',
      'Unlimited residential & commercial portfolio listings',
      'Priority placement in curated collections & editorial journal',
      'Real-time client messaging, CRM pipeline & analytics (Phases 06–08)',
    ],
    highlighted: true,
    ctaLabel: 'Request Private Office Brief',
  },
  {
    id: 'enterprise',
    name: 'Global Network',
    eyebrow: 'Institutional Groups',
    priceMonthly: 'Custom (Illustrative)',
    description:
      'Tailored multi-region governance for international property groups and flagship developments.',
    features: [
      'Unlimited advisors & multi-region team hierarchies',
      'Dedicated onboarding, audit trail export & SLA options',
      'AI listing studio & concierge search controls (Phase 08)',
      'Custom billing agreements via Stripe Enterprise (Phase 08)',
    ],
    highlighted: false,
    ctaLabel: 'Contact Platform Team',
  },
];

export interface FaqGroup {
  category: string;
  items: Array<{
    question: string;
    answer: string;
  }>;
}

export const DEMO_FAQ_GROUPS: readonly FaqGroup[] = [
  {
    category: 'Platform & Demonstration Scope',
    items: [
      {
        question: 'Are the properties, agencies, and advisors currently displayed live listings?',
        answer:
          'No. During Phase 02, all properties, agencies, advisors, pricing figures, and testimonials are explicitly marked demonstration records powered by a typed data layer. Live agency onboarding, authenticated portals, and real property publishing launch in subsequent backend phases.',
      },
      {
        question: 'Why does Luxenlo separate public discovery from agency SaaS workspaces?',
        answer:
          'Luxenlo is architected as a dual-purpose luxury real estate marketplace and multi-tenant SaaS platform. Buyers experience an editorial, distraction-free gallery, while agencies manage listings, advisors, viewings, and CRM inside isolated tenant workspaces.',
      },
    ],
  },
  {
    category: 'Buyers & Private Leases',
    items: [
      {
        question: 'How do property favorites and viewing inquiries work in Phase 02?',
        answer:
          'Favoriting a property saves your shortlist locally in your browser so you can compare residences across sessions. Viewing and contact forms perform client-side Zod validation and clearly indicate that live backend dispatch opens in Phase 06.',
      },
      {
        question: 'Which currencies and regions does Luxenlo support?',
        answer:
          'The demonstration catalog spans Italy, France, the United Kingdom, Monaco, Switzerland, and the UAE across EUR, GBP, CHF, and USD, with international multi-currency filtering and localization planned for Phase 03–04.',
      },
    ],
  },
  {
    category: 'Agencies & Architecture',
    items: [
      {
        question: 'How will multi-tenant security be enforced when agency workspaces launch?',
        answer:
          'All tenant-scoped API routes will resolve verified server-side sessions and agency memberships in NestJS, scoping every PostgreSQL query by tenantId rather than trusting client-supplied identifiers.',
      },
      {
        question: 'When will Stripe billing, Mapbox discovery, and Better Auth go live?',
        answer:
          'Phase 02 delivers the public luxury web experience. Better Auth, PostgreSQL multi-tenant workspaces, Mapbox spatial search, real-time Socket.IO messaging, Resend notifications, and Stripe billing follow sequentially in Phases 03 through 08.',
      },
    ],
  },
];
