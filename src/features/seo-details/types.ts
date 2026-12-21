export type PageType = "Static" | "Dynamic" | "System / Utility";
export type RouteStatus = "Healthy" | "Warning" | "NoIndex";
export type SectionStatus = "Optimized" | "Needs Attention" | "N/A";

export interface SectionHeadingSummary {
  h1: string[];
  h2: string[];
  h3: string[];
  h4: string[];
}

export interface SectionLinkItem {
  label: string;
  href: string;
}

export interface SectionImageItem {
  src: string;
  alt: string;
  priority?: boolean;
}

export interface SectionSeoDetail {
  id: string;
  sectionName: string;
  fileName: string;
  componentPath: string;
  description: string;
  seoImportance: "SEO: Important" | "SEO: Utility";
  headings: SectionHeadingSummary;
  paragraphCount: number;
  paragraphs: string[];
  internalLinksCount: number;
  internalLinks: SectionLinkItem[];
  externalLinksCount: number;
  externalLinks: SectionLinkItem[];
  imagesCount: number;
  images: SectionImageItem[];
  missingAltCount: number;
  targetKeywords: string[];
  contentFocus: string;
  status: SectionStatus;
  notes: string[];
}

export interface RouteSeoDetail {
  path: string;
  label: string;
  sourceFile: string;
  pageType: PageType;
  title: string;
  titleLength: number;
  description: string;
  descriptionLength: number;
  canonical: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  keywords: string[];
  schemas: string[];
  inSitemap: boolean | "N/A";
  status: RouteStatus;
  warnings: string[];
  sections: SectionSeoDetail[];
}

export interface KeywordSummary {
  keyword: string;
  routeCount: number;
  pageTypes: PageType[];
  sampleRoutes: string[];
}

export interface SchemaUsageSummary {
  schemaType: string;
  routeCount: number;
  sampleRoutes: string[];
  notes: string;
}

export interface TechnicalSeoCheck {
  id: string;
  label: string;
  status: "Pass" | "Warning" | "Info";
  detail: string;
}

export interface SeoIssueItem {
  severity: "Warning" | "Info";
  route: string;
  category: string;
  message: string;
}

export interface SeoAuditReport {
  generatedAt: string;
  siteUrl: string;
  summary: {
    totalRoutes: number;
    healthyCount: number;
    warningCount: number;
    noIndexCount: number;
    totalIndexedProducts: number;
    totalCategories: number;
    totalBrands: number;
    totalBlogPosts: number;
    totalUniqueSchemas: number;
    totalUniqueKeywords: number;
  };
  routes: RouteSeoDetail[];
  keywords: KeywordSummary[];
  schemas: SchemaUsageSummary[];
  technicalChecks: TechnicalSeoCheck[];
  issues: SeoIssueItem[];
}
