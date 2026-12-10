import { BLOG_POSTS } from "@/data/blog";
import { BRAND_DIRECTORY_GROUPS, TOTAL_DIRECTORY_BRANDS_COUNT } from "@/data/brands";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { FEATURED_PRODUCTS } from "@/data/products";
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import { SITE_URL } from "@/lib/seo";
import { toSlug } from "@/lib/slugs";

export function GET() {
  const lines: string[] = [
    "# TurbinX",
    "",
    "> Industrial gas turbine, compressor, automation, valve, instrumentation, and aircraft spare parts supply quoted strictly by exact OEM part number and engineering specification.",
    "",
    `- Website: ${SITE_URL}`,
    "- Direct RFQ Desk: sales@turbinx.com",
    `- Catalogue Coverage: ${TOTAL_CATALOG_PRODUCTS} listed parts across ${PRODUCT_CATEGORIES.length} system categories and ${TOTAL_DIRECTORY_BRANDS_COUNT} OEM manufacturers`,
    "",
    "## Primary Hubs",
    `- [Home](${SITE_URL}/): Overview, Quick Part Number RFQ desk, sourcing process, and FAQs.`,
    `- [Products Catalogue](${SITE_URL}/products): Search and filter all ${TOTAL_CATALOG_PRODUCTS} listed OEM and MRO spare parts.`,
    `- [System Categories](${SITE_URL}/categories): Browse all ${PRODUCT_CATEGORIES.length} industrial equipment categories.`,
    `- [OEM Brands Directory](${SITE_URL}/brands): Explore all ${TOTAL_DIRECTORY_BRANDS_COUNT} supported OEM manufacturers.`,
    `- [About TurbinX](${SITE_URL}/about): Who we are, engineering principles, and delivery results.`,
    `- [Technical Blog](${SITE_URL}/blog): Outage planning, obsolete controls, and procurement guides.`,
    `- [Contact Desk](${SITE_URL}/contact): Direct technical RFQ, BOM upload, and export inquiry form.`,
    `- [HTML Sitemap](${SITE_URL}/html-sitemap): Complete human-readable directory of all pages.`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml): Canonical search engine index.`,
    "",
    "## System Categories",
    ...PRODUCT_CATEGORIES.map(
      (cat) =>
        `- [${cat.title}](${SITE_URL}/category/${cat.slug}): ${cat.description} (${cat.partsCountLabel})`,
    ),
    "",
    "## Supported OEM Manufacturers",
    ...BRAND_DIRECTORY_GROUPS.flatMap((group) =>
      group.brands.map(
        (b) =>
          `- [${b.name}](${SITE_URL}/brands/${toSlug(b.name)}): ${group.title} (${b.partsCountLabel})`,
      ),
    ),
    "",
    "## Technical Guides",
    ...BLOG_POSTS.map(
      (post) =>
        `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.excerpt}`,
    ),
    "",
    "## Indexed Spare Parts",
    ...FEATURED_PRODUCTS.map(
      (p) =>
        `- [${p.oem} ${p.partNumber} — ${p.title}](${SITE_URL}/products/${p.id}): ${p.category} · ${p.subcategory} (${p.condition})`,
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
