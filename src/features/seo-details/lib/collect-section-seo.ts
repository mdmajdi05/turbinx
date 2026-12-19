import fs from "node:fs";
import path from "node:path";
import aboutData from "@/data/about.json";
import blogData from "@/data/blog.json";
import catalogSeoData from "@/data/catalogSeo.json";
import contactData from "@/data/contact.json";
import homeData from "@/data/home.json";
import { ALL_BRAND_CARDS, PRODUCT_CATEGORIES } from "@/lib/catalog";
import { getHomepagePreviewProducts } from "@/lib/products";
import { buildProductDisplayName, buildProductImageAlt } from "@/lib/productSeo";
import type {
  SectionHeadingSummary,
  SectionImageItem,
  SectionLinkItem,
  SectionSeoDetail,
  SectionStatus,
} from "@/features/seo-details/types";

export type PageTemplateKey =
  | "home"
  | "products"
  | "categories"
  | "category-detail"
  | "brands"
  | "brand-detail"
  | "product-detail"
  | "about"
  | "contact"
  | "blog"
  | "blog-detail"
  | "html-sitemap"
  | "not-found"
  | "seo-details"
  | "system";

interface SectionBlueprint {
  id: string;
  sectionName: string;
  componentPath: string;
  description: string;
  resolvedHeadings: SectionHeadingSummary;
  resolvedParagraphs: string[];
  resolvedParagraphCount?: number;
  resolvedInternalLinks: SectionLinkItem[];
  resolvedExternalLinks: SectionLinkItem[];
  resolvedImages: SectionImageItem[];
  targetKeywords: string[];
  contentFocus: string;
  isUtility?: boolean;
}

function hasTemplateSyntax(value: string): boolean {
  return /[{}]/.test(value);
}

function stripStaticTags(input: string): string {
  if (hasTemplateSyntax(input)) return "";
  return input.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function extractStaticTags(source: string, tag: "h1" | "h2" | "h3" | "h4"): string[] {
  const regex = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi");
  const matches: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(source)) !== null) {
    const cleaned = stripStaticTags(match[1]);
    if (cleaned) matches.push(cleaned);
  }
  return matches;
}

function extractStaticParagraphs(source: string): string[] {
  const regex = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  const results: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(source)) !== null) {
    const cleaned = stripStaticTags(match[1]);
    if (cleaned && results.length < 4) results.push(cleaned);
  }
  return results;
}

function extractStaticLinks(source: string): {
  internal: SectionLinkItem[];
  external: SectionLinkItem[];
} {
  const internal: SectionLinkItem[] = [];
  const external: SectionLinkItem[] = [];

  const linkRegex = /<Link\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/Link>/gi;
  let match: RegExpExecArray | null;
  while ((match = linkRegex.exec(source)) !== null) {
    const href = match[1].trim();
    const label = stripStaticTags(match[2]) || href;
    if (!href || hasTemplateSyntax(href)) continue;
    if (href.startsWith("mailto:") || href.startsWith("http")) {
      external.push({ label: label.slice(0, 48), href });
    } else {
      internal.push({ label: label.slice(0, 48), href });
    }
  }

  const anchorRegex = /<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  while ((match = anchorRegex.exec(source)) !== null) {
    const href = match[1].trim();
    const label = stripStaticTags(match[2]) || href;
    if (!href || hasTemplateSyntax(href)) continue;
    if (/^(https?:|mailto:|tel:)/i.test(href)) {
      external.push({ label: label.slice(0, 48), href });
    } else {
      internal.push({ label: label.slice(0, 48), href });
    }
  }

  return { internal, external };
}

function analyzeComponentSource(blueprint: SectionBlueprint): SectionSeoDetail {
  const absolutePath = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    blueprint.componentPath,
  );
  let source = "";
  let fileExists = false;

  try {
    if (fs.existsSync(absolutePath)) {
      source = fs.readFileSync(absolutePath, "utf8");
      fileExists = true;
    }
  } catch {
    fileExists = false;
  }

  // Prefer resolved real data headings; fall back to clean static TSX headings only when non-template
  const staticHeadings: SectionHeadingSummary = fileExists
    ? {
        h1: extractStaticTags(source, "h1"),
        h2: extractStaticTags(source, "h2"),
        h3: extractStaticTags(source, "h3"),
        h4: extractStaticTags(source, "h4"),
      }
    : { h1: [], h2: [], h3: [], h4: [] };

  const headings: SectionHeadingSummary = {
    h1:
      blueprint.resolvedHeadings.h1.length > 0
        ? blueprint.resolvedHeadings.h1
        : staticHeadings.h1,
    h2:
      blueprint.resolvedHeadings.h2.length > 0
        ? blueprint.resolvedHeadings.h2
        : staticHeadings.h2,
    h3:
      blueprint.resolvedHeadings.h3.length > 0
        ? blueprint.resolvedHeadings.h3
        : staticHeadings.h3,
    h4:
      blueprint.resolvedHeadings.h4.length > 0
        ? blueprint.resolvedHeadings.h4
        : staticHeadings.h4,
  };

  const staticParagraphs = fileExists ? extractStaticParagraphs(source) : [];
  const paragraphs =
    blueprint.resolvedParagraphs.length > 0
      ? blueprint.resolvedParagraphs
      : staticParagraphs;

  const jsxParagraphTags = fileExists ? (source.match(/<p\b[^>]*>/gi) ?? []).length : 0;
  const paragraphCount =
    blueprint.resolvedParagraphCount ?? Math.max(paragraphs.length, jsxParagraphTags);

  const staticLinks = fileExists
    ? extractStaticLinks(source)
    : { internal: [], external: [] };

  const internalLinks =
    blueprint.resolvedInternalLinks.length > 0
      ? blueprint.resolvedInternalLinks
      : staticLinks.internal.slice(0, 8);
  const externalLinks =
    blueprint.resolvedExternalLinks.length > 0
      ? blueprint.resolvedExternalLinks
      : staticLinks.external.slice(0, 6);

  const internalLinksCount = Math.max(
    internalLinks.length,
    staticLinks.internal.length,
  );
  const externalLinksCount = Math.max(
    externalLinks.length,
    staticLinks.external.length,
  );

  const imageTagMatches = fileExists
    ? source.match(/<(Image|img)\b[\s\S]*?\/>/gi) ?? []
    : [];
  const missingAltCount = fileExists
    ? imageTagMatches.filter((tag) => !/\balt\s*=/.test(tag)).length
    : 0;

  const images = blueprint.resolvedImages;
  const imagesCount = Math.max(images.length, imageTagMatches.length);

  const notes: string[] = [];
  let status: SectionStatus = blueprint.isUtility ? "N/A" : "Optimized";

  if (!blueprint.isUtility) {
    if (missingAltCount > 0) {
      status = "Needs Attention";
      notes.push(`${missingAltCount} image tag(s) missing alt attribute.`);
    }
    if (headings.h1.length > 1) {
      status = "Needs Attention";
      notes.push(`Multiple H1 tags detected (${headings.h1.length}) in section.`);
    }
    if (
      headings.h1.length === 0 &&
      headings.h2.length === 0 &&
      headings.h3.length === 0
    ) {
      status = "Needs Attention";
      notes.push("No semantic heading tags (H1–H3) detected in this section.");
    }
  } else {
    notes.push("Non-indexed utility/system view excluded from organic search.");
  }

  return {
    id: blueprint.id,
    sectionName: blueprint.sectionName,
    fileName: path.basename(blueprint.componentPath),
    componentPath: blueprint.componentPath,
    description: blueprint.description,
    seoImportance: blueprint.isUtility ? "SEO: Utility" : "SEO: Important",
    headings,
    paragraphCount,
    paragraphs,
    internalLinksCount,
    internalLinks,
    externalLinksCount,
    externalLinks,
    imagesCount,
    images,
    missingAltCount,
    targetKeywords: blueprint.targetKeywords,
    contentFocus: blueprint.contentFocus,
    status,
    notes,
  };
}

function getTemplateBlueprints(templateKey: PageTemplateKey): SectionBlueprint[] {
  const { HERO_CONTENT, ABOUT_CONTENT, PRODUCTS_SECTION_COPY, PROCUREMENT_FAQS } =
    homeData;
  const { ABOUT_PAGE_HERO, WHO_WE_ARE_CONTENT } = aboutData;
  const { CONTACT_PAGE_HERO } = contactData;
  const {
    PRODUCTS_EDITORIAL_FAQ,
    CATEGORIES_EDITORIAL_FAQ,
    BRANDS_EDITORIAL_FAQ,
    ABOUT_EDITORIAL_FAQ,
  } = catalogSeoData;
  const { BLOG_POSTS } = blogData;

  const sampleProducts = getHomepagePreviewProducts().slice(0, 3);
  const sampleCategories = PRODUCT_CATEGORIES.slice(0, 3);
  const sampleBrands = ALL_BRAND_CARDS.slice(0, 3);
  const sampleBlog = BLOG_POSTS[0];

  const map: Record<PageTemplateKey, SectionBlueprint[]> = {
    home: [
      {
        id: "home-hero",
        sectionName: "Hero Section",
        componentPath: "src/features/home/components/HeroSection.tsx",
        description:
          "Primary H1 target keyword block, quick MPN RFQ intake, and category exploration links.",
        resolvedHeadings: {
          h1: [HERO_CONTENT.headline],
          h2: ["Quick Part Number RFQ"],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [HERO_CONTENT.description],
        resolvedParagraphCount: 2,
        resolvedInternalLinks: [
          { label: HERO_CONTENT.secondaryCta.label, href: HERO_CONTENT.secondaryCta.href },
          { label: "Browse Products", href: "/products" },
        ],
        resolvedExternalLinks: [
          { label: HERO_CONTENT.primaryCta.label, href: HERO_CONTENT.primaryCta.href },
        ],
        resolvedImages: [],
        targetKeywords: ["gas turbine spare parts", "aircraft spare parts", "OEM part number quote"],
        contentFocus: "Above-the-fold positioning for gas turbine, compressor, and aviation MRO spare parts.",
      },
      {
        id: "home-about",
        sectionName: "About Section",
        componentPath: "src/features/home/components/AboutSection.tsx",
        description:
          "Establishes brand entity authority, precision turbine imagery, and links to About.",
        resolvedHeadings: {
          h1: [],
          h2: [
            `${ABOUT_CONTENT.headlineLead} ${ABOUT_CONTENT.headlinePrefix} ${ABOUT_CONTENT.headlineHighlight}`,
          ],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [
          `${ABOUT_CONTENT.leadHighlight} ${ABOUT_CONTENT.leadRest}`,
          ...ABOUT_CONTENT.paragraphs,
        ],
        resolvedParagraphCount: 6,
        resolvedInternalLinks: [
          { label: ABOUT_CONTENT.ctaLabel, href: ABOUT_CONTENT.ctaHref },
        ],
        resolvedExternalLinks: [
          { label: ABOUT_CONTENT.secondaryCtaLabel, href: ABOUT_CONTENT.secondaryCtaHref },
        ],
        resolvedImages: [
          {
            src: "/images/about-turbine.webp",
            alt: ABOUT_CONTENT.imageAlt,
            priority: false,
          },
        ],
        targetKeywords: ["TurbinX industrial supply", "OEM traceability"],
        contentFocus: "Brand credibility, material integrity, and global export dispatch.",
      },
      {
        id: "home-categories",
        sectionName: "Categories Section",
        componentPath: "src/features/categories/components/HomeCategoriesSection.tsx",
        description:
          "Primary internal linking hub to all industrial system category landing pages.",
        resolvedHeadings: {
          h1: [],
          h2: ["Explore System Categories"],
          h3: sampleCategories.map((c) => c.title),
          h4: [],
        },
        resolvedParagraphs: [
          "Navigate verified equipment divisions across turbine parts, compressors, valves, automation controls, and instrumentation.",
        ],
        resolvedInternalLinks: [
          { label: "View All Categories", href: "/categories" },
          ...sampleCategories.map((c) => ({
            label: c.title,
            href: `/category/${c.slug}`,
          })),
        ],
        resolvedExternalLinks: [],
        resolvedImages: sampleCategories.map((c) => ({
          src: c.image,
          alt: c.imageAlt,
        })),
        targetKeywords: ["turbine parts", "compressor spares", "valves and actuators"],
        contentFocus: "Direct category crawl paths from the homepage to high-intent division pages.",
      },
      {
        id: "home-brands",
        sectionName: "Brands Section",
        componentPath: "src/features/brands/components/HomeBrandsSection.tsx",
        description:
          "Links directly to OEM manufacturer pages with verified brand logos and alt attributes.",
        resolvedHeadings: {
          h1: [],
          h2: ["Supported OEM Manufacturers"],
          h3: sampleBrands.map((b) => b.name),
          h4: [],
        },
        resolvedParagraphs: [
          "Supported OEM platforms across GE, Pratt & Whitney, Siemens, ABB, Honeywell, Flender, and Woodward.",
        ],
        resolvedInternalLinks: [
          { label: "All Supported Brands", href: "/brands" },
          ...sampleBrands.map((b) => ({
            label: b.name,
            href: `/brands/${b.id}`,
          })),
        ],
        resolvedExternalLinks: [],
        resolvedImages: [
          { src: "/images/brands/ge.webp", alt: "GE logo" },
        ],
        targetKeywords: ["GE gas turbine parts", "Siemens", "Woodward", "Bently Nevada"],
        contentFocus: "OEM manufacturer authority and internal links to /brands/[slug].",
      },
      {
        id: "home-products",
        sectionName: "Featured Products Section",
        componentPath: "src/features/products/components/HomeProductsSection.tsx",
        description:
          "Highlights core OEM MPNs with product images, internal links, and RFQ mailto actions.",
        resolvedHeadings: {
          h1: [],
          h2: [`${PRODUCTS_SECTION_COPY.titlePrefix} ${PRODUCTS_SECTION_COPY.titleHighlight}`],
          h3: sampleProducts.map((p) => buildProductDisplayName(p)),
          h4: [],
        },
        resolvedParagraphs: [PRODUCTS_SECTION_COPY.subtitle],
        resolvedInternalLinks: [
          { label: PRODUCTS_SECTION_COPY.exploreMoreLabel, href: "/products" },
          ...sampleProducts.map((p) => ({
            label: `${p.oem} ${p.partNumber}`,
            href: `/products/${p.id}`,
          })),
        ],
        resolvedExternalLinks: [],
        resolvedImages: sampleProducts
          .filter((p) => Boolean(p.image))
          .map((p) => ({
            src: p.image as string,
            alt: buildProductImageAlt(p),
          })),
        targetKeywords: ["LM2500 parts", "Bently Nevada 3500", "EG10P actuator"],
        contentFocus: "Featured SKU discovery and direct internal links to /products/[slug].",
      },
      {
        id: "home-faq",
        sectionName: "FAQ Section",
        componentPath: "src/features/home/components/FaqSection.tsx",
        description:
          "Paired with FAQPage JSON-LD schema with DOM-mounted answers for search & AI visibility.",
        resolvedHeadings: {
          h1: [],
          h2: ["Frequently Asked Procurement Questions"],
          h3: PROCUREMENT_FAQS.map((f) => f.question),
          h4: [],
        },
        resolvedParagraphs: PROCUREMENT_FAQS.slice(0, 3).map((f) => f.answer),
        resolvedParagraphCount: PROCUREMENT_FAQS.length + 1,
        resolvedInternalLinks: [],
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: ["RFQ spare parts process", "OEM traceability QA"],
        contentFocus: "Answers common procurement, condition grading, and export documentation questions.",
      },
    ],
    products: [
      {
        id: "products-catalog",
        sectionName: "Catalogue Header & Product Grid",
        componentPath: "src/features/products/components/ProductsPageView.tsx",
        description:
          "Server-rendered initial 24 products with crawlable category links and rel=prev/next pagination.",
        resolvedHeadings: {
          h1: ["Industrial Spare Products Catalogue"],
          h2: ["Looking for a specific OEM part number or drawing?"],
          h3: ["System Category", "Part Type", "Manufacturer / OEM", "Condition Option"],
          h4: [],
        },
        resolvedParagraphs: [
          "Filter verified gas turbine, compressor, valve, automation, instrumentation, and MRO parts across 10 system categories and 37 OEM manufacturers.",
        ],
        resolvedInternalLinks: [
          { label: "Home", href: "/" },
          { label: "Turbine Parts", href: "/category/turbine-parts" },
          { label: "Compressor Parts", href: "/category/compressor-parts" },
        ],
        resolvedExternalLinks: [],
        resolvedImages: sampleProducts
          .filter((p) => Boolean(p.image))
          .map((p, idx) => ({
            src: p.image as string,
            alt: buildProductImageAlt(p),
            priority: idx === 0,
          })),
        targetKeywords: ["industrial spare parts catalogue", "gas turbine parts list", "OEM MPN search"],
        contentFocus: "Faceted B2B catalogue browsing with crawlable initial SSR listings.",
      },
      {
        id: "products-faq",
        sectionName: "Editorial & FAQ Section",
        componentPath: "src/components/common/CatalogEditorialFaqSection.tsx",
        description:
          "Editorial procurement overview and DOM-mounted FAQs matching FAQPage JSON-LD.",
        resolvedHeadings: {
          h1: [],
          h2: [
            `${PRODUCTS_EDITORIAL_FAQ.titlePrefix} ${PRODUCTS_EDITORIAL_FAQ.titleHighlight}`,
            PRODUCTS_EDITORIAL_FAQ.faqTitle,
          ],
          h3: PRODUCTS_EDITORIAL_FAQ.faqs.map((f) => f.question),
          h4: [],
        },
        resolvedParagraphs: PRODUCTS_EDITORIAL_FAQ.paragraphs,
        resolvedInternalLinks: PRODUCTS_EDITORIAL_FAQ.quickLinks,
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: ["OEM MRO procurement", "spare parts condition grading"],
        contentFocus: "Topical depth and FAQ parity on catalogue pages.",
      },
    ],
    categories: [
      {
        id: "categories-grid",
        sectionName: "System Categories Directory",
        componentPath: "src/features/categories/components/CategoriesPageView.tsx",
        description:
          "Directory of all system categories, industry sectors, and FSG/FSC classifications.",
        resolvedHeadings: {
          h1: ["All Industrial System Categories"],
          h2: ["Industry Sectors & FSG / FSC Classifications"],
          h3: sampleCategories.map((c) => c.title),
          h4: [],
        },
        resolvedParagraphs: [
          "Explore all product groups covering gas turbine components, compressors, valves, automation controls, instrumentation, and MRO consumables.",
        ],
        resolvedInternalLinks: sampleCategories.map((c) => ({
          label: c.title,
          href: `/category/${c.slug}`,
        })),
        resolvedExternalLinks: [],
        resolvedImages: sampleCategories.map((c) => ({
          src: c.image,
          alt: c.imageAlt,
        })),
        targetKeywords: ["turbine parts categories", "compressor spares", "automation controls"],
        contentFocus: "Taxonomy hub linking to every canonical /category/[slug] route.",
      },
      {
        id: "categories-faq",
        sectionName: "Editorial & FAQ Section",
        componentPath: "src/components/common/CatalogEditorialFaqSection.tsx",
        description: "Category procurement guidance synced with FAQPage JSON-LD.",
        resolvedHeadings: {
          h1: [],
          h2: [
            `${CATEGORIES_EDITORIAL_FAQ.titlePrefix} ${CATEGORIES_EDITORIAL_FAQ.titleHighlight}`,
            CATEGORIES_EDITORIAL_FAQ.faqTitle,
          ],
          h3: CATEGORIES_EDITORIAL_FAQ.faqs.map((f) => f.question),
          h4: [],
        },
        resolvedParagraphs: CATEGORIES_EDITORIAL_FAQ.paragraphs,
        resolvedInternalLinks: CATEGORIES_EDITORIAL_FAQ.quickLinks,
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: ["FSG classifications", "industrial equipment divisions"],
        contentFocus: "Taxonomy explanation and procurement FAQs.",
      },
    ],
    "category-detail": [
      {
        id: "category-products",
        sectionName: "Category Catalogue & Subcategory Pills",
        componentPath: "src/features/products/components/ProductsPageView.tsx",
        description:
          "Category-scoped H1, subcategory links, and server-rendered initial 24 product listings.",
        resolvedHeadings: {
          h1: [sampleCategories[0]?.title ?? "Turbine Parts"],
          h2: ["Looking for a specific OEM part number or drawing?"],
          h3: ["System Category", "Part Type", "Manufacturer / OEM", "Condition Option"],
          h4: [],
        },
        resolvedParagraphs: [
          sampleCategories[0]?.description ??
            "Filtered category spare parts across our industrial catalogue with OEM verification.",
        ],
        resolvedInternalLinks: [
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
        ],
        resolvedExternalLinks: [],
        resolvedImages: sampleCategories.slice(0, 1).map((c) => ({
          src: c.image,
          alt: c.imageAlt,
          priority: true,
        })),
        targetKeywords: ["OEM category spares", "turbine subsystem components"],
        contentFocus: "Focused category & subcategory product discovery.",
      },
      {
        id: "category-faq",
        sectionName: "Category Editorial & FAQ Section",
        componentPath: "src/components/common/CatalogEditorialFaqSection.tsx",
        description: "Dynamic category FAQs synced with FAQPage JSON-LD.",
        resolvedHeadings: {
          h1: [],
          h2: ["Category Procurement Overview", "Category FAQs"],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [
          "Every category listing is matched against OEM part numbers, turbine frame stages, and technical drawing revisions before quotation.",
        ],
        resolvedInternalLinks: [{ label: "About TurbinX", href: "/about" }],
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: ["category sourcing guide", "frame compatibility"],
        contentFocus: "Division-specific technical context.",
      },
    ],
    brands: [
      {
        id: "brands-directory",
        sectionName: "OEM Brands Directory",
        componentPath: "src/features/brands/components/BrandsPageView.tsx",
        description: "Complete directory of 37 supported OEM manufacturers grouped across 6 systems.",
        resolvedHeadings: {
          h1: ["Supported OEM Brands & Manufacturers"],
          h2: ["Complete OEM Brand Index by System"],
          h3: sampleBrands.map((b) => b.name),
          h4: [],
        },
        resolvedParagraphs: [
          "Browse industrial OEM manufacturers supported by TurbinX across turbines, compressors, controls, and instrumentation.",
        ],
        resolvedInternalLinks: sampleBrands.map((b) => ({
          label: b.name,
          href: `/brands/${b.id}`,
        })),
        resolvedExternalLinks: [],
        resolvedImages: [{ src: "/images/brands/ge.webp", alt: "GE logo" }],
        targetKeywords: ["GE OEM parts", "Siemens", "Pratt & Whitney", "ABB", "Woodward"],
        contentFocus: "Manufacturer hub linking to all /brands/[slug] pages.",
      },
      {
        id: "brands-faq",
        sectionName: "Brands Editorial & FAQ Section",
        componentPath: "src/components/common/CatalogEditorialFaqSection.tsx",
        description: "OEM vs qualified aftermarket sourcing FAQs synced with FAQPage schema.",
        resolvedHeadings: {
          h1: [],
          h2: [
            `${BRANDS_EDITORIAL_FAQ.titlePrefix} ${BRANDS_EDITORIAL_FAQ.titleHighlight}`,
            BRANDS_EDITORIAL_FAQ.faqTitle,
          ],
          h3: BRANDS_EDITORIAL_FAQ.faqs.map((f) => f.question),
          h4: [],
        },
        resolvedParagraphs: BRANDS_EDITORIAL_FAQ.paragraphs,
        resolvedInternalLinks: BRANDS_EDITORIAL_FAQ.quickLinks,
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: ["OEM vs aftermarket spares", "brand part verification"],
        contentFocus: "Manufacturer sourcing guidance.",
      },
    ],
    "brand-detail": [
      {
        id: "brand-header",
        sectionName: "Brand Hero & Manufacturer Summary",
        componentPath: "src/features/brands/components/BrandDetailView.tsx",
        description: "Dynamic brand H1, brand logo, system group badge, and RFQ CTA.",
        resolvedHeadings: {
          h1: [`${sampleBrands[0]?.name ?? "GE"} Spare Parts`],
          h2: [`Source ${sampleBrands[0]?.name ?? "GE"} Parts by Part Number`],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [
          sampleBrands[0]?.description ??
            "Genuine OEM and aftermarket spare parts sourced and verified on quotation.",
        ],
        resolvedInternalLinks: [
          { label: "Home", href: "/" },
          { label: "Brands", href: "/brands" },
          { label: "Browse Full Catalogue", href: "/products" },
        ],
        resolvedExternalLinks: [],
        resolvedImages: [{ src: "/images/brands/ge.webp", alt: "GE logo" }],
        targetKeywords: ["OEM spare parts", "verified MPNs"],
        contentFocus: "Brand-level landing relevance and MPN sourcing summary.",
      },
      {
        id: "brand-catalog",
        sectionName: "Brand Product Grid",
        componentPath: "src/features/products/components/ProductsPageView.tsx",
        description: "Brand-filtered initial 24 MPNs with category facets and crawlable pagination.",
        resolvedHeadings: {
          h1: [],
          h2: ["Looking for a specific OEM part number or drawing?"],
          h3: ["System Category"],
          h4: [],
        },
        resolvedParagraphs: [
          "In-stock and quotable brand references scoped to this manufacturer.",
        ],
        resolvedInternalLinks: [{ label: "Products", href: "/products" }],
        resolvedExternalLinks: [],
        resolvedImages: sampleProducts.slice(0, 1).map((p) => ({
          src: p.image ?? "/images/categories/turbine-parts.webp",
          alt: buildProductImageAlt(p),
          priority: true,
        })),
        targetKeywords: ["OEM part numbers", "in-stock brand spares"],
        contentFocus: "Direct MPN internal linking for the selected OEM.",
      },
      {
        id: "brand-faq",
        sectionName: "Brand Editorial & FAQ Section",
        componentPath: "src/components/common/CatalogEditorialFaqSection.tsx",
        description: "Brand-specific RFQ description & FAQ synced with FAQPage schema.",
        resolvedHeadings: {
          h1: [],
          h2: ["Manufacturer Verification & Quoting", "Brand Procurement FAQs"],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [
          "Brand compatibility checks, revision matching, and dispatch timelines verified prior to quotation.",
        ],
        resolvedInternalLinks: [{ label: "About TurbinX", href: "/about" }],
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: ["brand procurement FAQs", "traceability"],
        contentFocus: "Brand-specific buyer questions.",
      },
    ],
    "product-detail": [
      {
        id: "product-detail-main",
        sectionName: "Product Hero, Specs & RFQ Form",
        componentPath: "src/features/products/components/ProductDetailView.tsx",
        description:
          "Canonical Product H1, breadcrumb trail, MPN/OEM spec table, priority image, and quote desk.",
        resolvedHeadings: {
          h1: [sampleProducts[0] ? buildProductDisplayName(sampleProducts[0]) : "OEM Product Detail"],
          h2: ["Request a Quote", "Related Spare Parts"],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [
          sampleProducts[0]?.summary ??
            "Catalogued under system category and subcategory with condition and availability verification.",
        ],
        resolvedInternalLinks: [
          { label: "Products", href: "/products" },
          {
            label: sampleProducts[0]?.category ?? "Category",
            href: `/category/${sampleProducts[0]?.categorySlug ?? "turbine-parts"}`,
          },
        ],
        resolvedExternalLinks: [
          { label: "Email Sourcing Desk", href: "mailto:sales@turbinx.com" },
        ],
        resolvedImages: sampleProducts[0]?.image
          ? [
              {
                src: sampleProducts[0].image,
                alt: buildProductImageAlt(sampleProducts[0]),
                priority: true,
              },
            ]
          : [],
        targetKeywords: ["OEM part number", "technical quotation", "supply condition"],
        contentFocus: "High-intent MPN landing page with clean Product JSON-LD.",
      },
      {
        id: "product-faq",
        sectionName: "Product Verification FAQ Section",
        componentPath: "src/components/common/CatalogEditorialFaqSection.tsx",
        description: "Product-level QA, revision check, and lead-time FAQs.",
        resolvedHeadings: {
          h1: [],
          h2: ["Technical Verification & Ordering", "Product Quoting FAQs"],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [
          "Submit your required quantity, preferred supply condition, and destination via the Request a Quote desk above.",
        ],
        resolvedInternalLinks: [{ label: "About TurbinX", href: "/about" }],
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: ["revision verification", "dispatch lead time"],
        contentFocus: "Reduces buyer friction on exact MPN verification.",
      },
    ],
    about: [
      {
        id: "about-hero",
        sectionName: "About Hero & Who We Are",
        componentPath: "src/features/about/components/AboutHeroSection.tsx",
        description: "Entity positioning, engineering principles, and internal links to catalogue.",
        resolvedHeadings: {
          h1: [`${ABOUT_PAGE_HERO.titlePrefix} ${ABOUT_PAGE_HERO.titleHighlight}`],
          h2: [`${WHO_WE_ARE_CONTENT.titlePrefix} ${WHO_WE_ARE_CONTENT.titleHighlight}`],
          h3: WHO_WE_ARE_CONTENT.pillars.map((p) => p.title),
          h4: [],
        },
        resolvedParagraphs: [
          ABOUT_PAGE_HERO.description,
          WHO_WE_ARE_CONTENT.lead,
          ...WHO_WE_ARE_CONTENT.paragraphs,
        ],
        resolvedInternalLinks: [
          { label: ABOUT_PAGE_HERO.secondaryCta.label, href: ABOUT_PAGE_HERO.secondaryCta.href },
          { label: ABOUT_PAGE_HERO.primaryCta.label, href: ABOUT_PAGE_HERO.primaryCta.href },
        ],
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: ["about TurbinX", "industrial MRO supplier"],
        contentFocus: "E-E-A-T and organizational trust signals.",
      },
      {
        id: "about-faq",
        sectionName: "About Editorial & FAQ Section",
        componentPath: "src/components/common/CatalogEditorialFaqSection.tsx",
        description: "About FAQs synced with FAQPage JSON-LD.",
        resolvedHeadings: {
          h1: [],
          h2: [
            `${ABOUT_EDITORIAL_FAQ.titlePrefix} ${ABOUT_EDITORIAL_FAQ.titleHighlight}`,
            ABOUT_EDITORIAL_FAQ.faqTitle,
          ],
          h3: ABOUT_EDITORIAL_FAQ.faqs.map((f) => f.question),
          h4: [],
        },
        resolvedParagraphs: ABOUT_EDITORIAL_FAQ.paragraphs,
        resolvedInternalLinks: ABOUT_EDITORIAL_FAQ.quickLinks,
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: ["OEM traceability", "export compliance"],
        contentFocus: "Company QA and compliance transparency.",
      },
    ],
    contact: [
      {
        id: "contact-hero",
        sectionName: "Contact Hero Section",
        componentPath: "src/features/contact/components/ContactHeroSection.tsx",
        description: "Technical RFQ desk overview and primary Contact H1.",
        resolvedHeadings: {
          h1: [`${CONTACT_PAGE_HERO.titlePrefix} ${CONTACT_PAGE_HERO.titleHighlight}`],
          h2: [],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [CONTACT_PAGE_HERO.description],
        resolvedInternalLinks: [{ label: "Products", href: "/products" }],
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: ["TurbinX contact", "industrial RFQ desk"],
        contentFocus: "Conversion-focused RFQ desk entry point.",
      },
      {
        id: "contact-form",
        sectionName: "Contact RFQ Desk Form",
        componentPath: "src/features/contact/components/ContactDeskForm.tsx",
        description: "RFQ intake form and direct mailto channel.",
        resolvedHeadings: { h1: [], h2: ["Submit a Technical RFQ"], h3: [], h4: [] },
        resolvedParagraphs: [
          "Our engineering sourcing specialists respond directly with availability, condition status, and export lead time.",
        ],
        resolvedInternalLinks: [{ label: "Explore 9 Categories", href: "/categories" }],
        resolvedExternalLinks: [{ label: "sales@turbinx.com", href: "mailto:sales@turbinx.com" }],
        resolvedImages: [],
        targetKeywords: ["request gas turbine quote", "sales@turbinx.com"],
        contentFocus: "Direct buyer inquiry capture.",
      },
    ],
    blog: [
      {
        id: "blog-list",
        sectionName: "Technical Guides Directory",
        componentPath: "src/features/blog/components/BlogListView.tsx",
        description: "Index of engineering and MRO procurement guides.",
        resolvedHeadings: {
          h1: ["Engineering & Procurement Blog"],
          h2: BLOG_POSTS.map((p) => p.title),
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [
          "Technical guides on gas turbine HGPI planning, Speedtronic & Bently Nevada obsolescence sourcing, condition grading, and industrial MRO procurement.",
        ],
        resolvedInternalLinks: BLOG_POSTS.map((p) => ({
          label: p.title,
          href: `/blog/${p.slug}`,
        })),
        resolvedExternalLinks: [],
        resolvedImages: sampleBlog
          ? [{ src: sampleBlog.image, alt: sampleBlog.title }]
          : [],
        targetKeywords: ["HGPI spare parts checklist", "Speedtronic Mark VI", "LM2500 MRO"],
        contentFocus: "Informational search capture linking into commercial MPN pages.",
      },
    ],
    "blog-detail": [
      {
        id: "blog-detail",
        sectionName: "Article Body & MPN Links",
        componentPath: "src/features/blog/components/BlogDetailView.tsx",
        description: "Full technical guide with referenced MPN links and related articles.",
        resolvedHeadings: {
          h1: [sampleBlog?.title ?? "Engineering Guide"],
          h2: ["Key Takeaways", "Related Guides"],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [
          sampleBlog?.excerpt ??
            "Detailed technical engineering guidance for plant and MRO teams.",
        ],
        resolvedInternalLinks: [{ label: "Blog", href: "/blog" }],
        resolvedExternalLinks: [],
        resolvedImages: sampleBlog
          ? [{ src: sampleBlog.image, alt: sampleBlog.title }]
          : [],
        targetKeywords: ["gas turbine outage planning", "obsolete control spares"],
        contentFocus: "Long-form technical authority paired with BlogPosting schema.",
      },
    ],
    "html-sitemap": [
      {
        id: "html-sitemap-view",
        sectionName: "HTML Site Directory",
        componentPath: "src/features/seo/components/HtmlSitemapView.tsx",
        description: "Human- and crawler-friendly directory of core pages, categories, brands, and featured parts.",
        resolvedHeadings: {
          h1: ["TurbinX Site Directory & HTML Sitemap"],
          h2: ["Core Site Pages", "System Categories"],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [
          "Complete structured index of core pages, industrial system categories, OEM manufacturers, technical guides, and listed spare parts.",
        ],
        resolvedInternalLinks: [
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Categories", href: "/categories" },
          { label: "Brands", href: "/brands" },
        ],
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: ["TurbinX sitemap", "industrial spare parts directory"],
        contentFocus: "Flat internal link discovery across all site sections.",
      },
    ],
    "not-found": [
      {
        id: "not-found-content",
        sectionName: "404 Diagnostic & Catalog Recovery",
        componentPath: "src/components/common/NotFoundContent.tsx",
        description: "Non-indexed recovery page with MPN search and links to categories, brands, and products.",
        resolvedHeadings: {
          h1: ["We Couldn't Locate That Page or Part Link"],
          h2: [
            "Browse Hardware Categories",
            "OEM Brands We Support",
            "Popular Verified Industrial Spares",
          ],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [
          "The URL may have moved or contains a typo. Search directly by Manufacturer Part Number (MPN) below, explore our verified divisions and OEM brands, or contact our sourcing desk for urgent help.",
        ],
        resolvedInternalLinks: [
          { label: "Back Home", href: "/" },
          { label: "Browse All Hardware", href: "/products" },
        ],
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: [],
        contentFocus: "User recovery from unmatched URLs.",
        isUtility: true,
      },
    ],
    "seo-details": [
      {
        id: "seo-details-ui",
        sectionName: "Internal SEO Audit Dashboard",
        componentPath: "src/features/seo-details/components/SeoDetailsClient.tsx",
        description: "Password-protected internal SEO diagnostic tool (noindex, nofollow).",
        resolvedHeadings: {
          h1: ["SEO Details & Technical Coverage"],
          h2: [
            "1. SEO Overview",
            "2. URL, Slug & Meta Information",
            "3. JSON-LD Schema Details",
            "4. Technical SEO Configuration",
            "5. SEO Issues & Warnings",
          ],
          h3: [],
          h4: [],
        },
        resolvedParagraphs: [
          "Centralized inspection of live route metadata, Open Graph tags, JSON-LD structured data, XML/HTML sitemaps, and detected SEO warnings.",
        ],
        resolvedInternalLinks: [{ label: "Home", href: "/" }],
        resolvedExternalLinks: [],
        resolvedImages: [],
        targetKeywords: [],
        contentFocus: "Internal technical SEO monitoring.",
        isUtility: true,
      },
    ],
    system: [],
  };

  return map[templateKey] ?? [];
}

export function collectPageSectionDetails(
  templateKey: PageTemplateKey,
): SectionSeoDetail[] {
  const blueprints = getTemplateBlueprints(templateKey);
  return blueprints.map(analyzeComponentSource);
}
