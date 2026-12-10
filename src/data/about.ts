import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";

export interface AboutPillarItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  verificationScope: string[];
}

export interface AboutValueItem {
  id: string;
  number: string;
  title: string;
  description: string;
  practiceNote: string;
  icon: "shield" | "document" | "cog" | "clock";
}

export type OperatorTeamFilter = "all" | "engineering" | "procurement" | "logistics";

export interface OperatorReasonItem {
  id: string;
  team: Exclude<OperatorTeamFilter, "all">;
  badge: string;
  title: string;
  description: string;
  highlight: string;
}

export interface AboutResultMetric {
  id: string;
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface AboutOutcomeCard {
  id: string;
  sector: string;
  title: string;
  metric: string;
  summary: string;
  deliverables: string[];
}

export const ABOUT_PAGE_HERO = {
  badge: "ABOUT TURBINX",
  titlePrefix: "Engineering-Led Supply for",
  titleHighlight: "Gas Turbines & Critical MRO",
  description:
    `TurbinX connects power generation utilities, oil & gas operators, aviation MRO facilities, and industrial plants with verified OEM and qualified aftermarket spare parts across ${TOTAL_CATALOG_PRODUCTS} indexed references and 33 OEMs.`,
  primaryCta: { label: "Request a Quote", href: "/#quick-rfq" },
  secondaryCta: { label: "Browse Products", href: "/products" },
  highlights: [
    `${TOTAL_CATALOG_PRODUCTS} Indexed Part References`,
    "33 Supported Global OEMs",
    "Traceable Export Documentation",
  ],
} as const;

export const WHO_WE_ARE_CONTENT = {
  eyebrow: "01 · WHO WE ARE",
  titlePrefix: "Built Around",
  titleHighlight: "Technical Accuracy & Reliability",
  lead:
    "TurbinX is an industrial gas turbine, rotating equipment, and MRO spare parts supply partner serving maintenance, engineering, and procurement teams worldwide.",
  paragraphs: [
    "High-temperature hot gas path components, legacy control cards, precision valves, and compressor assemblies cannot be sourced like generic commodities. A mismatched revision or unverified aftermarket component risks forced outages, accelerated wear, and costly downtime.",
    "Our sourcing specialists work directly alongside plant engineers, reliability teams, and purchasing desks to verify part numbers, equipment frames, stages, and technical drawings before a quotation is issued.",
  ],
  pillars: [
    {
      id: "oem-network",
      tag: "Global OEM & Aftermarket Network",
      title: "33 Supported Manufacturers Across 9 System Categories",
      description:
        "Direct coverage spanning GE, Pratt & Whitney, Siemens, ABB, Honeywell, Flender, Woodward, Atlas Copco, and Allen-Bradley assemblies.",
      verificationScope: [
        "Genuine OEM & qualified aftermarket paths",
        "Gas turbines, compressors, valves & instrumentation",
      ],
    },
    {
      id: "frame-verification",
      tag: "Frame & Drawing Alignment",
      title: "Engineered Cross-Verification Prior to Quoting",
      description:
        "Every RFQ is checked by part number, turbine frame, stage, and revision level so site teams receive compatible hardware.",
      verificationScope: [
        "Frame, stage & revision cross-check",
        "Technical datasheet & drawing validation",
      ],
    },
    {
      id: "outage-coordination",
      tag: "Outage & Export Readiness",
      title: "Consolidated Packaging & Worldwide Freight",
      description:
        "Single-shipment coordination for planned major inspections, emergency forced-outage spares, and multi-OEM maintenance turnarounds.",
      verificationScope: [
        "Priority AOG & outage air freight handling",
        "Export compliance & consolidated crating",
      ],
    },
  ] satisfies AboutPillarItem[],
} as const;

export const WHAT_WE_STAND_FOR_CONTENT = {
  eyebrow: "02 · WHAT WE STAND FOR",
  titlePrefix: "Principles Behind",
  titleHighlight: "Every Part We Quote",
  subtitle:
    "Four non-negotiable standards govern how we inspect, document, and deliver critical rotating equipment spares. Select a card to inspect our verification workflow.",
  values: [
    {
      id: "precision",
      number: "01",
      title: "Specification Accuracy First",
      description:
        "We verify exact OEM part numbers, engineering drawing revisions, and equipment frame compatibility before committing pricing or lead time.",
      practiceNote:
        "Cross-checked against installed turbine frame, stage, and drawing revision prior to commercial offer.",
      icon: "cog",
    },
    {
      id: "traceability",
      number: "02",
      title: "Material Integrity & Traceability",
      description:
        "Every component is quoted with clear condition grading—New OEM, Qualified Aftermarket, or Overhauled—and traceable inspection records.",
      practiceNote:
        "Accompanied by condition status, serial traceability, and Certificate of Conformity options.",
      icon: "shield",
    },
    {
      id: "transparency",
      number: "03",
      title: "Transparent Quote-First Procurement",
      description:
        "No opaque cart pricing on critical spares. You receive clear availability, certification scope, warranty terms, and firm delivery schedules.",
      practiceNote:
        "Every line item states stock condition, dispatch lead time, and export documentation scope.",
      icon: "document",
    },
    {
      id: "urgency",
      number: "04",
      title: "Outage & Uptime Accountability",
      description:
        "When an unplanned trip or scheduled turnaround clock is running, our sourcing desk prioritizes rapid response and direct freight dispatch.",
      practiceNote:
        "Dedicated outage BOM prioritization and multi-vendor shipment consolidation.",
      icon: "clock",
    },
  ] satisfies AboutValueItem[],
} as const;

export const OPERATOR_TEAM_FILTERS: {
  id: OperatorTeamFilter;
  label: string;
}[] = [
  { id: "all", label: "All Teams" },
  { id: "engineering", label: "Plant Engineers" },
  { id: "procurement", label: "Procurement & QA" },
  { id: "logistics", label: "Outage & Logistics" },
];

export const WHY_OPERATORS_CHOOSE_US_CONTENT = {
  eyebrow: "03 · WHY OPERATORS CHOOSE US",
  titlePrefix: "Designed for",
  titleHighlight: "Plant Engineers & Procurement Teams",
  subtitle:
    "Filter by your team focus to see how TurbinX supports technical verification, audit compliance, and international outage logistics.",
  reasons: [
    {
      id: "legacy-obsolete",
      team: "engineering",
      badge: "Legacy & Obsolete Support",
      title: "Hard-to-Find Control Cards & Turbine Hardware",
      description:
        "Sourcing coverage for Speedtronic Mark V/VI boards, Bently Nevada 3500 monitors, Woodward governors, and legacy frame components.",
      highlight: "OEM & Overhauled Options",
    },
    {
      id: "single-desk",
      team: "procurement",
      badge: "Consolidated Sourcing",
      title: "One Partner Across 9 Critical System Categories",
      description:
        "Bundle turbine blades, compressor elements, control valves, instrumentation, seals, and piping fittings into one coordinated purchase order.",
      highlight: `${TOTAL_CATALOG_PRODUCTS} Indexed Parts`,
    },
    {
      id: "audit-ready",
      team: "procurement",
      badge: "QA & Audit Ready",
      title: "Pre-Dispatch Inspection & Export Paperwork",
      description:
        "Full commercial invoices, packing lists, condition reports, and Certificates of Conformity structured for utility and ISO reliability audits.",
      highlight: "Zero Counterfeit Guesswork",
    },
    {
      id: "technical-rfq",
      team: "engineering",
      badge: "Direct Engineering Desk",
      title: "Quote by Part Number, Model, or Drawing",
      description:
        "Submit a single critical MPN or a complete outage BOM and get structured technical options matched to your timeline and budget.",
      highlight: "Fast Technical RFQ",
    },
    {
      id: "aeroderivative-heavy",
      team: "logistics",
      badge: "Multi-Frame Coverage",
      title: "Heavy-Duty & Aeroderivative Fleet Familiarity",
      description:
        "Experienced supply across GE Frame 6B/7EA/9E, LM2500 aeroderivative units, Siemens industrial turbines, and centrifugal compressors.",
      highlight: "Power, Oil & Gas, MRO",
    },
    {
      id: "global-freight",
      team: "logistics",
      badge: "Worldwide Logistics",
      title: "Protected Crating & Site-to-Site Delivery",
      description:
        "Precision turbine blades, actuators, and delicate electronics packed for international air, sea, and priority courier transport.",
      highlight: "Global Delivery Coverage",
    },
  ] satisfies OperatorReasonItem[],
} as const;

export const RESULTS_CONTENT = {
  eyebrow: "04 · RESULTS",
  titlePrefix: "Measurable Impact Across",
  titleHighlight: "Global Industrial Supply",
  subtitle:
    "Real sourcing scale and verified execution trusted by reliability engineers, metrology labs, and procurement teams.",
  metrics: [
    {
      id: "indexed-parts",
      target: TOTAL_CATALOG_PRODUCTS,
      suffix: "",
      label: "Indexed Spare Parts",
      detail: "Gas turbine, compressor, automation, valve & MRO part numbers",
    },
    {
      id: "verified-orders",
      target: 1200,
      suffix: "+",
      label: "Verified Industrial Orders",
      detail: "Fulfilled with pre-dispatch QA and export documentation",
    },
    {
      id: "oem-brands",
      target: 33,
      suffix: "",
      label: "Supported OEM Manufacturers",
      detail: "Leading turbine, rotating equipment & control brands",
    },
    {
      id: "buyer-rating",
      target: 4.9,
      decimals: 1,
      suffix: " / 5",
      label: "Verified Buyer Rating",
      detail: "Rated by plant maintenance and procurement engineering teams",
    },
  ] satisfies AboutResultMetric[],
  outcomes: [
    {
      id: "frame-outage",
      sector: "Power Generation",
      title: "Frame 6B & Speedtronic Turnaround Readiness",
      metric: "Ahead-of-Schedule Dispatch",
      summary:
        "Consolidated critical gas turbine spares (GE G61B06) alongside verified Speedtronic control hardware with full condition grading prior to outage start.",
      deliverables: [
        "GE Frame 6B turbine spares & Speedtronic control cards",
        "Pre-dispatch condition grading & dimensional checks",
        "Coordinated outage window delivery",
      ],
    },
    {
      id: "vibration-audit",
      sector: "Reliability & Metrology",
      title: "Audit-Compliant Bently Nevada Instrumentation",
      metric: "100% Serial Verification",
      summary:
        "Delivered verified Bently Nevada 3500 monitoring modules and proximity probes backed by complete inspection records for QA reliability audits.",
      deliverables: [
        "Bently Nevada 3500 rack modules & probes",
        "Traceable serial documentation & QA checklist",
        "Zero counterfeit uncertainty across audit review",
      ],
    },
    {
      id: "multi-oem-export",
      sector: "Industrial Energy MRO",
      title: "Unified Multi-OEM Export Consolidation",
      metric: "Single Export Shipment",
      summary:
        "Combined Siemens engine assemblies, ABB Symphony Plus controllers, and Woodward actuator hardware under one traceable export consignment.",
      deliverables: [
        "Siemens 1.105.30179, ABB BRC410 & Woodward spares",
        "Unified commercial invoice & packing manifest",
        "Turnaround schedule predictability",
      ],
    },
  ] satisfies AboutOutcomeCard[],
} as const;
