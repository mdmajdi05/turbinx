import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  MailIcon,
  ShieldCheckIcon,
} from "@/components/common/Icons";
import homeData from "@/data/home.json";
const { SITE_INFO } = homeData;
import { buildProductImageAlt } from "@/lib/productSeo";
import { toSlug } from "@/lib/slugs";
import type { ProductCatalogItem } from "@/types";

interface ProductCardProps {
  product: ProductCatalogItem;
  priority?: boolean;
}

function buildQuoteMailtoHref(product: ProductCatalogItem): string {
  const subject = `RFQ Inquiry: ${product.oem} ${product.partNumber} (${product.title})`;
  const body = [
    "Hello TurbinX Sourcing Team,",
    "",
    "I would like to request a commercial quotation for the following spare part:",
    "",
    `- OEM / Manufacturer: ${product.oem}`,
    `- Part Number: ${product.partNumber}`,
    `- Description: ${product.title}`,
    `- Category: ${product.category} (${product.subcategory})`,
    `- Condition Preference: ${product.condition}`,
    "- Required Quantity: 1",
    "- Equipment Frame / Destination: ",
    "",
    "Please share availability, traceability documentation, and lead time.",
  ].join("\n");

  return `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const productHref = `/products/${product.id}`;
  const brandHref = `/brands/${toSlug(product.oem)}`;
  const categoryHref = `/category/${product.categorySlug}`;
  const quoteMailtoHref = buildQuoteMailtoHref(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white p-3.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/45 hover:shadow-[0_18px_40px_-14px_rgba(10,25,47,0.14)]">
      {/* Top Studio Thumbnail with OEM & Status Badges */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100">
        <Link href={productHref} className="relative block h-full w-full">
          {product.image ? (
            <Image
              src={product.image}
              alt={buildProductImageAlt(product)}
              fill
              loading={priority ? "eager" : undefined}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
              Image on request
            </span>
          )}
        </Link>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-900/35 to-transparent"
        />

        {/* Top-left OEM pill -> /brands/[slug] */}
        <Link
          href={brandHref}
          className="absolute top-2.5 left-2.5 inline-flex items-center rounded-md bg-navy/90 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-xs transition hover:bg-brand"
        >
          {product.oem}
        </Link>

        {/* Top-right availability pill */}
        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-navy shadow-xs backdrop-blur-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          <span>{product.availability}</span>
        </span>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col px-1.5 pt-4 pb-1">
        <div className="flex items-center justify-between gap-2">
          <Link
            href={categoryHref}
            className="line-clamp-1 text-[11px] font-bold tracking-wider text-brand uppercase transition hover:text-brand-dark"
          >
            {product.category} &middot; {product.subcategory}
          </Link>
        </div>

        <h3 className="mt-1.5 text-base leading-snug font-bold text-navy transition-colors group-hover:text-brand">
          <Link href={productHref}>{product.title}</Link>
        </h3>

        {/* Structured MPN & Condition Spec Box */}
        <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-xl border border-line/80 bg-surface-subtle p-2.5">
          <div className="min-w-0">
            <p className="text-[9px] font-bold tracking-wider text-muted uppercase">
              {product.partLabel}
            </p>
            <p className="mt-0.5 truncate font-mono text-xs font-bold text-navy">
              {product.partNumber}
            </p>
          </div>
          <div className="min-w-0 border-l border-line pl-2.5">
            <p className="text-[9px] font-bold tracking-wider text-muted uppercase">
              Condition
            </p>
            <p className="mt-0.5 truncate text-[11px] font-semibold text-body">
              {product.condition}
            </p>
          </div>
        </div>

        <p className="mt-3 line-clamp-3 flex-1 text-xs leading-relaxed text-body">
          {product.summary}
        </p>

        {/* Quote Verification Meta Strip */}
        <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5 font-semibold text-navy">
            <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0 text-brand" />
            <span>Quote Only</span>
          </span>
          <span className="font-medium text-muted">Verified Fitment</span>
        </div>

        {/* Dual Action Footer: View Details + Direct Email Request a Quote */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            href={productHref}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-surface-subtle px-3 py-2 text-xs font-semibold text-navy transition hover:border-navy/30 hover:bg-white"
          >
            <span>View Details</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>

          <a
            href={quoteMailtoHref}
            aria-label={`Request a Quote via email for ${product.oem} ${product.partNumber}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand px-3 py-2 text-xs font-semibold text-white shadow-2xs transition hover:bg-brand-dark"
          >
            <MailIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Request a Quote</span>
          </a>
        </div>
      </div>
    </article>
  );
}
