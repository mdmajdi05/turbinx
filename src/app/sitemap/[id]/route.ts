import blogData from "@/data/blog.json";
import { ALL_BRAND_CARDS, PRODUCT_CATEGORIES } from "@/lib/catalog";
import { getAllProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/seo";
import {
  PRODUCTS_PER_SITEMAP,
  SITEMAP_LAST_MODIFIED,
  getSitemapIds,
  getUniqueSubcategorySlugs,
} from "@/lib/sitemapConfig";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const { BLOG_POSTS } = blogData;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

interface SitemapUrlEntry {
  url: string;
  lastModified?: Date;
  changeFrequency: string;
  priority: number;
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id: rawParam } = await context.params;
  const cleaned = rawParam.replace(/\.xml$/i, "");
  const resolvedId = Number.parseInt(cleaned, 10);

  const validIds = getSitemapIds().map((entry) => entry.id);
  if (
    !/^\d+$/.test(cleaned) ||
    Number.isNaN(resolvedId) ||
    !validIds.includes(resolvedId)
  ) {
    return new Response("Sitemap not found", { status: 404 });
  }

  const entries = new Map<string, SitemapUrlEntry>();

  function addEntry(
    path: string,
    changeFrequency: string,
    priority: number,
    lastModified?: Date,
  ) {
    const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
    if (!entries.has(url)) {
      entries.set(url, {
        url,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency,
        priority,
      });
    }
  }

  if (resolvedId === 0) {
    // Static primary pages
    addEntry("/", "weekly", 1.0, SITEMAP_LAST_MODIFIED);
    addEntry("/products", "daily", 0.9, SITEMAP_LAST_MODIFIED);
    addEntry("/categories", "weekly", 0.9, SITEMAP_LAST_MODIFIED);
    addEntry("/brands", "weekly", 0.9, SITEMAP_LAST_MODIFIED);
    addEntry("/blog", "weekly", 0.8, SITEMAP_LAST_MODIFIED);
    addEntry("/about", "monthly", 0.7, SITEMAP_LAST_MODIFIED);
    addEntry("/contact", "monthly", 0.7, SITEMAP_LAST_MODIFIED);
    addEntry("/html-sitemap", "weekly", 0.5, SITEMAP_LAST_MODIFIED);

    // Canonical category & non-redirecting subcategory slug pages
    for (const category of PRODUCT_CATEGORIES) {
      addEntry(`/category/${category.slug}`, "weekly", 0.85, SITEMAP_LAST_MODIFIED);
    }
    for (const subSlug of getUniqueSubcategorySlugs()) {
      addEntry(`/category/${subSlug}`, "weekly", 0.75, SITEMAP_LAST_MODIFIED);
    }

    // All OEM brand slug pages
    for (const brand of ALL_BRAND_CARDS) {
      addEntry(`/brands/${brand.id}`, "weekly", 0.8, SITEMAP_LAST_MODIFIED);
    }

    // Blog article slug pages
    for (const post of BLOG_POSTS) {
      const parsed = new Date(post.publishedAt);
      const lastMod = Number.isNaN(parsed.getTime())
        ? SITEMAP_LAST_MODIFIED
        : parsed;
      addEntry(`/blog/${post.slug}`, "monthly", 0.7, lastMod);
    }
  }

  const allProducts = getAllProducts();
  const start = resolvedId * PRODUCTS_PER_SITEMAP;
  const end = start + PRODUCTS_PER_SITEMAP;
  for (const product of allProducts.slice(start, end)) {
    addEntry(`/products/${product.id}`, "weekly", 0.7);
  }

  const urlNodes = Array.from(entries.values())
    .map((item) => {
      const lastModTag = item.lastModified
        ? `\n    <lastmod>${item.lastModified.toISOString()}</lastmod>`
        : "";
      return `  <url>
    <loc>${escapeXml(item.url)}</loc>${lastModTag}
    <changefreq>${item.changeFrequency}</changefreq>
    <priority>${item.priority}</priority>
  </url>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}
