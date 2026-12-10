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
  icon: CategoryIconKey;
  title: string;
  description: string;
  partsCountLabel: string;
  subcategories: string[];
  featuredBrands: string[];
  image: string;
  imageAlt: string;
  keywords: string[];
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
  logo: StaticImageData;
  logoAlt: string;
}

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
  image: string;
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
