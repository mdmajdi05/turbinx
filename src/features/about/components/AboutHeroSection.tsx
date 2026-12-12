"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CpuChipIcon,
  GlobeIcon,
} from "@/components/common/Icons";
import aboutData from "@/data/about.json";
const { ABOUT_PAGE_HERO } = aboutData;
import turbineRotorImage from "../../../../public/images/sourcing-turbine-rotor.webp";

const ANCHOR_ITEMS = [
  { label: "Who We Are", href: "#who-we-are" },
  { label: "What We Stand For", href: "#what-we-stand-for" },
  { label: "Why Operators Choose Us", href: "#why-operators-choose-us" },
  { label: "Results", href: "#results" },
] as const;

export function AboutHeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeAnchor, setActiveAnchor] = useState<string>("#who-we-are");

  return (
    <section className="overflow-x-clip border-b border-line bg-gradient-to-b from-surface-subtle to-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            className="lg:col-span-6"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted">
              <Link href="/" className="transition hover:text-brand">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-navy">About us</span>
            </nav>

            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-brand uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <span>{ABOUT_PAGE_HERO.badge}</span>
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              {ABOUT_PAGE_HERO.titlePrefix}{" "}
              <span className="text-brand">{ABOUT_PAGE_HERO.titleHighlight}</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">
              {ABOUT_PAGE_HERO.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {ABOUT_PAGE_HERO.highlights.map((item, idx) => (
                <motion.span
                  key={item}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.15 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-navy shadow-2xs"
                >
                  <CheckCircleIcon className="h-3.5 w-3.5 shrink-0 text-brand" />
                  <span>{item}</span>
                </motion.span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={ABOUT_PAGE_HERO.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(15,107,78,0.45)] transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                <span>{ABOUT_PAGE_HERO.primaryCta.label}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href={ABOUT_PAGE_HERO.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand"
              >
                <span>{ABOUT_PAGE_HERO.secondaryCta.label}</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Framed Turbine Showcase */}
          <motion.div
            className="lg:col-span-6"
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative mx-auto w-full max-w-xl pb-4 sm:pb-6">
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.03, 1], opacity: [0.55, 0.75, 0.55] }
                }
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-emerald-100/70 via-transparent to-slate-200/50 blur-xl"
              />

              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3.5 right-6 z-20 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-[11px] font-bold tracking-wider text-white uppercase shadow-[0_12px_28px_-6px_rgba(15,107,78,0.45)]"
              >
                <GlobeIcon className="h-3.5 w-3.5 text-emerald-100" />
                <span>Worldwide Dispatch</span>
              </motion.div>

              <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-2.5 shadow-[0_24px_60px_-15px_rgba(10,25,47,0.16)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <Image
                    src={turbineRotorImage}
                    alt="Industrial gas turbine rotor mounted on a heavy-duty inspection cradle"
                    fill
                    priority
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="relative z-20 mt-4 flex items-center gap-3.5 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-[0_18px_40px_-12px_rgba(10,25,47,0.16)] sm:absolute sm:bottom-0 sm:-left-6 sm:mt-0 sm:pr-6"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                  <CpuChipIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-navy">
                    Spec-Verified Supply
                  </p>
                  <p className="text-xs text-muted">
                    Part number, frame &amp; material integrity
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Section Quick-Jump Bar */}
        <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-line pt-6">
          <span className="mr-2 text-xs font-bold tracking-wider text-muted uppercase">
            On this page:
          </span>
          {ANCHOR_ITEMS.map((anchor) => {
            const isSelected = activeAnchor === anchor.href;
            return (
              <a
                key={anchor.href}
                href={anchor.href}
                onClick={() => setActiveAnchor(anchor.href)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? "text-white"
                    : "border border-line bg-white text-navy hover:border-brand/45 hover:text-brand"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="about-anchor-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-brand shadow-xs"
                  />
                )}
                <span className="relative z-10">{anchor.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
