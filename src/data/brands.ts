import type { StaticImageData } from "next/image";
import aafLogo from "../../public/images/brands/aaf.webp";
import abbLogo from "../../public/images/brands/abb.webp";
import aerodyneControlsLogo from "../../public/images/brands/aerodyne-controls.webp";
import aiTekLogo from "../../public/images/brands/ai-tek.webp";
import airpaxLogo from "../../public/images/brands/airpax.webp";
import allenBradleyLogo from "../../public/images/brands/allen-bradley.webp";
import allweilerLogo from "../../public/images/brands/allweiler.webp";
import ametekLogo from "../../public/images/brands/ametek.webp";
import atlasCopcoLogo from "../../public/images/brands/atlas-copco.webp";
import baldorLogo from "../../public/images/brands/baldor.webp";
import bentlyNevadaLogo from "../../public/images/brands/bently-nevada.webp";
import chintLogo from "../../public/images/brands/chint.webp";
import dynalcoLogo from "../../public/images/brands/dynalco.webp";
import fanucLogo from "../../public/images/brands/fanuc.webp";
import flenderLogo from "../../public/images/brands/flender.webp";
import geFanucLogo from "../../public/images/brands/ge-fanuc.webp";
import geLogo from "../../public/images/brands/ge.webp";
import gutorLogo from "../../public/images/brands/gutor.webp";
import honeywellLogo from "../../public/images/brands/honeywell.webp";
import ittGouldsLogo from "../../public/images/brands/itt-goulds.webp";
import jamesburyLogo from "../../public/images/brands/jamesbury.webp";
import leslieControlsLogo from "../../public/images/brands/leslie-controls.webp";
import metsoLogo from "../../public/images/brands/metso.webp";
import miltonRoyLogo from "../../public/images/brands/milton-roy.webp";
import panametricsLogo from "../../public/images/brands/panametrics.webp";
import prattWhitneyLogo from "../../public/images/brands/pratt-whitney.webp";
import qualitrolLogo from "../../public/images/brands/qualitrol.webp";
import rosemountLogo from "../../public/images/brands/rosemount.webp";
import siemensLogo from "../../public/images/brands/siemens.webp";
import swagelokLogo from "../../public/images/brands/swagelok.webp";
import vicorLogo from "../../public/images/brands/vicor.webp";
import woodwardLogo from "../../public/images/brands/woodward.webp";
import zenithPumpsLogo from "../../public/images/brands/zenith-pumps.webp";
import {
  formatListedParts,
  formatPartsCount,
  getOemProductCount,
} from "@/lib/catalogStats";
import { toSlug } from "@/lib/slugs";
import type { BrandDirectoryGroup, FeaturedBrandCard } from "@/types";

export const BRANDS_SECTION_COPY = {
  badge: "SUPPORTED OEMS & BRANDS",
  titlePrefix: "Trusted",
  titleHighlight: "Industrial Brands",
  subtitle:
    "33 OEM and industrial manufacturers spanning gas turbines, rotating equipment, automation controls, instrumentation, electrical motors, and flow control.",
  exploreMoreLabel: "Explore More Brands",
} as const;

const RAW_BRAND_CARDS: Omit<FeaturedBrandCard, "partsCountLabel">[] = [
  {
    id: "abb",
    name: "ABB",
    categoryLabel: "Automation & Controls",
    specialty: "Controllers, Valves & Motors",
    description:
      "Symphony Plus S+ controllers, valve positioners, flame scanners, drive units, and protection circuit breakers.",
    verifiedMpns: ["3BSE031151R1", "BRC410", "M2CA355LA"],
    categoriesCount: 4,
    logo: abbLogo,
    logoAlt: "ABB logo",
  },
  {
    id: "ge",
    name: "GE",
    categoryLabel: "Turbines & Power Generation",
    specialty: "Gas Turbines & Plant Hardware",
    description:
      "Gas turbine components, engine assemblies, aft thrust bearings, ignition leads, and precision turbine fasteners.",
    verifiedMpns: ["G61B06", "LM2500", "114A7073P006"],
    categoriesCount: 1,
    logo: geLogo,
    logoAlt: "GE logo",
  },
  {
    id: "atlas-copco",
    name: "Atlas Copco",
    categoryLabel: "Rotating Equipment",
    specialty: "Air Compressors & Filters",
    description:
      "Industrial air compressor assemblies, SCF-6 units, compressor spares, and genuine filter elements.",
    verifiedMpns: ["1616543900", "1901000056", "1621574300"],
    categoriesCount: 2,
    logo: atlasCopcoLogo,
    logoAlt: "Atlas Copco logo",
  },
  {
    id: "flender",
    name: "Flender",
    categoryLabel: "Rotating Equipment",
    specialty: "Gearboxes, Bearings & Couplings",
    description:
      "Accessory gearboxes, high-load industrial bearings, couplings, and mechanical power transmission spares.",
    verifiedMpns: ["AA51DA", "75A098-3", "4587523-040"],
    categoriesCount: 1,
    logo: flenderLogo,
    logoAlt: "Flender logo",
  },
  {
    id: "allen-bradley",
    name: "Allen-Bradley",
    categoryLabel: "Automation & Controls",
    specialty: "SLC / CompactLogix & Probes",
    description:
      "SLC 500 and CompactLogix analogue I/O modules, industrial proximity sensors, and control hardware.",
    verifiedMpns: ["1746-FI04V", "1769-IF8", "871C-DH10M30-A2"],
    categoriesCount: 2,
    logo: allenBradleyLogo,
    logoAlt: "Allen-Bradley logo",
  },
  {
    id: "swagelok",
    name: "Swagelok",
    categoryLabel: "Valves & Flow Control",
    specialty: "Needle Valves & Tube Fittings",
    description:
      "Stainless steel tube fittings, instrumentation needle valves, adapters, and high-pressure fluid connectors.",
    verifiedMpns: ["SS-6NBS6-G", "SS-400-1-6", "SS1610-1-16"],
    categoriesCount: 2,
    logo: swagelokLogo,
    logoAlt: "Swagelok logo",
  },
  {
    id: "bently-nevada",
    name: "Bently Nevada",
    categoryLabel: "Instrumentation & Monitoring",
    specialty: "3500 Rack & Vibration Monitors",
    description:
      "Machinery condition monitoring systems, 3500 vibration racks, 1900/65A monitors, and proximity probes.",
    verifiedMpns: ["3500", "1900/65A-O1-O1-O3-000"],
    categoriesCount: 1,
    logo: bentlyNevadaLogo,
    logoAlt: "Bently Nevada logo",
  },
  {
    id: "siemens",
    name: "Siemens",
    categoryLabel: "Turbines & Power Generation",
    specialty: "Engine Assemblies & Motors",
    description:
      "Industrial turbine engine assemblies, pump motors, and plant control components.",
    verifiedMpns: ["1.105.30179.11.000", "220-4AA60"],
    categoriesCount: 2,
    logo: siemensLogo,
    logoAlt: "Siemens logo",
  },
  {
    id: "woodward",
    name: "Woodward",
    categoryLabel: "Automation & Controls",
    specialty: "EG10P Actuators & Controls",
    description:
      "EG10P electro-hydraulic actuators, oil-motor actuator assemblies, and turbine fuel & speed control hardware.",
    verifiedMpns: ["B9904-041", "L9904-041"],
    categoriesCount: 1,
    logo: woodwardLogo,
    logoAlt: "Woodward logo",
  },
  {
    id: "pratt-whitney",
    name: "Pratt & Whitney",
    categoryLabel: "Turbines & Power Generation",
    specialty: "Turbine & Speed Sensors",
    description:
      "Aeroderivative turbine spares, speed sensors and probes, and industrial power generation components.",
    verifiedMpns: ["02101SP001"],
    categoriesCount: 1,
    logo: prattWhitneyLogo,
    logoAlt: "Pratt & Whitney logo",
  },
  {
    id: "honeywell",
    name: "Honeywell",
    categoryLabel: "Instrumentation & Monitoring",
    specialty: "I/O Modules & Plant Controls",
    description:
      "16-channel analogue input modules, building and plant control systems, and process monitoring instrumentation.",
    verifiedMpns: ["HONEYWELL"],
    categoriesCount: 1,
    logo: honeywellLogo,
    logoAlt: "Honeywell logo",
  },
  {
    id: "ametek",
    name: "AMETEK",
    categoryLabel: "Instrumentation & Monitoring",
    specialty: "Level Boards & Instruments",
    description:
      "Liquid level control boards, process monitoring modules, and plant instrumentation spares.",
    verifiedMpns: ["05SLA"],
    categoriesCount: 1,
    logo: ametekLogo,
    logoAlt: "AMETEK logo",
  },
  {
    id: "milton-roy",
    name: "Milton Roy",
    categoryLabel: "Rotating Equipment",
    specialty: "Controlled-Volume Metering Pumps",
    description:
      "Industrial chemical dosing and controlled-volume metering pump assemblies, spares, and seal kits.",
    verifiedMpns: ["GM0120PQ1MNN"],
    categoriesCount: 1,
    logo: miltonRoyLogo,
    logoAlt: "Milton Roy logo",
  },
  {
    id: "ai-tek",
    name: "AI-Tek",
    categoryLabel: "Instrumentation & Monitoring",
    specialty: "Active & Passive Speed Sensors",
    description:
      "Magnetic speed pickups, tachometers, and hazardous-area rotational speed sensors for turbines.",
    verifiedMpns: ["135-0034-005"],
    categoriesCount: 1,
    logo: aiTekLogo,
    logoAlt: "AI-Tek logo",
  },
  {
    id: "chint",
    name: "Chint",
    categoryLabel: "Electrical & Motors",
    specialty: "Relays, Breakers & Switchgear",
    description:
      "Industrial timing relays, low-voltage switchgear, contactors, and electrical panel protection hardware.",
    verifiedMpns: ["JS14P"],
    categoriesCount: 1,
    logo: chintLogo,
    logoAlt: "Chint logo",
  },
  {
    id: "itt-goulds",
    name: "ITT Goulds",
    categoryLabel: "Rotating Equipment",
    specialty: "Industrial Process Pumps",
    description:
      "Centrifugal process pumps, ANSI/API pump impellers, mechanical seals, and rotating shaft assemblies.",
    verifiedMpns: ["100.1/3-S211-9002"],
    categoriesCount: 1,
    logo: ittGouldsLogo,
    logoAlt: "ITT Goulds logo",
  },
  {
    id: "metso",
    name: "Metso",
    categoryLabel: "Valves & Flow Control",
    specialty: "Actuator Kits & Flow Control",
    description:
      "Industrial actuator spare kits, valve assemblies, and process flow-control hardware.",
    verifiedMpns: ["250517"],
    categoriesCount: 1,
    logo: metsoLogo,
    logoAlt: "Metso logo",
  },
  {
    id: "allweiler",
    name: "Allweiler",
    categoryLabel: "Rotating Equipment",
    specialty: "Screw & Thermal Oil Pumps",
    description:
      "Three-screw lube oil pumps, centrifugal thermal fluid pumps, and marine/plant circulation hardware.",
    verifiedMpns: ["AE-ZD SERIES"],
    categoriesCount: 1,
    logo: allweilerLogo,
    logoAlt: "Allweiler logo",
  },
  {
    id: "baldor",
    name: "Baldor",
    categoryLabel: "Electrical & Motors",
    specialty: "AC/DC Industrial Electric Motors",
    description:
      "Explosion-proof and severe-duty electric motors, cooling fan assemblies, and drive replacements.",
    verifiedMpns: ["ABB-BALDOR-06F228W191G1"],
    categoriesCount: 1,
    logo: baldorLogo,
    logoAlt: "Baldor logo",
  },
  {
    id: "gutor",
    name: "Gutor",
    categoryLabel: "Automation & Controls",
    specialty: "Industrial UPS & DC Systems",
    description:
      "Heavy industrial uninterruptible power supply modules, rectifier boards, and static switch spares.",
    verifiedMpns: ["0P0010"],
    categoriesCount: 1,
    logo: gutorLogo,
    logoAlt: "Gutor logo",
  },
  {
    id: "ge-fanuc",
    name: "GE Fanuc",
    categoryLabel: "Automation & Controls",
    specialty: "Field Control & PLC Modules",
    description:
      "Field Control analog I/O modules, Series 90-30/90-70 PLC hardware, and legacy operator interfaces.",
    verifiedMpns: ["IC670ALG621"],
    categoriesCount: 1,
    logo: geFanucLogo,
    logoAlt: "GE Fanuc logo",
  },
  {
    id: "qualitrol",
    name: "Qualitrol",
    categoryLabel: "Instrumentation & Monitoring",
    specialty: "Transformer & Pressure Gauges",
    description:
      "Rapid pressure rise relays, sudden pressure relief devices, and transformer monitoring gauges.",
    verifiedMpns: ["LPRD00-00042960"],
    categoriesCount: 1,
    logo: qualitrolLogo,
    logoAlt: "Qualitrol logo",
  },
  {
    id: "rosemount",
    name: "Rosemount",
    categoryLabel: "Instrumentation & Monitoring",
    specialty: "Pressure & Differential Transmitters",
    description:
      "Differential pressure transmitters, RTD temperature assemblies, and smart plant process sensors.",
    verifiedMpns: ["305136"],
    categoriesCount: 1,
    logo: rosemountLogo,
    logoAlt: "Rosemount logo",
  },
  {
    id: "fanuc",
    name: "Fanuc",
    categoryLabel: "Automation & Controls",
    specialty: "Control Modules & I/O",
    description:
      "Industrial automation control boards, VersaMax/Series 90 accessories, and legacy plant modules.",
    verifiedMpns: ["HE693THM809-C"],
    categoriesCount: 1,
    logo: fanucLogo,
    logoAlt: "Fanuc logo",
  },
  {
    id: "aerodyne-controls",
    name: "Aerodyne Controls",
    categoryLabel: "Valves & Flow Control",
    specialty: "Pneumatic & Fluid Valves",
    description:
      "Precision pneumatic regulators, relief valves, and aerospace/turbine fluid control assemblies.",
    verifiedMpns: ["SE50171-X"],
    categoriesCount: 1,
    logo: aerodyneControlsLogo,
    logoAlt: "Aerodyne Controls logo",
  },
  {
    id: "panametrics",
    name: "Panametrics",
    categoryLabel: "Instrumentation & Monitoring",
    specialty: "Moisture & Gas Analyzers",
    description:
      "Ultrasonic flow transducers, hygrometer probes, and oxygen/moisture gas analyzer spares.",
    verifiedMpns: ["225-63-4"],
    categoriesCount: 1,
    logo: panametricsLogo,
    logoAlt: "Panametrics logo",
  },
  {
    id: "leslie-controls",
    name: "Leslie Controls",
    categoryLabel: "Valves & Flow Control",
    specialty: "Steam Regulators & Control Valves",
    description:
      "Steam pressure regulators, rotary control valve trim kits, and diaphragm actuator spares.",
    verifiedMpns: ["91600627P026"],
    categoriesCount: 1,
    logo: leslieControlsLogo,
    logoAlt: "Leslie Controls logo",
  },
  {
    id: "aaf",
    name: "AAF",
    categoryLabel: "Rotating Equipment",
    specialty: "Gas Turbine Inlet Filtration",
    description:
      "High-efficiency gas turbine intake air filter cartridges, pre-filters, and mist eliminators.",
    verifiedMpns: ["159-858-880"],
    categoriesCount: 1,
    logo: aafLogo,
    logoAlt: "AAF logo",
  },
  {
    id: "jamesbury",
    name: "Jamesbury",
    categoryLabel: "Valves & Flow Control",
    specialty: "Industrial Ball & Butterfly Valves",
    description:
      "High-performance flanged ball valves, Wafer-Sphere butterfly valves, and rotary actuator assemblies.",
    verifiedMpns: ["AM150FD-2236TT/EJX"],
    categoriesCount: 1,
    logo: jamesburyLogo,
    logoAlt: "Jamesbury logo",
  },
  {
    id: "zenith-pumps",
    name: "Zenith Pumps",
    categoryLabel: "Rotating Equipment",
    specialty: "Precision Gear Metering Pumps",
    description:
      "Precision rotary gear metering pumps and drive spares for industrial fluid delivery.",
    verifiedMpns: ["BPB-391-2.92-00"],
    categoriesCount: 1,
    logo: zenithPumpsLogo,
    logoAlt: "Zenith Pumps logo",
  },
  {
    id: "dynalco",
    name: "Dynalco",
    categoryLabel: "Instrumentation & Monitoring",
    specialty: "Tachometers & Turbine Monitors",
    description:
      "Turbine speed switches, digital tachometers, temperature scanners, and ignition monitors.",
    verifiedMpns: ["PMT557OAT"],
    categoriesCount: 1,
    logo: dynalcoLogo,
    logoAlt: "Dynalco logo",
  },
  {
    id: "vicor",
    name: "Vicor",
    categoryLabel: "Automation & Controls",
    specialty: "DC-DC Power Modules",
    description:
      "High-density industrial DC-DC power converters and control cabinet power supply modules.",
    verifiedMpns: ["Quote by MPN"],
    categoriesCount: 1,
    logo: vicorLogo,
    logoAlt: "Vicor logo",
  },
  {
    id: "airpax",
    name: "Airpax",
    categoryLabel: "Instrumentation & Monitoring",
    specialty: "Circuit Protection & Speed Probes",
    description:
      "Magnetic circuit breakers, thermal protectors, and industrial speed sensing hardware.",
    verifiedMpns: ["Quote by MPN"],
    categoriesCount: 1,
    logo: airpaxLogo,
    logoAlt: "Airpax logo",
  },
];

export const ALL_BRAND_CARDS: FeaturedBrandCard[] = RAW_BRAND_CARDS.map(
  (card) => ({
    ...card,
    partsCountLabel: formatListedParts(getOemProductCount(card.name)),
  }),
);

export const FEATURED_BRAND_CARDS: FeaturedBrandCard[] = ALL_BRAND_CARDS.slice(
  0,
  12,
);

export const BRAND_LOGO_BY_SLUG: Record<string, StaticImageData> =
  Object.fromEntries(
    ALL_BRAND_CARDS.map((card) => [toSlug(card.name), card.logo]),
  );

const RAW_DIRECTORY_GROUPS: {
  id: string;
  title: string;
  brands: { name: string; initial: string }[];
}[] = [
  {
    id: "turbines-power-generation",
    title: "Turbines & Power Generation",
    brands: [
      { name: "GE", initial: "G" },
      { name: "Siemens", initial: "S" },
      { name: "Pratt & Whitney", initial: "P" },
    ],
  },
  {
    id: "rotating-equipment",
    title: "Rotating Equipment",
    brands: [
      { name: "Atlas Copco", initial: "A" },
      { name: "Flender", initial: "F" },
      { name: "Milton Roy", initial: "M" },
      { name: "ITT Goulds", initial: "I" },
      { name: "Allweiler", initial: "A" },
      { name: "AAF", initial: "A" },
      { name: "Zenith Pumps", initial: "Z" },
    ],
  },
  {
    id: "automation-controls",
    title: "Automation & Controls",
    brands: [
      { name: "ABB", initial: "A" },
      { name: "Allen-Bradley", initial: "A" },
      { name: "Woodward", initial: "W" },
      { name: "Gutor", initial: "G" },
      { name: "GE Fanuc", initial: "G" },
      { name: "Fanuc", initial: "F" },
      { name: "Vicor", initial: "V" },
    ],
  },
  {
    id: "instrumentation-monitoring",
    title: "Instrumentation & Monitoring",
    brands: [
      { name: "Bently Nevada", initial: "B" },
      { name: "Honeywell", initial: "H" },
      { name: "AMETEK", initial: "A" },
      { name: "AI-Tek", initial: "A" },
      { name: "Qualitrol", initial: "Q" },
      { name: "Rosemount", initial: "R" },
      { name: "Panametrics", initial: "P" },
      { name: "Dynalco", initial: "D" },
      { name: "Airpax", initial: "A" },
    ],
  },
  {
    id: "electrical-motors",
    title: "Electrical & Motors",
    brands: [
      { name: "Chint", initial: "C" },
      { name: "Baldor", initial: "B" },
    ],
  },
  {
    id: "valves-flow-control",
    title: "Valves & Flow Control",
    brands: [
      { name: "Swagelok", initial: "S" },
      { name: "Metso", initial: "M" },
      { name: "Aerodyne Controls", initial: "A" },
      { name: "Leslie Controls", initial: "L" },
      { name: "Jamesbury", initial: "J" },
    ],
  },
];

export const BRAND_DIRECTORY_GROUPS: BrandDirectoryGroup[] =
  RAW_DIRECTORY_GROUPS.map((group) => ({
    ...group,
    brands: group.brands.map((brand) => {
      const count = getOemProductCount(brand.name);
      return {
        ...brand,
        partsCountLabel: count > 0 ? formatPartsCount(count) : "On RFQ",
      };
    }),
  }));

export const TOTAL_DIRECTORY_BRANDS_COUNT = BRAND_DIRECTORY_GROUPS.reduce(
  (sum, group) => sum + group.brands.length,
  0,
);
