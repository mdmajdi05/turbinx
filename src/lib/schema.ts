import type { BlogPostItem } from "@/types";
import homeData from "@/data/home.json";
const { SITE_INFO } = homeData;
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { toSlug } from "@/lib/slugs";
import type { ProductCatalogItem } from "@/types";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const LOGO_URL = `${SITE_URL}/icon.png`;

const ORG_COUNTRY = process.env.NEXT_PUBLIC_ORG_COUNTRY?.trim() || "IN";
const ORG_REGION = process.env.NEXT_PUBLIC_ORG_REGION?.trim() || "";
const ORG_CITY = process.env.NEXT_PUBLIC_ORG_CITY?.trim() || "";
const ORG_STREET = process.env.NEXT_PUBLIC_ORG_STREET?.trim() || "";
const ORG_POSTAL_CODE = process.env.NEXT_PUBLIC_ORG_POSTAL_CODE?.trim() || "";
const ORG_PHONE = process.env.NEXT_PUBLIC_ORG_PHONE?.trim() || "";

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return pathOrUrl === "/" ? SITE_URL : `${SITE_URL}${pathOrUrl}`;
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: "TurbinX Industrial Parts & Engineering Supply",
    url: SITE_URL,
    email: SITE_INFO.email,
    slogan:
      "Precision Gas Turbine & Aircraft Spare Parts, Quoted to Specification",
    description:
      "TurbinX is a global B2B industrial spare parts supplier for gas turbines, compressors, control valves, automation electronics, instrumentation, and aviation MRO assemblies, operating strictly on engineering-verified Request for Quotation (RFQ) workflows.",
    areaServed: "Worldwide",
    publishingPrinciples: toAbsoluteUrl("/about"),
    knowsAbout: [
      "Gas Turbine Spare Parts",
      "Hot Gas Path Components",
      "GE Frame 6B and 7EA Spares",
      "LM2500 Aeroderivative Turbine Parts",
      "GE Speedtronic Mark V and Mark VI Controls",
      "Bently Nevada 3500 Vibration Monitoring",
      "Industrial Air Compressors and Dosing Pumps",
      "Control Valves and Electro-Hydraulic Actuators",
      "Legacy PLC and DCS Control Obsolescence",
      "Aviation MRO Spare Parts Procurement",
    ],
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
      width: 192,
      height: 192,
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: ORG_COUNTRY,
      ...(ORG_REGION ? { addressRegion: ORG_REGION } : {}),
      ...(ORG_CITY ? { addressLocality: ORG_CITY } : {}),
      ...(ORG_STREET ? { streetAddress: ORG_STREET } : {}),
      ...(ORG_POSTAL_CODE ? { postalCode: ORG_POSTAL_CODE } : {}),
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE_INFO.email,
      ...(ORG_PHONE ? { telephone: ORG_PHONE } : {}),
      areaServed: "Worldwide",
      availableLanguage: ["English"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "TurbinX Industrial & Gas Turbine Spare Parts Catalogue (RFQ)",
      url: toAbsoluteUrl("/products"),
    },
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_INFO.tagline,
    publisher: { "@id": ORG_ID },
    copyrightHolder: { "@id": ORG_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/products?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(
  faqs: { question: string; answer: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildCollectionPageSchema({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}): Record<string, unknown> {
  const pageUrl = toAbsoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#collection`,
    url: pageUrl,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1"],
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((entry, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: entry.name,
        url: toAbsoluteUrl(entry.path),
      })),
    },
  };
}

export function buildBlogPostingSchema(
  post: BlogPostItem,
): Record<string, unknown> {
  const parsed = new Date(post.publishedAt);
  const isoDate = Number.isNaN(parsed.getTime())
    ? "2026-12-01T00:00:00.000Z"
    : parsed.toISOString();
  const articleUrl = toAbsoluteUrl(`/blog/${post.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    headline: post.title,
    description: post.excerpt,
    abstract: `${post.excerpt} Key takeaways: ${post.keyTakeaways.join(" ")}`,
    articleSection: post.category,
    inLanguage: "en-US",
    keywords: [post.category, ...post.referencedMpns.map((m) => m.label)],
    about: [
      { "@type": "Thing", name: post.category },
      ...post.referencedMpns.map((m) => ({
        "@type": "Thing",
        name: m.label,
        url: toAbsoluteUrl(
          m.productSlug ? `/products/${m.productSlug}` : `/category/${m.categorySlug}`,
        ),
      })),
    ],
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "header p"],
    },
    image: [toAbsoluteUrl(post.image)],
    datePublished: isoDate,
    dateModified: isoDate,
    author: {
      "@type": "Organization",
      name: post.author,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
        width: 192,
        height: 192,
      },
    },
  };
}

function mapSchemaItemCondition(condition: string): string {
  const normalized = condition.toLowerCase();
  if (normalized.includes("refurbish") || normalized.includes("overhaul")) {
    return "https://schema.org/RefurbishedCondition";
  }
  if (normalized.includes("used") || normalized.includes("surplus")) {
    return "https://schema.org/UsedCondition";
  }
  return "https://schema.org/NewCondition";
}

export function buildAboutPageSchema(description: string): Record<string, unknown> {
  const pageUrl = toAbsoluteUrl("/about");
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${pageUrl}#about`,
    url: pageUrl,
    name: `About ${SITE_NAME}`,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    about: { "@id": ORG_ID },
    mainEntity: { "@id": ORG_ID },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1"],
    },
  };
}

export function buildContactPageSchema(description: string): Record<string, unknown> {
  const pageUrl = toAbsoluteUrl("/contact");
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${pageUrl}#contact`,
    url: pageUrl,
    name: `${SITE_NAME} Technical RFQ Desk & Contact`,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    mainEntity: { "@id": ORG_ID },
    potentialAction: {
      "@type": "CommunicateAction",
      name: "Request a Technical Quotation (RFQ)",
      target: {
        "@type": "EntryPoint",
        urlTemplate: pageUrl,
      },
    },
  };
}

export function buildProductSchema(
  product: ProductCatalogItem,
): Record<string, unknown> {
  const productUrl = toAbsoluteUrl(`/products/${product.id}`);
  const brandUrl = toAbsoluteUrl(`/brands/${toSlug(product.oem)}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: `${product.oem} ${product.partNumber} — ${product.title}`,
    mpn: product.partNumber,
    sku: product.id,
    description: product.summary,
    category: `${product.category} > ${product.subcategory}`,
    ...(product.image ? { image: [toAbsoluteUrl(product.image)] } : {}),
    url: productUrl,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    itemCondition: mapSchemaItemCondition(product.condition),
    brand: {
      "@type": "Brand",
      name: product.oem,
      url: brandUrl,
    },
    manufacturer: {
      "@type": "Organization",
      name: product.oem,
      url: brandUrl,
    },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: product.partLabel,
        value: product.partNumber,
      },
      {
        "@type": "PropertyValue",
        name: "System Category",
        value: product.category,
      },
      {
        "@type": "PropertyValue",
        name: "Part Type",
        value: product.subcategory,
      },
      {
        "@type": "PropertyValue",
        name: "Supply Condition",
        value: product.condition,
      },
      {
        "@type": "PropertyValue",
        name: "Availability",
        value: product.availability,
      },
      {
        "@type": "PropertyValue",
        name: "Procurement Model",
        value: "Request for Quotation (RFQ) — Quote-Based B2B Supply",
      },
    ],
    potentialAction: {
      "@type": "CommunicateAction",
      name: `Request a Quote for ${product.oem} ${product.partNumber}`,
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${productUrl}#request-quote`,
      },
    },
  };
}
