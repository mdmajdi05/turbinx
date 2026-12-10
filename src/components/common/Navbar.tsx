"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BRAND_DIRECTORY_GROUPS,
  FEATURED_BRAND_CARDS,
  TOTAL_DIRECTORY_BRANDS_COUNT,
} from "@/data/brands";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { NAVBAR_LINKS, SITE_INFO } from "@/data/home";
import {
  formatPartsCount,
  getCategoryProductCount,
  TOTAL_CATALOG_PRODUCTS,
} from "@/lib/catalogStats";
import { toSlug } from "@/lib/slugs";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  TurbinxLogoMark,
} from "./Icons";

const LEADING_DROPDOWN_BRANDS = FEATURED_BRAND_CARDS.slice(0, 9);

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileBrandsOpen, setMobileBrandsOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [brandsMenuOpen, setBrandsMenuOpen] = useState(false);
  const [clickedLabel, setClickedLabel] = useState<string>("Home");

  const activeLabel = pathname.startsWith("/products")
    ? "Products"
    : pathname.startsWith("/categories") || pathname.startsWith("/category")
      ? "Categories"
      : pathname.startsWith("/brands")
        ? "Brands"
        : pathname.startsWith("/about")
          ? "About us"
          : pathname.startsWith("/blog")
            ? "Blog"
            : pathname.startsWith("/contact")
              ? "Contact"
              : clickedLabel;

  function closeDesktopMenus() {
    setProductsMenuOpen(false);
    setBrandsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top utility announcement bar */}
      <div className="bg-navy text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <p className="font-medium tracking-wide text-slate-200">
            {SITE_INFO.announcement}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="transition hover:text-white"
            >
              Enquiries:{" "}
              <span className="font-semibold text-white">{SITE_INFO.email}</span>
            </a>
            <span className="hidden text-slate-500 sm:inline">|</span>
            <Link
              href={SITE_INFO.ctaHref}
              className="hidden font-semibold text-emerald-400 transition hover:text-emerald-300 sm:inline"
            >
              Fast RFQ Response
            </Link>
          </div>
        </div>
      </div>

      {/* Main sticky white navigation bar (positioning root for centered mega-dropdowns) */}
      <div
        className="relative border-b border-line bg-white/95 backdrop-blur-md"
        onMouseLeave={closeDesktopMenus}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={() => {
              setClickedLabel("Home");
              closeDesktopMenus();
            }}
            className="group flex items-center gap-3"
          >
            <TurbinxLogoMark
              className="h-10 w-10 transition-transform duration-200 group-hover:scale-[1.03]"
              idPrefix="tx-nav"
            />
            <div className="flex flex-col leading-none">
              <span className="text-[21px] font-extrabold tracking-tight text-navy">
                Turbin<span className="text-brand">X</span>
              </span>
              <span className="mt-0.5 text-[9.5px] font-bold tracking-[0.2em] text-muted uppercase">
                Industrial Supply
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAVBAR_LINKS.map((item) => {
              const isActive = activeLabel === item.label;

              if (item.label === "Products") {
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-1"
                    onMouseEnter={() => {
                      setProductsMenuOpen(true);
                      setBrandsMenuOpen(false);
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        setClickedLabel("Products");
                        closeDesktopMenus();
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative py-1.5 text-sm transition-colors duration-200 ${
                        isActive
                          ? "font-semibold text-brand"
                          : "font-medium text-body hover:text-brand"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute right-0 bottom-0 left-0 h-0.5 origin-left rounded-full bg-brand transition-all duration-300 ease-out ${
                          isActive
                            ? "scale-x-100 opacity-100"
                            : "scale-x-0 opacity-0"
                        }`}
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setProductsMenuOpen((prev) => !prev);
                        setBrandsMenuOpen(false);
                      }}
                      aria-label="Toggle Products menu"
                      aria-expanded={productsMenuOpen}
                      className={`inline-flex items-center p-0.5 transition-colors ${
                        productsMenuOpen || isActive
                          ? "text-brand"
                          : "text-muted hover:text-brand"
                      }`}
                    >
                      <ChevronDownIcon
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          productsMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              if (item.label === "Brands") {
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-1"
                    onMouseEnter={() => {
                      setBrandsMenuOpen(true);
                      setProductsMenuOpen(false);
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        setClickedLabel("Brands");
                        closeDesktopMenus();
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative py-1.5 text-sm transition-colors duration-200 ${
                        isActive
                          ? "font-semibold text-brand"
                          : "font-medium text-body hover:text-brand"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute right-0 bottom-0 left-0 h-0.5 origin-left rounded-full bg-brand transition-all duration-300 ease-out ${
                          isActive
                            ? "scale-x-100 opacity-100"
                            : "scale-x-0 opacity-0"
                        }`}
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setBrandsMenuOpen((prev) => !prev);
                        setProductsMenuOpen(false);
                      }}
                      aria-label="Toggle Brands directory menu"
                      aria-expanded={brandsMenuOpen}
                      className={`inline-flex items-center p-0.5 transition-colors ${
                        brandsMenuOpen || isActive
                          ? "text-brand"
                          : "text-muted hover:text-brand"
                      }`}
                    >
                      <ChevronDownIcon
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          brandsMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={closeDesktopMenus}
                  onClick={() => {
                    setClickedLabel(item.label);
                    closeDesktopMenus();
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1.5 text-sm transition-colors duration-200 ${
                    isActive
                      ? "font-semibold text-brand"
                      : "font-medium text-body hover:text-brand"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-0.5 origin-left rounded-full bg-brand transition-all duration-300 ease-out ${
                      isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={SITE_INFO.ctaHref}
              onClick={closeDesktopMenus}
              className="hidden rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-dark sm:inline-flex"
            >
              {SITE_INFO.ctaLabel}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-lg border border-line p-2 text-navy transition hover:bg-surface-subtle lg:hidden"
            >
              {mobileOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Centered Desktop Products Mega Dropdown */}
        {productsMenuOpen && (
          <div className="absolute top-full left-1/2 z-50 hidden w-[min(980px,calc(100vw-2rem))] -translate-x-1/2 pt-2 lg:block">
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_55px_-15px_rgba(10,25,47,0.2)]">
              <div className="grid grid-cols-12 divide-x divide-line">
                {/* Browse by Category Column */}
                <div className="col-span-8 p-6">
                  <div className="flex items-center justify-between border-b border-line/70 pb-2.5">
                    <span className="text-[11px] font-bold tracking-wider text-muted uppercase">
                      Browse by Category
                    </span>
                    <Link
                      href="/categories"
                      onClick={closeDesktopMenus}
                      className="text-[11px] font-semibold text-brand transition hover:text-brand-dark"
                    >
                      All {PRODUCT_CATEGORIES.length} &rarr;
                    </Link>
                  </div>

                  <ul className="mt-3.5 grid grid-cols-1 gap-x-5 gap-y-1.5 sm:grid-cols-2">
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <li key={cat.id}>
                        <Link
                          href={`/category/${cat.slug}`}
                          onClick={() => {
                            setClickedLabel("Categories");
                            closeDesktopMenus();
                          }}
                          className="group flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 transition hover:bg-surface-subtle"
                        >
                          <span className="text-xs font-semibold whitespace-nowrap text-navy transition group-hover:text-brand">
                            {cat.title}
                          </span>
                          <span className="shrink-0 text-[10px] font-medium text-muted">
                            {formatPartsCount(getCategoryProductCount(cat.slug))}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Leading Brands Column */}
                <div className="col-span-4 bg-surface-subtle/50 p-6">
                  <div className="flex items-center justify-between border-b border-line/70 pb-2.5">
                    <span className="text-[11px] font-bold tracking-wider text-muted uppercase">
                      Leading Brands
                    </span>
                    <Link
                      href="/brands"
                      onClick={closeDesktopMenus}
                      className="text-[11px] font-semibold text-brand transition hover:text-brand-dark"
                    >
                      All {TOTAL_DIRECTORY_BRANDS_COUNT} &rarr;
                    </Link>
                  </div>

                  <ul className="mt-3.5 space-y-1">
                    {LEADING_DROPDOWN_BRANDS.map((brand) => (
                      <li key={brand.id}>
                        <Link
                          href={`/brands/${brand.id}`}
                          onClick={() => {
                            setClickedLabel("Brands");
                            closeDesktopMenus();
                          }}
                          className="group flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 transition hover:bg-white"
                        >
                          <span className="text-xs font-semibold text-navy transition group-hover:text-brand">
                            {brand.name}
                          </span>
                          <span className="text-[10px] font-medium text-muted">
                            {brand.partsCountLabel
                              .replace(" Listed Parts", " parts")
                              .replace(" Listed Part", " part")}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Dropdown Footer */}
              <div className="flex items-center justify-between border-t border-line bg-surface-subtle px-5 py-3">
                <p className="text-[11px] font-medium text-muted">
                  {TOTAL_CATALOG_PRODUCTS} indexed parts across{" "}
                  {PRODUCT_CATEGORIES.length} categories &amp;{" "}
                  {TOTAL_DIRECTORY_BRANDS_COUNT} OEMs
                </p>
                <Link
                  href="/products"
                  onClick={() => {
                    setClickedLabel("Products");
                    closeDesktopMenus();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition hover:text-brand-dark"
                >
                  <span>View All Products</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Centered Desktop Brands Mega Dropdown (All 33 Brands across 6 System Groups) */}
        {brandsMenuOpen && (
          <div className="absolute top-full left-1/2 z-50 hidden w-[min(1140px,calc(100vw-2rem))] -translate-x-1/2 pt-2 lg:block">
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_26px_60px_-15px_rgba(10,25,47,0.22)]">
              {/* Directory Header */}
              <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-3.5">
                <div>
                  <h3 className="text-sm font-bold text-navy">
                    Complete Brand Directory by System
                  </h3>
                  <p className="mt-0.5 text-[11px] text-muted">
                    Reference part counts across OEM platforms and industrial controls.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold text-brand">
                  {TOTAL_DIRECTORY_BRANDS_COUNT} Brands Indexed
                </span>
              </div>

              {/* 6-Group Directory Grid (Fits cleanly without horizontal clipping or truncated names) */}
              <div className="max-h-[calc(100vh-11rem)] overflow-y-auto px-6 py-4">
                <div className="grid grid-cols-3 gap-x-8 gap-y-4">
                  {BRAND_DIRECTORY_GROUPS.map((group) => (
                    <div key={group.id}>
                      <div className="flex items-center justify-between gap-2 border-b border-emerald-200/80 pb-2">
                        <span className="text-[13px] font-bold whitespace-nowrap text-navy">
                          {group.title}
                        </span>
                        <span className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft px-1.5 text-[10px] font-bold text-brand">
                          {group.brands.length}
                        </span>
                      </div>

                      <ul className="mt-2 space-y-0.5">
                        {group.brands.map((brand) => {
                          const slug = toSlug(brand.name);
                          return (
                            <li key={brand.name}>
                              <Link
                                href={`/brands/${slug}`}
                                onClick={() => {
                                  setClickedLabel("Brands");
                                  closeDesktopMenus();
                                }}
                                className="group flex items-center justify-between gap-3 rounded-lg px-2 py-1 transition hover:bg-brand hover:text-white"
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-navy transition group-hover:bg-white group-hover:text-brand">
                                    {brand.initial}
                                  </span>
                                  <span className="text-[12.5px] font-medium whitespace-nowrap text-navy transition group-hover:text-white">
                                    {brand.name}
                                  </span>
                                </div>
                                <span className="shrink-0 text-[11px] font-medium whitespace-nowrap tabular-nums text-muted transition group-hover:text-emerald-100">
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
              </div>

              {/* Dropdown Footer */}
              <div className="flex items-center justify-between border-t border-line bg-surface-subtle px-6 py-2.5">
                <p className="text-[11px] font-medium text-muted">
                  All {TOTAL_DIRECTORY_BRANDS_COUNT} OEMs across 6 industrial systems with verified brand cards
                </p>
                <Link
                  href="/brands"
                  onClick={() => {
                    setClickedLabel("Brands");
                    closeDesktopMenus();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition hover:text-brand-dark"
                >
                  <span>View All {TOTAL_DIRECTORY_BRANDS_COUNT} Brand Cards</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="max-h-[80vh] overflow-y-auto border-t border-line bg-white px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAVBAR_LINKS.map((item) => {
                const isActive = activeLabel === item.label;

                if (item.label === "Products") {
                  return (
                    <div key={item.label} className="rounded-lg border border-line/70 bg-surface-subtle/40">
                      <div className="flex items-center justify-between px-3 py-2">
                        <Link
                          href={item.href}
                          onClick={() => {
                            setClickedLabel(item.label);
                            setMobileOpen(false);
                          }}
                          className={`text-sm ${
                            isActive ? "font-semibold text-brand" : "font-medium text-body"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileProductsOpen((prev) => !prev)}
                          aria-expanded={mobileProductsOpen}
                          aria-label="Toggle Products submenu"
                          className="p-1 text-muted"
                        >
                          <ChevronDownIcon
                            className={`h-4 w-4 transition-transform ${
                              mobileProductsOpen ? "rotate-180 text-brand" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {mobileProductsOpen && (
                        <div className="space-y-3 border-t border-line/70 bg-white px-3 py-3">
                          <div>
                            <p className="text-[10px] font-bold tracking-wider text-muted uppercase">
                              Browse by Category
                            </p>
                            <div className="mt-1.5 grid grid-cols-1 gap-1">
                              {PRODUCT_CATEGORIES.map((cat) => (
                                <Link
                                  key={cat.id}
                                  href={`/category/${cat.slug}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex items-center justify-between rounded-md px-2 py-1 text-xs font-medium text-navy hover:bg-surface-subtle"
                                >
                                  <span>{cat.title}</span>
                                  <span className="text-[10px] text-muted">
                                    {formatPartsCount(getCategoryProductCount(cat.slug))}
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-[10px] font-bold tracking-wider text-muted uppercase">
                              Leading Brands
                            </p>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {LEADING_DROPDOWN_BRANDS.map((brand) => (
                                <Link
                                  key={brand.id}
                                  href={`/brands/${brand.id}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="rounded-full border border-line bg-surface-subtle px-2.5 py-1 text-[11px] font-semibold text-navy"
                                >
                                  {brand.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                if (item.label === "Brands") {
                  return (
                    <div key={item.label} className="rounded-lg border border-line/70 bg-surface-subtle/40">
                      <div className="flex items-center justify-between px-3 py-2">
                        <Link
                          href={item.href}
                          onClick={() => {
                            setClickedLabel(item.label);
                            setMobileOpen(false);
                          }}
                          className={`text-sm ${
                            isActive ? "font-semibold text-brand" : "font-medium text-body"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileBrandsOpen((prev) => !prev)}
                          aria-expanded={mobileBrandsOpen}
                          aria-label="Toggle Brands directory submenu"
                          className="p-1 text-muted"
                        >
                          <ChevronDownIcon
                            className={`h-4 w-4 transition-transform ${
                              mobileBrandsOpen ? "rotate-180 text-brand" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {mobileBrandsOpen && (
                        <div className="space-y-3 border-t border-line/70 bg-white px-3 py-3">
                          {BRAND_DIRECTORY_GROUPS.map((group) => (
                            <div key={group.id}>
                              <div className="flex items-center justify-between border-b border-line/60 pb-1">
                                <span className="text-[11px] font-bold text-navy">
                                  {group.title}
                                </span>
                                <span className="text-[10px] font-semibold text-brand">
                                  {group.brands.length}
                                </span>
                              </div>
                              <div className="mt-1.5 grid grid-cols-1 gap-1">
                                {group.brands.map((brand) => (
                                  <Link
                                    key={brand.name}
                                    href={`/brands/${toSlug(brand.name)}`}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center justify-between rounded-md px-2 py-1 text-xs font-medium text-navy hover:bg-surface-subtle"
                                  >
                                    <span>{brand.name}</span>
                                    <span className="text-[10px] text-muted">
                                      {brand.partsCountLabel}
                                    </span>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => {
                      setClickedLabel(item.label);
                      setMobileOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-lg px-3 py-2 text-sm transition hover:bg-surface-subtle hover:text-brand ${
                      isActive ? "font-semibold text-brand" : "font-medium text-body"
                    }`}
                  >
                    <span className="relative inline-block pb-1">
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute right-0 bottom-0 left-0 h-0.5 origin-left rounded-full bg-brand transition-all duration-300 ease-out ${
                          isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                        }`}
                      />
                    </span>
                  </Link>
                );
              })}
              <Link
                href={SITE_INFO.ctaHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                {SITE_INFO.ctaLabel}
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
