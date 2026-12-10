import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CogIcon,
  CompressorIcon,
  CpuChipIcon,
  FilterLayersIcon,
  GaugeIcon,
  MotorIcon,
  PipingIcon,
  TurbineWheelIcon,
  ValveIcon,
} from "@/components/common/Icons";
import type { CategoryIconKey, ProductCategoryItem } from "@/types";

interface CategoryCardProps {
  category: ProductCategoryItem;
  href?: string;
  isActive?: boolean;
  showDetails?: boolean;
  onActivate?: () => void;
}

function renderCategoryIcon(icon: CategoryIconKey) {
  const cls = "h-5 w-5";
  switch (icon) {
    case "turbine":
      return <TurbineWheelIcon className={cls} />;
    case "compressor":
      return <CompressorIcon className={cls} />;
    case "valve":
      return <ValveIcon className={cls} />;
    case "automation":
      return <CpuChipIcon className={cls} />;
    case "instrumentation":
      return <GaugeIcon className={cls} />;
    case "motor":
      return <MotorIcon className={cls} />;
    case "mechanical":
      return <CogIcon className={cls} />;
    case "filter":
      return <FilterLayersIcon className={cls} />;
    case "piping":
      return <PipingIcon className={cls} />;
  }
}

export function CategoryCard({
  category,
  href = "/products",
  isActive = false,
  showDetails = false,
  onActivate,
}: CategoryCardProps) {
  return (
    <article
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={`group relative flex flex-col rounded-2xl border bg-white p-3.5 pt-8 transition-all duration-200 ${
        isActive
          ? "border-brand bg-gradient-to-b from-white to-emerald-50/45 shadow-[0_18px_40px_-14px_rgba(15,107,78,0.22)]"
          : "border-line shadow-2xs hover:border-brand/50 hover:shadow-[0_14px_34px_-14px_rgba(10,25,47,0.12)]"
      }`}
    >
      {/* Floating Top-Center Circular Icon Badge */}
      <div
        aria-hidden="true"
        className="absolute -top-6 left-1/2 z-20 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-brand text-white shadow-md ring-4 ring-white transition-transform duration-200 group-hover:scale-105"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-brand-dark/25">
          {renderCategoryIcon(category.icon)}
        </span>
      </div>

      {/* Inset Rounded Image Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
        <Image
          src={category.image}
          alt={category.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />

        {/* Parts Count Pill */}
        <span
          className={`absolute inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide shadow-xs transition-all duration-200 ${
            isActive
              ? "top-2.5 right-2.5 bg-brand text-white"
              : "bottom-2.5 left-2.5 bg-white/95 text-navy backdrop-blur-xs"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              isActive ? "bg-emerald-200" : "bg-brand"
            }`}
          />
          <span>{category.partsCountLabel}</span>
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col px-1.5 pt-4 pb-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-[16px] font-bold text-navy">{category.title}</h3>
          {isActive && (
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-brand-soft px-2 py-0.5 text-[9px] font-bold tracking-wider text-brand uppercase">
              Category
            </span>
          )}
        </div>

        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-body">
          {category.description}
        </p>

        {showDetails && category.subcategories.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-line/60 pt-3">
            {category.subcategories.slice(0, 4).map((sub) => (
              <span
                key={sub}
                className="rounded-md border border-line bg-surface-subtle px-2 py-0.5 text-[10px] font-medium text-navy"
              >
                {sub}
              </span>
            ))}
            {category.subcategories.length > 4 && (
              <span className="rounded-md bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand">
                +{category.subcategories.length - 4} more
              </span>
            )}
          </div>
        )}

        <div className="mt-4 pt-1">
          <Link
            href={href}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-all duration-200 ${
              isActive
                ? "rounded-full bg-brand px-4 py-2 text-white shadow-xs hover:bg-brand-dark"
                : "text-navy hover:text-brand"
            }`}
          >
            <span>Explore Category</span>
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
