"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/Icons";
import homeData from "@/data/home.json";
const { PRODUCTS_SECTION_COPY } = homeData;
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import type { CatalogQueryResult, ProductCatalogItem } from "@/types";
import { CustomPartRfqCard } from "./CustomPartRfqCard";
import { ProductCard } from "./ProductCard";

export function HomeProductsSection({
  featuredProducts,
}: {
  featuredProducts: ProductCatalogItem[];
}) {
  const [query, setQuery] = useState("");
  const [searchResult, setSearchResult] = useState<{
    query: string;
    items: ProductCatalogItem[];
  } | null>(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) return;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      const params = new URLSearchParams({
        q: trimmed,
        pageSize: "6",
        page: "1",
      });
      fetch(`/api/products?${params.toString()}`, { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : Promise.reject(res.statusText)))
        .then((data: CatalogQueryResult) => {
          setSearchResult({ query: trimmed, items: data.items });
        })
        .catch(() => {});
    }, 200);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const trimmedQuery = query.trim();
  const displayedProducts =
    trimmedQuery && searchResult && searchResult.query === trimmedQuery
      ? searchResult.items
      : featuredProducts;

  return (
    <section
      id="products"
      className="border-b border-line bg-surface-subtle py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Search Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1 text-[11px] font-bold tracking-wider text-brand uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <span>{PRODUCTS_SECTION_COPY.badge}</span>
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {PRODUCTS_SECTION_COPY.titlePrefix}{" "}
              <span className="text-brand">
                {PRODUCTS_SECTION_COPY.titleHighlight}
              </span>
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-body">
              {PRODUCTS_SECTION_COPY.subtitle}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
            <div className="w-full sm:w-72">
              <label htmlFor="home-product-search" className="sr-only">
                Search spare parts by name, OEM, or part number
              </label>
              <input
                id="home-product-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search part number, OEM, category..."
                className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-navy shadow-2xs placeholder:text-slate-400 focus:border-brand focus:outline-none"
              />
            </div>

            <Link
              href="/products"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-xs font-semibold text-navy shadow-2xs transition hover:border-brand/40 hover:text-brand"
            >
              <span>
                View all {TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} indexed
              </span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Product Cards Grid */}
        {displayedProducts.length === 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <CustomPartRfqCard
              searchQuery={trimmedQuery}
              onReset={() => setQuery("")}
            />
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Explore More Products Pill Button */}
        <div className="mt-11 flex justify-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(15,107,78,0.45)] transition hover:bg-brand-dark"
          >
            <span>{PRODUCTS_SECTION_COPY.exploreMoreLabel}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
