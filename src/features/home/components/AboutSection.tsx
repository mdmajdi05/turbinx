"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CpuChipIcon,
  GlobeIcon,
} from "@/components/common/Icons";
import homeData from "@/data/home.json";
const { ABOUT_CONTENT } = homeData;
import turbineRotorImage from "../../../../public/images/sourcing-turbine-rotor.webp";

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="overflow-x-clip border-b border-line bg-gradient-to-b from-surface-subtle via-white to-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 xl:gap-18">
        {/* Left Editorial Storytelling Column */}
        <motion.div
          className="lg:col-span-6"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-brand uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            <span>{ABOUT_CONTENT.badge}</span>
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
            {ABOUT_CONTENT.headlineLead}
            <br />
            {ABOUT_CONTENT.headlinePrefix}{" "}
            <span className="text-brand">{ABOUT_CONTENT.headlineHighlight}</span>
          </h2>

          <p className="mt-5 border-l-[3px] border-brand pl-4 text-sm leading-relaxed text-body sm:text-[15px]">
            <strong className="font-semibold text-navy">
              {ABOUT_CONTENT.leadHighlight}
            </strong>{" "}
            {ABOUT_CONTENT.leadRest}
          </p>

          <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-[15px]">
            {ABOUT_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* Technical Commitments */}
          <div className="mt-5 flex flex-wrap gap-2">
            {ABOUT_CONTENT.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-subtle px-3 py-1.5 text-xs font-medium text-navy"
              >
                <CheckCircleIcon className="h-3.5 w-3.5 shrink-0 text-brand" />
                <span>{item}</span>
              </span>
            ))}
          </div>

          {/* Compact Metrics Bar + CTAs */}
          <div className="mt-6 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-surface-subtle/70 p-3.5 sm:p-4">
            {ABOUT_CONTENT.stats.map((stat) => (
              <div key={stat.label} className="px-2.5 text-center sm:px-4 sm:text-left">
                <p className="text-lg font-extrabold tracking-tight text-navy sm:text-xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={ABOUT_CONTENT.ctaHref}
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(15,107,78,0.45)] transition hover:bg-brand-dark"
            >
              <span>{ABOUT_CONTENT.ctaLabel}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href={ABOUT_CONTENT.secondaryCtaHref}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:border-brand/40 hover:text-brand"
            >
              <span>{ABOUT_CONTENT.secondaryCtaLabel}</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Framed Turbine Rotor Showcase */}
        <motion.div
          className="lg:col-span-6"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative mx-auto w-full max-w-xl pb-5 sm:pb-7">
            {/* Subtle ambient glow behind image card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-emerald-100/60 via-transparent to-slate-200/50 blur-xl"
            />

            {/* Top-right floating worldwide badge */}
            <div className="absolute -top-3.5 right-6 z-20 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-[11px] font-bold tracking-wider text-white uppercase shadow-[0_12px_28px_-6px_rgba(15,107,78,0.45)]">
              <GlobeIcon className="h-3.5 w-3.5 text-emerald-100" />
              <span>{ABOUT_CONTENT.floatingBadge}</span>
            </div>

            {/* White outer image frame */}
            <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-2.5 shadow-[0_24px_60px_-15px_rgba(10,25,47,0.16)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
                <Image
                  src={turbineRotorImage}
                  alt={ABOUT_CONTENT.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/65 via-navy/20 to-transparent"
                />
                <div className="absolute right-4 bottom-3.5 hidden sm:block">
                  <span className="rounded-full border border-white/25 bg-navy/75 px-3 py-1 text-[11px] font-medium text-slate-100 backdrop-blur-sm">
                    {ABOUT_CONTENT.frameCaption}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom-left floating Precision badge card */}
            <div className="relative z-20 mt-4 flex items-center gap-3.5 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-[0_18px_40px_-12px_rgba(10,25,47,0.16)] sm:absolute sm:bottom-0 sm:-left-6 sm:mt-0 sm:pr-6">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white shadow-xs">
                <CpuChipIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-navy">
                  {ABOUT_CONTENT.precisionCardTitle}
                </p>
                <p className="text-xs text-muted">
                  {ABOUT_CONTENT.precisionCardSubtitle}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
