"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  DocumentCheckIcon,
  LockClosedIcon,
  MailIcon,
} from "@/components/common/Icons";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import type { ContactIntentId } from "@/types";
import contactData from "@/data/contact.json";
const { CONTACT_INTENTS, URGENCY_LEVELS } = contactData;

interface ContactFormState {
  fullName: string;
  company: string;
  email: string;
  category: string;
  partNumber: string;
  urgency: string;
  message: string;
  attachmentName: string;
}

const INITIAL_STATE: ContactFormState = {
  fullName: "",
  company: "",
  email: "",
  category: "Turbine Parts",
  partNumber: "",
  urgency: URGENCY_LEVELS[0],
  message: "",
  attachmentName: "",
};

export function ContactDeskForm() {
  const prefersReducedMotion = useReducedMotion();
  const [intentId, setIntentId] = useState<ContactIntentId>("part-rfq");
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);
  const [submittedSummary, setSubmittedSummary] = useState<{
    intentLabel: string;
    partNumber: string;
    email: string;
  } | null>(null);

  const activeIntent =
    CONTACT_INTENTS.find((item) => item.id === intentId) ?? CONTACT_INTENTS[0];

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setForm((prev) => ({
      ...prev,
      attachmentName: file ? file.name : "",
    }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.partNumber.trim()) {
      return;
    }

    setSubmittedSummary({
      intentLabel: activeIntent.label,
      partNumber: form.partNumber.trim(),
      email: form.email.trim(),
    });
    setForm(INITIAL_STATE);
  }

  return (
    <motion.div
      id="contact-form"
      initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 rounded-3xl border border-line bg-white p-6 shadow-[0_20px_50px_-16px_rgba(10,25,47,0.12)] sm:p-8"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
        <div>
          <h2 className="text-xl font-bold text-navy sm:text-2xl">
            Technical Inquiry &amp; Quote Desk
          </h2>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            Select your inquiry type and submit part or project details directly.
          </p>
        </div>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
          <DocumentCheckIcon className="h-5 w-5" />
        </span>
      </div>

      {/* Animated Inquiry Type Selector */}
      <div className="mt-5">
        <span className="block text-[11px] font-bold tracking-wider text-muted uppercase">
          Inquiry Type
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {CONTACT_INTENTS.map((intent) => {
            const active = intent.id === intentId;
            return (
              <button
                key={intent.id}
                type="button"
                onClick={() => setIntentId(intent.id as ContactIntentId)}
                className={`relative cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? "text-white"
                    : "border border-line bg-surface-subtle text-navy hover:border-brand/40 hover:text-brand"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="contact-intent-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-brand shadow-xs"
                  />
                )}
                <span className="relative z-10">{intent.label}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-xs font-medium text-brand">
          {activeIntent.helperText}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {submittedSummary ? (
          <motion.div
            key="submitted"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            className="mt-6 rounded-2xl border border-emerald-200 bg-brand-soft p-6"
          >
            <div className="flex items-center gap-2.5 text-base font-bold text-brand-dark">
              <CheckCircleIcon className="h-5 w-5 shrink-0" />
              <span>Technical Inquiry Logged</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-navy">
              Your{" "}
              <span className="font-semibold">
                {submittedSummary.intentLabel}
              </span>{" "}
              inquiry referencing{" "}
              <span className="font-mono font-semibold">
                {submittedSummary.partNumber}
              </span>{" "}
              has been queued for technical review. Updates will be sent to{" "}
              <span className="font-semibold">{submittedSummary.email}</span>.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedSummary(null)}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-dark"
            >
              <span>Submit Another Inquiry</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="mt-6 space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-full-name"
                  className="block text-[11px] font-bold tracking-wider text-navy uppercase"
                >
                  Full Name <span className="text-brand">*</span>
                </label>
                <input
                  id="contact-full-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  placeholder="Your name & engineering role"
                  className="mt-1.5 w-full rounded-xl border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-heading placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-[11px] font-bold tracking-wider text-navy uppercase"
                >
                  Company / Plant Name
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={form.company}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, company: e.target.value }))
                  }
                  placeholder="Plant, utility, or MRO facility"
                  className="mt-1.5 w-full rounded-xl border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-heading placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-bold tracking-wider text-navy uppercase"
                >
                  Business Email <span className="text-brand">*</span>
                </label>
                <div className="relative mt-1.5">
                  <MailIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="engineering@company.com"
                    className="w-full rounded-xl border border-line bg-surface-subtle py-2.5 pr-3.5 pl-10 text-sm text-heading placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-category"
                  className="block text-[11px] font-bold tracking-wider text-navy uppercase"
                >
                  System Category
                </label>
                <select
                  id="contact-category"
                  value={form.category}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, category: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-heading focus:border-brand focus:bg-white focus:outline-none"
                >
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.title}>
                      {cat.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-part-number"
                className="block text-[11px] font-bold tracking-wider text-navy uppercase"
              >
                Part Number / Reference <span className="text-brand">*</span>
              </label>
              <input
                id="contact-part-number"
                type="text"
                required
                value={form.partNumber}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, partNumber: e.target.value }))
                }
                placeholder={activeIntent.placeholderPart}
                className="mt-1.5 w-full rounded-xl border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-heading placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
              />
            </div>

            {/* Urgency Selector */}
            <div>
              <span className="block text-[11px] font-bold tracking-wider text-navy uppercase">
                Timeline Priority
              </span>
              <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {URGENCY_LEVELS.map((level) => {
                  const selected = form.urgency === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, urgency: level }))
                      }
                      className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        selected
                          ? "border-navy bg-navy text-white shadow-2xs"
                          : "border-line bg-surface-subtle text-body hover:border-brand/40 hover:text-navy"
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-bold tracking-wider text-navy uppercase"
              >
                Technical Notes, Frame &amp; Condition Scope
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Share turbine frame, stage, preferred condition (New OEM / Aftermarket / Overhauled), quantity, and delivery country..."
                className="mt-1.5 w-full rounded-xl border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-heading placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-attachment"
                className="flex cursor-pointer items-center justify-center rounded-xl border border-dashed border-slate-300 bg-surface-subtle/60 px-4 py-3 text-center text-xs font-medium text-body transition hover:border-brand/60 hover:bg-brand-soft/40 hover:text-navy"
              >
                <span>
                  {form.attachmentName
                    ? `Attached file: ${form.attachmentName}`
                    : "+ Attach drawing, BOM spreadsheet, or nameplate photo (PDF, XLSX, DXF, PNG)"}
                </span>
                <input
                  id="contact-attachment"
                  type="file"
                  accept=".pdf,.xlsx,.xls,.csv,.dxf,.png,.jpg,.jpeg"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(15,107,78,0.45)] transition hover:bg-brand-dark"
            >
              <span>Send Technical Inquiry</span>
              <ArrowRightIcon className="h-4 w-4" />
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted">
              <LockClosedIcon className="h-3.5 w-3.5 text-brand" />
              <span>
                Confidential commercial &amp; technical handling · Direct desk at
                sales@turbinx.com
              </span>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
