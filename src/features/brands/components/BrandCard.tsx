import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ShieldCheckIcon } from "@/components/common/Icons";
import { getBrandInitials } from "@/lib/catalog";
import type { FeaturedBrandCard } from "@/types";

interface BrandCardProps {
  brand: FeaturedBrandCard;
  href?: string;
  className?: string;
}

export function BrandCard({
  brand,
  href = "/brands",
  className = "",
}: BrandCardProps) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-xs transition-all duration-200 hover:border-brand/40 hover:shadow-[0_16px_38px_-14px_rgba(10,25,47,0.14)] ${className}`}
    >
      {/* Top Logo Stage */}
      <div className="p-5 pb-3">
        <div className="flex justify-end">
          <span className="inline-flex items-center rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-muted">
            {brand.categoryLabel}
          </span>
        </div>

        <div className="my-4 flex h-16 items-center justify-center px-3">
          {brand.logo ? (
            <Image
              src={brand.logo}
              alt={brand.logoAlt}
              className="max-h-12 w-auto max-w-[180px] object-contain transition-transform duration-200 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface-subtle text-lg font-extrabold tracking-tight text-navy transition-transform duration-200 group-hover:scale-[1.05] group-hover:border-brand/40 group-hover:text-brand">
              {getBrandInitials(brand.name)}
            </div>
          )}
        </div>
      </div>

      {/* Middle Details & Verified MPNs */}
      <div className="flex flex-1 flex-col px-5 pb-5">
        <h3 className="text-lg font-bold tracking-tight text-navy">
          {brand.name}
        </h3>
        <p className="mt-0.5 text-xs font-semibold text-brand">
          {brand.specialty}
        </p>

        <p className="mt-2.5 text-xs leading-relaxed text-body">
          {brand.description}
        </p>

        <div className="mt-4 border-t border-line/70 pt-3.5">
          <p className="text-[10px] font-bold tracking-wider text-muted uppercase">
            Verified MPNs
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {brand.verifiedMpns.map((mpn) => (
              <span
                key={mpn}
                className="inline-flex items-center rounded-md border border-line bg-surface-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-navy"
              >
                {mpn}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line/70 bg-surface-subtle/40 px-5 py-3.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-navy">
          <ShieldCheckIcon className="h-4 w-4 shrink-0 text-brand" />
          <span>{brand.partsCountLabel}</span>
        </div>

        <Link
          href={href}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-navy shadow-2xs transition group-hover:border-brand/40 group-hover:bg-brand group-hover:text-white"
        >
          <span>Browse Parts</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
