export type VariantCategory = 'high-color' | 'high-heat' | 'balanced' | 'specialty';

export interface ChiliVariant {
  id: string;
  name: string;
  botanicalGrade: string;
  category: VariantCategory;
  categoryLabel: string;
  origin: string;
  hsCode: string;
  astaRange: string;
  astaNumeric: number;
  shuRange: string;
  shuNumeric: number;
  moistureMaxPct: number;
  totalAshMaxPct: number;
  acidInsolubleAshMaxPct: number;
  aflatoxinMaxPpb: string;
  meshOptions: string[];
  defaultMesh: string;
  fobUsdPerKgMin: number;
  fobUsdPerKgMax: number;
  shelfLifeMonths: number;
  summary: string;
  industrialApplications: string[];
  colorHex: string;
  imagePath?: string;
  imageAlt?: string;
}

export interface PackagingOption {
  id: string;
  label: string;
  unitWeightKg: number;
  material: string;
  uaeUseCase: string;
}

export interface IndiaSourcingState {
  id: string;
  stateName: string;
  hubCity: string;
  role: 'Processing & Port' | 'Primary Crop Belt' | 'Specialty Origin' | 'Maritime Gateway';
  mapX: number;
  mapY: number;
  blinkDelaySec: number;
  gradesSourced: string[];
  harvestSeason: string;
  nearestPort: string;
  transitToUae: string;
  summary: string;
}

export interface CertificationItem {
  id: string;
  code: string;
  title: string;
  authority: string;
  scope: string;
  uaeRelevance: string;
  monogram: string;
}

export type Incoterm = 'CIF' | 'FOB' | 'CNF';

export const HERO_IMAGE = {
  path: '/src/assets/images/hero_chili_export_1797235448294.jpg',
  alt: 'Export-grade Indian red chili powder mounds and whole dried chilies with stainless steel grading scoops on dark slate stone',
};

export const CHILI_VARIANTS: ChiliVariant[] = [
  {
    id: 'kashmiri',
    name: 'Kashmiri Chili Powder',
    botanicalGrade: 'Capsicum annuum · Sweet Crimson Grade',
    category: 'high-color',
    categoryLabel: 'High Color',
    origin: 'Kashmir & Unjha Processing Belt',
    hsCode: '0904.22.11',
    astaRange: '120–150 ASTA',
    astaNumeric: 135,
    shuRange: '1,000–2,000 SHU',
    shuNumeric: 1500,
    moistureMaxPct: 10.0,
    totalAshMaxPct: 7.5,
    acidInsolubleAshMaxPct: 1.0,
    aflatoxinMaxPpb: 'B1 < 5 ppb · Total < 10 ppb',
    meshOptions: ['40 Mesh', '60 Mesh', '80 Mesh'],
    defaultMesh: '60 Mesh',
    fobUsdPerKgMin: 4.1,
    fobUsdPerKgMax: 4.65,
    shelfLifeMonths: 18,
    summary:
      'Prized across UAE hotel kitchens and retail spice brands for vivid natural ruby color with mild, fruit-forward warmth and zero synthetic colorants.',
    industrialApplications: [
      'UAE 5-star hotel tandoori, tikka & grill marinades',
      'Hypermarket bilingual EN/AR retail spice pouches',
      'Clean-label sauces and natural red food pigmentation',
    ],
    colorHex: '#A61B1B',
    imagePath: '/src/assets/images/variant_kashmiri_chili_1797235448851.jpg',
    imageAlt: 'Vibrant ruby-crimson Kashmiri chili powder in a matte charcoal dish beside wrinkled dried Kashmiri chilies',
  },
  {
    id: 'guntur-s4',
    name: 'Guntur Sannam (S4) Powder',
    botanicalGrade: 'Capsicum annuum · Sannam S4 Export Standard',
    category: 'high-heat',
    categoryLabel: 'High Heat',
    origin: 'Guntur, Andhra Pradesh',
    hsCode: '0904.22.11',
    astaRange: '35–45 ASTA',
    astaNumeric: 40,
    shuRange: '35,000–45,000 SHU',
    shuNumeric: 40000,
    moistureMaxPct: 10.5,
    totalAshMaxPct: 8.0,
    acidInsolubleAshMaxPct: 1.2,
    aflatoxinMaxPpb: 'B1 < 5 ppb · Total < 10 ppb',
    meshOptions: ['40 Mesh', '60 Mesh', '80 Mesh'],
    defaultMesh: '60 Mesh',
    fobUsdPerKgMin: 2.45,
    fobUsdPerKgMax: 2.85,
    shelfLifeMonths: 18,
    summary:
      'The highest-volume chili grade traded across Al Aweer and Deira wholesale markets. Consistent pungency and bright scarlet body for catering and food plants.',
    industrialApplications: [
      'Dubai & Sharjah wholesale foodstuff redistribution',
      'GCC masala blenders, curry houses, and central kitchens',
      'High-volume HORECA catering and frozen meal lines',
    ],
    colorHex: '#C6281C',
    imagePath: '/src/assets/images/variant_guntur_chili_1797235450073.jpg',
    imageAlt: 'Bright scarlet Guntur S4 chili powder heaped on pale limestone with sun-dried Guntur pods and steel tasting spoon',
  },
  {
    id: 'teja-s17',
    name: 'Teja (S17) Chili Powder',
    botanicalGrade: 'Capsicum annuum · S17 High-Capsaicin Grade',
    category: 'high-heat',
    categoryLabel: 'High Heat',
    origin: 'Khammam & Guntur, Telangana / AP',
    hsCode: '0904.22.11',
    astaRange: '40–55 ASTA',
    astaNumeric: 48,
    shuRange: '75,000–100,000 SHU',
    shuNumeric: 87500,
    moistureMaxPct: 10.0,
    totalAshMaxPct: 8.0,
    acidInsolubleAshMaxPct: 1.2,
    aflatoxinMaxPpb: 'B1 < 5 ppb · Total < 10 ppb',
    meshOptions: ['40 Mesh', '60 Mesh', '80 Mesh'],
    defaultMesh: '60 Mesh',
    fobUsdPerKgMin: 2.95,
    fobUsdPerKgMax: 3.45,
    shelfLifeMonths: 18,
    summary:
      'Sharp, high-capsaicin heat engineered for economical pungency. Widely imported into Jebel Ali Free Zone for GCC hot-sauce, snack, and re-export blending.',
    industrialApplications: [
      'JAFZA & DIP food manufacturing and hot-sauce lines',
      'Spicy Arabic & South Asian snack seasonings',
      'Re-export blending to Saudi Arabia, Oman, and East Africa',
    ],
    colorHex: '#B83214',
    imagePath: '/src/assets/images/variant_teja_chili_1797235449539.jpg',
    imageAlt: 'Intense crimson-orange Teja S17 hot chili powder in a porcelain lab bowl alongside slender dried Teja chilies',
  },
  {
    id: 'byadgi',
    name: 'Byadgi Chili Powder',
    botanicalGrade: 'Capsicum annuum · Kaddi & Dabbi GI Lineage',
    category: 'high-color',
    categoryLabel: 'High Color',
    origin: 'Haveri & Byadgi, Karnataka',
    hsCode: '0904.22.11',
    astaRange: '100–130 ASTA',
    astaNumeric: 115,
    shuRange: '8,000–15,000 SHU',
    shuNumeric: 11500,
    moistureMaxPct: 10.0,
    totalAshMaxPct: 7.5,
    acidInsolubleAshMaxPct: 1.0,
    aflatoxinMaxPpb: 'B1 < 5 ppb · Total < 10 ppb',
    meshOptions: ['40 Mesh', '60 Mesh', '80 Mesh'],
    defaultMesh: '60 Mesh',
    fobUsdPerKgMin: 3.65,
    fobUsdPerKgMax: 4.2,
    shelfLifeMonths: 18,
    summary:
      'Deep velvety burgundy tone with smoky-sweet aroma and high natural oleoresin. Favored by Gulf shawarma, mandi, and premium Halal meat processors.',
    industrialApplications: [
      'Halal poultry, kebab, and shawarma spice rubs',
      'Natural red color extraction without harsh heat',
      'Artisanal condiments and GCC gourmet retail packs',
    ],
    colorHex: '#7D121D',
    imagePath: '/src/assets/images/variant_byadgi_chili_1797235451744.jpg',
    imageAlt: 'Deep burgundy Byadgi chili powder in a dark stoneware bowl beside deeply wrinkled dark red dried Byadgi pods',
  },
  {
    id: 'reshampatti',
    name: 'Reshampatti Chili Powder',
    botanicalGrade: 'Capsicum annuum · Gondal Aromatic Blend',
    category: 'balanced',
    categoryLabel: 'Balanced Blend',
    origin: 'Gondal & Unjha, Gujarat',
    hsCode: '0904.22.11',
    astaRange: '65–85 ASTA',
    astaNumeric: 75,
    shuRange: '20,000–30,000 SHU',
    shuNumeric: 25000,
    moistureMaxPct: 10.0,
    totalAshMaxPct: 7.8,
    acidInsolubleAshMaxPct: 1.1,
    aflatoxinMaxPpb: 'B1 < 5 ppb · Total < 10 ppb',
    meshOptions: ['40 Mesh', '60 Mesh', '80 Mesh'],
    defaultMesh: '60 Mesh',
    fobUsdPerKgMin: 3.1,
    fobUsdPerKgMax: 3.55,
    shelfLifeMonths: 18,
    summary:
      'Balanced warmth and rich vermilion hue from sun-cured Gujarat pods. Milled just hours from Mundra Port for ultra-fresh 4-day dispatch into Dubai.',
    industrialApplications: [
      'UAE supermarket private-label jars and stand-up pouches',
      'Pickles, chutneys, and ethnic grocery distribution',
      'All-purpose household and restaurant kitchen blends',
    ],
    colorHex: '#C2351A',
    imagePath: '/src/assets/images/variant_reshampatti_chili_1797235451496.jpg',
    imageAlt: 'Warm vermilion-red Reshampatti chili powder in a stoneware bowl with plump dried Gujarat chilies and stainless scoop',
  },
  {
    id: 'crushed-custom-mesh',
    name: 'Stemless Flakes & Custom Mesh',
    botanicalGrade: 'Capsicum annuum · Precision Sieved 8–80 Mesh',
    category: 'specialty',
    categoryLabel: 'Specialty',
    origin: 'Guntur & Unjha Cold-Milling Unit',
    hsCode: '0904.22.19',
    astaRange: '40–60 ASTA',
    astaNumeric: 50,
    shuRange: '30,000–55,000 SHU',
    shuNumeric: 42500,
    moistureMaxPct: 9.5,
    totalAshMaxPct: 7.5,
    acidInsolubleAshMaxPct: 1.0,
    aflatoxinMaxPpb: 'B1 < 5 ppb · Total < 10 ppb',
    meshOptions: ['8–12 Mesh Flakes', '20 Mesh Coarse', '40 Mesh Standard', '80 Mesh Fine'],
    defaultMesh: '8–12 Mesh Flakes',
    fobUsdPerKgMin: 2.75,
    fobUsdPerKgMax: 3.25,
    shelfLifeMonths: 18,
    summary:
      'Optical-sorted stemless crushed chili flakes and custom particle-size milling calibrated to UAE QSR chains, pizza outlets, and industrial spice factories.',
    industrialApplications: [
      'UAE QSR pizza chains, cloud kitchens, and table shakers',
      'Chili oils, harissa pastes, and coarse grill rubs',
      'Bespoke industrial sieve profiles (8 to 80 mesh)',
    ],
    colorHex: '#9F1D1D',
  },
];

export const PACKAGING_OPTIONS: PackagingOption[] = [
  {
    id: '25kg-kraft',
    label: '25 kg Multi-wall Kraft / PP Bag',
    unitWeightKg: 25,
    material: '3-ply moisture-locked Kraft paper with food-grade LDPE inner liner',
    uaeUseCase: 'Standard format for Dubai Industrial City & JAFZA spice manufacturers',
  },
  {
    id: '50kg-pp',
    label: '50 kg HDPE / Jute Liner Bag',
    unitWeightKg: 50,
    material: 'Heavy-duty woven PP bag with sealed moisture barrier & EN/AR stencil',
    uaeUseCase: 'Preferred bulk format for Al Aweer & Deira wholesale distributors',
  },
  {
    id: '10kg-carton',
    label: '10 kg HORECA Master Carton (10 × 1 kg)',
    unitWeightKg: 10,
    material: '5-ply export carton containing ten 1 kg nitrogen-flushed pouches',
    uaeUseCase: 'Tailored for UAE 5-star hotels, catering kitchens, and cloud kitchens',
  },
  {
    id: 'private-label',
    label: 'EN / AR Retail Private Label (100g–500g)',
    unitWeightKg: 12,
    material: 'Custom-printed English & Arabic barrier pouches compliant with ESMA labeling',
    uaeUseCase: 'Ready for UAE hypermarkets, cooperatives, and GCC retail chains',
  },
];

export const HERO_TRADE_METRICS = [
  {
    value: '4–6 Days',
    label: 'Direct sea transit from Mundra to Jebel Ali Port, Dubai',
  },
  {
    value: '9 Indian States',
    label: 'Direct farm-mandi procurement network across India',
  },
  {
    value: '35–150 ASTA',
    label: 'SGS-certified color range across 6 export chili grades',
  },
  {
    value: '100% FIRS Ready',
    label: 'Halal, ESMA & Dubai Municipality compliant lot paperwork',
  },
];

export const INDIA_SOURCING_STATES: IndiaSourcingState[] = [
  {
    id: 'gujarat',
    stateName: 'Gujarat',
    hubCity: 'Unjha & Gondal · Mundra Port',
    role: 'Processing & Port',
    mapX: 116,
    mapY: 274,
    blinkDelaySec: 0,
    gradesSourced: ['Reshampatti Powder', 'Kashmiri Cold-Milling', 'Custom 40–80 Mesh'],
    harvestSeason: 'Feb – May (Year-round cold storage)',
    nearestPort: 'Mundra Port (190 km)',
    transitToUae: '4 Days to Jebel Ali, Dubai',
    summary:
      'Headquarters for our cold-grinding facility, steam sterilization line, and rapid Mundra Port container stuffing directly into Dubai and Abu Dhabi.',
  },
  {
    id: 'andhra-pradesh',
    stateName: 'Andhra Pradesh',
    hubCity: 'Guntur Chili Yard',
    role: 'Primary Crop Belt',
    mapX: 242,
    mapY: 382,
    blinkDelaySec: 0.35,
    gradesSourced: ['Guntur Sannam (S4)', '334 Export Grade', 'Stemless Crushed Flakes'],
    harvestSeason: 'Jan – Apr',
    nearestPort: 'Krishnapatnam / Nhava Sheva',
    transitToUae: '6–8 Days to Jebel Ali',
    summary:
      'Direct buyer desk inside Asia’s largest red chili market yard. We procure sun-dried S4 lots at peak auction quality and test moisture prior to dispatch.',
  },
  {
    id: 'telangana',
    stateName: 'Telangana',
    hubCity: 'Khammam & Warangal',
    role: 'Primary Crop Belt',
    mapX: 222,
    mapY: 342,
    blinkDelaySec: 0.7,
    gradesSourced: ['Teja (S17) High Heat', 'Oleoresin Capsaicin Lots'],
    harvestSeason: 'Jan – Apr',
    nearestPort: 'Nhava Sheva (JNPT)',
    transitToUae: '5–7 Days to Jebel Ali',
    summary:
      'India’s premier belt for sharp 75,000–100,000 SHU Teja chilies, widely demanded by UAE spice packers and GCC hot-sauce processors.',
  },
  {
    id: 'karnataka',
    stateName: 'Karnataka',
    hubCity: 'Byadgi & Haveri',
    role: 'Specialty Origin',
    mapX: 168,
    mapY: 406,
    blinkDelaySec: 1.05,
    gradesSourced: ['Byadgi Kaddi & Dabbi (100–130 ASTA)', 'Low-Heat Oleoresin Grades'],
    harvestSeason: 'Dec – Mar',
    nearestPort: 'Nhava Sheva / Mangalore',
    transitToUae: '5–6 Days to Jebel Ali',
    summary:
      'Authentic Geographical Indication (GI) Byadgi pods with deeply wrinkled skin and rich burgundy pigment prized by UAE grill and Halal meat blenders.',
  },
  {
    id: 'maharashtra',
    stateName: 'Maharashtra',
    hubCity: 'Nandurbar & Nhava Sheva (JNPT)',
    role: 'Maritime Gateway',
    mapX: 158,
    mapY: 332,
    blinkDelaySec: 0.5,
    gradesSourced: ['Regional Blended Powders', 'FCL & LCL Consolidation'],
    harvestSeason: 'Year-round weekly sailings',
    nearestPort: 'Nhava Sheva / JNPT',
    transitToUae: '4–5 Days to Jebel Ali & Khalifa Port',
    summary:
      'Primary western maritime gateway handling consolidated LCL pallets and 20ft/40ft FCL containers with weekly direct vessels to UAE ports.',
  },
  {
    id: 'madhya-pradesh',
    stateName: 'Madhya Pradesh',
    hubCity: 'Bedia (Nimad Chili Mandi)',
    role: 'Primary Crop Belt',
    mapX: 196,
    mapY: 266,
    blinkDelaySec: 0.9,
    gradesSourced: ['Nimad Red Chili Powder', 'Balanced Culinary Grades'],
    harvestSeason: 'Nov – Feb',
    nearestPort: 'Mundra / Nhava Sheva',
    transitToUae: '5–6 Days to Jebel Ali',
    summary:
      'Early-season crop belt supplying fresh autumn harvest chilies that bridge supply continuity for year-round UAE hypermarket and catering contracts.',
  },
  {
    id: 'rajasthan',
    stateName: 'Rajasthan',
    hubCity: 'Jodhpur & Mathania',
    role: 'Specialty Origin',
    mapX: 142,
    mapY: 212,
    blinkDelaySec: 1.25,
    gradesSourced: ['Mathania Natural-Color Chili', 'Sun-Cured Desert Pods'],
    harvestSeason: 'Nov – Feb',
    nearestPort: 'Mundra Port',
    transitToUae: '4–5 Days to Jebel Ali',
    summary:
      'Low-humidity desert curing naturally keeps moisture under 9%, producing clean, vivid red powder tailored for gourmet hospitality blends.',
  },
  {
    id: 'jammu-kashmir',
    stateName: 'Jammu & Kashmir',
    hubCity: 'Srinagar & Northern Procurement',
    role: 'Specialty Origin',
    mapX: 170,
    mapY: 88,
    blinkDelaySec: 1.5,
    gradesSourced: ['Kashmiri Sweet Crimson (120–150 ASTA)', 'Mild Aromatic Flakes'],
    harvestSeason: 'Oct – Dec',
    nearestPort: 'Mundra / Delhi Air Cargo to DXB',
    transitToUae: '24–48h Air to DXB · 5 Days Sea',
    summary:
      'Source of signature low-pungency, high-color Kashmiri crimson profiles for premium UAE fine dining and clean-label retail packs.',
  },
  {
    id: 'tamil-nadu',
    stateName: 'Tamil Nadu',
    hubCity: 'Virudhunagar & Ramanathapuram',
    role: 'Specialty Origin',
    mapX: 204,
    mapY: 472,
    blinkDelaySec: 1.75,
    gradesSourced: ['Ramnad Mundu & Southern Chili', 'Coarse Crushed Flakes'],
    harvestSeason: 'Feb – May',
    nearestPort: 'Tuticorin / Cochin',
    transitToUae: '6–7 Days to Jebel Ali',
    summary:
      'Southern India sourcing hub providing rounded, thick-skinned pods ideal for traditional South Indian and Emirati spice blends.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'spices-board',
    code: 'CRES · Spices Board of India',
    title: 'Spices Board Registered Exporter',
    authority: 'Ministry of Commerce & Industry, Govt. of India',
    scope: 'Authorized bulk & consumer-pack exporter of ground Capsicum annuum under HS 0904.22.',
    uaeRelevance: 'Issues mandatory Health & Phytosanitary export clearance accepted by UAE customs.',
    monogram: 'SBI',
  },
  {
    id: 'halal-gso',
    code: 'Halal · GSO 2055-1 Aligned',
    title: 'Halal Food Processing Certification',
    authority: 'Accredited Indian Halal Certification Body (UAE ESMA Recognized)',
    scope: '100% pure plant-origin spice grinding with audited non-contamination & clean-line protocols.',
    uaeRelevance: 'Directly satisfies UAE ESMA, Dubai Municipality, and GCC hypermarket vendor onboarding.',
    monogram: 'HLL',
  },
  {
    id: 'iso-22000',
    code: 'ISO 22000:2018 & HACCP',
    title: 'Food Safety Management System',
    authority: 'International Accredited Registrar',
    scope: 'End-to-end hazard control across optical sorting, metal detection, cold-milling, and packing.',
    uaeRelevance: 'Meets strict audit standards of Dubai 5-star hotel groups, airlines, and JAFZA processors.',
    monogram: 'ISO',
  },
  {
    id: 'fssai',
    code: 'FSSAI Central Export License',
    title: 'Indian Food Safety Export Compliance',
    authority: 'Food Safety & Standards Authority of India',
    scope: 'Licensed processing plant subject to scheduled hygiene, moisture, and trace-metal inspections.',
    uaeRelevance: 'Guarantees legal manufacturing traceability required for UAE Food Import Re-export System.',
    monogram: 'FSS',
  },
  {
    id: 'dubai-municipality',
    code: 'Dubai Municipality · FIRS / Montaji Ready',
    title: 'UAE Port & Bilingual Labeling Compliance',
    authority: 'SGS / NABL Accredited Pre-Shipment Lab + Export Desk',
    scope: 'Every lot ships with Aflatoxin (<10 ppb), Sudan I–IV Absent, and Microbiological COA plus EN/AR bag specs.',
    uaeRelevance: 'Eliminates port detention at Jebel Ali, Khalifa Port, and Dubai Food Safety inspections.',
    monogram: 'UAE',
  },
  {
    id: 'apeda-iec',
    code: 'APEDA & DGFT IEC Registered',
    title: 'Verified Direct Merchant & Processor',
    authority: 'Directorate General of Foreign Trade, India',
    scope: 'Direct export billing, Chamber of Commerce Certificate of Origin (COO), and CEPA tariff documentation.',
    uaeRelevance: 'Supports India–UAE CEPA preferential customs benefits and rapid LC / TT banking.',
    monogram: 'IEC',
  },
];

export const UAE_DELIVERY_ADVANTAGES = [
  {
    index: '01.',
    title: 'India–UAE CEPA & Direct Jebel Ali Sailings',
    description:
      'Weekly direct feeder and mainline vessels from Mundra and Nhava Sheva reach Jebel Ali Port in 4–6 days, supported by Chamber of Commerce Certificate of Origin documentation.',
    metric: '4–6 Days Sea Transit',
    span: 'lg:col-span-7',
  },
  {
    index: '02.',
    title: 'Dubai Municipality (FIRS) Zero-Detention Paperwork',
    description:
      'Complete pre-shipment dossier: NABL/SGS Aflatoxin & Sudan-free COA, Phytosanitary Certificate, Halal Certificate, Fumigation record, and production/expiry lot stamping.',
    metric: '100% Pre-Cleared Docs',
    span: 'lg:col-span-5',
  },
  {
    index: '03.',
    title: 'Arabic & English Bilingual Packaging',
    description:
      'Both 25kg/50kg wholesale bags and 100g–1kg retail pouches can be printed with ESMA-compliant English & Arabic nutritional, origin, and batch codes before leaving India.',
    metric: 'EN / AR Ready Prints',
    span: 'lg:col-span-5',
  },
  {
    index: '04.',
    title: 'Cold-Milled & Steam-Sterilized for Gulf Humidity',
    description:
      'Chilled grinding under 18°C paired with triple-ply moisture-barrier liners and container desiccant poles keeps chili powder free-flowing even through peak UAE summer discharge.',
    metric: '< 10% Moisture Lock',
    span: 'lg:col-span-7',
  },
];

export const UAE_TRADE_HUBS = [
  { region: 'Dubai · Jebel Ali & Al Aweer', ports: 'Jebel Ali Port (AEJEA) · DXB Air', share: '4–5 day direct sailing' },
  { region: 'Abu Dhabi · Khalifa Port & KIZAD', ports: 'Khalifa Port (AEKHL) · AUH', share: 'Weekly container feeder' },
  { region: 'Sharjah & Northern Emirates', ports: 'Port Khalid · Hamriyah Free Zone', share: 'LCL & FCL wholesale' },
  { region: 'GCC Re-Export Corridors', ports: 'Dammam · Doha · Sohar · Kuwait', share: 'JAFZA bonded supply' },
];

export const BUYER_TESTIMONIALS = [
  {
    quote:
      'Their Dubai Municipality paperwork and SGS Sudan-free reports cleared Jebel Ali customs four days faster than our previous supplier. We scaled from 2 MT LCL trials of Guntur S4 to quarterly 40ft containers for our Al Aweer wholesale network.',
    name: 'Tariq Al-Mansoor',
    role: 'Managing Director',
    organization: 'Al-Bahr Foodstuff Trading LLC, Dubai, UAE',
  },
  {
    quote:
      'Across 11 consecutive shipments of Kashmiri and Byadgi chili powder for our Abu Dhabi catering and retail brands, ASTA color held steady within ±4 points and the English-Arabic pouches arrived shelf-ready.',
    name: 'Rashid Al-Qasimi',
    role: 'Head of Spice Procurement',
    organization: 'Emirates Culinary & Hospitality Supplies, Abu Dhabi, UAE',
  },
];
