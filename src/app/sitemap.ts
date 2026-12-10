import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { ALL_BRAND_CARDS } from "@/data/brands";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { FEATURED_PRODUCTS } from "@/data/products";
import { SITE_URL } from "@/lib/seo";
import { toSlug } from "@/lib/slugs";

const SITE_LAST_MODIFIED = new Date("2026-12-10T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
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

  // Static primary pages
  addEntry("/", "weekly", 1.0);
  addEntry("/products", "daily", 0.9);
  addEntry("/categories", "weekly", 0.9);
  addEntry("/brands", "weekly", 0.9);
  addEntry("/blog", "weekly", 0.8);
  addEntry("/about", "monthly", 0.7);
  addEntry("/contact", "monthly", 0.7);
  addEntry("/html-sitemap", "weekly", 0.5);

  // Category & flat subcategory slug pages
  for (const category of PRODUCT_CATEGORIES) {
    addEntry(`/category/${category.slug}`, "weekly", 0.85);
    for (const sub of category.subcategories) {
      addEntry(`/category/${toSlug(sub)}`, "weekly", 0.75);
    }
  }

  // Brand slug pages (all 33 OEMs)
  for (const brand of ALL_BRAND_CARDS) {
    addEntry(`/brands/${brand.id}`, "weekly", 0.8);
  }

  // Product slug pages
  for (const product of FEATURED_PRODUCTS) {
    addEntry(`/products/${product.id}`, "weekly", 0.75);
  }

  // Blog article slug pages
  for (const post of BLOG_POSTS) {
    const parsed = new Date(post.publishedAt);
    const lastMod = Number.isNaN(parsed.getTime()) ? SITE_LAST_MODIFIED : parsed;
    addEntry(`/blog/${post.slug}`, "monthly", 0.7, lastMod);
  }

  return Array.from(entries.values());
}
