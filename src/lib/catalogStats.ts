import brandsJson from "@/data/brands.json";
import categoriesJson from "@/data/categories.json";

const CAT_DATA = categoriesJson as {
  categories: { slug: string; partCount: number }[];
};

const BRAND_DATA = brandsJson as {
  name: string;
  count: number;
}[];

const CATEGORY_COUNT_MAP: Record<string, number> = Object.fromEntries(
  CAT_DATA.categories.map((cat) => [cat.slug, cat.partCount]),
);

const OEM_COUNT_MAP: Record<string, number> = Object.fromEntries(
  BRAND_DATA.map((brand) => [brand.name.trim().toLowerCase(), brand.count]),
);

export const TOTAL_CATALOG_PRODUCTS = CAT_DATA.categories.reduce(
  (sum, cat) => sum + cat.partCount,
  0,
);

export function getCategoryProductCount(categorySlug: string): number {
  return CATEGORY_COUNT_MAP[categorySlug] ?? 0;
}

export function getOemProductCount(oemName: string): number {
  return OEM_COUNT_MAP[oemName.trim().toLowerCase()] ?? 0;
}

export function formatCategoryPartsBadge(count: number): string {
  const formatted = count.toLocaleString("en-US");
  return `${formatted} ${count === 1 ? "PART" : "PARTS"}`;
}

export function formatPartsCount(count: number): string {
  const formatted = count.toLocaleString("en-US");
  return `${formatted} ${count === 1 ? "part" : "parts"}`;
}

export function formatListedParts(count: number): string {
  const formatted = count.toLocaleString("en-US");
  return `${formatted} ${count === 1 ? "Listed Part" : "Listed Parts"}`;
}
