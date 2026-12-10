import Link from "next/link";
import {
  ArrowRightIcon,
  CogIcon,
  CpuChipIcon,
  DocumentCheckIcon,
  TurbineWheelIcon,
} from "@/components/common/Icons";
import { SERVICES_OFFERED } from "@/data/home";
import type { ServiceIconKey } from "@/types";

function renderServiceIcon(icon: ServiceIconKey) {
  const cls = "h-5 w-5";
  switch (icon) {
    case "turbine":
      return <TurbineWheelIcon className={cls} />;
    case "controls":
      return <CpuChipIcon className={cls} />;
    case "repair":
      return <CogIcon className={cls} />;
    case "inventory":
      return <DocumentCheckIcon className={cls} />;
  }
}

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-line bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1 text-[11px] font-bold tracking-wider text-brand uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <span>{SERVICES_OFFERED.badge}</span>
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {SERVICES_OFFERED.titlePrefix}{" "}
              <span className="text-brand">{SERVICES_OFFERED.titleHighlight}</span>
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-body">
              {SERVICES_OFFERED.subtitle}
            </p>
          </div>

          <Link
            href="#quick-rfq"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand transition hover:text-brand-dark"
          >
            <span>Discuss a Requirement</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* 4 Service Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_OFFERED.items.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col rounded-2xl border border-line bg-surface-subtle/60 p-6 transition-all duration-200 hover:border-brand/40 hover:bg-white hover:shadow-[0_14px_34px_-14px_rgba(10,25,47,0.12)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  {renderServiceIcon(service.icon)}
                </span>
                <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[10px] font-semibold text-muted">
                  {service.tag}
                </span>
              </div>

              <h3 className="mt-5 text-base font-bold text-navy">
                {service.title}
              </h3>

              <p className="mt-2 flex-1 text-xs leading-relaxed text-body">
                {service.description}
              </p>

              <div className="mt-5 border-t border-line/70 pt-3.5">
                <Link
                  href="#quick-rfq"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition hover:text-brand-dark"
                >
                  <span>Request Service Support</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
