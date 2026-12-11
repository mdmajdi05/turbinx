import {
  formatCategoryPartsBadge,
  getCategoryProductCount,
  TOTAL_CATALOG_PRODUCTS,
} from "@/lib/catalogStats";
import type { ProductCategoryItem } from "@/types";

export const CATEGORIES_SECTION_COPY = {
  badge: "SYSTEM CATEGORIES",
  titlePrefix: "Browse by",
  titleHighlight: "System Category",
  subtitle: `Select a category across ${TOTAL_CATALOG_PRODUCTS} indexed industrial and turbine parts to filter by system type, OEM manufacturer, or part number.`,
  exploreMoreLabel: "Explore All Categories",
} as const;

const RAW_CATEGORIES: Omit<ProductCategoryItem, "partsCountLabel">[] = [
  {
    id: "turbine-parts",
    slug: "turbine-parts",
    icon: "turbine",
    title: "Turbine Parts",
    description:
      "Quote-verified gas turbine components, engine assemblies, aft thrust bearings, high-nickel fasteners, and hot gas path spares for GE, Pratt & Whitney, and Siemens frames.",
    subcategories: [
      "Gas Turbine Components",
      "Engine Assemblies",
      "Bearings",
      "Fasteners & Hardware",
      "General Parts",
    ],
    featuredBrands: ["GE", "Pratt & Whitney", "Siemens", "Rosemount", "Woodward"],
    image: "/images/division-turbine-parts.webp",
    imageAlt: "Gas turbine blades and hot gas path spare components",
    keywords: ["blades", "engine assemblies", "bearings", "fasteners", "hot gas path"],
  },
  {
    id: "compressor-parts",
    slug: "compressor-parts",
    icon: "compressor",
    title: "Compressors & Pumps",
    description:
      "Industrial air compressors, chemical dosing pumps, progressing cavity units, and overhaul kits from Atlas Copco, Milton Roy, ITT Goulds, and Allweiler.",
    subcategories: ["Air Compressors", "Pumps"],
    featuredBrands: ["Atlas Copco", "Milton Roy", "ITT Goulds", "Allweiler", "Zenith Pumps"],
    image: "/images/sourcing-turbine-rotor.webp",
    imageAlt: "Multi-stage compressor rotor and industrial pump assembly",
    keywords: ["air compressors", "pumps", "impellers", "dosing pump", "rotors"],
  },
  {
    id: "valves-actuators",
    slug: "valves-actuators",
    icon: "valve",
    title: "Valves & Actuators",
    description:
      "Precision process control valves, ball valves, relief devices, pneumatic positioners, and Woodward electro-hydraulic actuators verified by frame and pressure class.",
    subcategories: [
      "Control Valves",
      "Ball Valves",
      "Butterfly Valves",
      "Solenoid Valves",
      "Relief & Safety Valves",
      "Valve Positioners",
      "Actuators",
    ],
    featuredBrands: ["ABB", "Woodward", "Swagelok", "Metso", "Leslie Controls", "Jamesbury"],
    image: "/images/cat-valves-actuators.webp",
    imageAlt: "Industrial pneumatic actuator and flanged flow control valve",
    keywords: ["control valves", "actuators", "positioners", "solenoid", "ball valves"],
  },
  {
    id: "automation-controls",
    slug: "automation-controls",
    icon: "automation",
    title: "Automation & Controls",
    description:
      "Active and legacy PLCs, analog/RTD I/O boards, industrial UPS cards, and Bently Nevada monitoring modules for GE Fanuc, ABB Symphony Plus, and Allen-Bradley.",
    subcategories: [
      "PLCs & Controllers",
      "I/O Modules & Boards",
      "Drives",
      "Power Supplies",
      "Relays & Protection",
      "Monitoring Systems",
      "HMI & Terminals",
      "Networking",
      "General Parts",
    ],
    featuredBrands: ["ABB", "Allen-Bradley", "Honeywell", "AMETEK", "Gutor", "GE Fanuc"],
    image: "/images/cat-automation-controls.webp",
    imageAlt: "Industrial PLC control cabinet and rack modules",
    keywords: ["PLC", "I/O modules", "drives", "HMI", "relays", "controllers"],
  },
  {
    id: "instrumentation",
    slug: "instrumentation",
    icon: "instrumentation",
    title: "Instrumentation",
    description:
      "High-accuracy speed probes, proximity sensors, conductivity analysers, pressure switches, and UV/IR flame scanners matched to plant calibration specs.",
    subcategories: [
      "Sensors & Probes",
      "Transmitters",
      "Gauges & Switches",
      "Flow Measurement",
      "Analysers & Detectors",
      "Flame Detection",
      "Monitoring Systems",
      "General Parts",
    ],
    featuredBrands: ["ABB", "Pratt & Whitney", "Allen-Bradley", "Dynalco"],
    image: "/images/cat-instrumentation.webp",
    imageAlt: "Industrial precision pressure gauges and monitoring sensors",
    keywords: ["sensors", "probes", "transmitters", "gauges", "flame detection"],
  },
  {
    id: "electrical-motors",
    slug: "electrical-motors",
    icon: "motor",
    title: "Electrical & Motors",
    description:
      "Severe-duty AC/DC industrial motors, ABB drive modules, motor protection circuit breakers, and panel power hardware quoted by frame and voltage rating.",
    subcategories: ["Motors"],
    featuredBrands: ["ABB", "Baldor", "Chint", "GE", "Siemens"],
    image: "/images/division-aircraft-mro.webp",
    imageAlt: "Industrial electrical motor and rotating equipment assemblies",
    keywords: ["motors", "breakers", "drive unit", "power supplies"],
  },
  {
    id: "mechanical-transmission-bearings",
    slug: "mechanical-transmission-bearings",
    icon: "mechanical",
    title: "Mechanical Power Transmission",
    description:
      "Heavy-duty Flender accessory gearboxes, precision roller bearings, couplings, and AI-Tek shaft locknuts inspected for clearance and lubrication fitment.",
    subcategories: ["Gearboxes & Gear Units", "Bearings", "Couplings", "Shafts", "General Parts"],
    featuredBrands: ["Flender", "AI-Tek", "GE", "Woodward"],
    image: "/images/cat-mechanical-transmission.webp",
    imageAlt: "Precision tapered roller bearing and rotating mechanical transmission assembly",
    keywords: ["gearboxes", "bearings", "couplings", "shafts", "locknut"],
  },
  {
    id: "seals-filters",
    slug: "seals-filters",
    icon: "filter",
    title: "Seals, Filters & Consumables",
    description:
      "Genuine AAF and Atlas Copco turbine air intake elements, compressor oil filters, gaskets, and elastomer seals staged for scheduled plant overhauls.",
    subcategories: ["Filters & Elements"],
    featuredBrands: ["AAF", "Atlas Copco", "GE", "Flender"],
    image: "/images/cat-seals-filters.webp",
    imageAlt: "Industrial elastomer O-rings, gaskets, and filtration components",
    keywords: ["filters", "elements", "seals", "O-rings", "gaskets"],
  },
  {
    id: "piping-fittings",
    slug: "piping-fittings",
    icon: "piping",
    title: "Piping & Fittings",
    description:
      "316 stainless steel Swagelok tube-to-pipe adapters, Panametrics bulkhead unions, tees, and Aerodyne medium-pressure fluid hoses for instrumentation lines.",
    subcategories: ["Fittings & Adapters", "Tees & Connectors", "Tubing", "General Parts"],
    featuredBrands: ["Swagelok", "Panametrics", "Aerodyne Controls", "GE"],
    image: "/images/cat-piping-fittings.webp",
    imageAlt: "Precision stainless steel instrumentation tube fitting and ferrule assembly",
    keywords: ["fittings", "adapters", "unions", "tees", "tubing", "hose"],
  },
];

export const PRODUCT_CATEGORIES: ProductCategoryItem[] = RAW_CATEGORIES.map(
  (category) => ({
    ...category,
    partsCountLabel: formatCategoryPartsBadge(
      getCategoryProductCount(category.slug),
    ),
  }),
);
