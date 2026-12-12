import chunk01 from "@/data/products/chunk-01.json";
import chunk02 from "@/data/products/chunk-02.json";
import chunk03 from "@/data/products/chunk-03.json";
import chunk04 from "@/data/products/chunk-04.json";
import chunk05 from "@/data/products/chunk-05.json";
import chunk06 from "@/data/products/chunk-06.json";
import chunk07 from "@/data/products/chunk-07.json";
import chunk08 from "@/data/products/chunk-08.json";
import chunk09 from "@/data/products/chunk-09.json";
import chunk10 from "@/data/products/chunk-10.json";
import chunk11 from "@/data/products/chunk-11.json";
import chunk12 from "@/data/products/chunk-12.json";
import homeJson from "@/data/home.json";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import { toSlug } from "@/lib/slugs";
import type {
  CatalogQueryParams,
  CatalogQueryResult,
  ProductCatalogItem,
} from "@/types";

const PRODUCT_CHUNKS: ProductCatalogItem[][] = [
  chunk01 as ProductCatalogItem[],
  chunk02 as ProductCatalogItem[],
  chunk03 as ProductCatalogItem[],
  chunk04 as ProductCatalogItem[],
  chunk05 as ProductCatalogItem[],
  chunk06 as ProductCatalogItem[],
  chunk07 as ProductCatalogItem[],
  chunk08 as ProductCatalogItem[],
  chunk09 as ProductCatalogItem[],
  chunk10 as ProductCatalogItem[],
  chunk11 as ProductCatalogItem[],
  chunk12 as ProductCatalogItem[],
];

export const FEATURED_PRODUCTS: ProductCatalogItem[] = (
  chunk01 as ProductCatalogItem[]
).slice(0, 60);

let cachedAllProducts: ProductCatalogItem[] | null = null;
let cachedById: Map<string, ProductCatalogItem> | null = null;
let cachedByMpnSlug: Map<string, ProductCatalogItem> | null = null;

function ensureCatalogIndex() {
  if (cachedAllProducts && cachedById && cachedByMpnSlug) return;

  const combined: ProductCatalogItem[] = [];
  const byId = new Map<string, ProductCatalogItem>();
  const byMpn = new Map<string, ProductCatalogItem>();

  for (const chunk of PRODUCT_CHUNKS) {
    for (const item of chunk) {
      combined.push(item);
      byId.set(item.id, item);
      const mpnSlug = toSlug(item.partNumber);
      if (mpnSlug && !byMpn.has(mpnSlug)) {
        byMpn.set(mpnSlug, item);
      }
    }
  }

  cachedAllProducts = combined;
  cachedById = byId;
  cachedByMpnSlug = byMpn;
}

export function getAllProducts(): ProductCatalogItem[] {
  ensureCatalogIndex();
  return cachedAllProducts!;
}

export function getAllProductsCount(): number {
  return PRODUCT_CHUNKS.reduce((sum, chunk) => sum + chunk.length, 0);
}

export function getHomepagePreviewProducts(): ProductCatalogItem[] {
  ensureCatalogIndex();
  const ids =
    (homeJson as { HOMEPAGE_FEATURED_IDS?: string[] }).HOMEPAGE_FEATURED_IDS ??
    [
      "ge-g61b06",
      "ge-lm2500",
      "siemens-1-105-30179-11-000",
      "woodward-b9904-041",
      "abb-3bse031151r1",
      "bently-nevada-3500",
    ];
  const resolved = ids
    .map((id) => cachedById!.get(id))
    .filter((p): p is ProductCatalogItem => Boolean(p));
  return resolved.length > 0 ? resolved : FEATURED_PRODUCTS.slice(0, 6);
}

export function getProductBySlug(rawSlug: string): {
  product: ProductCatalogItem;
  isCanonical: boolean;
} | null {
  ensureCatalogIndex();
  const exact = cachedById!.get(rawSlug);
  if (exact) return { product: exact, isCanonical: true };

  const normalized = toSlug(decodeURIComponent(rawSlug));
  const byNormalized = cachedById!.get(normalized);
  if (byNormalized) return { product: byNormalized, isCanonical: false };

  const byMpn = cachedByMpnSlug!.get(normalized);
  if (byMpn) return { product: byMpn, isCanonical: false };

  return null;
}

export function getRelatedProducts(
  product: ProductCatalogItem,
  limit = 3,
): ProductCatalogItem[] {
  const results: ProductCatalogItem[] = [];
  for (const item of getAllProducts()) {
    if (item.id === product.id) continue;
    if (item.categorySlug === product.categorySlug) {
      results.push(item);
      if (results.length >= limit) break;
    }
  }
  return results;
}

export function queryCatalogProducts({
  categorySlug = "all",
  subcategory = "all",
  oem = "all",
  condition = "all",
  q = "",
  sort = "default",
  page = 1,
  pageSize = 24,
}: CatalogQueryParams = {}): CatalogQueryResult {
  const allProducts = getAllProducts();
  const totalCatalogCount = allProducts.length;
  const normalizedQuery = q.trim().toLowerCase();
  const normalizedOem = oem.trim().toLowerCase();
  const hasOemFilter = oem !== "all" && normalizedOem !== "";
  const hasCategoryFilter = categorySlug !== "all" && categorySlug !== "";
  const hasSubFilter = subcategory !== "all" && subcategory !== "";
  const hasConditionFilter = condition !== "all" && condition !== "";

  const categoryCounts: Record<string, number> = {};
  const subCountsMap = new Map<string, number>();
  const oemCountsMap = new Map<string, number>();
  const condCountsMap = new Map<string, number>();

  let totalInScope = 0;
  const matched: ProductCatalogItem[] = [];

  for (const item of allProducts) {
    const matchesOem =
      !hasOemFilter || item.oem.toLowerCase() === normalizedOem;
    const matchesCategory =
      !hasCategoryFilter || item.categorySlug === categorySlug;
    const matchesSub = !hasSubFilter || item.subcategory === subcategory;
    const matchesCondition =
      !hasConditionFilter || item.condition === condition;

    if (matchesOem) {
      categoryCounts[item.categorySlug] =
        (categoryCounts[item.categorySlug] ?? 0) + 1;
      totalInScope++;
    }

    if (matchesCategory && matchesOem) {
      subCountsMap.set(
        item.subcategory,
        (subCountsMap.get(item.subcategory) ?? 0) + 1,
      );
    }

    if (matchesCategory && matchesSub) {
      oemCountsMap.set(item.oem, (oemCountsMap.get(item.oem) ?? 0) + 1);
    }

    if (matchesCategory && matchesOem) {
      condCountsMap.set(
        item.condition,
        (condCountsMap.get(item.condition) ?? 0) + 1,
      );
    }

    if (!matchesOem || !matchesCategory || !matchesSub || !matchesCondition) {
      continue;
    }

    if (normalizedQuery) {
      const hit =
        item.partNumber.toLowerCase().includes(normalizedQuery) ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.oem.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.subcategory.toLowerCase().includes(normalizedQuery) ||
        item.summary.toLowerCase().includes(normalizedQuery);
      if (!hit) continue;
    }

    matched.push(item);
  }

  let sorted = matched;
  if (sort !== "default") {
    sorted = [...matched].sort((a, b) => {
      if (sort === "partNumber") return a.partNumber.localeCompare(b.partNumber);
      if (sort === "title") return a.title.localeCompare(b.title);
      return a.oem.localeCompare(b.oem);
    });
  }

  const safePageSize = Math.max(1, Math.min(pageSize, 60));
  const totalMatches = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalMatches / safePageSize));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const startIndex = (safePage - 1) * safePageSize;
  const items = sorted.slice(startIndex, startIndex + safePageSize);

  const activeCategoryObj = hasCategoryFilter
    ? PRODUCT_CATEGORIES.find((c) => c.slug === categorySlug)
    : null;

  const subcategoryCounts = activeCategoryObj
    ? activeCategoryObj.subcategories
        .filter((sub) => (subCountsMap.get(sub) ?? 0) > 0)
        .map((sub) => ({ name: sub, count: subCountsMap.get(sub) ?? 0 }))
    : Array.from(subCountsMap.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([name, count]) => ({ name, count }));

  const oemCounts = Array.from(oemCountsMap.entries()).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  );

  const conditionCounts = Array.from(condCountsMap.entries()).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  );

  return {
    items,
    totalMatches,
    totalInScope: hasOemFilter ? totalInScope : totalCatalogCount,
    totalCatalogCount,
    page: safePage,
    pageSize: safePageSize,
    totalPages,
    categoryCounts,
    subcategoryCounts,
    oemCounts,
    conditionCounts,
  };
}
