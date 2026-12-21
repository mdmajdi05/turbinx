"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { exportSeoReportToExcel } from "@/features/seo-details/lib/export-seo-excel";
import type {
  PageType,
  RouteStatus,
  SeoAuditReport,
} from "@/features/seo-details/types";
import { SectionSeoCard } from "./SectionSeoCard";

interface SeoDetailsClientProps {
  report: SeoAuditReport;
}

type StatusFilter = "All" | RouteStatus;
type PageTypeFilter = "All" | PageType;

function getRouteStatusBadge(status: RouteStatus): string {
  switch (status) {
    case "Healthy":
      return "border-emerald-200 bg-brand-soft text-brand";
    case "Warning":
      return "border-amber-200 bg-amber-50 text-amber-800";
    case "NoIndex":
      return "border-line bg-surface-subtle text-muted";
  }
}

export function SeoDetailsClient({ report }: SeoDetailsClientProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [pageTypeFilter, setPageTypeFilter] = useState<PageTypeFilter>("All");
  const [expandedPaths, setExpandedPaths] = useState<Record<string, boolean>>({});
  const [sectionFilters, setSectionFilters] = useState<Record<string, string>>({});
  const [keywordSearch, setKeywordSearch] = useState("");
  const [keywordPageType, setKeywordPageType] = useState<PageTypeFilter>("All");
  const [isExporting, setIsExporting] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const filteredRoutes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return report.routes.filter((route) => {
      if (statusFilter !== "All" && route.status !== statusFilter) return false;
      if (pageTypeFilter !== "All" && route.pageType !== pageTypeFilter) {
        return false;
      }
      if (!q) return true;
      return (
        route.path.toLowerCase().includes(q) ||
        route.label.toLowerCase().includes(q) ||
        route.title.toLowerCase().includes(q) ||
        route.keywords.some((k) => k.toLowerCase().includes(q)) ||
        route.schemas.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [report.routes, searchQuery, statusFilter, pageTypeFilter]);

  const filteredKeywords = useMemo(() => {
    const q = keywordSearch.trim().toLowerCase();
    return report.keywords.filter((item) => {
      if (
        keywordPageType !== "All" &&
        !item.pageTypes.includes(keywordPageType)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.keyword.toLowerCase().includes(q) ||
        item.sampleRoutes.some((r) => r.toLowerCase().includes(q))
      );
    });
  }, [report.keywords, keywordSearch, keywordPageType]);

  function handleExportExcel() {
    if (isExporting) return;
    setIsExporting(true);
    try {
      exportSeoReportToExcel(report);
    } finally {
      setIsExporting(false);
    }
  }

  function toggleRow(path: string) {
    setExpandedPaths((prev) => ({ ...prev, [path]: !prev[path] }));
  }

  function expandAll() {
    const next: Record<string, boolean> = {};
    for (const r of filteredRoutes) next[r.path] = true;
    setExpandedPaths(next);
  }

  function collapseAll() {
    setExpandedPaths({});
  }

  async function handleLogout() {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await fetch("/api/seo-auth/logout", { method: "POST" });
    } finally {
      router.refresh();
    }
  }

  const totalWebsiteUrls =
    report.summary.totalIndexedProducts +
    report.summary.totalCategories +
    report.summary.totalBrands +
    report.summary.totalBlogPosts +
    8;

  const routesWithMetadata = report.routes.filter(
    (r) => r.title.trim() && r.description.trim(),
  ).length;

  const missingTitleOrDesc = report.routes.filter(
    (r) => !r.title.trim() || !r.description.trim(),
  ).length;

  return (
    <div className="bg-page py-8 sm:py-10">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Clean Light Header */}
        <header className="border-b border-line pb-6">
          <nav aria-label="Breadcrumb" className="text-xs text-muted">
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <span className="font-medium text-navy">SEO Details</span>
          </nav>

          <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                READ-ONLY SEO AUDIT DASHBOARD
              </p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                SEO Details &amp; Technical Coverage
              </h1>
              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-body">
                Centralized inspection of live route metadata, Open Graph tags,
                JSON-LD structured data, XML/HTML sitemaps, and detected SEO
                warnings.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <div className="rounded-lg border border-line bg-surface-subtle px-3 py-1.5 text-right">
                <p className="text-[9.5px] font-bold uppercase tracking-wider text-muted">
                  Active MetadataBase Origin
                </p>
                <p className="font-mono text-xs font-semibold text-navy">
                  {report.siteUrl}
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportExcel}
                disabled={isExporting}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>{isExporting ? "Exporting..." : "Export to Excel"}</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="cursor-pointer rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-navy transition hover:border-brand hover:text-brand disabled:opacity-60"
              >
                {isLoggingOut ? "Locking..." : "Lock Page"}
              </button>
            </div>
          </div>

          {/* Section Jump Links */}
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href="#seo-overview"
              className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-brand hover:text-brand"
            >
              1. Overview
            </a>
            <a
              href="#seo-routes"
              className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-brand hover:text-brand"
            >
              2. Routes &amp; Meta Table
            </a>
            <a
              href="#seo-schemas"
              className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-brand hover:text-brand"
            >
              3. Schema Details
            </a>
            <a
              href="#seo-technical"
              className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-brand hover:text-brand"
            >
              4. Technical SEO
            </a>
            <a
              href="#seo-issues"
              className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-brand hover:text-brand"
            >
              5. SEO Issues ({report.issues.length})
            </a>
            <a
              href="#seo-keywords"
              className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-brand hover:text-brand"
            >
              6. Keywords ({report.summary.totalUniqueKeywords})
            </a>
          </div>
        </header>

        {/* 1. SEO Overview */}
        <section id="seo-overview" className="scroll-mt-20">
          <h2 className="text-base font-bold text-navy">1. SEO Overview</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <div className="rounded-xl border border-line bg-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Total Website URLs
              </p>
              <p className="mt-1.5 text-2xl font-extrabold text-navy tabular-nums">
                {totalWebsiteUrls.toLocaleString("en-US")}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                Primary routes + {report.summary.totalIndexedProducts.toLocaleString("en-US")} MPNs
              </p>
            </div>

            <div className="rounded-xl border border-line bg-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Pages With Metadata
              </p>
              <p className="mt-1.5 text-2xl font-extrabold text-navy tabular-nums">
                {routesWithMetadata} / {report.summary.totalRoutes}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                Title, description &amp; OG tags
              </p>
            </div>

            <div className="rounded-xl border border-line bg-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Missing Title / Desc
              </p>
              <p className="mt-1.5 text-2xl font-extrabold text-navy tabular-nums">
                {missingTitleOrDesc}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                Across inspected routes
              </p>
            </div>

            <div className="rounded-xl border border-line bg-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Schemas Implemented
              </p>
              <p className="mt-1.5 text-2xl font-extrabold text-navy tabular-nums">
                {report.summary.totalUniqueSchemas}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                JSON-LD structured types
              </p>
            </div>

            <div className="rounded-xl border border-line bg-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                URLs In Sitemaps
              </p>
              <p className="mt-1.5 text-2xl font-extrabold text-navy tabular-nums">
                {totalWebsiteUrls.toLocaleString("en-US")}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                Core XML + split product sitemaps
              </p>
            </div>
          </div>
        </section>

        {/* 2. URL, Slug & Meta Information */}
        <section id="seo-routes" className="scroll-mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-navy">
                2. URL, Slug &amp; Meta Information ({filteredRoutes.length} shown)
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Click any row&apos;s Inspect button to expand full Meta, Canonical, Robots, Open Graph, and JSON-LD details.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="cursor-pointer rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-brand hover:text-brand"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="cursor-pointer rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-brand hover:text-brand"
              >
                Collapse All
              </button>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="mt-3 flex flex-col gap-2.5 rounded-xl border border-line bg-white p-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search URL, slug, meta title, description, or schema..."
              className="flex-1 rounded-lg border border-line bg-surface-subtle px-3 py-2 text-xs text-navy placeholder:text-muted focus:border-brand focus:bg-white focus:outline-none"
            />
            <select
              aria-label="Filter by Page Type"
              value={pageTypeFilter}
              onChange={(e) =>
                setPageTypeFilter(e.target.value as PageTypeFilter)
              }
              className="rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-navy focus:border-brand focus:outline-none"
            >
              <option value="All">Page Type: All</option>
              <option value="Static">Page Type: Static</option>
              <option value="Dynamic">Page Type: Dynamic</option>
              <option value="System / Utility">Page Type: System / Utility</option>
            </select>
            <select
              aria-label="Filter by SEO Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-navy focus:border-brand focus:outline-none"
            >
              <option value="All">SEO status: All</option>
              <option value="Healthy">SEO status: Healthy</option>
              <option value="Warning">SEO status: Warning</option>
              <option value="NoIndex">SEO status: NoIndex</option>
            </select>
          </div>

          {/* Table */}
          <div className="mt-3 overflow-hidden rounded-xl border border-line bg-white">
            <div className="hidden grid-cols-12 gap-3 border-b border-line bg-surface-subtle px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-muted lg:grid">
              <div className="col-span-4">URL / Slug</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-3">Meta Title</div>
              <div className="col-span-1 text-center">Sitemap</div>
              <div className="col-span-1 text-center">Status</div>
              <div className="col-span-1 text-right">Details</div>
            </div>

            <div className="divide-y divide-line">
              {filteredRoutes.map((route) => {
                const isExpanded = Boolean(expandedPaths[route.path]);
                return (
                  <div key={route.path}>
                    <div className="grid grid-cols-1 items-center gap-2 px-4 py-2.5 text-xs lg:grid-cols-12 lg:gap-3">
                      <div className="col-span-4 truncate font-mono text-[11.5px] font-medium text-brand">
                        <Link href={route.path} className="hover:underline">
                          {route.path}
                        </Link>
                      </div>
                      <div className="col-span-2 text-body">{route.label.split(":")[0]}</div>
                      <div className="col-span-3 truncate text-navy" title={route.title}>
                        {route.title}
                      </div>
                      <div className="col-span-1 text-center font-medium text-body">
                        {route.inSitemap === "N/A"
                          ? "No"
                          : route.inSitemap
                            ? "Yes"
                            : "No"}
                      </div>
                      <div className="col-span-1 text-center">
                        <span
                          className={`inline-flex rounded border px-2 py-0.5 text-[10px] font-semibold ${getRouteStatusBadge(
                            route.status,
                          )}`}
                        >
                          {route.status}
                        </span>
                      </div>
                      <div className="col-span-1 text-right">
                        <button
                          type="button"
                          onClick={() => toggleRow(route.path)}
                          aria-expanded={isExpanded}
                          className="cursor-pointer rounded border border-line bg-white px-2.5 py-1 text-[11px] font-semibold text-navy transition hover:border-brand hover:text-brand"
                        >
                          {isExpanded ? "Hide" : "Inspect"}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="space-y-5 border-t border-line bg-surface-subtle/30 px-5 py-5 text-xs">
                        {route.warnings.length > 0 && (
                          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-900">
                            <p className="font-bold">Detected Warnings:</p>
                            <ul className="mt-1 space-y-0.5">
                              {route.warnings.map((w) => (
                                <li key={w}>&bull; {w}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                          <div className="space-y-3">
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-brand">
                                Meta Title ({route.titleLength} chars)
                              </p>
                              <p className="mt-0.5 font-semibold text-navy">
                                {route.title}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-brand">
                                Meta Description ({route.descriptionLength} chars)
                              </p>
                              <p className="mt-0.5 leading-relaxed text-body">
                                {route.description}
                              </p>
                            </div>
                            <div className="grid grid-cols-2 gap-4 pt-1">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                  Canonical URL
                                </p>
                                <p className="mt-0.5 font-mono text-[11px] break-all text-navy">
                                  {route.canonical}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                  Meta Robots
                                </p>
                                <p className="mt-0.5 font-mono text-[11px] font-semibold text-navy">
                                  {route.robots}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                Open Graph Title
                              </p>
                              <p className="mt-0.5 font-semibold text-navy">
                                {route.ogTitle}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                Open Graph Description
                              </p>
                              <p className="mt-0.5 leading-relaxed text-body">
                                {route.ogDescription}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                Open Graph Image
                              </p>
                              <p className="mt-0.5 font-mono text-[11px] break-all text-brand">
                                {route.ogImage || "None"}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                JSON-LD Schemas ({route.schemas.length}) &middot; Source:{" "}
                                <span className="font-mono uppercase">{route.sourceFile}</span>
                              </p>
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {route.schemas.length === 0 ? (
                                  <span className="text-muted">None</span>
                                ) : (
                                  route.schemas.map((s) => (
                                    <span
                                      key={s}
                                      className="rounded border border-emerald-200 bg-brand-soft/60 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-brand"
                                    >
                                      {s}
                                    </span>
                                  ))
                                )}
                              </div>
                            </div>
                            {route.keywords.length > 0 && (
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                  Meta Keywords ({route.keywords.length})
                                </p>
                                <div className="mt-1.5 flex flex-wrap gap-1.5">
                                  {route.keywords.map((kw) => (
                                    <span
                                      key={kw}
                                      className="rounded border border-line bg-surface-subtle px-2 py-0.5 text-[10.5px] font-medium text-navy"
                                    >
                                      {kw}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {route.sections.length > 0 && (() => {
                          const activeSecFilter = sectionFilters[route.path] ?? "All";
                          const visibleSections = route.sections.filter((s) =>
                            activeSecFilter === "All" ? true : s.status === activeSecFilter,
                          );
                          const sumH1 = route.sections.reduce((a, s) => a + s.headings.h1.length, 0);
                          const sumH2 = route.sections.reduce((a, s) => a + s.headings.h2.length, 0);
                          const sumH3 = route.sections.reduce((a, s) => a + s.headings.h3.length, 0);
                          const sumP = route.sections.reduce((a, s) => a + s.paragraphCount, 0);
                          const sumIn = route.sections.reduce((a, s) => a + s.internalLinksCount, 0);
                          const sumEx = route.sections.reduce((a, s) => a + s.externalLinksCount, 0);
                          const sumImg = route.sections.reduce((a, s) => a + s.imagesCount, 0);

                          return (
                            <div className="space-y-3 border-t border-line pt-4">
                              <div>
                                <p className="text-[10.5px] font-bold uppercase tracking-wider text-navy">
                                  Page Sections Breakdown ({route.sections.length})
                                </p>
                                <p className="mt-0.5 text-[11px] text-muted">
                                  Expand any section below to inspect its SEO status, H1–H4 headings, internal/external links, images &amp; alt text, keyword focus, and missing elements.
                                </p>
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                <select
                                  aria-label="Filter sections"
                                  value={activeSecFilter}
                                  onChange={(e) =>
                                    setSectionFilters((prev) => ({
                                      ...prev,
                                      [route.path]: e.target.value,
                                    }))
                                  }
                                  className="rounded-lg border border-line bg-white px-2.5 py-1 text-xs font-semibold text-navy focus:border-brand focus:outline-none"
                                >
                                  <option value="All">All Sections ({route.sections.length})</option>
                                  <option value="Optimized">Optimized</option>
                                  <option value="Needs Attention">Needs Attention</option>
                                  <option value="N/A">N/A</option>
                                </select>

                                <span className="rounded-lg border border-line bg-white px-2.5 py-1 font-mono text-[11px] text-body">
                                  H1: {sumH1} &middot; H2: {sumH2} &middot; H3: {sumH3} &middot; P: {sumP}
                                </span>
                                <span className="rounded-lg border border-line bg-white px-2.5 py-1 font-mono text-[11px] text-body">
                                  In: {sumIn} &middot; Ex: {sumEx} &middot; Img: {sumImg}
                                </span>
                              </div>

                              <div className="space-y-2.5">
                                {visibleSections.map((section) => (
                                  <SectionSeoCard key={section.id} section={section} />
                                ))}
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. JSON-LD Schema Details */}
        <section id="seo-schemas" className="scroll-mt-20">
          <h2 className="text-base font-bold text-navy">
            3. JSON-LD Schema Details
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            All structured data schemas actively emitted via{" "}
            <code className="font-mono">src/lib/schema.ts</code>.
          </p>
          <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-white">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-line bg-surface-subtle text-[10px] font-bold uppercase tracking-wider text-muted">
                  <th className="px-4 py-2.5">Schema Type</th>
                  <th className="px-4 py-2.5">Routes</th>
                  <th className="px-4 py-2.5">Pages Used On</th>
                  <th className="px-4 py-2.5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {report.schemas.map((schema) => (
                  <tr key={schema.schemaType}>
                    <td className="px-4 py-3 font-mono font-bold text-brand">
                      {schema.schemaType}
                    </td>
                    <td className="px-4 py-3 font-semibold text-navy tabular-nums">
                      {schema.routeCount}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted">
                      {schema.sampleRoutes.join(", ")}
                    </td>
                    <td className="px-4 py-3 text-body">{schema.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Technical SEO Configuration */}
        <section id="seo-technical" className="scroll-mt-20">
          <h2 className="text-base font-bold text-navy">
            4. Technical SEO Configuration
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {report.technicalChecks.map((check) => (
              <div
                key={check.id}
                className="flex flex-col justify-between rounded-xl border border-line bg-white p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-bold text-navy">{check.label}</h3>
                    <span
                      className={`rounded border px-2 py-0.5 text-[10px] font-bold uppercase ${
                        check.status === "Pass"
                          ? "border-emerald-200 bg-brand-soft text-brand"
                          : check.status === "Warning"
                            ? "border-amber-200 bg-amber-50 text-amber-800"
                            : "border-line bg-surface-subtle text-muted"
                      }`}
                    >
                      {check.status === "Pass" ? "ACTIVE" : check.status}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-body">
                    {check.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. SEO Issues & Warnings */}
        <section id="seo-issues" className="scroll-mt-20">
          <h2 className="text-base font-bold text-navy">
            5. SEO Issues &amp; Warnings ({report.issues.length})
          </h2>
          <div className="mt-3 space-y-2 rounded-xl border border-line bg-white p-4">
            {report.issues.length === 0 ? (
              <p className="text-xs text-body">
                No SEO warnings or duplicate metadata issues detected across
                inspected routes.
              </p>
            ) : (
              report.issues.map((issue, idx) => (
                <div
                  key={`${issue.route}-${idx}`}
                  className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                    issue.severity === "Warning"
                      ? "border-amber-200 bg-amber-50 text-amber-950"
                      : "border-line bg-surface-subtle text-body"
                  }`}
                >
                  <div>
                    <span className="font-mono font-bold text-navy">
                      {issue.route}
                    </span>{" "}
                    &mdash; {issue.message}
                  </div>
                  <span className="rounded border border-line bg-white px-2 py-0.5 text-[10px] font-bold uppercase text-navy">
                    {issue.severity}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        {/* 6. Keywords Inventory */}
        <section id="seo-keywords" className="scroll-mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-navy">
                6. Website Keywords Inventory ({filteredKeywords.length} of{" "}
                {report.summary.totalUniqueKeywords} shown)
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                All metadata keywords and section-level target keywords across
                static pages, categories, subcategories, OEM brands, blog
                articles, and products.
              </p>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-2.5 rounded-xl border border-line bg-white p-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={keywordSearch}
              onChange={(e) => setKeywordSearch(e.target.value)}
              placeholder="Search any keyword or route path..."
              className="flex-1 rounded-lg border border-line bg-surface-subtle px-3 py-2 text-xs text-navy placeholder:text-muted focus:border-brand focus:bg-white focus:outline-none"
            />
            <select
              aria-label="Filter keywords by Page Type"
              value={keywordPageType}
              onChange={(e) =>
                setKeywordPageType(e.target.value as PageTypeFilter)
              }
              className="rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-navy focus:border-brand focus:outline-none"
            >
              <option value="All">Page Type: All</option>
              <option value="Static">Page Type: Static</option>
              <option value="Dynamic">Page Type: Dynamic</option>
              <option value="System / Utility">Page Type: System / Utility</option>
            </select>
          </div>

          <div className="mt-3 max-h-[460px] overflow-auto rounded-xl border border-line bg-white">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 border-b border-line bg-surface-subtle text-[10px] font-bold uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-2.5">Keyword</th>
                  <th className="px-4 py-2.5">Routes</th>
                  <th className="px-4 py-2.5">Page Types</th>
                  <th className="px-4 py-2.5">Sample Routes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredKeywords.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-6 text-center text-muted">
                      No keywords matched your search filter.
                    </td>
                  </tr>
                ) : (
                  filteredKeywords.map((item) => (
                    <tr key={item.keyword}>
                      <td className="px-4 py-2.5 font-semibold text-navy">
                        {item.keyword}
                      </td>
                      <td className="px-4 py-2.5 font-semibold text-brand tabular-nums">
                        {item.routeCount}
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex flex-wrap gap-1">
                          {item.pageTypes.map((pt) => (
                            <span
                              key={pt}
                              className="rounded border border-line bg-surface-subtle px-2 py-0.5 text-[10px] font-medium text-body"
                            >
                              {pt}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[11px] text-muted">
                        {item.sampleRoutes.join(", ")}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
