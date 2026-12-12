import Image from "next/image";
import Link from "next/link";
import { CatalogEditorialFaqSection } from "@/components/common/CatalogEditorialFaqSection";
import { ArrowRightIcon, ShieldCheckIcon } from "@/components/common/Icons";
import type { CatalogEditorialFaqData } from "@/types";
import { getBrandPageEditorialFaq } from "@/lib/catalog";
import { ProductsPageView } from "@/features/products";
import type { CatalogQueryResult, FeaturedBrandCard } from "@/types";

interface BrandDetailViewProps {
  brandName: string;
  brandInitial: string;
  partsCountLabel: string;
  groupTitle: string;
  featuredBrand?: FeaturedBrandCard;
  initialCatalog: CatalogQueryResult;
  hasIndexedProducts: boolean;
  editorialFaq?: CatalogEditorialFaqData;
}

export function BrandDetailView({
  brandName,
  brandInitial,
  partsCountLabel,
  groupTitle,
  featuredBrand,
  initialCatalog,
  hasIndexedProducts,
  editorialFaq,
}: BrandDetailViewProps) {
  const faqData =
    editorialFaq ??
    getBrandPageEditorialFaq({
      brandName,
      groupTitle,
      partsCountLabel,
      verifiedMpns: featuredBrand?.verifiedMpns ?? [],
      brandDescription:
        featuredBrand?.description ??
        `Genuine OEM and aftermarket ${brandName} spare parts for gas turbines, rotating equipment, and industrial systems, sourced and verified on quotation.`,
    });
  return (
    <div className="bg-surface-subtle">
      {/* Brand Summary Header */}
      <div className="border-b border-line bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted">
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/brands" className="transition hover:text-brand">
              Brands
            </Link>
            <span className="mx-2">/</span>
            <span className="text-navy">{brandName}</span>
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              {featuredBrand?.logo ? (
                <div className="flex h-20 w-36 shrink-0 items-center justify-center rounded-2xl border border-line bg-white p-3 shadow-2xs">
                  <Image
                    src={featuredBrand.logo}
                    alt={featuredBrand.logoAlt}
                    className="max-h-12 w-auto object-contain"
                  />
                </div>
              ) : (
                <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy text-2xl font-extrabold text-white">
                  {brandInitial}
                </span>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-brand-soft px-3 py-0.5 text-[11px] font-bold tracking-wider text-brand uppercase">
                    {groupTitle}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy">
                    <ShieldCheckIcon className="h-4 w-4 text-brand" />
                    <span>{partsCountLabel}</span>
                  </span>
                </div>

                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                  {brandName} <span className="text-brand">Spare Parts</span>
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body">
                  {featuredBrand
                    ? featuredBrand.description
                    : `Genuine OEM and aftermarket ${brandName} spare parts for gas turbines, rotating equipment, and industrial systems, sourced and verified on quotation.`}
                </p>
              </div>
            </div>

            <Link
              href="/#quick-rfq"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-dark"
            >
              <span>Request {brandName} Quote</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Filtered Catalogue for Brand (or Direct Sourcing Prompt) */}
      {hasIndexedProducts ? (
        <ProductsPageView
          initialCatalog={initialCatalog}
          initialOem={brandName}
          showHeader={false}
        />
      ) : (
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-line bg-white p-8 shadow-2xs sm:p-10">
              <h2 className="text-xl font-bold text-navy">
                Source {brandName} Parts by Part Number
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {brandName} has {partsCountLabel} indexed under {groupTitle}.
                Submit your exact {brandName} part number or equipment nameplate
                and our sourcing team will verify availability and lead time.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/#quick-rfq"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  <span>Request {brandName} Quote</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center rounded-lg border border-line bg-surface-subtle px-5 py-3 text-sm font-semibold text-navy transition hover:bg-slate-100"
                >
                  Browse Full Catalogue
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <CatalogEditorialFaqSection data={faqData} />
    </div>
  );
}
