import Link from "next/link";
import {
  ArrowRightIcon,
  ClockFastIcon,
  MailIcon,
  TurbineWheelIcon,
} from "@/components/common/Icons";
import homeData from "@/data/home.json";
const { QUOTE_BANNER_CONTENT } = homeData;

export function QuoteBannerSection() {
  return (
    <section className="border-b border-line bg-surface-subtle py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0A192F] via-[#0C253A] to-[#0B4635] px-6 py-10 text-white shadow-[0_24px_60px_-15px_rgba(10,25,47,0.35)] sm:px-10 sm:py-12 lg:px-14">
          {/* Subtle decorative turbine rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-24 h-72 w-72 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 -bottom-16 h-52 w-52 rounded-full border border-emerald-400/15"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            {/* Left Copy */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-emerald-400 uppercase">
                <TurbineWheelIcon className="h-4 w-4" />
                <span>{QUOTE_BANNER_CONTENT.badge}</span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-[1.18]">
                {QUOTE_BANNER_CONTENT.headline}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {QUOTE_BANNER_CONTENT.description}
              </p>
            </div>

            {/* Right Action Stack */}
            <div className="flex shrink-0 flex-col items-start gap-3.5 lg:items-end">
              <Link
                href={QUOTE_BANNER_CONTENT.ctaHref}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(15,107,78,0.55)] transition hover:bg-brand-dark"
              >
                <span>{QUOTE_BANNER_CONTENT.ctaLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <div className="flex flex-col gap-2 text-xs text-slate-300 lg:items-end">
                <a
                  href={`mailto:${QUOTE_BANNER_CONTENT.email}`}
                  className="inline-flex items-center gap-2 font-medium text-white transition hover:text-emerald-300"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-emerald-300">
                    <MailIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{QUOTE_BANNER_CONTENT.email}</span>
                </a>

                <div className="inline-flex items-center gap-2 text-slate-300">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-emerald-300">
                    <ClockFastIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{QUOTE_BANNER_CONTENT.deskStatus}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
