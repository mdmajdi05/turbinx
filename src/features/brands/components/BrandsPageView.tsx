"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CatalogEditorialFaqSection } from "@/components/common/CatalogEditorialFaqSection";
import { ArrowRightIcon } from "@/components/common/Icons";
import {
  ALL_BRAND_CARDS,
  BRAND_DIRECTORY_GROUPS,
  BRAND_LOGO_BY_SLUG,
  TOTAL_DIRECTORY_BRANDS_COUNT,
} from "@/lib/catalog";
import catalogSeoData from "@/data/catalogSeo.json";
const { BRANDS_EDITORIAL_FAQ } = catalogSeoData;
import { toSlug } from "@/lib/slugs";
import { BrandCard } from "./BrandCard";

export function BrandsPageView() {
  const [query, setQuery] = useState("");
  const [selectedGroupTitle, setSelectedGroupTitle] = useState<string>("all");

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BRAND_DIRECTORY_GROUPS.filter(
      (group) =>
        selectedGroupTitle === "all" || group.title === selectedGroupTitle,
    )
      .map((group) => {
        if (!q) return group;
        const groupMatches = group.title.toLowerCase().includes(q);
        const matchingBrands = groupMatches
          ? group.brands
          : group.brands.filter((b) => b.name.toLowerCase().includes(q));
        return {
          ...group,
          brands: matchingBrands,
        };
      })
      .filter((group) => group.brands.length > 0);
  }, [query, selectedGroupTitle]);

  const filteredBrandCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_BRAND_CARDS.filter((b) => {
      const groupMatch =
        selectedGroupTitle === "all" || b.categoryLabel === selectedGroupTitle;
      if (!groupMatch) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.categoryLabel.toLowerCase().includes(q) ||
        b.specialty.toLowerCase().includes(q) ||
        b.verifiedMpns.some((mpn) => mpn.toLowerCase().includes(q))
      );
    });
  }, [query, selectedGroupTitle]);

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
              <span className="text-navy">Brands</span>
            </nav>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Supported OEM <span className="text-brand">Brands &amp; Manufacturers</span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-body">
              Browse all {TOTAL_DIRECTORY_BRANDS_COUNT} industrial manufacturers
              with verified brand cards across power generation turbines, rotating
              equipment, automation, instrumentation, motors, and flow control.
            </p>
          </div>

          {/* Search Filter */}
          <div className="w-full max-w-sm">
            <label htmlFor="brand-search" className="sr-only">
              Search OEM brands
            </label>
            <input
              id="brand-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brand, MPN, or system group..."
              className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-navy shadow-2xs placeholder:text-slate-400 focus:border-brand focus:outline-none"
            />
          </div>
        </div>

        {/* System Group Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedGroupTitle("all")}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedGroupTitle === "all"
                ? "bg-brand text-white shadow-xs"
                : "border border-line bg-white text-body hover:border-brand/40 hover:text-navy"
            }`}
          >
            All Brands ({ALL_BRAND_CARDS.length})
          </button>
          {BRAND_DIRECTORY_GROUPS.map((group) => {
            const active = selectedGroupTitle === group.title;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedGroupTitle(group.title)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-brand text-white shadow-xs"
                    : "border border-line bg-white text-body hover:border-brand/40 hover:text-navy"
                }`}
              >
                {group.title} ({group.brands.length})
              </button>
            );
          })}
        </div>

        {/* All 33 Brand Cards Grid with Real Brand Images */}
        {filteredBrandCards.length > 0 ? (
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-navy">
                OEM Manufacturer Catalogue Cards
              </h2>
              <span className="text-xs font-medium text-muted">
                Showing{" "}
                <span className="font-bold text-navy">
                  {filteredBrandCards.length}
                </span>{" "}
                brands with verified images
              </span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBrandCards.map((brand) => (
                <BrandCard
                  key={brand.id}
                  brand={brand}
                  href={`/brands/${brand.id}`}
                />
              ))}
            </div>
          </div>
        ) : null}

        {/* Complete 6-Group Brand Directory */}
        <div className="mt-14 rounded-2xl border border-line bg-white p-6 shadow-2xs sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-2 border-b border-line pb-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-navy">
                Complete Brand Directory by System
              </h2>
              <p className="mt-1 text-xs text-muted">
                Reference part counts across OEM platforms and industrial controls.
              </p>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
              {TOTAL_DIRECTORY_BRANDS_COUNT} Brands Indexed
            </span>
          </div>

          {filteredGroups.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-semibold text-navy">
                No matching brands found for &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedGroupTitle("all");
                }}
                className="mt-4 inline-flex items-center rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {filteredGroups.map((group) => (
                <div key={group.id}>
                  <div className="flex items-center justify-between gap-3 border-b-2 border-brand/25 pb-3">
                    <h3 className="text-base font-bold text-navy">
                      {group.title}
                    </h3>
                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-soft px-2 text-xs font-bold text-brand">
                      {group.brands.length}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {group.brands.map((brand) => {
                      const slug = toSlug(brand.name);
                      const logo = BRAND_LOGO_BY_SLUG[slug];

                      return (
                        <li key={brand.name}>
                          <Link
                            href={`/brands/${slug}`}
                            className="group flex items-center justify-between gap-3 rounded-xl px-2.5 py-2 transition hover:bg-brand hover:text-white"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              {logo ? (
                                <span className="inline-flex h-8 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-white px-1.5 shadow-2xs">
                                  <Image
                                    src={logo}
                                    alt={`${brand.name} logo`}
                                    className="max-h-5 w-auto max-w-full object-contain"
                                  />
                                </span>
                              ) : (
                                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-navy transition group-hover:bg-white group-hover:text-brand">
                                  {brand.initial}
                                </span>
                              )}
                              <span className="truncate text-sm font-medium text-navy transition group-hover:text-white">
                                {brand.name}
                              </span>
                            </div>
                            <span className="shrink-0 text-xs font-medium text-muted transition group-hover:text-emerald-100">
                              {brand.partsCountLabel}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom RFQ Callout */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-navy p-7 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-lg font-bold text-white">
              Looking for an OEM part not listed here?
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Share your manufacturer name, part number, or technical drawing
              and our sourcing specialists will locate availability.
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

      <CatalogEditorialFaqSection data={BRANDS_EDITORIAL_FAQ} />
    </>
  );
}
