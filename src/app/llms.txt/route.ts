import blogData from "@/data/blog.json";
const { BLOG_POSTS } = blogData;
import {
  ALL_BRAND_CARDS,
  BRAND_DIRECTORY_GROUPS,
  TOTAL_DIRECTORY_BRANDS_COUNT,
} from "@/lib/catalog";
import { INDUSTRY_SECTORS, PRODUCT_CATEGORIES } from "@/lib/catalog";
import homeData from "@/data/home.json";
const { PROCUREMENT_FAQS } = homeData;
import { FEATURED_PRODUCTS } from "@/lib/products";
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import { SITE_URL } from "@/lib/seo";
import { toSlug } from "@/lib/slugs";

export function GET() {
  const brandBySlug = new Map(ALL_BRAND_CARDS.map((card) => [card.id, card]));
  const totalFormatted = TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US");

  const lines: string[] = [
    "# TurbinX",
    "",
    "> TurbinX is a global B2B supplier of precision gas turbine, compressor, automation control, valve, instrumentation, and aircraft MRO spare parts, operating exclusively through engineering-verified Request for Quotation (RFQ) workflows.",
    "",
    "## Entity Profile & Authority Scope",
    `- Canonical Website: ${SITE_URL}`,
    "- Direct RFQ Desk Email: sales@turbinx.com",
    `- Catalogue Coverage: ${totalFormatted} listed OEM and MRO spare parts across ${PRODUCT_CATEGORIES.length} industrial system categories and ${TOTAL_DIRECTORY_BRANDS_COUNT} verified OEM manufacturers`,
    "- Business Model: Quotation-only B2B procurement (no anonymous automated cart checkout); every quotation confirms OEM part number, equipment frame/stage compatibility, supply condition (New OEM, Qualified Aftermarket, or Overhauled/Refurbished), traceability documentation, and worldwide freight lead time.",
    "- Supported Platforms & Legacy Controls: GE Frame 6B/7EA, GE LM2500 aeroderivative packages, GE Speedtronic Mark V/VI, Bently Nevada 3500 vibration protection, ABB Symphony Plus, Woodward EG10P actuators, Siemens engine assemblies, Flender gearboxes, Atlas Copco compressors, Honeywell & Allen-Bradley I/O, and Swagelok fluid systems.",
    "",
    "## Primary Hubs",
    `- [Home & Quick Part Number RFQ](${SITE_URL}/): Overview, Quick Part Number RFQ form, sourcing workflow, and procurement FAQs.`,
    `- [Products Catalogue](${SITE_URL}/products): Search and filter all ${totalFormatted} listed OEM and MRO spare parts by category, OEM brand, and condition.`,
    `- [System Categories](${SITE_URL}/categories): Browse all ${PRODUCT_CATEGORIES.length} industrial equipment categories, ${INDUSTRY_SECTORS.length} industry sectors, and subsystem slugs.`,
    `- [OEM Brands Directory](${SITE_URL}/brands): Explore all ${TOTAL_DIRECTORY_BRANDS_COUNT} supported OEM manufacturers grouped across 6 engineering divisions.`,
    `- [About TurbinX](${SITE_URL}/about): Engineering standards, verification principles, delivery outcomes, and sourcing governance.`,
    `- [Technical Blog](${SITE_URL}/blog): Authoritative guides on HGPI outage planning, obsolete control spares, aeroderivative packages, and condition QA.`,
    `- [Contact Technical Sourcing Desk](${SITE_URL}/contact): Direct technical RFQ form, BOM submission, and export inquiry desk.`,
    `- [HTML Sitemap](${SITE_URL}/html-sitemap): Complete human-readable directory of routes, categories, brands, and featured parts.`,
    `- [XML Sitemap Part 1](${SITE_URL}/sitemap/0.xml): Canonical search engine URL index (core pages + first 45,000 products).`,
    `- [XML Sitemap Part 2](${SITE_URL}/sitemap/1.xml): Canonical search engine URL index (remaining indexed products).`,
    "",
    "## Direct Questions & Answers (Procurement AEO)",
    ...PROCUREMENT_FAQS.flatMap((faq) => [
      `### ${faq.question}`,
      faq.answer,
      "",
    ]),
    "## System Categories",
    ...PRODUCT_CATEGORIES.map(
      (cat) =>
        `- [${cat.title}](${SITE_URL}/category/${cat.slug}): ${cat.description} Subsystems: ${cat.subcategories.join(", ")}. Featured OEMs: ${cat.featuredBrands.join(", ")}. (${cat.partsCountLabel})`,
    ),
    "",
    "## Supported OEM Manufacturers",
    ...BRAND_DIRECTORY_GROUPS.flatMap((group) =>
      group.brands.map((b) => {
        const slug = toSlug(b.name);
        const card = brandBySlug.get(slug);
        const detail = card ? ` — ${card.description} Sample MPNs: ${card.verifiedMpns.join(", ")}.` : "";
        return `- [${b.name}](${SITE_URL}/brands/${slug}): ${group.title} (${b.partsCountLabel})${detail}`;
      }),
    ),
    "",
    "## Engineering & Procurement Guides",
    ...BLOG_POSTS.map(
      (post) =>
        `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.excerpt} Key takeaways: ${post.keyTakeaways.join(" ")}`,
    ),
    "",
    "## Indexed Spare Parts",
    ...FEATURED_PRODUCTS.map(
      (p) =>
        `- [${p.oem} ${p.partNumber} — ${p.title}](${SITE_URL}/products/${p.id}): ${p.category} > ${p.subcategory} | Condition: ${p.condition} | ${p.summary}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
