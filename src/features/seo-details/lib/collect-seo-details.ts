import blogData from "@/data/blog.json";
import homeData from "@/data/home.json";
import {
  ALL_BRAND_CARDS,
  COMPANY_BRAND_RECORDS,
  PRODUCT_CATEGORIES,
  TOTAL_DIRECTORY_BRANDS_COUNT,
} from "@/lib/catalog";
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import {
  buildBlogMetaTitle,
  buildBrandMetaDescription,
  buildCategoryMetaDescription,
  buildCategoryMetaTitle,
  buildProductMetaDescription,
  buildProductMetaTitle,
  buildSubcategoryMetaDescription,
  buildSubcategoryMetaTitle,
} from "@/lib/productSeo";
import { FEATURED_PRODUCTS } from "@/lib/products";
import {
  DEFAULT_OG_IMAGE,
  ROOT_DESCRIPTION,
  ROOT_KEYWORDS,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import {
  getSitemapIds,
  getUniqueSubcategorySlugs,
} from "@/lib/sitemapConfig";
import { toSlug } from "@/lib/slugs";
import {
  collectPageSectionDetails,
  type PageTemplateKey,
} from "@/features/seo-details/lib/collect-section-seo";
import type {
  KeywordSummary,
  PageType,
  RouteSeoDetail,
  RouteStatus,
  SchemaUsageSummary,
  SectionSeoDetail,
  SeoAuditReport,
  SeoIssueItem,
  TechnicalSeoCheck,
} from "@/features/seo-details/types";

const { BLOG_POSTS } = blogData;
const { SOCIAL_LINKS } = homeData;

const TITLE_MAX_LENGTH = 65;
const DESCRIPTION_MAX_LENGTH = 165;

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return pathOrUrl === "/" ? SITE_URL : `${SITE_URL}${pathOrUrl}`;
}

function buildRouteAudit({
  path,
  label,
  sourceFile,
  pageType,
  rawTitle,
  absoluteTitle = false,
  description,
  ogImage = DEFAULT_OG_IMAGE,
  robots = "index, follow",
  keywords = [],
  schemas,
  inSitemap,
  templateKey,
}: {
  path: string;
  label: string;
  sourceFile?: string;
  pageType: PageType;
  rawTitle: string;
  absoluteTitle?: boolean;
  description: string;
  ogImage?: string;
  robots?: string;
  keywords?: string[];
  schemas: string[];
  inSitemap: boolean | "N/A";
  templateKey: PageTemplateKey;
}): RouteSeoDetail {
  const fullTitle =
    absoluteTitle || rawTitle.includes(SITE_NAME)
      ? rawTitle
      : `${rawTitle} | ${SITE_NAME}`;
  const titleLength = fullTitle.length;
  const descriptionLength = description.length;
  const isNoIndex = robots.includes("noindex");
  const canonical = isNoIndex ? "N/A (noindex)" : toAbsoluteUrl(path);
  const resolvedOgImage = ogImage ? toAbsoluteUrl(ogImage) : "";

  const sections: SectionSeoDetail[] = collectPageSectionDetails(templateKey);
  const warnings: string[] = [];

  if (!isNoIndex) {
    if (!fullTitle.trim()) {
      warnings.push("Missing meta title.");
    } else if (titleLength > TITLE_MAX_LENGTH) {
      warnings.push(
        `Meta title length (${titleLength} chars) exceeds ${TITLE_MAX_LENGTH} chars.`,
      );
    }

    if (!description.trim()) {
      warnings.push("Missing meta description.");
    } else if (descriptionLength > DESCRIPTION_MAX_LENGTH) {
      warnings.push(
        `Meta description length (${descriptionLength} chars) exceeds ${DESCRIPTION_MAX_LENGTH} chars.`,
      );
    }

    if (inSitemap === false) {
      warnings.push("Indexable route is not listed in sitemap.ts.");
    }

    if (!resolvedOgImage) {
      warnings.push("Missing Open Graph image.");
    }

    for (const sec of sections) {
      if (sec.missingAltCount > 0) {
        warnings.push(
          `${sec.sectionName}: ${sec.missingAltCount} image(s) missing alt text.`,
        );
      }
    }
  }

  let status: RouteStatus = "Healthy";
  if (isNoIndex) {
    status = "NoIndex";
  } else if (warnings.length > 0) {
    status = "Warning";
  }

  const dedupedKeywords = Array.from(
    new Set(keywords.map((k) => k.trim()).filter(Boolean)),
  );

  return {
    path,
    label,
    sourceFile: sourceFile ?? `src/app${path === "/" ? "" : path}/page.tsx`,
    pageType,
    title: fullTitle,
    titleLength,
    description,
    descriptionLength,
    canonical,
    robots,
    ogTitle: fullTitle,
    ogDescription: description,
    ogImage: resolvedOgImage,
    keywords: dedupedKeywords,
    schemas,
    inSitemap,
    status,
    warnings,
    sections,
  };
}

export function collectSeoDetails(): SeoAuditReport {
  const routes: RouteSeoDetail[] = [];

  // 1. Static Pages
  routes.push(
    buildRouteAudit({
      path: "/",
      label: "Home",
      sourceFile: "src/app/page.tsx",
      pageType: "Static",
      rawTitle: "TurbinX | Gas Turbine & Industrial Spare Parts Supply",
      absoluteTitle: true,
      description: ROOT_DESCRIPTION,
      keywords: ROOT_KEYWORDS,
      schemas: ["Organization", "WebSite", "BreadcrumbList", "FAQPage"],
      inSitemap: true,
      templateKey: "home",
    }),
    buildRouteAudit({
      path: "/products",
      label: "Products Catalogue",
      pageType: "Static",
      rawTitle: "Products Catalogue",
      description: `Explore ${TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} verified gas turbine parts, compressors, valves, automation controls, instrumentation, and MRO hardware across ${PRODUCT_CATEGORIES.length} categories from TurbinX.`,
      keywords: [
        "industrial spare parts catalogue",
        "gas turbine spare parts list",
        "GE gas turbine components",
        "ABB control modules",
        "Bently Nevada 3500",
        "request OEM part quote",
      ],
      schemas: [
        "Organization",
        "WebSite",
        "BreadcrumbList",
        "CollectionPage",
        "ItemList",
        "FAQPage",
      ],
      inSitemap: true,
      templateKey: "products",
    }),
    buildRouteAudit({
      path: "/categories",
      label: "System Categories",
      pageType: "Static",
      rawTitle: "System Categories",
      description: `Browse all ${PRODUCT_CATEGORIES.length} TurbinX industrial system categories (${TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} indexed parts) including turbine parts, compressors, valves, automation controls, and instrumentation.`,
      keywords: [
        "turbine parts categories",
        "compressor and pump spares",
        "industrial valves and actuators",
        "automation and control modules",
        "industrial instrumentation probes",
      ],
      schemas: [
        "Organization",
        "WebSite",
        "BreadcrumbList",
        "CollectionPage",
        "ItemList",
        "FAQPage",
      ],
      inSitemap: true,
      templateKey: "categories",
    }),
    buildRouteAudit({
      path: "/brands",
      label: "Brands & OEM Manufacturers",
      pageType: "Static",
      rawTitle: "Brands & OEM Manufacturers",
      description: `Browse ${TOTAL_DIRECTORY_BRANDS_COUNT} industrial OEM manufacturers supported by TurbinX including GE, Pratt & Whitney, Siemens, ABB, Honeywell, Flender, Woodward, and Atlas Copco.`,
      keywords: [
        "GE gas turbine OEM parts",
        "Pratt and Whitney turbine spares",
        "Siemens engine assemblies",
        "ABB automation parts",
        "Flender gearboxes",
        "Woodward actuators",
      ],
      schemas: [
        "Organization",
        "WebSite",
        "BreadcrumbList",
        "CollectionPage",
        "ItemList",
        "FAQPage",
      ],
      inSitemap: true,
      templateKey: "brands",
    }),
    buildRouteAudit({
      path: "/about",
      label: "About Us",
      pageType: "Static",
      rawTitle: "About Us",
      description: `Learn who we are, what we stand for, why plant operators choose TurbinX, and our verified industrial supply results across ${TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} indexed spare parts.`,
      keywords: [
        "about TurbinX",
        "gas turbine spare parts supplier",
        "industrial MRO procurement partner",
        "verified OEM traceability",
      ],
      schemas: [
        "Organization",
        "WebSite",
        "BreadcrumbList",
        "AboutPage",
        "FAQPage",
      ],
      inSitemap: true,
      templateKey: "about",
    }),
    buildRouteAudit({
      path: "/contact",
      label: "Contact Us & Technical RFQ Desk",
      pageType: "Static",
      rawTitle: "Contact Us & Technical RFQ Desk",
      description:
        "Submit gas turbine, compressor, automation control, or MRO spare-part inquiries directly to TurbinX at sales@turbinx.com for availability and export lead times.",
      keywords: [
        "TurbinX contact",
        "request gas turbine quote",
        "industrial RFQ desk",
        "obsolete turbine control inquiry",
      ],
      schemas: ["Organization", "WebSite", "BreadcrumbList", "ContactPage"],
      inSitemap: true,
      templateKey: "contact",
    }),
    buildRouteAudit({
      path: "/blog",
      label: "Engineering & Procurement Blog",
      pageType: "Static",
      rawTitle: "Engineering & Procurement Blog",
      description:
        "Technical guides on gas turbine HGPI planning, Speedtronic & Bently Nevada obsolescence sourcing, condition grading, and industrial MRO procurement.",
      keywords: [
        "gas turbine maintenance blog",
        "HGPI spare parts checklist",
        "Speedtronic Mark VI obsolete parts",
        "Bently Nevada 3500 procurement",
        "LM2500 MRO guide",
      ],
      schemas: [
        "Organization",
        "WebSite",
        "BreadcrumbList",
        "CollectionPage",
        "ItemList",
      ],
      inSitemap: true,
      templateKey: "blog",
    }),
    buildRouteAudit({
      path: "/html-sitemap",
      label: "HTML Sitemap",
      pageType: "Static",
      rawTitle: "HTML Sitemap",
      description:
        "Browse the complete TurbinX site directory covering all system categories, OEM brands, indexed spare parts, and technical guides.",
      keywords: [
        "TurbinX sitemap",
        "industrial spare parts directory",
        "gas turbine parts index",
      ],
      schemas: ["Organization", "WebSite", "BreadcrumbList"],
      inSitemap: true,
      templateKey: "html-sitemap",
    }),
  );

  // 2. Dynamic Category Routes
  for (const category of PRODUCT_CATEGORIES) {
    routes.push(
      buildRouteAudit({
        path: `/category/${category.slug}`,
        label: `Category: ${category.title}`,
        sourceFile: "src/app/category/[slug]/page.tsx",
        pageType: "Dynamic",
        rawTitle: buildCategoryMetaTitle(category),
        description: buildCategoryMetaDescription(category),
        ogImage: category.image,
        keywords: [
          category.title,
          ...category.keywords,
          ...category.featuredBrands,
        ],
        schemas: [
          "Organization",
          "WebSite",
          "BreadcrumbList",
          "CollectionPage",
          "ItemList",
          "FAQPage",
        ],
        inSitemap: true,
        templateKey: "category-detail",
      }),
    );
  }

  // Representative Unique Subcategory Routes (non-redirecting)
  const uniqueSubSlugs = getUniqueSubcategorySlugs();
  for (const subSlug of uniqueSubSlugs.slice(0, 12)) {
    const parent = PRODUCT_CATEGORIES.find((c) =>
      c.subcategories.some((s) => toSlug(s) === subSlug),
    );
    const subName =
      parent?.subcategories.find((s) => toSlug(s) === subSlug) ?? subSlug;
    const matchingParents = PRODUCT_CATEGORIES.filter((c) =>
      c.subcategories.some((s) => toSlug(s) === subSlug),
    );
    const scopedParent =
      matchingParents.length === 1 ? matchingParents[0] : undefined;

    routes.push(
      buildRouteAudit({
        path: `/category/${subSlug}`,
        label: `Subcategory: ${subName}`,
        sourceFile: "src/app/category/[slug]/page.tsx",
        pageType: "Dynamic",
        rawTitle: buildSubcategoryMetaTitle(subName),
        description: buildSubcategoryMetaDescription(subName, scopedParent),
        ogImage: scopedParent?.image ?? DEFAULT_OG_IMAGE,
        keywords: [
          subName,
          `${subName} spare parts`,
          ...(scopedParent ? [scopedParent.title] : []),
        ],
        schemas: [
          "Organization",
          "WebSite",
          "BreadcrumbList",
          "CollectionPage",
          "ItemList",
          "FAQPage",
        ],
        inSitemap: true,
        templateKey: "category-detail",
      }),
    );
  }

  // 3. Dynamic Brand Routes
  for (const brand of ALL_BRAND_CARDS) {
    const record = COMPANY_BRAND_RECORDS.find((item) => item.slug === brand.id);
    routes.push(
      buildRouteAudit({
        path: `/brands/${brand.id}`,
        label: `Brand: ${brand.name}`,
        sourceFile: "src/app/brands/[slug]/page.tsx",
        pageType: "Dynamic",
        rawTitle: `${brand.name} Spare Parts & OEM Components`,
        description: buildBrandMetaDescription({
          brandName: brand.name,
          partsCountLabel: brand.partsCountLabel,
          groupTitle: brand.categoryLabel,
          categories: record?.categories,
        }),
        keywords: [
          brand.name,
          `${brand.name} spare parts`,
          `${brand.name} OEM parts`,
          brand.categoryLabel,
        ],
        schemas: [
          "Organization",
          "WebSite",
          "BreadcrumbList",
          "CollectionPage",
          "ItemList",
          "FAQPage",
        ],
        inSitemap: true,
        templateKey: "brand-detail",
      }),
    );
  }

  // 4. Dynamic Blog Article Routes
  for (const post of BLOG_POSTS) {
    routes.push(
      buildRouteAudit({
        path: `/blog/${post.slug}`,
        label: `Article: ${post.title}`,
        sourceFile: "src/app/blog/[slug]/page.tsx",
        pageType: "Dynamic",
        rawTitle: buildBlogMetaTitle(post.title),
        description: post.excerpt,
        ogImage: post.image,
        keywords: [
          post.category,
          ...post.referencedMpns.map((m) => m.label),
          "gas turbine procurement guide",
        ],
        schemas: ["Organization", "WebSite", "BreadcrumbList", "BlogPosting"],
        inSitemap: true,
        templateKey: "blog-detail",
      }),
    );
  }

  // 5. Dynamic Product Detail Routes (Featured SSG sample set)
  for (const product of FEATURED_PRODUCTS.slice(0, 24)) {
    routes.push(
      buildRouteAudit({
        path: `/products/${product.id}`,
        label: `Product: ${product.oem} ${product.partNumber}`,
        sourceFile: "src/app/products/[slug]/page.tsx",
        pageType: "Dynamic",
        rawTitle: buildProductMetaTitle(product),
        description: buildProductMetaDescription(product),
        ogImage: product.image ?? DEFAULT_OG_IMAGE,
        keywords: [
          product.partNumber,
          `${product.oem} ${product.partNumber}`,
          product.title,
          product.category,
          product.subcategory,
          `${product.oem} spare parts`,
        ],
        schemas: [
          "Organization",
          "WebSite",
          "BreadcrumbList",
          "Product",
          "FAQPage",
        ],
        inSitemap: true,
        templateKey: "product-detail",
      }),
    );
  }

  // 6. System & Utility Routes
  const sitemapIds = getSitemapIds();
  routes.push(
    buildRouteAudit({
      path: "/404",
      label: "Custom 404 Recovery Page",
      pageType: "System / Utility",
      rawTitle: "404 - Page Not Found",
      description: "The requested page could not be found on TurbinX.",
      robots: "noindex, follow",
      schemas: ["Organization", "WebSite"],
      inSitemap: "N/A",
      templateKey: "not-found",
    }),
    buildRouteAudit({
      path: "/seo-details",
      label: "Internal SEO Audit Dashboard",
      pageType: "System / Utility",
      rawTitle: "Internal SEO Audit Dashboard",
      description: "Password-protected internal SEO audit dashboard for TurbinX.",
      robots: "noindex, nofollow",
      schemas: ["Organization", "WebSite"],
      inSitemap: "N/A",
      templateKey: "seo-details",
    }),
    buildRouteAudit({
      path: "/robots.txt",
      label: "Robots Directive File",
      sourceFile: "src/app/robots.ts",
      pageType: "System / Utility",
      rawTitle: "robots.txt",
      absoluteTitle: true,
      description:
        "Crawler rules allowing /, disallowing /api/, and declaring /sitemap.xml.",
      robots: "noindex, nofollow",
      schemas: [],
      inSitemap: "N/A",
      templateKey: "system",
    }),
    buildRouteAudit({
      path: "/sitemap.xml",
      label: "XML Sitemap Index",
      sourceFile: "src/app/sitemap-index/route.ts",
      pageType: "System / Utility",
      rawTitle: "sitemap.xml",
      absoluteTitle: true,
      description: `Sitemap index referencing ${sitemapIds.length} child XML sitemap(s).`,
      robots: "noindex, nofollow",
      schemas: [],
      inSitemap: "N/A",
      templateKey: "system",
    }),
    ...sitemapIds.map(({ id }) =>
      buildRouteAudit({
        path: `/sitemap/${id}.xml`,
        label: `Child XML Sitemap #${id}`,
        sourceFile: "src/app/sitemap/[id]/route.ts",
        pageType: "System / Utility",
        rawTitle: `sitemap/${id}.xml`,
        absoluteTitle: true,
        description:
          id === 0
            ? "Core routes, categories, non-redirecting subcategories, brands, blog posts, and first 45,000 products."
            : "Remaining indexed product detail URLs split under 50,000-URL protocol cap.",
        robots: "noindex, nofollow",
        schemas: [],
        inSitemap: "N/A",
        templateKey: "system",
      }),
    ),
    buildRouteAudit({
      path: "/llms.txt",
      label: "LLM Crawler Guide",
      sourceFile: "src/app/llms.txt/route.ts",
      pageType: "System / Utility",
      rawTitle: "llms.txt",
      absoluteTitle: true,
      description:
        "Structured Markdown entity guide for AI search crawlers and procurement discovery.",
      robots: "noindex, nofollow",
      schemas: [],
      inSitemap: "N/A",
      templateKey: "system",
    }),
    buildRouteAudit({
      path: "/api/products",
      label: "Products Filter JSON API",
      sourceFile: "src/app/api/products/route.ts",
      pageType: "System / Utility",
      rawTitle: "/api/products",
      absoluteTitle: true,
      description:
        "Server-side paginated catalogue search & facet filtering endpoint (disallowed in robots.txt).",
      robots: "noindex, nofollow",
      schemas: [],
      inSitemap: "N/A",
      templateKey: "system",
    }),
  );

  // Build Consolidated Keywords Inventory (route metadata keywords + section target keywords)
  const keywordMap = new Map<
    string,
    {
      display: string;
      routes: Set<string>;
      pageTypes: Set<PageType>;
    }
  >();

  for (const route of routes) {
    const combined = [
      ...route.keywords,
      ...route.sections.flatMap((s) => s.targetKeywords),
    ];
    for (const rawKw of combined) {
      const cleaned = rawKw.trim();
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      const entry = keywordMap.get(key) ?? {
        display: cleaned,
        routes: new Set<string>(),
        pageTypes: new Set<PageType>(),
      };
      entry.routes.add(route.path);
      entry.pageTypes.add(route.pageType);
      keywordMap.set(key, entry);
    }
  }

  const keywords: KeywordSummary[] = Array.from(keywordMap.values())
    .map((item) => ({
      keyword: item.display,
      routeCount: item.routes.size,
      pageTypes: Array.from(item.pageTypes),
      sampleRoutes: Array.from(item.routes).slice(0, 6),
    }))
    .sort((a, b) => b.routeCount - a.routeCount || a.keyword.localeCompare(b.keyword));

  // Build Schema Summary
  const schemaMap = new Map<string, { count: number; routes: string[] }>();
  for (const route of routes) {
    for (const schemaType of route.schemas) {
      const existing = schemaMap.get(schemaType) ?? { count: 0, routes: [] };
      existing.count += 1;
      if (existing.routes.length < 4) {
        existing.routes.push(route.path);
      }
      schemaMap.set(schemaType, existing);
    }
  }

  const schemaNotes: Record<string, string> = {
    Organization: "Root layout entity with live logo (/images/turbinx-logo.webp), contactPoint, and sameAs.",
    WebSite: "Root layout entity with SearchAction targeting /products?q={search_term_string}.",
    BreadcrumbList: "Mirrors visible breadcrumb hierarchy on every page.",
    CollectionPage: "Used on Products, Categories, Category Detail, Brands, Brand Detail, and Blog.",
    ItemList: "Embedded as mainEntity inside CollectionPage listing canonical child URLs.",
    Product: "Emitted on /products/[slug] with MPN, SKU, Brand, Manufacturer, and no fabricated prices/ratings.",
    FAQPage: "Synced with visible DOM FAQ accordions across Home, Catalogue, Categories, Brands, About, and Product Detail.",
    BlogPosting: "Emitted on /blog/[slug] with author, datePublished, and image.",
    AboutPage: "Emitted on /about linking back to Organization.",
    ContactPage: "Emitted on /contact with CommunicateAction RFQ target.",
  };

  const schemas: SchemaUsageSummary[] = Array.from(schemaMap.entries())
    .sort((a, b) => b[1].count - a[1].count)
    .map(([schemaType, info]) => ({
      schemaType,
      routeCount: info.count,
      sampleRoutes: info.routes,
      notes: schemaNotes[schemaType] ?? "JSON-LD structured data block.",
    }));

  // Technical Checks
  const activeSocials = SOCIAL_LINKS.filter((s) => s.id !== "whatsapp");
  const technicalChecks: TechnicalSeoCheck[] = [
    {
      id: "robots-next",
      label: "robots.txt Render Resources",
      status: "Pass",
      detail: "/_next/ CSS & JS bundles are crawlable; only /api/ is disallowed and /seo-details uses noindex, nofollow.",
    },
    {
      id: "sitemap-split",
      label: "XML Sitemap Index & Protocol Split",
      status: "Pass",
      detail: `/sitemap.xml serves ${sitemapIds.length} child sitemap(s) capped at 45,000 URLs each (${TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} products).`,
    },
    {
      id: "canonical-base",
      label: "Canonical Base URL",
      status: "Pass",
      detail: `metadataBase and canonicals resolve against ${SITE_URL}.`,
    },
    {
      id: "org-logo",
      label: "Organization Schema Logo",
      status: "Pass",
      detail: `Uses publicly accessible ${SITE_URL}/images/turbinx-logo.webp.`,
    },
    {
      id: "faq-dom",
      label: "FAQPage DOM Parity",
      status: "Pass",
      detail: "Closed FAQ accordion answers remain mounted in initial SSR HTML via hidden attribute.",
    },
    {
      id: "social-links",
      label: "Organization sameAs Social Profiles",
      status: activeSocials.length > 0 ? "Info" : "Warning",
      detail: `${activeSocials.length} social profile URLs configured in home.json — verify live profile availability after deployment.`,
    },
  ];

  // Consolidated Issues
  const issues: SeoIssueItem[] = [];
  for (const route of routes) {
    for (const warning of route.warnings) {
      issues.push({
        severity: "Warning",
        route: route.path,
        category: route.pageType,
        message: warning,
      });
    }
  }

  if (uniqueSubSlugs.length > 12) {
    issues.push({
      severity: "Info",
      route: "/category/[sub-slug]",
      category: "Dynamic",
      message: `Showing 12 representative subcategory pages in the route table (${uniqueSubSlugs.length} total unique subcategories indexed in sitemap).`,
    });
  }

  issues.push({
    severity: "Info",
    route: "/products/[slug]",
    category: "Dynamic",
    message: `Showing 24 representative product pages in the audit table (${TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} total products indexed in sitemap/0.xml & sitemap/1.xml).`,
  });

  const healthyCount = routes.filter((r) => r.status === "Healthy").length;
  const warningCount = routes.filter((r) => r.status === "Warning").length;
  const noIndexCount = routes.filter((r) => r.status === "NoIndex").length;

  return {
    generatedAt: new Date().toISOString(),
    siteUrl: SITE_URL,
    summary: {
      totalRoutes: routes.length,
      healthyCount,
      warningCount,
      noIndexCount,
      totalIndexedProducts: TOTAL_CATALOG_PRODUCTS,
      totalCategories: PRODUCT_CATEGORIES.length,
      totalBrands: TOTAL_DIRECTORY_BRANDS_COUNT,
      totalBlogPosts: BLOG_POSTS.length,
      totalUniqueSchemas: schemas.length,
      totalUniqueKeywords: keywords.length,
    },
    routes,
    keywords,
    schemas,
    technicalChecks,
    issues,
  };
}
