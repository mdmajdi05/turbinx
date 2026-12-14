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
import brandsJson from "@/data/brands.json";
import categoriesJson from "@/data/categories.json";
import {
  formatCategoryPartsBadge,
  formatListedParts,
  formatPartsCount,
  getCategoryProductCount,
  getOemProductCount,
  TOTAL_CATALOG_PRODUCTS,
} from "@/lib/catalogStats";
import { toSlug } from "@/lib/slugs";
import { buildSubcategoryHref } from "@/lib/productSeo";
import type {
  BrandDirectoryGroup,
  CatalogEditorialFaqData,
  CategoryIconKey,
  FeaturedBrandCard,
  ProductCatalogItem,
  ProductCategoryItem,
} from "@/types";

type RawCategory = Omit<ProductCategoryItem, "partsCountLabel">;

const CATEGORIES_DATA = categoriesJson as unknown as {
  categories: (RawCategory & { icon: CategoryIconKey })[];
  fsgCategories: {
    id: string;
    name: string;
    fsg: string;
    fsc: string;
    description: string;
    icon: string;
    partCount: number;
  }[];
  industries: {
    id: string;
    name: string;
    slug: string;
    icon: string;
    description: string;
    longDescription: string;
    partCount: number;
    keyParts: string[];
    clients: string[];
  }[];
  productCategories: {
    id: string;
    name: string;
    slug: string;
    type: string;
    industryIds: string[];
    description: string;
  }[];
  partCategories: {
    id: string;
    name: string;
    slug: string;
    type: string;
    manufacturer: string;
    industryIds?: string[];
    description?: string;
    sortOrder?: number;
  }[];
  siteCategories: {
    id: string;
    name: string;
    slug: string;
    group: string;
    description: string;
    partCount: number;
    image: string;
    icon: string;
    features: string[];
  }[];
  brandGroups: {
    name: string;
    slug: string;
    description: string;
    brands: string[];
  }[];
};

export const CATEGORIES_SECTION_COPY = {
  badge: "SYSTEM CATEGORIES",
  titlePrefix: "Browse by",
  titleHighlight: "System Category",
  subtitle: `Select a category across ${TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} indexed industrial and turbine parts to filter by system type, OEM manufacturer, or part number.`,
  exploreMoreLabel: "Explore All Categories",
} as const;

export const PRODUCT_CATEGORIES: ProductCategoryItem[] =
  CATEGORIES_DATA.categories.map((category) => ({
    ...category,
    partsCountLabel: formatCategoryPartsBadge(
      getCategoryProductCount(category.slug),
    ),
  }));

export const FSG_CATEGORIES = CATEGORIES_DATA.fsgCategories;
export const INDUSTRY_SECTORS = CATEGORIES_DATA.industries;
export const PRODUCT_HIGHLIGHT_CATEGORIES = CATEGORIES_DATA.productCategories;
export const PART_CATEGORY_GROUPS = CATEGORIES_DATA.partCategories;
export const SITE_SPECIALTY_CATEGORIES = CATEGORIES_DATA.siteCategories;
export const BRAND_GROUP_DEFINITIONS = CATEGORIES_DATA.brandGroups;

export interface CompanyBrandRecord {
  name: string;
  slug: string;
  group: string;
  count: number;
  categories: string[];
  aliases: string[];
  appCounts: Record<string, number>;
  apps: string[];
  verifiedMpns: string[];
  description: string;
}

export const COMPANY_BRAND_RECORDS = brandsJson as CompanyBrandRecord[];

const BRAND_LOGOS: Record<string, StaticImageData> = {
  aaf: aafLogo,
  abb: abbLogo,
  "aerodyne-controls": aerodyneControlsLogo,
  "ai-tek": aiTekLogo,
  airpax: airpaxLogo,
  "allen-bradley": allenBradleyLogo,
  allweiler: allweilerLogo,
  ametek: ametekLogo,
  "atlas-copco": atlasCopcoLogo,
  baldor: baldorLogo,
  "bently-nevada": bentlyNevadaLogo,
  chint: chintLogo,
  dynalco: dynalcoLogo,
  fanuc: fanucLogo,
  flender: flenderLogo,
  "ge-fanuc": geFanucLogo,
  ge: geLogo,
  gutor: gutorLogo,
  honeywell: honeywellLogo,
  "itt-goulds": ittGouldsLogo,
  jamesbury: jamesburyLogo,
  "leslie-controls": leslieControlsLogo,
  metso: metsoLogo,
  "milton-roy": miltonRoyLogo,
  panametrics: panametricsLogo,
  "pratt-whitney": prattWhitneyLogo,
  qualitrol: qualitrolLogo,
  rosemount: rosemountLogo,
  siemens: siemensLogo,
  swagelok: swagelokLogo,
  vicor: vicorLogo,
  woodward: woodwardLogo,
  "zenith-pumps": zenithPumpsLogo,
};

const BRAND_SPECIALTY_OVERRIDES: Record<string, string> = {
  ge: "Gas Turbines & Plant Hardware",
  flender: "Gearboxes, Bearings & Couplings",
  "pratt-whitney": "Aeroderivative & Speed Sensors",
  honeywell: "I/O Modules & Plant Controls",
  abb: "Controllers, Valves & Motors",
  woodward: "EG10P Actuators & Controls",
  various: "Multi-OEM Turbine Hot Stock",
  "allen-bradley": "SLC / CompactLogix & Probes",
  ametek: "Level Boards & Instruments",
  "milton-roy": "Controlled-Volume Metering Pumps",
  "bently-nevada": "3500 Rack & Vibration Monitors",
  "atlas-copco": "Air Compressors & Filters",
  swagelok: "Needle Valves & Tube Fittings",
  "ai-tek": "Active & Passive Speed Sensors",
  siemens: "Engine Assemblies & Motors",
  chint: "Relays, Breakers & Switchgear",
  "itt-goulds": "Industrial Process Pumps",
  metso: "Actuator Kits & Flow Control",
  alstom: "Heavy-Duty Gas & Steam Turbines",
  "solar-turbines": "Industrial Turbomachinery Spares",
  "ansaldo-energia": "Utility Power Turbine Components",
  allweiler: "Screw & Thermal Oil Pumps",
  baldor: "AC/DC Industrial Electric Motors",
  gutor: "Industrial UPS & DC Systems",
  "ge-fanuc": "Field Control & PLC Modules",
  qualitrol: "Transformer & Pressure Gauges",
  rosemount: "Pressure & Differential Transmitters",
  fanuc: "Control Modules & I/O",
  "aerodyne-controls": "Pneumatic & Fluid Valves",
  panametrics: "Moisture & Gas Analyzers",
  "leslie-controls": "Steam Regulators & Control Valves",
  aaf: "Gas Turbine Inlet Filtration",
  jamesbury: "Industrial Ball & Butterfly Valves",
  airpax: "Circuit Protection & Speed Probes",
  dynalco: "Tachometers & Turbine Monitors",
  vicor: "DC-DC Power Modules",
  "zenith-pumps": "Precision Gear Metering Pumps",
};

export const BRANDS_SECTION_COPY = {
  badge: "SUPPORTED OEMS & BRANDS",
  titlePrefix: "Trusted",
  titleHighlight: "Industrial Brands",
  subtitle: `${COMPANY_BRAND_RECORDS.length} OEM and industrial manufacturers spanning gas turbines, rotating equipment, automation controls, instrumentation, electrical motors, and flow control.`,
  exploreMoreLabel: "Explore More Brands",
} as const;

export const ALL_BRAND_CARDS: FeaturedBrandCard[] = COMPANY_BRAND_RECORDS.map(
  (record) => {
    const count = getOemProductCount(record.name);
    return {
      id: record.slug,
      name: record.name,
      categoryLabel: record.group,
      specialty:
        BRAND_SPECIALTY_OVERRIDES[record.slug] ??
        (record.categories.slice(0, 2).join(" & ") || record.group),
      description: record.description,
      verifiedMpns:
        record.verifiedMpns.length > 0 ? record.verifiedMpns : ["Quote by MPN"],
      partsCountLabel: formatListedParts(count > 0 ? count : record.count),
      categoriesCount: record.categories.length || 1,
      categories: record.categories,
      aliases: record.aliases,
      logo: BRAND_LOGOS[record.slug],
      logoAlt: `${record.name} logo`,
    };
  },
);

export const FEATURED_BRAND_CARDS: FeaturedBrandCard[] = ALL_BRAND_CARDS.slice(
  0,
  12,
);

export const BRAND_LOGO_BY_SLUG: Record<string, StaticImageData> = {
  ...BRAND_LOGOS,
};

export const BRAND_DIRECTORY_GROUPS: BrandDirectoryGroup[] =
  BRAND_GROUP_DEFINITIONS.map((group) => ({
    id: group.slug,
    title: group.name,
    brands: group.brands.map((brandName) => {
      const count = getOemProductCount(brandName);
      return {
        name: brandName,
        initial: brandName.charAt(0).toUpperCase(),
        partsCountLabel: count > 0 ? formatPartsCount(count) : "On RFQ",
      };
    }),
  }));

export const TOTAL_DIRECTORY_BRANDS_COUNT = COMPANY_BRAND_RECORDS.length;

export function getBrandInitials(name: string): string {
  return name
    .split(/[\s&-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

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
    quickLinks: [
      { label: "All Categories", href: "/categories" },
      { label: "All OEM Brands", href: "/brands" },
      { label: "Technical Blog", href: "/blog" },
      { label: "Contact Desk", href: "/contact" },
    ],
    faqTitle: `${categoryTitle} Procurement FAQs`,
    faqSubtitle: `Key compatibility and quoting details for ${categoryTitle.toLowerCase()} spares.`,
    faqs: [
      {
        question: `What part types are covered under ${categoryTitle}?`,
        answer: `${categoryTitle} includes ${subcategories.slice(0, 8).join(", ")}. You can filter directly by Part Type or Manufacturer in the sidebar above.`,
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
      ? verifiedMpns.slice(0, 4).join(", ")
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
    quickLinks: [
      { label: "All OEM Brands", href: "/brands" },
      { label: "System Categories", href: "/categories" },
      { label: "Technical Guides", href: "/blog" },
      { label: "Contact Desk", href: "/contact" },
    ],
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

export function getProductPageEditorialFaq(
  product: ProductCatalogItem,
): CatalogEditorialFaqData {
  const brandSlug = toSlug(product.oem);
  const subcategoryHref = buildSubcategoryHref(product.subcategory);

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
      { label: product.subcategory, href: subcategoryHref },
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
