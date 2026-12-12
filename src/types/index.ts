import type { StaticImageData } from "next/image";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SourcingStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FooterColumn {
  title: string;
  links: NavLinkItem[];
}

export type CategoryIconKey =
  | "turbine"
  | "compressor"
  | "valve"
  | "automation"
  | "instrumentation"
  | "motor"
  | "mechanical"
  | "filter"
  | "piping";

export interface ProductCategoryItem {
  id: string;
  slug: string;
  short?: string;
  page?: string;
  icon: CategoryIconKey;
  title: string;
  description: string;
  partsCountLabel: string;
  subcategories: string[];
  featuredBrands: string[];
  image: string;
  imageAlt: string;
  keywords: string[];
  fsg?: string;
  fsc?: string;
}

export interface FeaturedBrandCard {
  id: string;
  name: string;
  categoryLabel: string;
  specialty: string;
  description: string;
  verifiedMpns: string[];
  partsCountLabel: string;
  categoriesCount: number;
  categories?: string[];
  aliases?: string[];
  logo?: StaticImageData;
  logoAlt: string;
}

export interface CatalogQueryParams {
  categorySlug?: string;
  subcategory?: string;
  oem?: string;
  condition?: string;
  q?: string;
  sort?: "default" | "partNumber" | "title" | "oem";
  page?: number;
  pageSize?: number;
}

export interface CatalogQueryResult {
  items: ProductCatalogItem[];
  totalMatches: number;
  totalInScope: number;
  totalCatalogCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  categoryCounts: Record<string, number>;
  subcategoryCounts: { name: string; count: number }[];
  oemCounts: [string, number][];
  conditionCounts: [string, number][];
}

export interface BlogSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface BlogPostItem {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  referencedMpns: {
    label: string;
    productSlug?: string;
    categorySlug: string;
  }[];
  keyTakeaways: string[];
  sections: BlogSectionBlock[];
}

export interface CatalogFaqItem {
  question: string;
  answer: string;
}

export interface CatalogRelatedLink {
  label: string;
  href: string;
}

export interface CatalogEditorialFaqData {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  paragraphs: string[];
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  secondaryLink?: CatalogRelatedLink;
  quickLinks?: CatalogRelatedLink[];
  faqTitle: string;
  faqSubtitle: string;
  faqs: CatalogFaqItem[];
}

export type ContactIntentId =
  | "part-rfq"
  | "bom-outage"
  | "obsolete-controls"
  | "export-logistics";

export type OperatorTeamFilter = "all" | "engineering" | "procurement" | "logistics";

export interface DirectoryBrandEntry {
  name: string;
  initial: string;
  partsCountLabel: string;
}

export interface BrandDirectoryGroup {
  id: string;
  title: string;
  brands: DirectoryBrandEntry[];
}

export interface BuyerReviewItem {
  id: string;
  partBadge: string;
  quote: string;
  authorName: string;
  authorInitials: string;
  authorRole: string;
  countryCode: string;
}

export type ServiceIconKey = "turbine" | "controls" | "repair" | "inventory";

export interface ServiceOfferingItem {
  id: string;
  icon: ServiceIconKey;
  title: string;
  description: string;
  tag: string;
}

export interface ProductCatalogItem {
  id: string;
  title: string;
  partNumber: string;
  partLabel: string;
  oem: string;
  categorySlug: string;
  category: string;
  subcategory: string;
  condition: string;
  availability: string;
  image: string | null;
  imageAlt: string;
  summary: string;
}

export type WhyChooseIconKey = "options" | "docs" | "urgent" | "global";

export interface WhyChooseItem {
  id: string;
  icon: WhyChooseIconKey;
  metric: string;
  title: string;
  description: string;
}
