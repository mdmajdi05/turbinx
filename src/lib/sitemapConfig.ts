import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import { getAllProducts } from "@/lib/products";
import { CATEGORY_SLUG_ALIASES, toSlug } from "@/lib/slugs";

/** Sitemap protocol allows up to 50,000 URLs per file. */
export const PRODUCTS_PER_SITEMAP = 45000;

/**
 * Date used for pages whose content is maintained as part of the current
 * catalogue build. Product records do not carry per-record timestamps, so
 * product URLs intentionally omit `lastModified` instead of sharing a
 * misleading uniform date.
 */
export const SITEMAP_LAST_MODIFIED = new Date("2026-12-12T00:00:00.000Z");

export function getSitemapIds(): { id: number }[] {
  const totalProducts = getAllProducts().length;
  const count = Math.max(1, Math.ceil(totalProducts / PRODUCTS_PER_SITEMAP));
  return Array.from({ length: count }, (_, id) => ({ id }));
}

/**
 * Subcategory slugs are shared across several system categories. The sitemap
 * lists each canonical `/category/[slug]` URL once so the same URL is not
 * submitted repeatedly under different parent categories.
 */
export function getUniqueSubcategorySlugs(): string[] {
  const categorySlugs = new Set(PRODUCT_CATEGORIES.map((category) => category.slug));

  return Array.from(
    new Set(
      PRODUCT_CATEGORIES.flatMap((category) =>
        category.subcategories.map((sub) => toSlug(sub)),
      ),
    ),
  ).filter(
    (slug) =>
      !categorySlugs.has(slug) &&
      !Object.prototype.hasOwnProperty.call(CATEGORY_SLUG_ALIASES, slug),
  );
}
