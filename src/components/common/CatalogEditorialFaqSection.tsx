"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ChevronDownIcon,
} from "@/components/common/Icons";
import type { CatalogEditorialFaqData } from "@/data/catalogSeo";

interface CatalogEditorialFaqSectionProps {
  data: CatalogEditorialFaqData;
}

export function CatalogEditorialFaqSection({
  data,
}: CatalogEditorialFaqSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="border-t border-line bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: About / Sourcing Overview Block */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface-subtle/60 p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3 py-1 text-[10.5px] font-bold tracking-wider text-brand uppercase">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-brand"
                  aria-hidden="true"
                />
                <span>{data.badge}</span>
              </span>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-navy sm:text-[26px]">
                {data.titlePrefix}{" "}
                <span className="text-brand">{data.titleHighlight}</span>
              </h2>

              <div className="mt-4 space-y-3 text-xs leading-relaxed text-body sm:text-sm">
                {data.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <ul className="mt-5 space-y-2 border-t border-line/80 pt-4">
                {data.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs font-semibold text-navy"
                  >
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={data.ctaHref}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-brand-dark"
              >
                <span>{data.ctaLabel}</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={data.secondaryLink?.href ?? "/about"}
                className="inline-flex items-center rounded-xl border border-line bg-white px-4 py-2.5 text-xs font-semibold text-navy transition hover:border-brand/40 hover:text-brand"
              >
                {data.secondaryLink?.label ?? "About TurbinX"}
              </Link>
            </div>

            {data.quickLinks && data.quickLinks.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line/70 pt-3.5 text-[11px] font-medium text-muted">
                <span>Explore:</span>
                {data.quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-semibold text-navy transition hover:text-brand"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right: Interactive Frequently Asked Questions Accordion */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div>
              <span className="text-[11px] font-bold tracking-wider text-brand uppercase">
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-navy">
                {data.faqTitle}
              </h2>
              <p className="mt-1 text-xs text-muted sm:text-sm">
                {data.faqSubtitle}
              </p>
            </div>

            <div className="mt-5 space-y-3">
              {data.faqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-brand/45 bg-surface-subtle/50 shadow-2xs"
                        : "border-line bg-white hover:border-brand/30"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-bold text-navy sm:text-[15px]">
                        {faq.question}
                      </span>
                      <ChevronDownIcon
                        className={`h-4 w-4 shrink-0 text-brand transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-line/70 px-5 py-3.5 text-xs leading-relaxed text-body sm:text-sm">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
