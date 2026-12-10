"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/Icons";
import { CATEGORIES_SECTION_COPY, PRODUCT_CATEGORIES } from "@/data/categories";
import { CategoryCard } from "./CategoryCard";

const HOMEPAGE_CATEGORY_PREVIEW = PRODUCT_CATEGORIES.slice(0, 6);

export function HomeCategoriesSection() {
  const [activeId, setActiveId] = useState<string>(
    HOMEPAGE_CATEGORY_PREVIEW[0]?.id ?? "turbine-parts",
  );

  return (
    <section
      id="categories"
      className="relative overflow-hidden border-b border-line bg-surface-subtle py-16 lg:py-20"
    >
      {/* Subtle architectural graph grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,107,78,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,107,78,0.04)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1 text-[11px] font-bold tracking-wider text-brand uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <span>{CATEGORIES_SECTION_COPY.badge}</span>
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {CATEGORIES_SECTION_COPY.titlePrefix}{" "}
              <span className="text-brand">
                {CATEGORIES_SECTION_COPY.titleHighlight}
              </span>
            </h2>

            <p className="mt-2.5 max-w-2xl text-sm text-body">
              {CATEGORIES_SECTION_COPY.subtitle}
            </p>
          </div>

          <Link
            href="/categories"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-navy shadow-2xs transition hover:border-brand/40 hover:text-brand"
          >
            <span>View all {PRODUCT_CATEGORIES.length} categories</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Preview Grid (6 Categories with Floating Icons & Intersection Nodes) */}
        <div className="relative mt-14">
          {/* Desktop Grid Intersection Connector Nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 lg:block"
          >
            <div className="h-px w-full bg-emerald-200/50" />
            <span className="absolute top-1/2 left-[33.33%] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-surface-subtle" />
            <span className="absolute top-1/2 left-[66.66%] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-surface-subtle" />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {HOMEPAGE_CATEGORY_PREVIEW.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                isActive={activeId === category.id}
                onActivate={() => setActiveId(category.id)}
                href={`/category/${category.slug}`}
              />
            ))}
          </div>
        </div>

        {/* Explore All Categories Pill Button -> Redirects to /categories */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(15,107,78,0.45)] transition hover:bg-brand-dark"
          >
            <span>{CATEGORIES_SECTION_COPY.exploreMoreLabel}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
