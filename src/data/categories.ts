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
      "Gas turbine components, engine assemblies, bearings, fasteners and hot gas path spares.",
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
      "Air compressors, dosing pumps, progressing cavity pumps, impellers and overhaul spares.",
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
      "Control valves, ball valves, butterfly valves, solenoid valves, relief valves, positioners and actuators.",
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
      "PLCs, I/O modules, drives, power supplies, relays, monitoring systems, HMIs and networking.",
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
      "Sensors, probes, transmitters, gauges, switches, flow measurement, analysers and flame detection.",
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
      "Industrial AC/DC motors, drive units, motor protection circuit breakers and power assemblies.",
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
      "Gearboxes & gear units, bearings, couplings, shafts and mechanical transmission spares.",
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
      "Compressor filters, intake elements, gaskets, O-rings and maintenance filtration consumables.",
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
      "Fittings & adapters, bulkhead unions, tees, connectors, tubing and medium-pressure hoses.",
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
