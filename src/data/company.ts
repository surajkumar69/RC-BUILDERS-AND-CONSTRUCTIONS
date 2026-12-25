export const COMPANY_INFO = {
  name: "RC BUILDERS AND CONSTRUCTIONS",
  shortName: "RC BUILDERS & CONSTRUCTIONS",
  tagline: "Quality, Trust and Peace of Mind.",
  heroHeadline: "BUILDING YOUR DREAMS WITH QUALITY AND TRUST.",
  logoPath: "/images/rc-logo.jpg",
  founder: {
    name: "SHABAD RAJU",
    displayName: "Shabad Raju",
    designation: "Founder & Managing Director",
    qualification: "B.Tech – Civil Engineer",
    photoPath: "/images/founder-shabad-raju.jpg",
  },
  contacts: {
    primaryPhone: "91829 70033",
    primaryPhoneHref: "+919182970033",
    secondaryPhone: "99487 53878",
    secondaryPhoneHref: "+919948753878",
    whatsappNumber: "919182970033",
    email: "rcbuildersandconstructions@gmail.com",
    address:
      "H.No: 1-2-110/4, Plot No. 20, Sri Krishna Colony, Near Sri Krishna Temple, Budwel, Rajendranagar, Hyderabad – 500030.",
    shortLocation: "Budwel, Rajendranagar, Hyderabad – 500030",
    mapQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=Sri+Krishna+Colony+Near+Sri+Krishna+Temple+Budwel+Rajendranagar+Hyderabad+500030",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Sri%20Krishna%20Colony,%20Budwel,%20Rajendranagar,%20Hyderabad%20500030&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
} as const;

export interface CoreService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName:
    | "Home"
    | "Building2"
    | "DraftingCompass"
    | "Layers"
    | "Sofa"
    | "Hammer"
    | "ClipboardCheck";
}

export const CORE_SERVICES: CoreService[] = [
  {
    id: "residential-construction",
    title: "Residential Construction",
    subtitle: "Independent Homes & Luxury Villas",
    description:
      "End-to-end turnkey home building engineered for structural longevity, climate comfort, and refined architectural aesthetics.",
    iconName: "Home",
  },
  {
    id: "commercial-construction",
    title: "Commercial Construction",
    subtitle: "Offices, Retail & Mixed-Use Spaces",
    description:
      "Functional, durable, and modern commercial complexes executed with strict adherence to structural codes and project timelines.",
    iconName: "Building2",
  },
  {
    id: "building-planning-design",
    title: "Building Planning and Design",
    subtitle: "Precision Layouts & Space Optimization",
    description:
      "Thoughtfully proportioned floor plans, site layouts, and Vasthu-aligned planning tailored for natural light and ventilation.",
    iconName: "DraftingCompass",
  },
  {
    id: "architectural-services",
    title: "Architectural Services",
    subtitle: "Elevations & Structural Blueprints",
    description:
      "Contemporary exterior building elevations, detailed architectural drawings, and structural engineering designs built for safety.",
    iconName: "Layers",
  },
  {
    id: "interior-design",
    title: "Interior Design",
    subtitle: "Wood Works, False Ceilings & Living Spaces",
    description:
      "Bespoke interior design, custom interior wood works, and layered false ceiling lighting that bring warmth and elegance indoors.",
    iconName: "Sofa",
  },
  {
    id: "renovation-remodeling",
    title: "Renovation and Remodeling",
    subtitle: "Structural Upgrades & Modern Makeovers",
    description:
      "Complete structural remodeling, waterproofing remediation, core drilling, slab cutting, and modern facade transformations.",
    iconName: "Hammer",
  },
  {
    id: "construction-consultation",
    title: "Construction Consultation",
    subtitle: "Civil Engineering & Loan Advisory",
    description:
      "Dedicated guidance on land surveying, Vasthu compliance, cost planning, and housing loan documentation assistance.",
    iconName: "ClipboardCheck",
  },
];

export type SpecializedCategory =
  | "All"
  | "Planning & Design"
  | "Civil & Execution"
  | "Interiors & Finishing"
  | "Advisory & Utilities";

export interface SpecializedService {
  name: string;
  category: Exclude<SpecializedCategory, "All">;
  summary: string;
}

export const SPECIALIZED_SERVICES: SpecializedService[] = [
  {
    name: "Floor Plans",
    category: "Planning & Design",
    summary: "Efficient 2D/3D space-optimized floor plans tailored to your plot dimensions.",
  },
  {
    name: "Architectural Plans",
    category: "Planning & Design",
    summary: "Complete architectural working drawings and approval-ready municipal blueprints.",
  },
  {
    name: "Structural Designs",
    category: "Civil & Execution",
    summary: "Civil engineer-certified RCC framing, foundation, and load-bearing designs.",
  },
  {
    name: "Interior Designs",
    category: "Interiors & Finishing",
    summary: "Cohesive spatial styling, material palettes, lighting layouts, and furniture plans.",
  },
  {
    name: "Building Elevations",
    category: "Planning & Design",
    summary: "Striking modern 3D exterior front elevations with realistic material detailing.",
  },
  {
    name: "Land Surveying",
    category: "Planning & Design",
    summary: "Accurate plot boundary measurement, leveling, and topographical site marking.",
  },
  {
    name: "Layouts",
    category: "Planning & Design",
    summary: "Systematic residential and commercial plot layout planning and road zoning.",
  },
  {
    name: "Housing Loans",
    category: "Advisory & Utilities",
    summary: "End-to-end assistance with project estimates and housing loan documentation.",
  },
  {
    name: "False Ceiling Services",
    category: "Interiors & Finishing",
    summary: "Gypsum, POP, and cove-lit designer ceilings crafted with crisp alignment.",
  },
  {
    name: "Water-Proofing Services",
    category: "Civil & Execution",
    summary: "Terrace, sunken slab, bathroom, and basement waterproofing for long-term protection.",
  },
  {
    name: "Borewell Services",
    category: "Advisory & Utilities",
    summary: "Site water-point assessment and coordinated borewell drilling execution.",
  },
  {
    name: "Vasthu Consultation",
    category: "Advisory & Utilities",
    summary: "Traditional Vasthu-compliant room orientation, entrance placement, and energy harmony.",
  },
  {
    name: "Drilling & Slab Cutting Services",
    category: "Civil & Execution",
    summary: "Precision core drilling and controlled concrete slab cutting for structural modifications.",
  },
  {
    name: "Interior Wood Works",
    category: "Interiors & Finishing",
    summary: "Modular kitchens, wardrobes, TV units, and custom carpentry finishes.",
  },
];

export interface ConstructionPackage {
  id: string;
  name: string;
  pricePerSqFt: number;
  priceLabel: string;
  badge: string;
  featured?: boolean;
  summary: string;
  highlights: string[];
}

export const CONSTRUCTION_PACKAGES: ConstructionPackage[] = [
  {
    id: "budget",
    name: "Budget Package",
    pricePerSqFt: 1799,
    priceLabel: "₹1,799",
    badge: "Economical Turnkey",
    featured: false,
    summary:
      "Smart, structurally sound turnkey residential construction engineered for cost-conscious homeowners without compromising core civil quality.",
    highlights: [
      "Civil Engineer-supervised RCC structure & foundation",
      "Floor Plans & Structural Design coordination",
      "Standard quality masonry, plastering & electrical layout",
      "Essential waterproofing & clean interior/exterior painting",
      "Transparent per sq.ft billing with milestone schedule",
    ],
  },
  {
    id: "silver",
    name: "Silver Package",
    pricePerSqFt: 1999,
    priceLabel: "₹1,999",
    badge: "Most Preferred",
    featured: true,
    summary:
      "Balanced architectural elegance and upgraded building materials ideal for modern family homes and contemporary duplex residences.",
    highlights: [
      "Custom Architectural Plans & 3D Building Elevation",
      "Vasthu Consultation integrated into layout planning",
      "Enhanced structural finishes, flooring & bathroom fittings",
      "Dedicated terrace & wet-area waterproofing treatment",
      "Site supervision by B.Tech Civil Engineering leadership",
    ],
  },
  {
    id: "gold",
    name: "Gold Package",
    pricePerSqFt: 2199,
    priceLabel: "₹2,199",
    badge: "Luxury Signature",
    featured: false,
    summary:
      "Comprehensive luxury construction experience featuring superior specifications, bespoke architectural elevation, and refined interior readiness.",
    highlights: [
      "Bespoke Architectural, Structural & Elevation Suite",
      "Designer False Ceiling & Interior Design coordination",
      "Premium-grade flooring, joinery & sanitary selections",
      "Comprehensive waterproofing & structural quality audits",
      "Priority turnkey execution & housing loan documentation support",
    ],
  },
];

export interface ProjectShowcaseItem {
  id: string;
  title: string;
  category:
    | "Luxury Villas"
    | "Contemporary Homes"
    | "Apartments"
    | "Commercial"
    | "Interiors"
    | "Engineering & Planning";
  locationTag: string;
  imagePath: string;
  description: string;
  scopeTags: string[];
  portrait?: boolean;
}

export const PROJECT_SHOWCASE: ProjectShowcaseItem[] = [
  {
    id: "budwel-g2-residence",
    title: "Completed G+2 Independent Residence",
    category: "Contemporary Homes",
    locationTag: "Completed Site Photo • Hyderabad",
    imagePath: "/images/projects/rc-real-g2-residence.jpg",
    description:
      "Real-site completed G+2 independent home featuring charcoal and maroon tile border frames, vertical wooden top-balcony slats, tempered glass lower balcony, and custom geometric steel gate.",
    scopeTags: ["Completed Project", "Turnkey Build", "Elevation"],
    portrait: true,
  },
  {
    id: "g3-red-grey-residence",
    title: "G+3 Red & Grey Vertical Louver Elevation",
    category: "Contemporary Homes",
    locationTag: "Modern Residential Elevation",
    imagePath: "/images/projects/rc-g3-red-grey-elevation.jpg",
    description:
      "Multi-floor independent residence styled with bold diagonal crimson facade accents, light grey grooved cladding, vertical metal louver screen, and wooden-panel dual gate.",
    scopeTags: ["Building Elevation", "G+3 Residence", "Turnkey Build"],
    portrait: true,
  },
  {
    id: "multi-block-apartment-complex",
    title: "Multi-Block G+3 Apartment Development",
    category: "Apartments",
    locationTag: "Residential Apartment Complex",
    imagePath: "/images/projects/rc-apartment-complex.jpg",
    description:
      "Large-scale G+3 residential apartment blocks articulated with double-height portal frames in warm terracotta, ochre, white, and charcoal tones across an open community frontage.",
    scopeTags: ["Apartment Construction", "Structural Design", "Layouts"],
    portrait: true,
  },
  {
    id: "corner-peach-slate-villa",
    title: "Corner Peach & Slate Duplex Villa",
    category: "Luxury Villas",
    locationTag: "Corner Plot Villa Design",
    imagePath: "/images/projects/rc-corner-peach-slate-villa.jpg",
    description:
      "Spacious corner residential building pairing warm peach plaster, dark slate grey balcony frames, stacked stone recessed walls, stainless steel railings, and a decorative laser-cut gate.",
    scopeTags: ["Corner Plot", "Architectural Plans", "Turnkey Build"],
    portrait: true,
  },
  {
    id: "g2-beige-stone-elevation",
    title: "G+2 Textured Beige & Stone Residence",
    category: "Contemporary Homes",
    locationTag: "Independent Home Elevation",
    imagePath: "/images/projects/rc-g2-beige-stone-house.jpg",
    description:
      "Refined three-level urban residence combining textured sandstone-beige stucco, crisp white perimeter frames, stone-clad balcony piers, Ganesha wall relief, and dark horizontal slat gate.",
    scopeTags: ["Vasthu Compliant", "Building Elevation", "G+2 Build"],
    portrait: true,
  },
  {
    id: "jaali-porthole-duplex",
    title: "CNC Jaali & Wood-Clad Duplex Home",
    category: "Luxury Villas",
    locationTag: "Designer Duplex Elevation",
    imagePath: "/images/projects/rc-jaali-porthole-duplex.jpg",
    description:
      "Expressive modern duplex showcasing a dark CNC geometric jaali screen, horizontal timber cladding bands, glass balcony balustrades, and circular accent facade cutouts.",
    scopeTags: ["Custom Elevation", "Glass Balustrades", "Turnkey Build"],
    portrait: true,
  },
  {
    id: "terracotta-fin-duplex",
    title: "Compact Terracotta-Fin Duplex",
    category: "Contemporary Homes",
    locationTag: "Modern Duplex Residence",
    imagePath: "/images/projects/rc-modern-terracotta-duplex.jpg",
    description:
      "Compact G+1 home defined by a cantilevered brown porch frame, vertical backlit terracotta louver fins, textured stone pier cladding, glass railing, and slate-blue steel gate.",
    scopeTags: ["Compact Plot", "3D Elevation", "Modern Duplex"],
    portrait: true,
  },
  {
    id: "single-floor-charcoal-home",
    title: "Single-Floor Charcoal & Fluted Home",
    category: "Contemporary Homes",
    locationTag: "Independent Ground-Floor Home",
    imagePath: "/images/projects/rc-single-floor-charcoal-home.jpg",
    description:
      "Clean ground-floor residence uniting vertical fluted cream wall panels, bold charcoal geometric framing, tall timber-slat feature entry, and sheltered stone-clad sit-out veranda.",
    scopeTags: ["Single Floor", "Exterior Cladding", "Turnkey Build"],
    portrait: true,
  },
  {
    id: "blue-teak-corner-residence",
    title: "Royal Blue & Teak Corner Residence",
    category: "Luxury Villas",
    locationTag: "Multi-Level Corner Elevation",
    imagePath: "/images/projects/rc-blue-teak-corner-house.jpg",
    description:
      "Distinctive corner G+2 building framed with royal blue structural bands, warm horizontal teak cladding, white vertical fins, circular balcony porthole, and granite entry steps.",
    scopeTags: ["Corner Elevation", "G+2 Residence", "Structural Design"],
    portrait: true,
  },
  {
    id: "crimson-frame-modern-home",
    title: "Crimson Frame Contemporary Residence",
    category: "Contemporary Homes",
    locationTag: "Modern Family Residence",
    imagePath: "/images/projects/rc-crimson-frame-residence.jpg",
    description:
      "Crisp G+1 independent home highlighted by a continuous deep crimson architectural border, rough grey concrete gate portal, recessed stone balcony wall, and dual timber gates.",
    scopeTags: ["Building Elevation", "G+1 Home", "Turnkey Build"],
    portrait: true,
  },
  {
    id: "twilight-luxury-residence",
    title: "Cantilevered Twilight Residence",
    category: "Luxury Villas",
    locationTag: "Modern Villa Concept",
    imagePath: "/images/hero-architecture.jpg",
    description:
      "Multi-level modern residence featuring cantilevered concrete slabs, warm sandstone cladding, recessed perimeter LED illumination, and frameless glass balconies.",
    scopeTags: ["Architectural Plans", "Building Elevation", "Turnkey Execution"],
  },
  {
    id: "contemporary-villa-facade",
    title: "Teak & Stone Luxury Villa",
    category: "Luxury Villas",
    locationTag: "Luxury Residential Elevation",
    imagePath: "/images/projects/luxury-villa.jpg",
    description:
      "Two-storey contemporary villa combining crisp white architectural stucco with vertical timber louvers, natural stone feature columns, and shaded portico.",
    scopeTags: ["Floor Plans", "Structural Design", "Vasthu Compliant"],
  },
  {
    id: "double-height-duplex",
    title: "Double-Height Contemporary Duplex",
    category: "Contemporary Homes",
    locationTag: "Independent Duplex Design",
    imagePath: "/images/projects/contemporary-house.jpg",
    description:
      "Independent urban residence showcasing a dramatic double-height glazed staircase atrium, rooftop wooden-slat pergola terrace, and stone-clad boundary wall.",
    scopeTags: ["Building Elevation", "Water-Proofing", "Turnkey Build"],
  },
  {
    id: "corporate-commercial-plaza",
    title: "Corporate Commercial Complex",
    category: "Commercial",
    locationTag: "Commercial Architecture",
    imagePath: "/images/projects/commercial-building.jpg",
    description:
      "Mid-rise commercial office and retail structure integrating structural curtain glazing, geometric concrete framing, and deep navy & crimson facade accents.",
    scopeTags: ["Commercial Construction", "Structural Design", "Layouts"],
  },
  {
    id: "bespoke-living-interior",
    title: "Fluted Wood & Marble Living Suite",
    category: "Interiors",
    locationTag: "Interior Design & Wood Works",
    imagePath: "/images/projects/interior-luxury.jpg",
    description:
      "Warm contemporary living room finished with cove-lit gypsum false ceilings, full-height fluted wood wall paneling, and polished natural marble flooring.",
    scopeTags: ["Interior Designs", "False Ceiling", "Interior Wood Works"],
  },
  {
    id: "architectural-engineering-studio",
    title: "Precision Blueprint & Structural Planning",
    category: "Engineering & Planning",
    locationTag: "Planning & Engineering Studio",
    imagePath: "/images/projects/architectural-planning.jpg",
    description:
      "Detailed floor plans, scale architectural massing models, and structural CAD drafting created before breaking ground on every project.",
    scopeTags: ["Floor Plans", "Land Surveying", "Structural Designs"],
  },
  {
    id: "reinforced-concrete-execution",
    title: "Engineered RCC Structural Execution",
    category: "Engineering & Planning",
    locationTag: "On-Site Civil Engineering",
    imagePath: "/images/projects/construction-site.jpg",
    description:
      "Disciplined on-site execution featuring accurate steel reinforcement cages, plumb RCC columns, organized staging, and strict safety practices.",
    scopeTags: ["Structural Designs", "Drilling & Slab Cutting", "Site Supervision"],
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    index: "01",
    title: "Quality Construction",
    description:
      "Every foundation, column, slab, and finish is executed under civil engineering supervision with strict quality checks at every stage.",
  },
  {
    index: "02",
    title: "Professional Expertise",
    description:
      "Led directly by Founder & MD Shabad Raju (B.Tech – Civil Engineer), combining academic engineering rigor with practical site mastery.",
  },
  {
    index: "03",
    title: "Transparent Process",
    description:
      "Clear per-square-foot construction packages (₹1,799, ₹1,999, ₹2,199 onwards), honest documentation, and zero hidden surprises.",
  },
  {
    index: "04",
    title: "Modern Design",
    description:
      "Contemporary 3D elevations, intelligent floor plans, Vasthu alignment, and tasteful interior woodwork tailored to modern living.",
  },
  {
    index: "05",
    title: "Customer Satisfaction",
    description:
      "From land survey and housing loan guidance to final key handover, we communicate clearly and align every detail with your vision.",
  },
  {
    index: "06",
    title: "Commitment to Trust",
    description:
      "Guided by our founding promise — Quality, Trust and Peace of Mind — we build lasting relationships alongside enduring structures.",
  },
] as const;
