"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CatalogEditorialFaqSection } from "@/components/common/CatalogEditorialFaqSection";
import {
  ArrowRightIcon,
  CloseIcon,
  SearchIcon,
} from "@/components/common/Icons";
import type { CatalogEditorialFaqData } from "@/types";
import catalogSeoData from "@/data/catalogSeo.json";
const { PRODUCTS_EDITORIAL_FAQ } = catalogSeoData;
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import { toSlug } from "@/lib/slugs";
import type { CatalogQueryResult } from "@/types";
import { CustomPartRfqCard } from "./CustomPartRfqCard";
import { ProductCard } from "./ProductCard";

type SortMode = "default" | "partNumber" | "title" | "oem";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ProductsPageViewProps {
  initialCatalog: CatalogQueryResult;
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

function buildPageNumbers(current: number, total: number): (number | "dots")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: (number | "dots")[] = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) pages.push("dots");
  for (let p = left; p <= right; p++) pages.push(p);
  if (right < total - 1) pages.push("dots");
  pages.push(total);
  return pages;
}

/**
 * Reads deep-linkable filters without suspending the whole catalogue view.
 * The catalogue itself (H1 + first page of cards) stays in the static HTML.
 */
function SearchParamSync({
  onChange,
}: {
  onChange: (params: URLSearchParams) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    onChange(new URLSearchParams(searchParams.toString()));
  }, [onChange, searchParams]);

  return null;
}

export function ProductsPageView({
  initialCatalog,
  initialCategorySlug = "all",
  initialSubcategory = "all",
  initialOem = "all",
  headingPrefix = "Industrial Spare",
  headingHighlight = "Products Catalogue",
  subtitle = `Filter verified gas turbine, compressor, valve, automation, instrumentation, and MRO parts across ${PRODUCT_CATEGORIES.length} system categories and 37 OEM manufacturers.`,
  breadcrumbs = [{ label: "Home", href: "/" }, { label: "Products" }],
  showHeader = true,
  editorialFaq,
}: ProductsPageViewProps) {
  const router = useRouter();
  const pathname = usePathname();
  const gridTopRef = useRef<HTMLDivElement | null>(null);

  const lockedToBrand = !showHeader && initialOem !== "all";

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategorySlug);
  const [selectedSubcategory, setSelectedSubcategory] =
    useState(initialSubcategory);
  const [selectedOem, setSelectedOem] = useState(initialOem);
  const [selectedCondition, setSelectedCondition] = useState("all");
  const [oemFilterText, setOemFilterText] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("default");
  const [page, setPage] = useState(initialCatalog.page || 1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [catalog, setCatalog] = useState<CatalogQueryResult>(initialCatalog);
  const [isLoading, setIsLoading] = useState(false);
  const isInitialMountRef = useRef(true);

  const syncFromSearchParams = useCallback(
    (params: URLSearchParams) => {
      const paramQuery = params.get("q") ?? "";
      if (paramQuery) {
        setQuery(paramQuery);
        setDebouncedQuery(paramQuery);
      }

      const paramCategory = params.get("category");
      if (paramCategory && !lockedToBrand) {
        setSelectedCategory(paramCategory);
      }

      const paramSubcategory = params.get("subcategory");
      if (paramSubcategory) {
        setSelectedSubcategory(paramSubcategory);
      }

      const paramOem = params.get("oem");
      if (paramOem && !lockedToBrand) {
        setSelectedOem(paramOem);
      }

      const paramCondition = params.get("condition");
      if (paramCondition) {
        setSelectedCondition(paramCondition);
      }

      const paramSort = params.get("sort");
      if (
        paramSort === "partNumber" ||
        paramSort === "title" ||
        paramSort === "oem"
      ) {
        setSortBy(paramSort);
      }

      const paramPage = Number.parseInt(params.get("page") ?? "1", 10);
      if (!Number.isNaN(paramPage) && paramPage > 1) {
        setPage(paramPage);
      }
    },
    [lockedToBrand],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const matchesInitialProps =
      selectedCategory === initialCategorySlug &&
      selectedSubcategory === initialSubcategory &&
      selectedOem === initialOem &&
      selectedCondition === "all" &&
      sortBy === "default" &&
      page === 1 &&
      debouncedQuery === "";

    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      if (matchesInitialProps) return;
    }

    const controller = new AbortController();
    const params = new URLSearchParams({
      category: selectedCategory,
      subcategory: selectedSubcategory,
      oem: selectedOem,
      condition: selectedCondition,
      q: debouncedQuery,
      sort: sortBy,
      page: String(page),
      pageSize: String(initialCatalog.pageSize || 24),
    });

    setIsLoading(true);
    fetch(`/api/products?${params.toString()}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.statusText)))
      .then((data: CatalogQueryResult) => {
        setCatalog(data);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err?.name !== "AbortError") {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [
    selectedCategory,
    selectedSubcategory,
    selectedOem,
    selectedCondition,
    debouncedQuery,
    sortBy,
    page,
    initialCategorySlug,
    initialSubcategory,
    initialOem,
    initialCatalog.pageSize,
  ]);

  const activeCategoryObj = useMemo(
    () => PRODUCT_CATEGORIES.find((c) => c.slug === selectedCategory) ?? null,
    [selectedCategory],
  );

  const categoryCountMap = catalog.categoryCounts;
  const totalCategoryScopedProducts = catalog.totalInScope;
  const subcategoryCounts = activeCategoryObj ? catalog.subcategoryCounts : [];
  const scopedOems = catalog.oemCounts;
  const scopedConditions = catalog.conditionCounts;
  const pagedProducts = catalog.items;

  const sidebarCategories = useMemo(() => {
    if (!lockedToBrand) return PRODUCT_CATEGORIES;
    return PRODUCT_CATEGORIES.filter((c) => (categoryCountMap[c.slug] ?? 0) > 0);
  }, [lockedToBrand, categoryCountMap]);

  const visibleOems = useMemo(() => {
    const t = oemFilterText.trim().toLowerCase();
    if (!t) return scopedOems;
    return scopedOems.filter(([name]) => name.toLowerCase().includes(t));
  }, [scopedOems, oemFilterText]);

  function buildFilterHref(
    overrides: {
      subcategory?: string;
      oem?: string;
      condition?: string;
      sort?: SortMode;
      page?: number;
    } = {},
  ): string {
    const nextSubcategory = overrides.subcategory ?? selectedSubcategory;
    const nextOem = overrides.oem ?? selectedOem;
    const nextCondition = overrides.condition ?? selectedCondition;
    const nextSort = overrides.sort ?? sortBy;
    const nextPage = overrides.page ?? 1;

    const params = new URLSearchParams();
    if (debouncedQuery.trim()) params.set("q", debouncedQuery.trim());
    if (nextSubcategory !== "all") params.set("subcategory", nextSubcategory);
    if (!lockedToBrand && nextOem !== "all") params.set("oem", nextOem);
    if (nextCondition !== "all") params.set("condition", nextCondition);
    if (nextSort !== "default") params.set("sort", nextSort);
    if (nextPage > 1) params.set("page", String(nextPage));
    if (!pathname.startsWith("/category/") && selectedCategory !== "all") {
      params.set("category", selectedCategory);
    }

    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  function applyFilterState(overrides: {
    subcategory?: string;
    oem?: string;
    condition?: string;
    sort?: SortMode;
    page?: number;
  }) {
    if (overrides.subcategory !== undefined) {
      setSelectedSubcategory(overrides.subcategory);
    }
    if (overrides.oem !== undefined) setSelectedOem(overrides.oem);
    if (overrides.condition !== undefined) {
      setSelectedCondition(overrides.condition);
    }
    if (overrides.sort !== undefined) setSortBy(overrides.sort);
    setPage(overrides.page ?? 1);

    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", buildFilterHref(overrides));
    }
  }

  function prepareCategorySelection(slug: string) {
    setSelectedCategory(slug);
    setSelectedSubcategory("all");
    setPage(1);
  }

  function handleCategoryChange(slug: string) {
    prepareCategorySelection(slug);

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
    applyFilterState({ oem, condition: "all" });
  }

  function handlePageChange(nextPage: number) {
    if (nextPage < 1 || nextPage > catalog.totalPages || nextPage === page) {
      return;
    }
    setPage(nextPage);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", buildFilterHref({ page: nextPage }));
    }
    gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetAllFilters() {
    setQuery("");
    setDebouncedQuery("");
    setSelectedCategory("all");
    setSelectedSubcategory("all");
    if (!lockedToBrand) {
      setSelectedOem("all");
    }
    setSelectedCondition("all");
    setOemFilterText("");
    setSortBy("default");
    setPage(1);

    if (showHeader && pathname.startsWith("/category/")) {
      router.push("/products");
    } else if (typeof window !== "undefined") {
      window.history.replaceState(null, "", pathname);
    }
  }

  const activeFilterCount =
    (query.trim() !== "" ? 1 : 0) +
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedSubcategory !== "all" ? 1 : 0) +
    (!lockedToBrand && selectedOem !== "all" ? 1 : 0) +
    (selectedCondition !== "all" ? 1 : 0);

  const rangeStart =
    catalog.totalMatches === 0 ? 0 : (catalog.page - 1) * catalog.pageSize + 1;
  const rangeEnd = Math.min(
    catalog.page * catalog.pageSize,
    catalog.totalMatches,
  );
  const pageNumbers = buildPageNumbers(catalog.page, catalog.totalPages);

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamSync onChange={syncFromSearchParams} />
      </Suspense>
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
                        <Link
                          href={crumb.href}
                          className="transition hover:text-brand"
                        >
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
                    <Link
                      href={buildFilterHref({ subcategory: "all" })}
                      onClick={(event) => {
                        event.preventDefault();
                        applyFilterState({ subcategory: "all" });
                      }}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                        selectedSubcategory === "all"
                          ? "bg-navy text-white shadow-2xs"
                          : "border border-line bg-white text-body hover:text-navy"
                      }`}
                    >
                      All {activeCategoryObj.title} (
                      {(categoryCountMap[activeCategoryObj.slug] ?? 0).toLocaleString("en-US")}
                      )
                    </Link>
                    {subcategoryCounts.map((sub) => {
                      const isCurrentSub = selectedSubcategory === sub.name;
                      return (
                        <Link
                          key={sub.name}
                          href={buildFilterHref({ subcategory: sub.name })}
                          onClick={(event) => {
                            event.preventDefault();
                            applyFilterState({ subcategory: sub.name });
                          }}
                          className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                            isCurrentSub
                              ? "bg-brand text-white shadow-2xs"
                              : "border border-line bg-white text-body hover:border-brand/40 hover:text-brand"
                          }`}
                        >
                          {sub.name} ({sub.count.toLocaleString("en-US")})
                        </Link>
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
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setPage(1);
                    }}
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
            ref={gridTopRef}
            className={`${showHeader ? "mt-8" : ""} grid scroll-mt-24 grid-cols-1 gap-8 lg:grid-cols-12`}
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
                        onChange={(e) => {
                          setQuery(e.target.value);
                          setPage(1);
                        }}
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
                  <ul className="mt-2.5 max-h-64 space-y-1 overflow-y-auto pr-1">
                    <li>
                      {showHeader ? (
                        <Link
                          href="/products"
                          onClick={() => prepareCategorySelection("all")}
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
                            {totalCategoryScopedProducts.toLocaleString("en-US")}
                          </span>
                        </Link>
                      ) : (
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
                            {totalCategoryScopedProducts.toLocaleString("en-US")}
                          </span>
                        </button>
                      )}
                    </li>
                    {sidebarCategories.map((cat) => {
                      const active = selectedCategory === cat.slug;
                      const count = categoryCountMap[cat.slug] ?? 0;
                      const itemClassName = `flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                        active
                          ? "bg-brand font-semibold text-white shadow-2xs"
                          : "font-medium text-body hover:bg-surface-subtle hover:text-navy"
                      }`;
                      const itemContent = (
                        <>
                          <span className="truncate">{cat.title}</span>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                              active
                                ? "bg-white/20 text-white"
                                : "bg-slate-100 text-muted"
                            }`}
                          >
                            {count.toLocaleString("en-US")}
                          </span>
                        </>
                      );

                      return (
                        <li key={cat.id}>
                          {showHeader ? (
                            <Link
                              href={`/category/${cat.slug}`}
                              onClick={() => prepareCategorySelection(cat.slug)}
                              className={itemClassName}
                            >
                              {itemContent}
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleCategoryChange(cat.slug)}
                              className={itemClassName}
                            >
                              {itemContent}
                            </button>
                          )}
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
                    <ul className="mt-2.5 max-h-56 space-y-1 overflow-y-auto pr-1">
                      <li>
                        <Link
                          href={buildFilterHref({ subcategory: "all" })}
                          onClick={(event) => {
                            event.preventDefault();
                            applyFilterState({ subcategory: "all" });
                          }}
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
                            {(activeCategoryObj
                              ? categoryCountMap[activeCategoryObj.slug] ?? 0
                              : 0
                            ).toLocaleString("en-US")}
                          </span>
                        </Link>
                      </li>
                      {subcategoryCounts.map((sub) => {
                        const active = selectedSubcategory === sub.name;
                        return (
                          <li key={sub.name}>
                            <Link
                              href={buildFilterHref({ subcategory: sub.name })}
                              onClick={(event) => {
                                event.preventDefault();
                                applyFilterState({ subcategory: sub.name });
                              }}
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
                                {sub.count.toLocaleString("en-US")}
                              </span>
                            </Link>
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
                        <Link
                          href={buildFilterHref({ oem: "all", condition: "all" })}
                          onClick={(event) => {
                            event.preventDefault();
                            applyFilterState({ oem: "all", condition: "all" });
                          }}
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
                        </Link>
                      </li>
                      {visibleOems.map(([oemName, count]) => {
                        const active =
                          selectedOem.toLowerCase() === oemName.toLowerCase();
                        return (
                          <li key={oemName}>
                            <Link
                              href={buildFilterHref({
                                oem: oemName,
                                condition: "all",
                              })}
                              onClick={(event) => {
                                event.preventDefault();
                                applyFilterState({
                                  oem: oemName,
                                  condition: "all",
                                });
                              }}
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
                                {count.toLocaleString("en-US")}
                              </span>
                            </Link>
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
                      <Link
                        href={buildFilterHref({ condition: "all" })}
                        onClick={(event) => {
                          event.preventDefault();
                          applyFilterState({ condition: "all" });
                        }}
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
                          {scopedConditions
                            .reduce((acc, [, c]) => acc + c, 0)
                            .toLocaleString("en-US")}
                        </span>
                      </Link>
                    </li>
                    {scopedConditions.map(([cond, count]) => {
                      const active = selectedCondition === cond;
                      return (
                        <li key={cond}>
                          <Link
                            href={buildFilterHref({ condition: cond })}
                            onClick={(event) => {
                              event.preventDefault();
                              applyFilterState({ condition: cond });
                            }}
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
                              {count.toLocaleString("en-US")}
                            </span>
                          </Link>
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
                      {rangeStart.toLocaleString("en-US")}–
                      {rangeEnd.toLocaleString("en-US")}
                    </strong>{" "}
                    of{" "}
                    <strong className="text-navy">
                      {catalog.totalMatches.toLocaleString("en-US")}
                    </strong>{" "}
                    {catalog.totalMatches !== totalCategoryScopedProducts
                      ? `(${totalCategoryScopedProducts.toLocaleString("en-US")} in scope)`
                      : "indexed parts"}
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
                      onClick={() => {
                        setSelectedSubcategory("all");
                        setPage(1);
                      }}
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
                        onClick={() => handleOemSelect("all")}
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
                      onClick={() => {
                        setSelectedCondition("all");
                        setPage(1);
                      }}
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
                    onChange={(e) => {
                      setSortBy(e.target.value as SortMode);
                      setPage(1);
                    }}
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
              {pagedProducts.length === 0 ? (
                debouncedQuery.trim() ? (
                  <div className="mt-6">
                    <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 font-semibold text-brand">
                        <span>&ldquo;{debouncedQuery.trim()}&rdquo;</span>
                        <button
                          type="button"
                          onClick={() => {
                            setQuery("");
                            setDebouncedQuery("");
                            setPage(1);
                          }}
                          aria-label="Clear search text"
                          className="cursor-pointer rounded-full p-0.5 hover:bg-emerald-200/60"
                        >
                          <CloseIcon className="h-3 w-3" />
                        </button>
                      </span>
                      <button
                        type="button"
                        onClick={resetAllFilters}
                        className="cursor-pointer font-semibold text-rose-600 transition hover:text-rose-700"
                      >
                        Clear filters
                      </button>
                    </div>
                    <CustomPartRfqCard
                      searchQuery={debouncedQuery.trim()}
                      scopeCategoryTitle={activeCategoryObj?.title}
                      scopeOemName={
                        selectedOem !== "all" ? selectedOem : undefined
                      }
                      previewImage={activeCategoryObj?.image}
                      onReset={resetAllFilters}
                    />
                  </div>
                ) : (
                  <div className="mt-6 rounded-2xl border border-line bg-white p-10 text-center">
                    <p className="text-sm font-semibold text-navy">
                      No indexed listings matched your current filter.
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Browse all {TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")}{" "}
                      listed parts across {PRODUCT_CATEGORIES.length} categories
                      or submit your exact part number for custom OEM sourcing.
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
                )
              ) : (
                <div
                  className={`mt-6 grid grid-cols-1 gap-5 transition-opacity duration-150 sm:grid-cols-2 xl:grid-cols-3 ${
                    isLoading ? "opacity-60" : "opacity-100"
                  }`}
                >
                  {pagedProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      priority={index < 3}
                    />
                  ))}
                </div>
              )}

              {/* Pagination Controls */}
              {catalog.totalPages > 1 && (
                <nav
                  aria-label="Catalogue pagination"
                  className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-2xs"
                >
                  <span className="text-xs font-medium text-muted">
                    Page{" "}
                    <strong className="text-navy">
                      {catalog.page.toLocaleString("en-US")}
                    </strong>{" "}
                    of{" "}
                    <strong className="text-navy">
                      {catalog.totalPages.toLocaleString("en-US")}
                    </strong>
                  </span>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {catalog.page <= 1 ? (
                      <span
                        aria-disabled="true"
                        className="cursor-not-allowed rounded-lg border border-line bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-navy opacity-45"
                      >
                        Previous
                      </span>
                    ) : (
                      <Link
                        href={buildFilterHref({ page: catalog.page - 1 })}
                        onClick={(event) => {
                          event.preventDefault();
                          handlePageChange(catalog.page - 1);
                        }}
                        rel="prev"
                        className="cursor-pointer rounded-lg border border-line bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-brand/40"
                      >
                        Previous
                      </Link>
                    )}

                    {pageNumbers.map((entry, idx) =>
                      entry === "dots" ? (
                        <span
                          key={`dots-${idx}`}
                          className="px-1.5 text-xs text-muted"
                        >
                          &hellip;
                        </span>
                      ) : (
                        <Link
                          key={entry}
                          href={buildFilterHref({ page: entry })}
                          onClick={(event) => {
                            event.preventDefault();
                            handlePageChange(entry);
                          }}
                          aria-current={
                            entry === catalog.page ? "page" : undefined
                          }
                          className={`min-w-8 cursor-pointer rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold tabular-nums transition ${
                            entry === catalog.page
                              ? "bg-brand text-white shadow-2xs"
                              : "border border-line bg-white text-navy hover:border-brand/40 hover:text-brand"
                          }`}
                        >
                          {entry.toLocaleString("en-US")}
                        </Link>
                      ),
                    )}

                    {catalog.page >= catalog.totalPages ? (
                      <span
                        aria-disabled="true"
                        className="cursor-not-allowed rounded-lg border border-line bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-navy opacity-45"
                      >
                        Next
                      </span>
                    ) : (
                      <Link
                        href={buildFilterHref({ page: catalog.page + 1 })}
                        onClick={(event) => {
                          event.preventDefault();
                          handlePageChange(catalog.page + 1);
                        }}
                        rel="next"
                        className="cursor-pointer rounded-lg border border-line bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-brand/40"
                      >
                        Next
                      </Link>
                    )}
                  </div>
                </nav>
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
                Browse {TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} listed
                references across {PRODUCT_CATEGORIES.length} categories and 37
                OEMs, or submit any custom MPN for verified sourcing and lead
                time.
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
