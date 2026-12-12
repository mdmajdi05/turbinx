"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CatalogEditorialFaqSection } from "@/components/common/CatalogEditorialFaqSection";
import { ArrowRightIcon } from "@/components/common/Icons";
import { TOTAL_DIRECTORY_BRANDS_COUNT } from "@/lib/catalog";
import catalogSeoData from "@/data/catalogSeo.json";
const { CATEGORIES_EDITORIAL_FAQ } = catalogSeoData;
import {
  FSG_CATEGORIES,
  INDUSTRY_SECTORS,
  PRODUCT_CATEGORIES,
} from "@/lib/catalog";
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import { CategoryCard } from "./CategoryCard";

export function CategoriesPageView() {
  const [query, setQuery] = useState("");
  const [activeCatalogTab, setActiveCatalogTab] = useState<"industries" | "fsg">(
    "industries",
  );

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCT_CATEGORIES;

    return PRODUCT_CATEGORIES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <>
      <section className="bg-surface-subtle py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted">
              <Link href="/" className="transition hover:text-brand">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-navy">Categories</span>
            </nav>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              All Industrial <span className="text-brand">System Categories</span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-body">
              Explore all {PRODUCT_CATEGORIES.length} product groups (
              {TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} indexed parts across{" "}
              {TOTAL_DIRECTORY_BRANDS_COUNT} OEM brands) covering gas turbine
              components, compressors, valves, automation controls,
              instrumentation, and MRO consumables.
            </p>
          </div>

          {/* Category Search Box */}
          <div className="w-full max-w-sm">
            <label htmlFor="category-search" className="sr-only">
              Filter categories
            </label>
            <input
              id="category-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by category, part type, or keyword..."
              className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-navy shadow-2xs placeholder:text-slate-400 focus:border-brand focus:outline-none"
            />
          </div>
        </div>

        {/* All Categories Grid */}
        {filteredCategories.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-line bg-white p-10 text-center">
            <p className="text-sm font-semibold text-navy">
              No matching categories found for &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 inline-flex items-center rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                showDetails
                href={`/category/${category.slug}`}
              />
            ))}
          </div>
        )}

        {/* Company Industries & FSG Classifications from Company Category Data */}
        <div className="mt-14 rounded-2xl border border-line bg-white p-6 shadow-2xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-navy">
                Industry Sectors &amp; FSG / FSC Classifications
              </h2>
              <p className="mt-1 text-xs text-muted">
                Browse industrial operating environments ({INDUSTRY_SECTORS.length}{" "}
                sectors) and Federal Supply Group classifications ({FSG_CATEGORIES.length}{" "}
                FSG divisions).
              </p>
            </div>
            <div className="inline-flex rounded-xl border border-line bg-surface-subtle p-1">
              <button
                type="button"
                onClick={() => setActiveCatalogTab("industries")}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeCatalogTab === "industries"
                    ? "bg-brand text-white shadow-2xs"
                    : "text-body hover:text-navy"
                }`}
              >
                Industries ({INDUSTRY_SECTORS.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveCatalogTab("fsg")}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeCatalogTab === "fsg"
                    ? "bg-brand text-white shadow-2xs"
                    : "text-body hover:text-navy"
                }`}
              >
                FSG / FSC Divisions ({FSG_CATEGORIES.length})
              </button>
            </div>
          </div>

          {activeCatalogTab === "industries" ? (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {INDUSTRY_SECTORS.map((ind) => (
                <div
                  key={ind.id}
                  className="flex flex-col justify-between rounded-xl border border-line/80 bg-surface-subtle/50 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-navy">
                        {ind.name}
                      </h3>
                      <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[10px] font-bold text-brand">
                        {ind.partCount.toLocaleString("en-US")} parts
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-body">
                      {ind.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {ind.keyParts.map((part) => (
                        <span
                          key={part}
                          className="rounded-md border border-line bg-white px-2 py-0.5 text-[10.5px] font-medium text-navy"
                        >
                          {part}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    href="/products"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand transition hover:text-brand-dark"
                  >
                    <span>Browse {ind.name} Spares</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FSG_CATEGORIES.map((fsg) => (
                <div
                  key={fsg.id}
                  className="flex flex-col justify-between rounded-xl border border-line/80 bg-surface-subtle/50 p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-navy px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                        FSG {fsg.fsg} · FSC {fsg.fsc}
                      </span>
                      <span className="text-[11px] font-bold text-brand tabular-nums">
                        {fsg.partCount.toLocaleString("en-US")} parts
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-sm font-bold text-navy">
                      {fsg.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-body">
                      {fsg.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom RFQ Callout */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-navy p-7 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-lg font-bold text-white">
              Need a specific part number or drawing quoted?
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Submit your OEM part reference, frame, and quantity on our Quick RFQ
              desk for availability and lead-time confirmation.
            </p>
          </div>
          <Link
            href="/#quick-rfq"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            <span>Request a Quote</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
      </section>

      <CatalogEditorialFaqSection data={CATEGORIES_EDITORIAL_FAQ} />
    </>
  );
}
