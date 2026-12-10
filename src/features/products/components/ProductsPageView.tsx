"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CatalogEditorialFaqSection } from "@/components/common/CatalogEditorialFaqSection";
import {
  ArrowRightIcon,
  CloseIcon,
  SearchIcon,
} from "@/components/common/Icons";
import {
  PRODUCTS_EDITORIAL_FAQ,
  type CatalogEditorialFaqData,
} from "@/data/catalogSeo";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { FEATURED_PRODUCTS } from "@/data/products";
import { toSlug } from "@/lib/slugs";
import { ProductCard } from "./ProductCard";

type SortMode = "default" | "partNumber" | "title" | "oem";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ProductsPageViewProps {
  initialCategorySlug?: string;
  initialSubcategory?: string;
  initialOem?: string;
  headingPrefix?: string;
  headingHighlight?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  showHeader?: boolean;
  editorialFaq?: CatalogEditorialFaqData;
}

export function ProductsPageView({
  initialCategorySlug = "all",
  initialSubcategory = "all",
  initialOem = "all",
  headingPrefix = "Industrial Spare",
  headingHighlight = "Products Catalogue",
  subtitle = `Filter verified gas turbine, compressor, valve, automation, instrumentation, and MRO parts across ${PRODUCT_CATEGORIES.length} system categories and 33 OEM manufacturers.`,
  breadcrumbs = [{ label: "Home", href: "/" }, { label: "Products" }],
  showHeader = true,
  editorialFaq,
}: ProductsPageViewProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const lockedToBrand = !showHeader && initialOem !== "all";
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategorySlug);
  const [selectedSubcategory, setSelectedSubcategory] =
    useState(initialSubcategory);
  const [selectedOem, setSelectedOem] = useState(initialOem);
  const [selectedCondition, setSelectedCondition] = useState("all");
  const [oemFilterText, setOemFilterText] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("default");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeCategoryObj = useMemo(
    () => PRODUCT_CATEGORIES.find((c) => c.slug === selectedCategory) ?? null,
    [selectedCategory],
  );

  // Scope products by locked brand or active OEM when calculating category counts
  const categoryCountMap = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of FEATURED_PRODUCTS) {
      if (
        selectedOem !== "all" &&
        item.oem.toLowerCase() !== selectedOem.toLowerCase()
      ) {
        continue;
      }
      counts[item.categorySlug] = (counts[item.categorySlug] ?? 0) + 1;
    }
    return counts;
  }, [selectedOem]);

  const totalCategoryScopedProducts = useMemo(
    () =>
      selectedOem === "all"
        ? FEATURED_PRODUCTS.length
        : FEATURED_PRODUCTS.filter(
            (p) => p.oem.toLowerCase() === selectedOem.toLowerCase(),
          ).length,
    [selectedOem],
  );

  const sidebarCategories = useMemo(() => {
    if (!lockedToBrand) return PRODUCT_CATEGORIES;
    return PRODUCT_CATEGORIES.filter((c) => (categoryCountMap[c.slug] ?? 0) > 0);
  }, [lockedToBrand, categoryCountMap]);

  // Subcategories present for the selected category (and OEM if locked)
  const subcategoryCounts = useMemo(() => {
    if (!activeCategoryObj) return [];
    const counts = new Map<string, number>();
    for (const item of FEATURED_PRODUCTS) {
      if (item.categorySlug !== activeCategoryObj.slug) continue;
      if (
        selectedOem !== "all" &&
        item.oem.toLowerCase() !== selectedOem.toLowerCase()
      ) {
        continue;
      }
      counts.set(item.subcategory, (counts.get(item.subcategory) ?? 0) + 1);
    }
    return activeCategoryObj.subcategories
      .filter((sub) => (counts.get(sub) ?? 0) > 0)
      .map((sub) => ({ name: sub, count: counts.get(sub) ?? 0 }));
  }, [activeCategoryObj, selectedOem]);

  // OEM manufacturers relevant to the currently selected category (and subcategory)
  const scopedOems = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of FEATURED_PRODUCTS) {
      if (selectedCategory !== "all" && item.categorySlug !== selectedCategory) {
        continue;
      }
      if (
        selectedSubcategory !== "all" &&
        item.subcategory !== selectedSubcategory
      ) {
        continue;
      }
      counts.set(item.oem, (counts.get(item.oem) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    );
  }, [selectedCategory, selectedSubcategory]);

  const visibleOems = useMemo(() => {
    const t = oemFilterText.trim().toLowerCase();
    if (!t) return scopedOems;
    return scopedOems.filter(([name]) => name.toLowerCase().includes(t));
  }, [scopedOems, oemFilterText]);

  // Condition options scoped to active category + OEM
  const scopedConditions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of FEATURED_PRODUCTS) {
      if (selectedCategory !== "all" && item.categorySlug !== selectedCategory) {
        continue;
      }
      if (
        selectedOem !== "all" &&
        item.oem.toLowerCase() !== selectedOem.toLowerCase()
      ) {
        continue;
      }
      counts.set(item.condition, (counts.get(item.condition) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [selectedCategory, selectedOem]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = FEATURED_PRODUCTS.filter((item) => {
      if (selectedCategory !== "all" && item.categorySlug !== selectedCategory) {
        return false;
      }
      if (
        selectedSubcategory !== "all" &&
        item.subcategory !== selectedSubcategory
      ) {
        return false;
      }
      if (
        selectedOem !== "all" &&
        item.oem.toLowerCase() !== selectedOem.toLowerCase()
      ) {
        return false;
      }
      if (
        selectedCondition !== "all" &&
        item.condition !== selectedCondition
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.partNumber.toLowerCase().includes(q) ||
        item.oem.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.subcategory.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });

    if (sortBy === "default") return list;
    return [...list].sort((a, b) => {
      if (sortBy === "partNumber") return a.partNumber.localeCompare(b.partNumber);
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return a.oem.localeCompare(b.oem);
    });
  }, [
    query,
    selectedCategory,
    selectedSubcategory,
    selectedOem,
    selectedCondition,
    sortBy,
  ]);

  function handleCategoryChange(slug: string) {
    setSelectedCategory(slug);
    setSelectedSubcategory("all");

    if (!showHeader) return;
    if (slug === "all") {
      if (pathname.startsWith("/category/")) {
        router.push("/products");
      }
      return;
    }

    router.push(`/category/${slug}`);
  }

  function handleOemSelect(oem: string) {
    setSelectedOem(oem);
    setSelectedCondition("all");
  }

  function resetAllFilters() {
    setQuery("");
    setSelectedCategory("all");
    setSelectedSubcategory("all");
    if (!lockedToBrand) {
      setSelectedOem("all");
    }
    setSelectedCondition("all");
    setOemFilterText("");
    setSortBy("default");

    if (showHeader && pathname.startsWith("/category/")) {
      router.push("/products");
    }
  }

  const activeFilterCount =
    (query.trim() !== "" ? 1 : 0) +
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedSubcategory !== "all" ? 1 : 0) +
    (!lockedToBrand && selectedOem !== "all" ? 1 : 0) +
    (selectedCondition !== "all" ? 1 : 0);

  return (
    <>
      <section className="bg-surface-subtle py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="flex flex-col justify-between gap-5 border-b border-line pb-7 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted"
              >
                {breadcrumbs.map((crumb, idx) => (
                  <span
                    key={`${crumb.label}-${idx}`}
                    className="inline-flex items-center gap-1.5"
                  >
                    {idx > 0 && <span>/</span>}
                    {crumb.href ? (
                      <Link href={crumb.href} className="transition hover:text-brand">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-navy">{crumb.label}</span>
                    )}
                  </span>
                ))}
              </nav>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                {headingPrefix}{" "}
                <span className="text-brand">{headingHighlight}</span>
              </h1>

              <p className="mt-2.5 text-sm leading-relaxed text-body">
                {subtitle}
              </p>

              {/* Subcategory Filter Pills on Category pages */}
              {activeCategoryObj && subcategoryCounts.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSubcategory("all")}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      selectedSubcategory === "all"
                        ? "bg-navy text-white shadow-2xs"
                        : "border border-line bg-white text-body hover:text-navy"
                    }`}
                  >
                    All {activeCategoryObj.title} (
                    {categoryCountMap[activeCategoryObj.slug] ?? 0})
                  </button>
                  {subcategoryCounts.map((sub) => {
                    const isCurrentSub = selectedSubcategory === sub.name;
                    return (
                      <button
                        key={sub.name}
                        type="button"
                        onClick={() => setSelectedSubcategory(sub.name)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                          isCurrentSub
                            ? "bg-brand text-white shadow-2xs"
                            : "border border-line bg-white text-body hover:border-brand/40 hover:text-brand"
                        }`}
                      >
                        {sub.name} ({sub.count})
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Filter Toggle + Search Bar */}
            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
              <div className="relative w-full sm:w-72">
                <label htmlFor="products-page-search" className="sr-only">
                  Search products
                </label>
                <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="products-page-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search part number, model, or OEM..."
                  className="w-full rounded-xl border border-line bg-white py-2.5 pr-4 pl-10 text-sm text-navy shadow-2xs placeholder:text-slate-400 focus:border-brand focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-xs font-semibold text-navy shadow-2xs transition hover:border-brand/40 lg:hidden"
              >
                <span>
                  Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Main 2-Column Layout: Filter Sidebar + Results Grid */}
        <div
          className={`${showHeader ? "mt-8" : ""} grid grid-cols-1 gap-8 lg:grid-cols-12`}
        >
          {/* Left Sidebar Filter Panel */}
          <aside
            aria-label="Filter products"
            className={`lg:col-span-3 ${
              mobileFiltersOpen ? "block" : "hidden lg:block"
            }`}
          >
            <div className="space-y-5 rounded-2xl border border-line bg-white p-5 shadow-[0_12px_32px_-16px_rgba(10,25,47,0.12)] lg:sticky lg:top-24">
              {/* Filter Sidebar Header */}
              <div className="flex items-center justify-between border-b border-line pb-3.5">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-navy">
                    Filter Products
                  </h2>
                  {activeFilterCount > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-soft px-1.5 text-[10px] font-bold text-brand">
                      {activeFilterCount}
                    </span>
                  )}
                </div>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="cursor-pointer text-xs font-semibold text-brand transition hover:text-brand-dark"
                  >
                    Reset all
                  </button>
                )}
              </div>

              {/* Search input inside sidebar when showHeader === false (e.g. Brand detail view) */}
              {!showHeader && (
                <div>
                  <label
                    htmlFor="brand-parts-search"
                    className="block text-[11px] font-bold tracking-wider text-muted uppercase"
                  >
                    Search {selectedOem} Parts
                  </label>
                  <div className="relative mt-2">
                    <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="brand-parts-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Part number or title..."
                      className="w-full rounded-xl border border-line bg-surface-subtle py-2 pr-3 pl-8.5 text-xs text-navy placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* System Category Filter */}
              <div>
                <h3 className="text-[11px] font-bold tracking-wider text-muted uppercase">
                  System Category
                </h3>
                <ul className="mt-2.5 space-y-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleCategoryChange("all")}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition ${
                        selectedCategory === "all"
                          ? "bg-brand font-semibold text-white shadow-2xs"
                          : "font-medium text-body hover:bg-surface-subtle hover:text-navy"
                      }`}
                    >
                      <span>All Categories</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                          selectedCategory === "all"
                            ? "bg-white/20 text-white"
                            : "bg-slate-100 text-muted"
                        }`}
                      >
                        {totalCategoryScopedProducts}
                      </span>
                    </button>
                  </li>
                  {sidebarCategories.map((cat) => {
                    const active = selectedCategory === cat.slug;
                    const count = categoryCountMap[cat.slug] ?? 0;
                    return (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onClick={() => handleCategoryChange(cat.slug)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                            active
                              ? "bg-brand font-semibold text-white shadow-2xs"
                              : "font-medium text-body hover:bg-surface-subtle hover:text-navy"
                          }`}
                        >
                          <span className="truncate">{cat.title}</span>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                              active
                                ? "bg-white/20 text-white"
                                : "bg-slate-100 text-muted"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Subcategory / Part Type Filter (when Category is selected) */}
              {subcategoryCounts.length > 0 && (
                <div className="border-t border-line pt-4">
                  <h3 className="text-[11px] font-bold tracking-wider text-muted uppercase">
                    Part Type
                  </h3>
                  <ul className="mt-2.5 space-y-1">
                    <li>
                      <button
                        type="button"
                        onClick={() => setSelectedSubcategory("all")}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
                          selectedSubcategory === "all"
                            ? "bg-navy font-semibold text-white"
                            : "font-medium text-body hover:bg-surface-subtle hover:text-navy"
                        }`}
                      >
                        <span>All Part Types</span>
                        <span
                          className={`text-[10px] font-bold tabular-nums ${
                            selectedSubcategory === "all"
                              ? "text-slate-200"
                              : "text-muted"
                          }`}
                        >
                          {activeCategoryObj
                            ? categoryCountMap[activeCategoryObj.slug] ?? 0
                            : 0}
                        </span>
                      </button>
                    </li>
                    {subcategoryCounts.map((sub) => {
                      const active = selectedSubcategory === sub.name;
                      return (
                        <li key={sub.name}>
                          <button
                            type="button"
                            onClick={() => setSelectedSubcategory(sub.name)}
                            className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
                              active
                                ? "bg-navy font-semibold text-white"
                                : "font-medium text-body hover:bg-surface-subtle hover:text-navy"
                            }`}
                          >
                            <span className="truncate">{sub.name}</span>
                            <span
                              className={`shrink-0 text-[10px] font-bold tabular-nums ${
                                active ? "text-slate-200" : "text-muted"
                              }`}
                            >
                              {sub.count}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Manufacturer / OEM Filter (Hidden when viewing a single Brand page) */}
              {!lockedToBrand && (
                <div className="border-t border-line pt-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[11px] font-bold tracking-wider text-muted uppercase">
                      Manufacturer / OEM
                    </h3>
                    <span className="text-[10px] font-semibold text-muted">
                      {scopedOems.length} active
                    </span>
                  </div>
                  <input
                    type="search"
                    value={oemFilterText}
                    onChange={(e) => setOemFilterText(e.target.value)}
                    placeholder="Filter OEMs..."
                    aria-label="Filter OEM manufacturers"
                    className="mt-2 w-full rounded-xl border border-line bg-surface-subtle px-3 py-1.5 text-xs text-navy placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
                  />
                  <ul className="mt-2.5 max-h-56 space-y-1 overflow-y-auto pr-1">
                    <li>
                      <button
                        type="button"
                        onClick={() => handleOemSelect("all")}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
                          selectedOem === "all"
                            ? "bg-brand font-semibold text-white"
                            : "font-medium text-body hover:bg-surface-subtle hover:text-navy"
                        }`}
                      >
                        <span>All Manufacturers</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                            selectedOem === "all"
                              ? "bg-white/20 text-white"
                              : "bg-slate-100 text-muted"
                          }`}
                        >
                          {scopedOems.length}
                        </span>
                      </button>
                    </li>
                    {visibleOems.map(([oemName, count]) => {
                      const active =
                        selectedOem.toLowerCase() === oemName.toLowerCase();
                      return (
                        <li key={oemName}>
                          <button
                            type="button"
                            onClick={() => handleOemSelect(oemName)}
                            className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
                              active
                                ? "bg-brand font-semibold text-white"
                                : "font-medium text-body hover:bg-surface-subtle hover:text-navy"
                            }`}
                          >
                            <span className="truncate">{oemName}</span>
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                                active
                                  ? "bg-white/20 text-white"
                                  : "bg-slate-100 text-muted"
                              }`}
                            >
                              {count}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Interactive Condition Option Filter */}
              <div className="border-t border-line pt-4">
                <h3 className="text-[11px] font-bold tracking-wider text-muted uppercase">
                  Condition Option
                </h3>
                <ul className="mt-2.5 space-y-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => setSelectedCondition("all")}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
                        selectedCondition === "all"
                          ? "bg-navy font-semibold text-white"
                          : "font-medium text-body hover:bg-surface-subtle hover:text-navy"
                      }`}
                    >
                      <span>All Conditions</span>
                      <span
                        className={`text-[10px] font-bold tabular-nums ${
                          selectedCondition === "all"
                            ? "text-slate-200"
                            : "text-muted"
                        }`}
                      >
                        {scopedConditions.reduce((acc, [, c]) => acc + c, 0)}
                      </span>
                    </button>
                  </li>
                  {scopedConditions.map(([cond, count]) => {
                    const active = selectedCondition === cond;
                    return (
                      <li key={cond}>
                        <button
                          type="button"
                          onClick={() => setSelectedCondition(cond)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
                            active
                              ? "bg-navy font-semibold text-white"
                              : "font-medium text-body hover:bg-surface-subtle hover:text-navy"
                          }`}
                        >
                          <span className="truncate">{cond}</span>
                          <span
                            className={`shrink-0 text-[10px] font-bold tabular-nums ${
                              active ? "text-slate-200" : "text-muted"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </aside>

          {/* Right Product Results Column */}
          <div className="lg:col-span-9">
            {/* Results Toolbar + Sort + Active Filter Chips */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-2xs sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                <span>
                  Showing{" "}
                  <strong className="text-navy">
                    {filteredProducts.length}
                  </strong>{" "}
                  of{" "}
                  {lockedToBrand
                    ? totalCategoryScopedProducts
                    : FEATURED_PRODUCTS.length}{" "}
                  indexed parts
                </span>

                {activeCategoryObj && (
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("all")}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand transition hover:bg-emerald-100"
                  >
                    <span>{activeCategoryObj.title}</span>
                    <CloseIcon className="h-3 w-3" />
                  </button>
                )}

                {selectedSubcategory !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedSubcategory("all")}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-navy transition hover:bg-slate-200"
                  >
                    <span>{selectedSubcategory}</span>
                    <CloseIcon className="h-3 w-3" />
                  </button>
                )}

                {!lockedToBrand && selectedOem !== "all" && (
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedOem("all")}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand transition hover:bg-emerald-100"
                    >
                      <span>OEM: {selectedOem}</span>
                      <CloseIcon className="h-3 w-3" />
                    </button>
                    <Link
                      href={`/brands/${toSlug(selectedOem)}`}
                      className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 text-[11px] font-semibold text-navy transition hover:border-brand/40 hover:text-brand"
                    >
                      <span>{selectedOem} Brand Page</span>
                      <ArrowRightIcon className="h-3 w-3" />
                    </Link>
                  </div>
                )}

                {selectedCondition !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedCondition("all")}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-navy transition hover:bg-slate-200"
                  >
                    <span>{selectedCondition}</span>
                    <CloseIcon className="h-3 w-3" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="products-sort-select"
                  className="text-xs font-medium text-muted"
                >
                  Sort:
                </label>
                <select
                  id="products-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="rounded-xl border border-line bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-navy focus:border-brand focus:outline-none"
                >
                  <option value="default">Featured Order</option>
                  <option value="partNumber">Part Number (A–Z)</option>
                  <option value="title">Product Name (A–Z)</option>
                  <option value="oem">Manufacturer (A–Z)</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-line bg-white p-10 text-center">
                <p className="text-sm font-semibold text-navy">
                  No indexed listings matched your current filter.
                </p>
                <p className="mt-1 text-xs text-muted">
                  Browse all {FEATURED_PRODUCTS.length} listed parts across{" "}
                  {PRODUCT_CATEGORIES.length} categories or submit your exact
                  part number for custom OEM sourcing.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="cursor-pointer rounded-lg border border-line bg-white px-4 py-2 text-xs font-semibold text-navy transition hover:bg-surface-subtle"
                  >
                    Reset Filters
                  </button>
                  <Link
                    href="/#quick-rfq"
                    className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark"
                  >
                    Request Custom Quote
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    priority={index < 3}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom RFQ Callout */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-navy p-7 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-lg font-bold text-white">
              Looking for a specific OEM part number or drawing?
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Browse {FEATURED_PRODUCTS.length} listed references across{" "}
              {PRODUCT_CATEGORIES.length} categories and 33 OEMs, or submit any
              custom MPN for verified sourcing and lead time.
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

      {showHeader && (
        <CatalogEditorialFaqSection
          data={editorialFaq ?? PRODUCTS_EDITORIAL_FAQ}
        />
      )}
    </>
  );
}
