"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { CatalogEditorialFaqSection } from "@/components/common/CatalogEditorialFaqSection";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  DocumentCheckIcon,
  ShieldCheckIcon,
} from "@/components/common/Icons";
import type { CatalogEditorialFaqData } from "@/types";
import { getProductPageEditorialFaq } from "@/lib/catalog";
import {
  buildProductDisplayName,
  buildProductImageAlt,
  buildSubcategoryHref,
} from "@/lib/productSeo";
import { toSlug } from "@/lib/slugs";
import type { ProductCatalogItem } from "@/types";
import { ProductCard } from "./ProductCard";

interface ProductDetailViewProps {
  product: ProductCatalogItem;
  relatedProducts: ProductCatalogItem[];
  editorialFaq?: CatalogEditorialFaqData;
}

export function ProductDetailView({
  product,
  relatedProducts,
  editorialFaq,
}: ProductDetailViewProps) {
  const [quantity, setQuantity] = useState("1");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const brandHref = `/brands/${toSlug(product.oem)}`;
  const categoryHref = `/category/${product.categorySlug}`;
  const subcategoryHref = buildSubcategoryHref(product.subcategory);

  function handleQuoteSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
    setNotes("");
  }

  return (
    <div className="bg-surface-subtle pt-10 sm:pt-14 lg:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted"
        >
          <Link href="/" className="transition hover:text-brand">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="transition hover:text-brand">
            Products
          </Link>
          <span>/</span>
          <Link href={categoryHref} className="transition hover:text-brand">
            {product.category}
          </Link>
          <span>/</span>
          <Link href={subcategoryHref} className="transition hover:text-brand">
            {product.subcategory}
          </Link>
          <span>/</span>
          <span className="font-semibold text-navy">{product.partNumber}</span>
        </nav>

        {/* Main Product Grid */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Product Image + Specification Summary */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-line bg-white p-4 shadow-2xs">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={buildProductImageAlt(product)}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs font-semibold tracking-wide text-slate-400 uppercase">
                    Image on request
                  </div>
                )}
                <span className="absolute top-3 left-3 inline-flex items-center rounded-md bg-navy/90 px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">
                  {product.oem}
                </span>
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy shadow-xs">
                  <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                  <span>{product.availability}</span>
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-6 shadow-2xs sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={categoryHref}
                  className="rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold tracking-wider text-brand uppercase transition hover:bg-emerald-100"
                >
                  {product.category}
                </Link>
                <Link
                  href={subcategoryHref}
                  className="rounded-full border border-line bg-surface-subtle px-3 py-1 text-[11px] font-semibold text-navy transition hover:border-brand/40"
                >
                  {product.subcategory}
                </Link>
              </div>

              <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                {buildProductDisplayName(product)}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-body">
                {product.summary}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-body">
                {product.oem} {product.partNumber} is catalogued under{" "}
                {product.category} / {product.subcategory}. This listing is
                offered in {product.condition.toLowerCase()} condition with{" "}
                {product.availability.toLowerCase()} status, and is quoted after
                technical verification of fitment, revision compatibility, and
                traceability documents.
              </p>

              {/* Spec Table */}
              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-2">
                <div className="rounded-xl border border-line/80 bg-surface-subtle p-3.5">
                  <dt className="text-[10px] font-bold tracking-wider text-muted uppercase">
                    {product.partLabel}
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-bold text-navy">
                    {product.partNumber}
                  </dd>
                </div>

                <div className="rounded-xl border border-line/80 bg-surface-subtle p-3.5">
                  <dt className="text-[10px] font-bold tracking-wider text-muted uppercase">
                    Manufacturer / OEM
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-navy">
                    <Link href={brandHref} className="text-brand hover:underline">
                      {product.oem}
                    </Link>
                  </dd>
                </div>

                <div className="rounded-xl border border-line/80 bg-surface-subtle p-3.5">
                  <dt className="text-[10px] font-bold tracking-wider text-muted uppercase">
                    System Category
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-navy">
                    <Link href={categoryHref} className="hover:text-brand">
                      {product.category}
                    </Link>
                  </dd>
                </div>

                <div className="rounded-xl border border-line/80 bg-surface-subtle p-3.5">
                  <dt className="text-[10px] font-bold tracking-wider text-muted uppercase">
                    Supply Condition
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-navy">
                    {product.condition}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 rounded-xl border border-emerald-200/80 bg-brand-soft/60 p-4 text-xs leading-relaxed text-body">
                <p className="font-bold text-navy">
                  Technical Verification Before Quotation
                </p>
                <p className="mt-1">
                  TurbinX verifies configuration, drawing revision, condition
                  options, and traceability documentation against your installed
                  unit or nameplate prior to issuing a formal quotation.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Dedicated Request a Quote Form */}
          <div id="request-quote" className="scroll-mt-24 lg:col-span-5">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8 lg:sticky lg:top-24">
              <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                <div>
                  <h2 className="text-lg font-bold text-navy">
                    Request a Quote
                  </h2>
                  <p className="mt-0.5 text-xs text-muted">
                    Quoting {product.oem} &middot;{" "}
                    <span className="font-mono font-semibold text-navy">
                      {product.partNumber}
                    </span>
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <DocumentCheckIcon className="h-5 w-5" />
                </span>
              </div>

              {submitted ? (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-brand-soft p-5 text-sm text-navy">
                  <div className="flex items-center gap-2 font-semibold text-brand-dark">
                    <CheckCircleIcon className="h-5 w-5 shrink-0" />
                    <span>Quote Request Submitted for {product.partNumber}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-body">
                    Our technical sourcing team will verify availability,
                    condition options, and lead time for {product.oem}{" "}
                    {product.partNumber} and respond to your business email.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 inline-flex items-center rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-4">
                  <div className="rounded-xl border border-line bg-surface-subtle p-3">
                    <p className="text-[10px] font-bold tracking-wider text-muted uppercase">
                      Selected Part Reference
                    </p>
                    <p className="mt-1 font-mono text-xs font-bold text-navy">
                      {product.oem} &mdash; {product.partNumber}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="detail-qty"
                      className="block text-xs font-semibold text-navy"
                    >
                      Required Quantity <span className="text-brand">*</span>
                    </label>
                    <input
                      id="detail-qty"
                      type="number"
                      min={1}
                      required
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-navy focus:border-brand focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="detail-email"
                      className="block text-xs font-semibold text-navy"
                    >
                      Business Email <span className="text-brand">*</span>
                    </label>
                    <input
                      id="detail-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="procurement@company.com"
                      className="mt-1.5 w-full rounded-lg border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="detail-notes"
                      className="block text-xs font-semibold text-navy"
                    >
                      Equipment Frame / Destination / Notes
                    </label>
                    <textarea
                      id="detail-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share equipment frame, required condition, or delivery destination..."
                      className="mt-1.5 w-full rounded-lg border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-dark"
                  >
                    <span>Request a Quote</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-2 border-t border-line pt-3 text-[11px] text-muted">
                    <ShieldCheckIcon className="h-4 w-4 shrink-0 text-brand" />
                    <span>
                      Quote-based industrial sourcing with traceable inspection
                      documentation.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-14 border-t border-line pt-12">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-navy">
                Related {product.category} Parts
              </h2>
              <Link
                href={categoryHref}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition hover:text-brand-dark"
              >
                <span>View all in {product.category}</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-12">
        <CatalogEditorialFaqSection
          data={editorialFaq ?? getProductPageEditorialFaq(product)}
        />
      </div>
    </div>
  );
}
