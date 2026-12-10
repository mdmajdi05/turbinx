"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/Icons";
import { FEATURED_PRODUCTS, PRODUCTS_SECTION_COPY } from "@/data/products";
import { ProductCard } from "./ProductCard";

const HOMEPAGE_FEATURED_IDS = [
  "ge-g61b06",
  "ge-lm2500",
  "siemens-1-105-30179-11-000",
  "woodward-b9904-041",
  "abb-3bse031151r1",
  "bently-nevada-3500",
] as const;

const HOMEPAGE_PRODUCT_PREVIEW = HOMEPAGE_FEATURED_IDS.map((id) =>
  FEATURED_PRODUCTS.find((p) => p.id === id),
).filter((p): p is NonNullable<typeof p> => Boolean(p));

export function HomeProductsSection() {
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HOMEPAGE_PRODUCT_PREVIEW;
    return FEATURED_PRODUCTS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.partNumber.toLowerCase().includes(q) ||
        item.oem.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.subcategory.toLowerCase().includes(q),
    ).slice(0, 6);
  }, [query]);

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
              <span>View all {FEATURED_PRODUCTS.length} indexed</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-line bg-white p-10 text-center">
            <p className="text-sm font-semibold text-navy">
              No listed products matched &ldquo;{query}&rdquo;.
            </p>
            <p className="mt-1 text-xs text-muted">
              Submit the exact part number directly via our Quick RFQ form for
              custom sourcing across all {FEATURED_PRODUCTS.length} listed parts
              and 33 OEMs.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setQuery("")}
                className="rounded-lg border border-line bg-white px-4 py-2 text-xs font-semibold text-navy transition hover:bg-surface-subtle"
              >
                Reset Search
              </button>
              <Link
                href="/#quick-rfq"
                className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark"
              >
                Request Quote for &ldquo;{query}&rdquo;
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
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
