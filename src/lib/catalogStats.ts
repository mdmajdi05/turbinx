import { FEATURED_PRODUCTS } from "@/data/products";

export const TOTAL_CATALOG_PRODUCTS = FEATURED_PRODUCTS.length;

export function getCategoryProductCount(categorySlug: string): number {
  return FEATURED_PRODUCTS.filter((p) => p.categorySlug === categorySlug)
    .length;
}

export function getOemProductCount(oemName: string): number {
  const target = oemName.trim().toLowerCase();
  return FEATURED_PRODUCTS.filter(
    (p) => p.oem.trim().toLowerCase() === target,
  ).length;
}

export function formatCategoryPartsBadge(count: number): string {
  return `${count} ${count === 1 ? "PART" : "PARTS"}`;
}

export function formatPartsCount(count: number): string {
  return `${count} ${count === 1 ? "part" : "parts"}`;
}

export function formatListedParts(count: number): string {
  return `${count} ${count === 1 ? "Listed Part" : "Listed Parts"}`;
}
