"use client";

import { useState } from "react";
import type { SectionSeoDetail, SectionStatus } from "@/features/seo-details/types";

function getStatusBadgeClass(status: SectionStatus): string {
  switch (status) {
    case "Optimized":
      return "border-emerald-200 bg-brand-soft text-brand";
    case "Needs Attention":
      return "border-amber-200 bg-amber-50 text-amber-800";
    case "N/A":
      return "border-line bg-surface-subtle text-muted";
  }
}

export function SectionSeoCard({ section }: { section: SectionSeoDetail }) {
  const [expanded, setExpanded] = useState(false);

  const headingTotal =
    section.headings.h1.length +
    section.headings.h2.length +
    section.headings.h3.length +
    section.headings.h4.length;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-xs font-bold text-navy">
              {section.sectionName}
            </span>
            <span className="font-mono text-[11px] text-muted">
              {section.fileName}
            </span>
          </div>
          <p className="mt-0.5 text-[11px] text-body">{section.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
          <span className="font-mono text-[11px] text-muted">
            H:{headingTotal} &middot; P:{section.paragraphCount} &middot; In:
            {section.internalLinksCount} &middot; Ex:{section.externalLinksCount}{" "}
            &middot; Img:{section.imagesCount}
          </span>
          <span className="rounded border border-emerald-200 bg-brand-soft/60 px-2 py-0.5 font-semibold text-brand">
            {section.seoImportance}
          </span>
          <span
            className={`rounded border px-2 py-0.5 font-semibold ${getStatusBadgeClass(
              section.status,
            )}`}
          >
            {section.status}
          </span>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="cursor-pointer rounded border border-line bg-white px-2.5 py-0.5 font-semibold text-navy transition hover:border-brand hover:text-brand"
          >
            {expanded ? "Hide" : "Details"}
          </button>
        </div>
      </div>

      {/* Expanded Section Body */}
      {expanded && (
        <div className="divide-y divide-line border-t border-line px-4 text-xs">
          {/* H1–H4 Rows */}
          {(["h1", "h2", "h3", "h4"] as const).map((level) => {
            const items = section.headings[level];
            return (
              <div
                key={level}
                className="grid grid-cols-12 items-start gap-2 py-2.5"
              >
                <div className="col-span-2 flex items-center justify-between gap-2 pr-2 sm:col-span-1">
                  <span className="inline-flex rounded border border-emerald-200 bg-brand-soft/60 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-brand">
                    {level}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {items.length > 0 ? items.length : "N/A"}
                  </span>
                </div>
                <div className="col-span-10 space-y-1 text-navy sm:col-span-11">
                  {items.length > 0 ? (
                    items.map((text, idx) => <p key={idx}>{text}</p>)
                  ) : (
                    <p className="text-muted">N/A</p>
                  )}
                </div>
              </div>
            );
          })}

          {/* P Row */}
          <div className="grid grid-cols-12 items-start gap-2 py-2.5">
            <div className="col-span-2 flex items-center justify-between gap-2 pr-2 sm:col-span-1">
              <span className="inline-flex rounded border border-emerald-200 bg-brand-soft/60 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-brand">
                P
              </span>
              <span className="font-mono text-[11px] text-muted">
                {section.paragraphCount}
              </span>
            </div>
            <div className="col-span-10 space-y-1 text-body sm:col-span-11">
              {section.paragraphs.length > 0 ? (
                section.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)
              ) : (
                <p className="text-muted">N/A</p>
              )}
            </div>
          </div>

          {/* Internal & External Links */}
          <div className="grid grid-cols-1 gap-4 py-3 md:grid-cols-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Internal Links ({section.internalLinksCount})
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {section.internalLinks.length === 0 ? (
                  <span className="text-muted">None</span>
                ) : (
                  section.internalLinks.map((link, idx) => (
                    <span
                      key={`${link.href}-${idx}`}
                      className="inline-flex items-center gap-1 rounded border border-line bg-surface-subtle px-2 py-0.5 text-[11px] text-navy"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-brand">{link.href}</span>
                    </span>
                  ))
                )}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                External Links ({section.externalLinksCount})
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {section.externalLinks.length === 0 ? (
                  <span className="text-muted">None</span>
                ) : (
                  section.externalLinks.map((link, idx) => (
                    <span
                      key={`${link.href}-${idx}`}
                      className="inline-flex items-center gap-1 rounded border border-line bg-surface-subtle px-2 py-0.5 text-[11px] text-navy"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-amber-700 break-all">
                        {link.href}
                      </span>
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Images & Alt Text */}
          <div className="py-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
              Images &amp; Alt Text ({section.imagesCount})
            </p>
            {section.images.length === 0 ? (
              <p className="mt-1 text-muted">No images in this section.</p>
            ) : (
              <ul className="mt-1.5 space-y-1">
                {section.images.map((img, idx) => (
                  <li key={`${img.src}-${idx}`} className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-brand">
                      {img.src}
                    </span>
                    <span className="text-body">&mdash; &ldquo;{img.alt}&rdquo;</span>
                    {img.priority && (
                      <span className="rounded border border-emerald-200 bg-brand-soft/70 px-1.5 py-0.5 text-[10px] font-semibold text-brand">
                        Priority
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Target Keywords & Missing SEO Elements */}
          <div className="grid grid-cols-1 gap-4 py-3 md:grid-cols-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Target Keywords &amp; Content
              </p>
              <p className="mt-1 text-body">{section.contentFocus}</p>
              {section.targetKeywords.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {section.targetKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded border border-line bg-surface-subtle px-2 py-0.5 text-[11px] font-medium text-navy"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Missing SEO Elements / Issues
              </p>
              {section.notes.length === 0 ? (
                <p className="mt-1 font-medium text-brand">
                  None &mdash; All checked SEO elements present.
                </p>
              ) : (
                <ul className="mt-1 space-y-1 text-amber-800">
                  {section.notes.map((note) => (
                    <li key={note}>&bull; {note}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
