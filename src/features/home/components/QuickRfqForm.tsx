"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  DocumentCheckIcon,
  GlobeIcon,
  LockClosedIcon,
  MailIcon,
  SearchIcon,
  ShieldCheckIcon,
} from "@/components/common/Icons";

interface QuickRfqState {
  partNumber: string;
  platform: string;
  quantity: number;
  email: string;
  attachmentName: string;
}

const INITIAL_FORM: QuickRfqState = {
  partNumber: "",
  platform: "",
  quantity: 1,
  email: "",
  attachmentName: "",
};

const PLATFORM_OPTIONS = [
  "GE (General Electric)",
  "Siemens",
  "Pratt & Whitney",
  "Woodward",
  "ABB",
  "Honeywell",
  "Bently Nevada",
  "Flender",
  "Atlas Copco",
  "Other OEM / MRO",
];

export function QuickRfqForm() {
  const [form, setForm] = useState<QuickRfqState>(INITIAL_FORM);
  const [submittedPart, setSubmittedPart] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.partNumber.trim() || !form.email.trim()) return;
    setSubmittedPart(form.partNumber.trim());
    setForm(INITIAL_FORM);
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setForm((prev) => ({
      ...prev,
      attachmentName: file ? file.name : "",
    }));
  }

  return (
    <div id="quick-rfq" className="relative pt-3">
      {/* Top Folder Tab Bar matching Engineering Dashboard Frame */}
      <div className="flex items-center justify-between pr-3">
        <div className="inline-flex items-center gap-2 rounded-t-xl border border-b-0 border-line bg-white px-4 py-2 text-xs font-semibold text-navy shadow-2xs">
          <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
          <span>Precision RFQ Desk</span>
        </div>
        <div className="hidden items-center gap-2 text-[11px] font-medium text-muted sm:flex">
          <span className="h-px w-8 bg-emerald-300" aria-hidden="true" />
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          <span>Direct Engineering Desk</span>
        </div>
      </div>

      {/* Main White RFQ Card */}
      <div className="rounded-b-2xl rounded-tr-2xl border border-line bg-white p-6 shadow-[0_20px_50px_-15px_rgba(10,25,47,0.14)] sm:p-7">
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-navy">
                Quick Part Number RFQ
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-brand-soft px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-brand uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                <span>Est. Response: Fast Track</span>
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">
              Receive availability, condition &amp; lead-time quotation
            </p>
          </div>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-200/80 bg-brand-soft text-brand">
            <DocumentCheckIcon className="h-5 w-5" />
          </span>
        </div>

        {submittedPart ? (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-brand-soft p-5 text-sm text-navy">
            <div className="flex items-center gap-2 font-semibold text-brand-dark">
              <CheckCircleIcon className="h-5 w-5 shrink-0" />
              <span>RFQ Received for {submittedPart}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-body">
              Our sourcing desk will verify technical compatibility and send
              pricing and lead-time details to your business email.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedPart(null)}
              className="mt-4 inline-flex items-center rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark"
            >
              Submit Another Part Number
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Part Number or Model with Search Icon */}
            <div>
              <label
                htmlFor="rfq-part-number"
                className="block text-[11px] font-bold tracking-wider text-navy uppercase"
              >
                Part Number or Model <span className="text-brand">*</span>
              </label>
              <div className="relative mt-1.5">
                <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="rfq-part-number"
                  type="text"
                  required
                  value={form.partNumber}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, partNumber: e.target.value }))
                  }
                  placeholder="e.g. G61B06, LM2500, 114A7073P006"
                  className="w-full rounded-xl border border-line bg-surface-subtle py-2.5 pr-3.5 pl-10 text-sm text-heading placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Platform Select/Input + Quantity Stepper */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <label
                  htmlFor="rfq-platform"
                  className="block text-[11px] font-bold tracking-wider text-navy uppercase"
                >
                  Equipment / OEM Platform
                </label>
                <select
                  id="rfq-platform"
                  value={form.platform}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, platform: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-heading focus:border-brand focus:bg-white focus:outline-none"
                >
                  <option value="">e.g. GE / Siemens / Woodward</option>
                  {PLATFORM_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-5">
                <label
                  htmlFor="rfq-quantity"
                  className="block text-[11px] font-bold tracking-wider text-navy uppercase"
                >
                  Quantity
                </label>
                <div className="mt-1.5 flex items-center overflow-hidden rounded-xl border border-line bg-surface-subtle">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        quantity: Math.max(1, prev.quantity - 1),
                      }))
                    }
                    className="flex h-[42px] w-10 shrink-0 cursor-pointer items-center justify-center border-r border-line text-sm font-bold text-navy transition hover:bg-white hover:text-brand"
                  >
                    &minus;
                  </button>
                  <input
                    id="rfq-quantity"
                    type="number"
                    min={1}
                    value={form.quantity}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        quantity: Math.max(1, Number(e.target.value) || 1),
                      }))
                    }
                    className="h-[42px] w-full bg-transparent text-center text-sm font-semibold text-navy focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        quantity: prev.quantity + 1,
                      }))
                    }
                    className="flex h-[42px] w-10 shrink-0 cursor-pointer items-center justify-center border-l border-line text-sm font-bold text-navy transition hover:bg-white hover:text-brand"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Business Email with Mail Icon */}
            <div>
              <label
                htmlFor="rfq-email"
                className="block text-[11px] font-bold tracking-wider text-navy uppercase"
              >
                Business Email <span className="text-brand">*</span>
              </label>
              <div className="relative mt-1.5">
                <MailIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="rfq-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="procurement@company.com"
                  className="w-full rounded-xl border border-line bg-surface-subtle py-2.5 pr-3.5 pl-10 text-sm text-heading placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Dashed Drawing / Parts List Attachment Input */}
            {/* <div>
              <label
                htmlFor="rfq-attachment"
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-surface-subtle/60 px-4 py-2.5 text-center text-xs font-medium text-body transition hover:border-brand/60 hover:bg-brand-soft/40 hover:text-navy"
              >
                <span>
                  {form.attachmentName
                    ? `Attached: ${form.attachmentName}`
                    : "+ Attach drawing, datasheet or RFQ parts list (PDF, DXF, PNG)"}
                </span>
                <input
                  id="rfq-attachment"
                  type="file"
                  accept=".pdf,.dxf,.png,.jpg,.jpeg,.csv,.xlsx"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div> */}

            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(15,107,78,0.45)] transition hover:bg-brand-dark"
            >
              <span>Submit Quick RFQ</span>
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </form>
        )}

        {/* Security & Supply Footer Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 border-t border-line/70 pt-3.5 text-[11px] font-medium text-muted">
          <span className="inline-flex items-center gap-1">
            <LockClosedIcon className="h-3.5 w-3.5 text-brand" />
            <span>Confidential RFQ</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <ShieldCheckIcon className="h-3.5 w-3.5 text-brand" />
            <span>Verified OEM Supply</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <GlobeIcon className="h-3.5 w-3.5 text-brand" />
            <span>Global Dispatch</span>
          </span>
        </div>
      </div>
    </div>
  );
}
