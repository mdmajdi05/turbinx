import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import type {
  BuyerReviewItem,
  FaqItem,
  FooterColumn,
  NavLinkItem,
  ServiceOfferingItem,
  SourcingStep,
  WhyChooseItem,
} from "@/types";

export const SITE_INFO = {
  brandName: "TurbinX",
  tagline: "Industrial Turbine & Aircraft Parts Supply",
  announcement: "Global Gas Turbine, Compressor & Aviation Spare Parts Supply",
  email: "sales@turbinx.com",
  ctaLabel: "Request a Quote",
  ctaHref: "#quick-rfq",
} as const;

export const NAVBAR_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "About us", href: "/about" },
  { label: "Brands", href: "/brands" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const ABOUT_CONTENT = {
  badge: "ABOUT TURBINX",
  headlineLead: "Precision Gas Turbine",
  headlinePrefix: "Parts,",
  headlineHighlight: "Delivered Worldwide",
  leadHighlight: "TurbinX is a trusted gas turbine parts and engineering supply partner",
  leadRest:
    "serving customers across the world. We help power plants, oil and gas facilities, industrial operators, and MRO teams source the components they need to keep their turbines running safely and efficiently.",
  paragraphs: [
    "Gas turbine components work in some of the harshest conditions in engineering: extreme heat, high pressure, constant vibration, and repeated thermal cycling. A part that is slightly off specification does not simply wear out faster—it can reduce efficiency, cause an unplanned shutdown, or put the entire machine at risk. That is why we treat precision, material integrity, and documentation as the foundation of every order.",
    "Whether you need a single critical spare for an urgent repair or a planned set of parts for a major overhaul inspection, our sourcing team works directly with your engineers and procurement staff to make sure the right part reaches the right site.",
  ],
  highlights: [
    "Verified OEM & Aftermarket Sourcing",
    "Frame, Stage & Drawing Alignment",
    "Pre-Dispatch QA & Export Docs",
  ],
  stats: [
    { value: String(TOTAL_CATALOG_PRODUCTS), label: "Indexed Parts" },
    { value: "33", label: "OEM Brands" },
    { value: "9", label: "System Categories" },
  ],
  ctaLabel: "Explore Who We Are",
  ctaHref: "/about",
  secondaryCtaLabel: "Request a Quote",
  secondaryCtaHref: "#quick-rfq",
  floatingBadge: "DELIVERED WORLDWIDE",
  precisionCardTitle: "Precision",
  precisionCardSubtitle: "Material integrity & documentation",
  frameCaption: "Hot Gas Path · Rotating & Control Assemblies",
  imageAlt:
    "Industrial gas turbine rotor and multi-stage compressor shaft mounted on a heavy-duty steel cradle inside a clean modern workshop",
} as const;

export const HERO_CONTENT = {
  badge: "GAS TURBINE & AVIATION SUPPLY",
  headline: "Precision Gas Turbine & Aircraft Spare Parts, Quoted to Specification",
  description:
    "TurbinX supports power generation, oil & gas, aviation MROs, and heavy industrial operators with critical OEM and aftermarket spare parts. Submit a part number, model, or drawing to start your technical quotation.",
  primaryCta: {
    label: "Request a Quote",
    href: "#quick-rfq",
  },
  secondaryCta: {
    label: "Explore Categories",
    href: "#categories",
  },
  proofs: [
    "Global OEM & MRO Sourcing",
    "Traceable Documentation",
    "Worldwide Freight Dispatch",
  ],
} as const;

export const TRUSTED_REVIEWS: {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  subtitle: string;
  ratingLabel: string;
  ordersLabel: string;
  items: BuyerReviewItem[];
} = {
  badge: "VERIFIED BUYER REVIEWS",
  titlePrefix: "Trusted by",
  titleHighlight: "Plant Engineers",
  titleSuffix: "& Procurement Teams",
  subtitle:
    "See how power generation, oil & gas, and industrial MRO teams avoid unplanned downtime with verified OEM spares.",
  ratingLabel: "4.9 / 5",
  ordersLabel: "1,200+ Verified Industrial Orders",
  items: [
    {
      id: "review-1",
      partBadge: "GE G61B06 & LM2500",
      quote:
        "The transparent condition grading and technical cross-verification saved our outage planning team hours of back-and-forth. We secured critical gas turbine spares and LM2500 components ahead of schedule.",
      authorName: "Rajeshwari Kulkarni",
      authorInitials: "RK",
      authorRole: "Plant Maintenance Head · Apex Power & Forgings",
      countryCode: "IN",
    },
    {
      id: "review-2",
      partBadge: "Bently Nevada 3500",
      quote:
        "Every vibration monitor and Bently Nevada rack module we sourced arrived with verifiable traceability and inspection documentation. Zero counterfeit guesswork—our reliability audit team had complete confidence.",
      authorName: "David Callahan",
      authorInitials: "DC",
      authorRole: "Metrology & QA Supervisor · Great Lakes Turbine Lab",
      countryCode: "US",
    },
    {
      id: "review-3",
      partBadge: "Siemens 1.105.30179 & ABB BRC410",
      quote:
        "Being able to consolidate Siemens engine assemblies, ABB Symphony Plus controllers, and Woodward actuator spares in one verified export shipment keeps our turbine turnaround schedule completely predictable.",
      authorName: "Claire Beaumont",
      authorInitials: "CB",
      authorRole: "Lead Procurement Engineer · Lyon Energy Services",
      countryCode: "FR",
    },
  ],
};

export const SERVICES_OFFERED: {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  items: ServiceOfferingItem[];
} = {
  badge: "ENGINEERING SUPPORT",
  titlePrefix: "Services Beyond",
  titleHighlight: "the Catalogue",
  subtitle:
    "Dedicated technical sourcing, legacy hardware support, repair management, and scheduled maintenance coordination.",
  items: [
    {
      id: "turbine-spares",
      icon: "turbine",
      title: "Gas Turbine & Industrial Spare Parts",
      description:
        "OEM and aftermarket supply options for GE, Siemens, Alstom, Ansaldo, Solar, and Rolls-Royce platforms alongside compressor and valve assemblies.",
      tag: "OEM & Aftermarket",
    },
    {
      id: "obsolescence",
      icon: "controls",
      title: "Control & Automation Obsolescence",
      description:
        "Sourcing support for legacy control hardware including GE Speedtronic Mark V/VI, Bently Nevada 3500, Allen-Bradley, and ABB systems.",
      tag: "Legacy Hardware",
    },
    {
      id: "repair-management",
      icon: "repair",
      title: "Component Repair Management",
      description:
        "Coordination of testing, repair, and refurbishment for actuators, servo valves, pumps, control cards, and instrumentation via specialist workshops.",
      tag: "Repair & Overhaul",
    },
    {
      id: "inventory-support",
      icon: "inventory",
      title: "Inventory & Maintenance Support",
      description:
        "Frame-specific critical spares lists, min/max stocking guidance, and buffer-stock planning ahead of major turbine inspections.",
      tag: "Outage Readiness",
    },
  ],
};

export const SOURCING_PROCESS: {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  steps: SourcingStep[];
} = {
  badge: "ENQUIRY WORKFLOW",
  titlePrefix: "How",
  titleHighlight: "TurbinX Works",
  subtitle:
    "Four structured stages from initial part enquiry to technical verification, inspection documentation, and global dispatch.",
  steps: [
    {
      number: "01",
      title: "Send Requirement",
      description:
        "Share the OEM part number, drawing revision, sample photo, or turbine frame and stage details.",
    },
    {
      number: "02",
      title: "Technical Verification",
      description:
        "Our sourcing specialists verify material specs, cross-references, condition options, and required quantity.",
    },
    {
      number: "03",
      title: "Review Quotation",
      description:
        "Check transparent pricing, OEM or aftermarket alternatives, certification status, and lead time.",
    },
    {
      number: "04",
      title: "Inspection & Dispatch",
      description:
        "We complete pre-shipment quality verification, prepare export paperwork, and coordinate worldwide freight.",
    },
  ],
};

export const WHY_CHOOSE_TURBINX: {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  items: WhyChooseItem[];
} = {
  badge: "WHY CHOOSE TURBINX",
  titlePrefix: "Engineered for",
  titleHighlight: "Zero-Compromise Uptime",
  subtitle:
    "Built around technical verification, traceable sourcing, and predictable global delivery for mission-critical rotating equipment.",
  items: [
    {
      id: "oem-aftermarket",
      icon: "options",
      metric: "OEM & Aftermarket",
      title: "Flexible Sourcing Options",
      description:
        "Choose between genuine OEM parts and qualified aftermarket or refurbished alternatives matched to drawing and revision.",
    },
    {
      id: "inspection-docs",
      icon: "docs",
      metric: "100% Verified",
      title: "Inspection & Traceability",
      description:
        "Every critical component undergoes specification verification with certificates of conformity and inspection records.",
    },
    {
      id: "urgent-breakdown",
      icon: "urgent",
      metric: "Priority Desk",
      title: "Urgent Breakdown Enquiries",
      description:
        "Rapid response for unscheduled turbine outages, hot gas path spares, and time-critical AOG or plant maintenance.",
    },
    {
      id: "global-freight",
      icon: "global",
      metric: "Worldwide",
      title: "Export & Freight Coordination",
      description:
        "End-to-end commercial export documentation, protective packaging, and air/sea logistics to your site.",
    },
  ],
};

export const QUOTE_BANNER_CONTENT = {
  badge: "SEND US YOUR REQUIREMENT",
  headline: "Need a Turbine or Industrial Part? Let’s Quote It.",
  description:
    "Share your OEM part number, engineering drawing, or turbine frame and stage. Our sourcing desk will respond with availability, condition, documentation, and lead time.",
  ctaLabel: "Request a Quote",
  ctaHref: "#quick-rfq",
  email: "sales@turbinx.com",
  deskStatus: "Fast Technical RFQ Response · Worldwide Dispatch",
} as const;

export const PROCUREMENT_FAQS: FaqItem[] = [
  {
    id: "quote-info",
    question: "What information should I send to get an accurate quote?",
    answer:
      "To receive an accurate quotation from TurbinX, send the OEM manufacturer name, exact part number or drawing revision, equipment model or turbine frame/stage, preferred supply condition (New OEM, Qualified Aftermarket, or Overhauled), and required quantity to our Quick RFQ desk or sales@turbinx.com.",
  },
  {
    id: "oem-aftermarket",
    question: "Do you supply both OEM and aftermarket spare parts?",
    answer:
      "Yes, TurbinX supplies both genuine OEM spare parts and qualified aftermarket or overhauled alternatives depending on machine criticality and outage lead time, with full condition grading and traceability confirmed in writing before order.",
  },
  {
    id: "obsolete-controls",
    question: "Can you source obsolete control cards and legacy automation hardware?",
    answer:
      "Yes, TurbinX sources legacy and end-of-life turbine automation hardware including GE Speedtronic Mark V/VI boards, Bently Nevada 3500 vibration racks, Woodward EG10P actuators, Allen-Bradley SLC 500 I/O, and ABB Symphony Plus modules, plus workshop repair coordination.",
  },
  {
    id: "turbine-sections",
    question: "Which gas turbine sections and part categories do you cover?",
    answer:
      "TurbinX covers heavy-duty and aeroderivative gas turbine sections plus auxiliary plant systems across 9 categories: Turbine Parts, Compressors & Pumps, Valves & Actuators, Automation & Controls, Instrumentation, Electrical & Motors, Mechanical Power Transmission, Seals & Filters, and Piping & Fittings.",
  },
  {
    id: "international-shipping",
    question: "Can parts be shipped internationally with export documentation?",
    answer:
      "Yes, TurbinX coordinates worldwide air and sea freight for urgent breakdown and planned outage spares complete with itemized commercial invoices, packing lists, certificates of conformity, and destination export paperwork.",
  },
  {
    id: "matching-parts",
    question: "How do you ensure a spare part matches my exact machine?",
    answer:
      "Our sourcing specialists verify every inquiry by OEM part number, equipment nameplate, turbine frame and stage, engineering revision, and electrical or pressure class before issuing a formal commercial quotation.",
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "System Categories",
    links: [
      { label: "Turbine Parts", href: "/category/turbine-parts" },
      { label: "Compressors & Pumps", href: "/category/compressor-parts" },
      { label: "Valves & Actuators", href: "/category/valves-actuators" },
      { label: "Automation & Controls", href: "/category/automation-controls" },
      { label: "Instrumentation", href: "/category/instrumentation" },
    ],
  },
  {
    title: "Sourcing & Platforms",
    links: [
      { label: "General Electric (GE)", href: "/brands/ge" },
      { label: "Siemens", href: "/brands/siemens" },
      { label: "Pratt & Whitney", href: "/brands/pratt-whitney" },
      { label: "Bently Nevada", href: "/brands/bently-nevada" },
      { label: "Woodward", href: "/brands/woodward" },
      { label: "All 33 OEM Brands", href: "/brands" },
    ],
  },
  {
    title: "Company & RFQ",
    links: [
      { label: "Request a Quote", href: "/#quick-rfq" },
      { label: "About TurbinX", href: "/about" },
      { label: "Technical Blog", href: "/blog" },
      { label: "Contact Desk", href: "/contact" },
      { label: "HTML Sitemap", href: "/html-sitemap" },
      { label: "sales@turbinx.com", href: "mailto:sales@turbinx.com" },
    ],
  },
];
