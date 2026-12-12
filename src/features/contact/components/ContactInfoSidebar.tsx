"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CheckCircleIcon,
  ChevronDownIcon,
  CopyIcon,
  MailIcon,
} from "@/components/common/Icons";
import contactData from "@/data/contact.json";
const { CONTACT_CHECKLIST } = contactData;
import homeData from "@/data/home.json";
const { PROCUREMENT_FAQS, SITE_INFO } = homeData;

export function ContactInfoSidebar() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    PROCUREMENT_FAQS[0].id,
  );

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      {/* Direct Sourcing Email Card */}
      <div className="rounded-3xl bg-navy p-6 text-white shadow-sm sm:p-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[10px] font-bold tracking-wider text-emerald-300 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>Direct Desk Email</span>
        </span>

        <h3 className="mt-4 text-lg font-bold text-white">
          Prefer to send your RFQ via email?
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
          Attach drawings, multi-line Excel BOMs, or nameplate photos directly to
          our sourcing inbox.
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3">
          <a
            href={`mailto:${SITE_INFO.email}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-emerald-300"
          >
            <MailIcon className="h-4 w-4 text-emerald-400" />
            <span>{SITE_INFO.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-100 transition hover:bg-white/20"
          >
            <CopyIcon className="h-3.5 w-3.5" />
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>

      {/* Fast Quoting Checklist */}
      <div className="rounded-2xl border border-line bg-white p-6 shadow-2xs">
        <h3 className="text-sm font-bold text-navy">
          Checklist for Accurate Quotes
        </h3>
        <p className="mt-1 text-xs text-muted">
          Sharing these details helps our desk confirm fitment faster:
        </p>
        <ul className="mt-4 space-y-2.5">
          {CONTACT_CHECKLIST.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-xs leading-relaxed font-medium text-navy"
            >
              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive Procurement FAQ Mini-Accordion */}
      <div className="rounded-2xl border border-line bg-white p-6 shadow-2xs">
        <h3 className="text-sm font-bold text-navy">
          Quick Procurement Questions
        </h3>
        <div className="mt-3 divide-y divide-line">
          {PROCUREMENT_FAQS.slice(0, 4).map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="py-3 first:pt-1 last:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 text-left text-xs font-bold text-navy transition hover:text-brand sm:text-sm"
                >
                  <span>{faq.question}</span>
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
                      <p className="pt-2 text-xs leading-relaxed text-body">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
