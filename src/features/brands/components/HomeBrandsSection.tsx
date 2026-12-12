import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/Icons";
import {
  BRANDS_SECTION_COPY,
  FEATURED_BRAND_CARDS,
  TOTAL_DIRECTORY_BRANDS_COUNT,
} from "@/lib/catalog";
import { BrandCard } from "./BrandCard";

export function HomeBrandsSection() {
  return (
    <section
      id="brands"
      className="border-b border-line bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1 text-[11px] font-bold tracking-wider text-brand uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <span>{BRANDS_SECTION_COPY.badge}</span>
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {BRANDS_SECTION_COPY.titlePrefix}{" "}
              <span className="text-brand">
                {BRANDS_SECTION_COPY.titleHighlight}
              </span>
            </h2>

            <p className="mt-2.5 max-w-2xl text-sm text-body">
              {BRANDS_SECTION_COPY.subtitle}
            </p>
          </div>

          <Link
            href="/brands"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface-subtle px-4 py-2 text-xs font-semibold text-navy shadow-2xs transition hover:border-brand/40 hover:bg-white hover:text-brand"
          >
            <span>View all {TOTAL_DIRECTORY_BRANDS_COUNT} brands</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Single-Line Infinite Marquee Track (Pause on Hover) */}
      <div className="group/marquee relative mt-10 overflow-hidden py-2">
        {/* Soft left & right edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20"
        />

        <div className="animate-brand-marquee flex w-max gap-5 px-2.5">
          {[...FEATURED_BRAND_CARDS, ...FEATURED_BRAND_CARDS].map(
            (brand, index) => (
              <BrandCard
                key={`${brand.id}-${index}`}
                brand={brand}
                href={`/brands/${brand.id}`}
                className="w-[300px] shrink-0 sm:w-[330px]"
              />
            ),
          )}
        </div>
      </div>

      {/* Explore More Brands CTA */}
      <div className="mx-auto mt-10 flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
        <Link
          href="/brands"
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-dark"
        >
          <span>{BRANDS_SECTION_COPY.exploreMoreLabel}</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
