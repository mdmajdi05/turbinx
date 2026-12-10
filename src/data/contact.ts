import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";

export type ContactIntentId =
  | "part-rfq"
  | "bom-outage"
  | "obsolete-controls"
  | "export-logistics";

export interface ContactIntentOption {
  id: ContactIntentId;
  label: string;
  helperText: string;
  placeholderPart: string;
}

export interface ContactChannelItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  icon: "mail" | "clock" | "globe";
}

export const CONTACT_PAGE_HERO = {
  badge: "CONTACT & TECHNICAL DESK",
  titlePrefix: "Connect With Our",
  titleHighlight: "Turbine & MRO Supply Desk",
  description:
    "Submit OEM part numbers, equipment models, or complete outage bills of materials. Our engineering sourcing specialists respond directly with availability, condition status, and export lead time.",
  highlights: [
    "Part-Number & Drawing Verification",
    `${TOTAL_CATALOG_PRODUCTS} Indexed OEM References`,
    "Worldwide Freight Consolidation",
  ],
} as const;

export const CONTACT_CHANNELS: ContactChannelItem[] = [
  {
    id: "rfq-desk",
    badge: "Direct Technical RFQ",
    title: "Quotations by Part Number or Drawing",
    description:
      "Send single urgent spares or planned turnaround lists directly to our technical procurement team for compatibility review.",
    actionLabel: "sales@turbinx.com",
    actionHref: "mailto:sales@turbinx.com",
    icon: "mail",
  },
  {
    id: "urgent-outage",
    badge: "Outage & AOG Priority",
    title: "Forced Shutdown & Turnaround Dispatch",
    description:
      "Time-critical sourcing coordination for GE Frame, LM2500, Siemens, Woodward, and Bently Nevada equipment.",
    actionLabel: "Start Priority Inquiry",
    actionHref: "#contact-form",
    icon: "clock",
  },
  {
    id: "global-export",
    badge: "Worldwide Export",
    title: "Consolidated Packaging & Documentation",
    description:
      "Protected international crating, Certificates of Conformity scope, commercial invoices, and customs-ready packing lists.",
    actionLabel: "Explore 9 Categories",
    actionHref: "/categories",
    icon: "globe",
  },
];

export const CONTACT_INTENTS: ContactIntentOption[] = [
  {
    id: "part-rfq",
    label: "Part Number Quote",
    helperText: "Share exact OEM MPN, preferred condition, and required quantity.",
    placeholderPart: "e.g. G61B06, LM2500, 114A7073P006",
  },
  {
    id: "bom-outage",
    label: "Outage / BOM List",
    helperText: "Include turbine frame/stage and attach your spreadsheet or PDF BOM.",
    placeholderPart: "e.g. Frame 6B HGPI BOM (18 line items)",
  },
  {
    id: "obsolete-controls",
    label: "Obsolete Controls",
    helperText: "Provide card part number, firmware/revision code, and rack series.",
    placeholderPart: "e.g. Bently Nevada 3500 / ABB BRC410 / 1746-FI04V",
  },
  {
    id: "export-logistics",
    label: "Export & Docs",
    helperText: "Specify destination country, Incoterms preference, and inspection docs.",
    placeholderPart: "e.g. Consolidated export shipment + CoC inquiry",
  },
];

export const URGENCY_LEVELS = [
  "Planned Maintenance",
  "Outage Within 30 Days",
  "Urgent / Unit Shutdown",
] as const;

export const CONTACT_CHECKLIST = [
  "OEM Manufacturer & Equipment Model",
  "Exact Part Number or Drawing Revision",
  "Turbine Frame & Stage (if applicable)",
  "Preferred Condition (New OEM / Aftermarket / Overhauled)",
  "Required Quantity & Destination Country",
] as const;
