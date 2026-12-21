import * as XLSX from "xlsx";
import type { SeoAuditReport } from "@/features/seo-details/types";

function autoFitColumns(rows: Record<string, unknown>[]): XLSX.ColInfo[] {
  if (rows.length === 0) return [];
  const keys = Object.keys(rows[0]);
  return keys.map((key) => {
    let maxLen = key.length;
    for (const row of rows) {
      const val = row[key];
      const len = val == null ? 0 : String(val).length;
      if (len > maxLen) maxLen = len;
    }
    return { wch: Math.min(Math.max(maxLen + 2, 14), 65) };
  });
}

function appendSheet(
  workbook: XLSX.WorkBook,
  sheetName: string,
  rows: Record<string, unknown>[],
) {
  const safeRows = rows.length > 0 ? rows : [{ Note: "No records" }];
  const sheet = XLSX.utils.json_to_sheet(safeRows);
  sheet["!cols"] = autoFitColumns(safeRows);
  XLSX.utils.book_append_sheet(workbook, sheet, sheetName.slice(0, 31));
}

export function exportSeoReportToExcel(report: SeoAuditReport): void {
  const workbook = XLSX.utils.book_new();

  // 1. Overview
  const overviewRows = [
    { Metric: "Site URL", Value: report.siteUrl },
    { Metric: "Report Generated At", Value: report.generatedAt },
    { Metric: "Total Audited Routes", Value: report.summary.totalRoutes },
    { Metric: "Healthy Routes", Value: report.summary.healthyCount },
    { Metric: "Warning Routes", Value: report.summary.warningCount },
    { Metric: "NoIndex / Utility Routes", Value: report.summary.noIndexCount },
    { Metric: "Total Indexed Products", Value: report.summary.totalIndexedProducts },
    { Metric: "Total Categories", Value: report.summary.totalCategories },
    { Metric: "Total OEM Brands", Value: report.summary.totalBrands },
    { Metric: "Total Blog Posts", Value: report.summary.totalBlogPosts },
    { Metric: "Unique JSON-LD Schemas", Value: report.summary.totalUniqueSchemas },
    { Metric: "Unique Keywords Tracked", Value: report.summary.totalUniqueKeywords },
  ];
  appendSheet(workbook, "Overview", overviewRows);

  // 2. Routes & Metadata
  const routeRows = report.routes.map((route) => ({
    "URL / Slug": route.path,
    Label: route.label,
    "Page Type": route.pageType,
    "Source File": route.sourceFile,
    "Meta Title": route.title,
    "Title Length": route.titleLength,
    "Meta Description": route.description,
    "Description Length": route.descriptionLength,
    "Canonical URL": route.canonical,
    "Meta Robots": route.robots,
    "OG Title": route.ogTitle,
    "OG Description": route.ogDescription,
    "OG Image": route.ogImage,
    "Meta Keywords": route.keywords.join(", "),
    "JSON-LD Schemas": route.schemas.join(", "),
    "In Sitemap":
      route.inSitemap === "N/A" ? "N/A" : route.inSitemap ? "Yes" : "No",
    Status: route.status,
    Warnings: route.warnings.join(" | "),
  }));
  appendSheet(workbook, "Routes & Metadata", routeRows);

  // 3. Page Sections
  const sectionRows = report.routes.flatMap((route) =>
    route.sections.map((sec) => ({
      "Route Path": route.path,
      "Page Type": route.pageType,
      "Section Name": sec.sectionName,
      "Component File": sec.componentPath,
      "SEO Importance": sec.seoImportance,
      Status: sec.status,
      Description: sec.description,
      "H1 Count": sec.headings.h1.length,
      "H1 Text": sec.headings.h1.join(" | "),
      "H2 Count": sec.headings.h2.length,
      "H2 Text": sec.headings.h2.join(" | "),
      "H3 Count": sec.headings.h3.length,
      "H3 Text": sec.headings.h3.join(" | "),
      "H4 Count": sec.headings.h4.length,
      "H4 Text": sec.headings.h4.join(" | "),
      "Paragraphs (<p>)": sec.paragraphCount,
      "Paragraph Content": sec.paragraphs.join(" | "),
      "Internal Links Count": sec.internalLinksCount,
      "External Links Count": sec.externalLinksCount,
      "Images Count": sec.imagesCount,
      "Missing Alt Count": sec.missingAltCount,
      "Target Keywords": sec.targetKeywords.join(", "),
      "Content Focus": sec.contentFocus,
      "Missing / Notes": sec.notes.join(" | "),
    })),
  );
  appendSheet(workbook, "Page Sections", sectionRows);

  // 4. Internal Links
  const internalLinkRows = report.routes.flatMap((route) =>
    route.sections.flatMap((sec) =>
      sec.internalLinks.map((link) => ({
        "Route Path": route.path,
        "Page Type": route.pageType,
        "Section Name": sec.sectionName,
        "Component File": sec.fileName,
        "Anchor Text / Label": link.label,
        "Destination Path": link.href,
      })),
    ),
  );
  appendSheet(workbook, "Internal Links", internalLinkRows);

  // 5. External Links
  const externalLinkRows = report.routes.flatMap((route) =>
    route.sections.flatMap((sec) =>
      sec.externalLinks.map((link) => ({
        "Route Path": route.path,
        "Page Type": route.pageType,
        "Section Name": sec.sectionName,
        "Component File": sec.fileName,
        "Anchor Text / Label": link.label,
        "Destination URL / Href": link.href,
      })),
    ),
  );
  appendSheet(workbook, "External Links", externalLinkRows);

  // 6. Images & Alt Text
  const imageRows = report.routes.flatMap((route) =>
    route.sections.flatMap((sec) =>
      sec.images.map((img) => ({
        "Route Path": route.path,
        "Page Type": route.pageType,
        "Section Name": sec.sectionName,
        "Component File": sec.fileName,
        "Image Source": img.src,
        "Alt Text": img.alt,
        "Has Alt": img.alt && img.alt !== "Missing alt" ? "Yes" : "No",
        "Priority LCP": img.priority ? "Yes" : "No",
      })),
    ),
  );
  appendSheet(workbook, "Images & Alt Text", imageRows);

  // 7. Keywords
  const keywordRows = report.keywords.map((kw) => ({
    Keyword: kw.keyword,
    "Routes Count": kw.routeCount,
    "Page Types": kw.pageTypes.join(", "),
    "Sample Routes": kw.sampleRoutes.join(", "),
  }));
  appendSheet(workbook, "Keywords", keywordRows);

  // 8. Schemas
  const schemaRows = report.schemas.map((s) => ({
    "Schema Type": s.schemaType,
    "Routes Count": s.routeCount,
    "Sample Routes": s.sampleRoutes.join(", "),
    Notes: s.notes,
  }));
  appendSheet(workbook, "Schemas", schemaRows);

  // 9. Technical SEO
  const technicalRows = report.technicalChecks.map((t) => ({
    Check: t.label,
    Status: t.status,
    Detail: t.detail,
  }));
  appendSheet(workbook, "Technical SEO", technicalRows);

  // 10. SEO Issues
  const issueRows = report.issues.map((i) => ({
    Severity: i.severity,
    Route: i.route,
    Category: i.category,
    Message: i.message,
  }));
  appendSheet(workbook, "SEO Issues", issueRows);

  const dateStamp = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(workbook, `turbinx-seo-audit-${dateStamp}.xlsx`);
}
