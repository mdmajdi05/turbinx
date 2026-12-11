import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import { toSlug } from "@/lib/slugs";
import type { ProductCatalogItem } from "@/types";

export interface CatalogFaqItem {
  question: string;
  answer: string;
}

export interface CatalogRelatedLink {
  label: string;
  href: string;
}

export interface CatalogEditorialFaqData {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  paragraphs: string[];
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  secondaryLink?: CatalogRelatedLink;
  quickLinks?: CatalogRelatedLink[];
  faqTitle: string;
  faqSubtitle: string;
  faqs: CatalogFaqItem[];
}

export const PRODUCTS_EDITORIAL_FAQ: CatalogEditorialFaqData = {
  badge: "ABOUT THE CATALOGUE",
  titlePrefix: "Technical Spare Parts",
  titleHighlight: "Quoted to Specification",
  paragraphs: [
    `Every item in the TurbinX catalogue (${TOTAL_CATALOG_PRODUCTS} listed OEM and MRO references across 9 industrial systems and 33 manufacturers) is sourced and quoted strictly against verified manufacturer part numbers and equipment frames.`,
    "Rather than anonymous checkout listings, our engineering desk confirms drawing revision, condition grade (New OEM, Qualified Aftermarket, or Overhauled), and export documentation before order commitment.",
  ],
  highlights: [
    "Exact OEM Part Number & Frame Verification",
    "Transparent Condition & Traceability Scope",
    "Consolidated International Export Shipping",
  ],
  ctaLabel: "Request Custom Part Quote",
  ctaHref: "/#quick-rfq",
  quickLinks: [
    { label: "System Categories", href: "/categories" },
    { label: "33 OEM Brands", href: "/brands" },
    { label: "Contact RFQ Desk", href: "/contact" },
    { label: "HTML Sitemap", href: "/html-sitemap" },
  ],
  faqTitle: "Products & Quoting FAQs",
  faqSubtitle:
    "Common technical and commercial questions about ordering listed spares.",
  faqs: [
    {
      question: "How do I request a quote for a listed or unlisted part number?",
      answer:
        "You can request a quotation directly on TurbinX by selecting Request a Quote on any product page or submitting your OEM part number, quantity, and business email through the Quick RFQ form or sales@turbinx.com.",
    },
    {
      question: "Can you supply parts not currently displayed in the online list?",
      answer:
        "Yes, TurbinX sources beyond the 58 sample references displayed online across all 9 industrial system categories and 33 OEMs—simply send any unlisted gas turbine, compressor, valve, or control part number to sales@turbinx.com.",
    },
    {
      question: "What condition options are available on quotation?",
      answer:
        "TurbinX quotes New OEM, Qualified Aftermarket, and Overhauled or Tested Surplus hardware depending on lifecycle availability and plant outage requirements, with exact condition and traceability scope stated before purchase.",
    },
    {
      question: "How do you prevent incompatible part revisions?",
      answer:
        "Every RFQ submitted to TurbinX is cross-checked by OEM part number, equipment frame, stage, and revision code before quotation to prevent fitment mismatches on installed rotating machinery.",
    },
  ],
};

export const CATEGORIES_EDITORIAL_FAQ: CatalogEditorialFaqData = {
  badge: "ABOUT SYSTEM CATEGORIES",
  titlePrefix: "Nine Specialized",
  titleHighlight: "Equipment Divisions",
  paragraphs: [
    "Gas turbine plants, compressor trains, and aviation MRO facilities rely on coordinated spares spanning far beyond rotating stages alone. TurbinX structures its sourcing desk across 9 operational system categories so mechanical, electrical, control, and instrumentation hardware can be consolidated cleanly.",
    "Whether planning a Hot Gas Path Inspection (HGPI) or stocking critical I/O modules, tube fittings, and seals, every category maps directly to verified OEM assemblies.",
  ],
  highlights: [
    "Turbines, Compressors, Valves & Controls",
    "Subsystem Part-Type Filtering by Category",
    "Single-PO Consolidation Across Divisions",
  ],
  ctaLabel: "Contact Engineering Desk",
  ctaHref: "/contact",
  quickLinks: [
    { label: "All Products", href: "/products" },
    { label: "OEM Brands", href: "/brands" },
    { label: "Technical Guides", href: "/blog" },
    { label: "Quick RFQ", href: "/#quick-rfq" },
  ],
  faqTitle: "Categories & System Sourcing FAQs",
  faqSubtitle:
    "How TurbinX structures system categories and multi-division outage BOMs.",
  faqs: [
    {
      question: "Which industrial systems are covered across your 9 categories?",
      answer:
        "TurbinX covers Turbine Parts, Compressors & Pumps, Valves & Actuators, Automation & Controls, Instrumentation, Electrical & Motors, Mechanical Power Transmission, Seals, Filters & Consumables, and Piping & Fittings.",
    },
    {
      question: "Can I bundle parts from multiple categories into one shipment?",
      answer:
        "Yes. Maintenance planners routinely combine turbine fasteners, control modules, pressure transmitters, and Swagelok fittings into a single consolidated export shipment.",
    },
    {
      question: "How do subcategory filters inside each category work?",
      answer:
        "Opening any category routes to its dedicated /category/[slug] page where you can filter by exact Part Type (such as Gas Turbine Components, Control Valves, or PLCs & Controllers), OEM brand, and condition.",
    },
    {
      question: "Do you support heavy-duty and aeroderivative turbine frames?",
      answer:
        "Yes. We source components supporting industrial heavy-duty turbine platforms alongside aeroderivative systems such as LM2500 assemblies and auxiliary packages.",
    },
  ],
};

export const BRANDS_EDITORIAL_FAQ: CatalogEditorialFaqData = {
  badge: "ABOUT SUPPORTED OEMS",
  titlePrefix: "33 Global Industrial",
  titleHighlight: "Manufacturers Covered",
  paragraphs: [
    "Rotating machinery and plant control cabinets combine specialist OEM hardware from GE, Pratt & Whitney, Siemens, Flender, ABB, Woodward, Honeywell, Allen-Bradley, Bently Nevada, Atlas Copco, Swagelok, and 20+ additional precision manufacturers.",
    "TurbinX maintains verified sourcing channels across active production hardware and legacy/obsolete electronic and mechanical components used in long-life energy facilities.",
  ],
  highlights: [
    "33 Manufacturers Across 6 Engineering Groups",
    "Active Production & Legacy Obsolete Support",
    "Pre-Dispatch Visual & Serial Verification",
  ],
  ctaLabel: "Submit OEM RFQ",
  ctaHref: "/contact",
  quickLinks: [
    { label: "Browse Products", href: "/products" },
    { label: "System Categories", href: "/categories" },
    { label: "Engineering Blog", href: "/blog" },
    { label: "HTML Sitemap", href: "/html-sitemap" },
  ],
  faqTitle: "OEM Brands & Traceability FAQs",
  faqSubtitle:
    "Details on genuine OEM sourcing, legacy controls, and brand verification.",
  faqs: [
    {
      question: "Are the listed OEM brand names verified in TurbinX's catalogue?",
      answer:
        "Yes. All 33 manufacturers listed across our 6 industrial system groups reflect real OEM platforms and verified spare-part references supplied by TurbinX.",
    },
    {
      question: "Can TurbinX locate obsolete control modules like Speedtronic or 3500?",
      answer:
        "Yes. We actively source legacy automation and vibration monitoring hardware including GE Speedtronic cards, Bently Nevada 3500 modules, Allen-Bradley SLC 500 I/O, and ABB Symphony Plus controllers.",
    },
    {
      question: "What if a supported brand shows no pre-listed sample items online?",
      answer:
        "Every brand listed in our 33-OEM directory is actively supported on quotation. Submit the exact OEM part number or nameplate photo via our RFQ desk for pricing and availability.",
    },
    {
      question: "Do quotes include traceability and condition details?",
      answer:
        "Yes. Condition status (New OEM, Qualified Aftermarket, Overhauled) and applicable conformity/inspection documentation are stated transparently on every quote.",
    },
  ],
};

export function getCategoryPageEditorialFaq({
  categoryTitle,
  description,
  subcategories,
  featuredBrands,
  partsCountLabel,
}: {
  categoryTitle: string;
  description: string;
  subcategories: string[];
  featuredBrands: string[];
  partsCountLabel: string;
}): CatalogEditorialFaqData {
  const subSummary = subcategories.slice(0, 4).join(", ");
  const brandSummary = featuredBrands.slice(0, 4).join(", ");

  return {
    badge: `ABOUT ${categoryTitle.toUpperCase()}`,
    titlePrefix: `${categoryTitle} Sourcing`,
    titleHighlight: "& Engineering Standards",
    paragraphs: [
      `${description} TurbinX currently indexes ${partsCountLabel.toLowerCase()} in ${categoryTitle}, covering subsystems such as ${subSummary}.`,
      `Our sourcing desk works alongside maintenance planners and reliability engineers to verify OEM references across manufacturers including ${brandSummary}, confirming fitment and export readiness before order.`,
    ],
    highlights: [
      `Subsystems: ${subSummary}`,
      `Supported OEMs: ${brandSummary}`,
      "Frame, Revision & Condition Verification",
    ],
    ctaLabel: `Request ${categoryTitle} Quote`,
    ctaHref: "/#quick-rfq",
    faqTitle: `${categoryTitle} Procurement FAQs`,
    faqSubtitle: `Key compatibility and quoting details for ${categoryTitle.toLowerCase()} spares.`,
    faqs: [
      {
        question: `What part types are covered under ${categoryTitle}?`,
        answer: `${categoryTitle} includes ${subcategories.join(", ")}. You can filter directly by Part Type or Manufacturer in the sidebar above.`,
      },
      {
        question: `Which OEM brands do you support for ${categoryTitle}?`,
        answer: `Key manufacturers in this division include ${featuredBrands.join(", ")}, alongside cross-referenced qualified aftermarket hardware where requested.`,
      },
      {
        question: `What details speed up a ${categoryTitle} quotation?`,
        answer:
          "Sharing the exact OEM part number, equipment nameplate model, drawing revision, required condition (New OEM / Aftermarket / Overhauled), and quantity allows rapid turnaround.",
      },
      {
        question: `Can TurbinX consolidate ${categoryTitle} with other system spares?`,
        answer:
          "Yes. We routinely package hardware across multiple TurbinX system categories into a single export shipment with commercial invoices and packing documentation.",
      },
    ],
  };
}

export function getBrandPageEditorialFaq({
  brandName,
  groupTitle,
  partsCountLabel,
  verifiedMpns,
  brandDescription,
}: {
  brandName: string;
  groupTitle: string;
  partsCountLabel: string;
  verifiedMpns: string[];
  brandDescription: string;
}): CatalogEditorialFaqData {
  const mpnSample =
    verifiedMpns.length > 0 && verifiedMpns[0] !== "Quote by MPN"
      ? verifiedMpns.join(", ")
      : `${brandName} OEM part numbers`;

  return {
    badge: `ABOUT ${brandName.toUpperCase()} SUPPLY`,
    titlePrefix: `${brandName} Spare Parts`,
    titleHighlight: "Sourcing & Verification",
    paragraphs: [
      `${brandDescription} Within the TurbinX OEM directory, ${brandName} is categorized under ${groupTitle} (${partsCountLabel}).`,
      `Whether procuring pre-indexed references (${mpnSample}) or submitting custom bill-of-materials lines directly by drawing number, TurbinX confirms exact condition, traceability documentation, and worldwide freight options prior to order.`,
    ],
    highlights: [
      `Division: ${groupTitle}`,
      `Reference MPNs: ${mpnSample}`,
      "OEM & Qualified Aftermarket Quoting",
    ],
    ctaLabel: `Request ${brandName} Quote`,
    ctaHref: "/#quick-rfq",
    faqTitle: `${brandName} Sourcing FAQs`,
    faqSubtitle: `Common procurement questions for ${brandName} industrial components.`,
    faqs: [
      {
        question: `Does TurbinX supply ${brandName} spare parts worldwide?`,
        answer: `Yes. TurbinX coordinates international air and sea freight for ${brandName} spare parts with complete commercial invoices, packing manifests, and conformity documentation.`,
      },
      {
        question: `What if my ${brandName} part number is not listed above?`,
        answer: `Send your exact ${brandName} part number, nameplate photo, or equipment model via our Quick RFQ form or email sales@turbinx.com for direct sourcing verification.`,
      },
      {
        question: `Which condition options are offered for ${brandName} parts?`,
        answer:
          "Depending on current OEM stock and legacy lifecycle status, TurbinX can quote New OEM, Qualified Aftermarket, or Overhauled/Refurbished components with transparent condition grading.",
      },
      {
        question: `How does TurbinX verify ${brandName} part compatibility?`,
        answer:
          "Our technical sourcing team cross-checks part numbers, series codes, and hardware revisions against customer unit specifications before issuing a commercial quote.",
      },
    ],
  };
}

export const ABOUT_EDITORIAL_FAQ: CatalogEditorialFaqData = {
  badge: "SOURCING GOVERNANCE",
  titlePrefix: "Built Around Traceable",
  titleHighlight: "Quotation Procurement",
  paragraphs: [
    `TurbinX operates strictly on an engineering-verified Request for Quotation (RFQ) workflow across ${TOTAL_CATALOG_PRODUCTS} indexed references, 9 industrial categories, and 33 global OEM manufacturers.`,
    "Every inquiry — from single emergency breakdown hardware to planned Hot Gas Path Inspection kits — is checked for specification match, condition grade, and export readiness prior to quotation.",
  ],
  highlights: [
    "Quote-Only Commercial & Technical Review",
    "Direct Support for Active & Obsolete Controls",
    "Consolidated Worldwide Freight & Documentation",
  ],
  ctaLabel: "Submit a Technical RFQ",
  ctaHref: "/contact",
  secondaryLink: { label: "Explore Products", href: "/products" },
  quickLinks: [
    { label: "System Categories", href: "/categories" },
    { label: "OEM Brands", href: "/brands" },
    { label: "Technical Blog", href: "/blog" },
    { label: "HTML Sitemap", href: "/html-sitemap" },
  ],
  faqTitle: "Company & Procurement Standards FAQs",
  faqSubtitle:
    "How TurbinX verifies industrial spares and supports worldwide MRO teams.",
  faqs: [
    {
      question: "Why does TurbinX use a Request a Quote model instead of direct checkout?",
      answer:
        "TurbinX uses a quotation-only B2B workflow because gas turbine, compressor, and legacy control spares require verified drawing revision, frame compatibility, condition grading, certification scope, and export lead time prior to purchase commitment.",
    },
    {
      question: "Which industries and operators does TurbinX support?",
      answer:
        "TurbinX supplies utility power generation plants, oil and gas compressor stations, petrochemical processors, heavy industrial OEMs, and aviation MRO teams globally with traceable spare parts.",
    },
    {
      question: "Can TurbinX source hard-to-find or legacy Speedtronic and 3500 modules?",
      answer:
        "Yes, TurbinX actively sources obsolete control electronics, turbine I/O cards, and vibration monitors—including GE Speedtronic Mark V/VI, Bently Nevada 3500, and ABB Symphony Plus hardware—alongside repair coordination.",
    },
    {
      question: "What documentation accompanies TurbinX export shipments?",
      answer:
        "Every TurbinX export shipment is accompanied by itemized commercial invoices, packing manifests, certificates of conformity or material inspection records, and destination-compliant export paperwork.",
    },
  ],
};

export function getProductPageEditorialFaq(
  product: ProductCatalogItem,
): CatalogEditorialFaqData {
  const brandSlug = toSlug(product.oem);
  const subSlug = toSlug(product.subcategory);

  return {
    badge: `QUOTING ${product.oem.toUpperCase()} · ${product.partNumber}`,
    titlePrefix: `${product.oem} ${product.partNumber}`,
    titleHighlight: "Quotation & Compliance",
    paragraphs: [
      `TurbinX supplies ${product.oem} ${product.partNumber} (${product.title}) under our engineering-verified quotation model for ${product.category} (${product.subcategory}) installations.`,
      "Submit your required quantity, preferred supply condition, and destination via the Request a Quote desk above. Our team verifies exact revision compatibility and confirms stock status, documentation, and dispatch lead time.",
    ],
    highlights: [
      `Verified Reference: ${product.partNumber}`,
      `OEM Brand: ${product.oem} (${product.condition})`,
      "Custom Commercial Quote & Export Packaging",
    ],
    ctaLabel: `Quote ${product.partNumber}`,
    ctaHref: "#request-quote",
    secondaryLink: { label: `All ${product.oem} Parts`, href: `/brands/${brandSlug}` },
    quickLinks: [
      { label: product.category, href: `/category/${product.categorySlug}` },
      { label: product.subcategory, href: `/category/${subSlug}` },
      { label: "Technical Guides", href: "/blog" },
      { label: "Contact Desk", href: "/contact" },
    ],
    faqTitle: `${product.partNumber} Ordering & Quoting FAQs`,
    faqSubtitle: `Key quotation details for ${product.oem} ${product.title}.`,
    faqs: [
      {
        question: `How do I request pricing for ${product.oem} ${product.partNumber}?`,
        answer: `Use the Request a Quote form on this page with your required quantity and business email, or send the part number (${product.partNumber}) and machine model directly to sales@turbinx.com.`,
      },
      {
        question: `What condition options are quoted for ${product.partNumber}?`,
        answer: `Currently indexed under "${product.condition}". Based on project timelines and OEM stock, TurbinX confirms exact condition grading and inspection records in your formal commercial quotation.`,
      },
      {
        question: `Can TurbinX confirm fitment for my ${product.subcategory} application?`,
        answer: `Yes. Include your turbine frame, cabinet series, or nameplate details in the quote notes so our technical team can verify compatibility prior to order.`,
      },
      {
        question: `Does ${product.oem} ${product.partNumber} ship internationally with export docs?`,
        answer:
          "Yes. TurbinX coordinates air and sea freight worldwide with commercial invoices, packing manifests, and conformity documentation.",
      },
    ],
  };
}
