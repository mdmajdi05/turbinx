"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@/components/common/Icons";
import homeData from "@/data/home.json";
const { PROCUREMENT_FAQS } = homeData;

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    PROCUREMENT_FAQS[1]?.id ?? null,
  );

  return (
    <section
      id="faq"
      className="bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            Frequently Asked Procurement Questions
          </h2>
          <p className="mt-2 text-sm text-body">
            Key technical and commercial details for turbine and aviation spare
            part enquiries.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {PROCUREMENT_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-lg border border-line bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-navy transition hover:bg-slate-50/70"
                >
                  <span>{item.question}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-brand" : ""
                    }`}
                  />
                </button>
                <div
                  hidden={!isOpen}
                  className="border-t border-line/70 px-5 py-3.5 text-xs leading-relaxed text-body"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
