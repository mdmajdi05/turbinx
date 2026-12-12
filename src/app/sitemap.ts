import type { MetadataRoute } from "next";
import blogData from "@/data/blog.json";
const { BLOG_POSTS } = blogData;
import { ALL_BRAND_CARDS } from "@/lib/catalog";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import { getAllProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/seo";
import { toSlug } from "@/lib/slugs";

const SITE_LAST_MODIFIED = new Date("2026-12-11T00:00:00.000Z");
const PRODUCTS_PER_SITEMAP = 45000;

export async function generateSitemaps() {
  const totalProducts = getAllProducts().length;
  const extraProductSitemaps = Math.max(
    1,
    Math.ceil(totalProducts / PRODUCTS_PER_SITEMAP),
  );
  return Array.from({ length: extraProductSitemaps }, (_, idx) => ({
    id: idx,
  }));
}

export default async function sitemap({
  id,
}: {
  id: Promise<string>;
}): Promise<MetadataRoute.Sitemap> {
  const resolvedId = Number.parseInt(await id, 10) || 0;
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  function addEntry(
    path: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
    lastModified: Date = SITE_LAST_MODIFIED,
  ) {
    const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
    if (!entries.has(url)) {
      entries.set(url, {
        url,
        lastModified,
        changeFrequency,
        priority,
      });
    }
  }

  if (resolvedId === 0) {
    // Static primary pages
    addEntry("/", "weekly", 1.0);
    addEntry("/products", "daily", 0.9);
    addEntry("/categories", "weekly", 0.9);
    addEntry("/brands", "weekly", 0.9);
    addEntry("/blog", "weekly", 0.8);
    addEntry("/about", "monthly", 0.7);
    addEntry("/contact", "monthly", 0.7);
    addEntry("/html-sitemap", "weekly", 0.5);

    // Category & subcategory slug pages
    for (const category of PRODUCT_CATEGORIES) {
      addEntry(`/category/${category.slug}`, "weekly", 0.85);
      for (const sub of category.subcategories) {
        addEntry(`/category/${toSlug(sub)}`, "weekly", 0.75);
      }
    }

    // All OEM brand slug pages
    for (const brand of ALL_BRAND_CARDS) {
      addEntry(`/brands/${brand.id}`, "weekly", 0.8);
    }

    // Blog article slug pages
    for (const post of BLOG_POSTS) {
      const parsed = new Date(post.publishedAt);
      const lastMod = Number.isNaN(parsed.getTime())
        ? SITE_LAST_MODIFIED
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

  return Array.from(entries.values());
}
