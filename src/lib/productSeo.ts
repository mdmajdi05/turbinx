import type { ProductCatalogItem, ProductCategoryItem } from "@/types";
import { CATEGORY_SLUG_ALIASES, toSlug } from "@/lib/slugs";

/** Collapse whitespace and trim a value for safe use in metadata. */
function normalize(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

/**
 * Trim text to a maximum length without cutting words in half. The returned
 * value never exceeds `maxLength` characters (including the ellipsis).
 */
export function truncateText(value: string, maxLength: number): string {
  const text = normalize(value);
  if (text.length <= maxLength) return text;

  const slice = text.slice(0, Math.max(1, maxLength - 1));
  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > Math.floor(maxLength * 0.6) ? slice.slice(0, lastSpace) : slice;

  return `${cut.replace(/[.,;:!?\-–—]+$/, "")}…`;
}

/**
 * Build a single product display name that never repeats the OEM part number
 * when the underlying title already contains it.
 *
 * Examples:
 * - title "G61B06 Gas Turbine Component" + MPN "G61B06" -> "GE G61B06 Gas Turbine Component"
 * - title "GE G61B06 Gas Turbine Component" + MPN "G61B06" -> unchanged
 * - title "Engine Assembly" + MPN "1.105..." -> "Siemens 1.105... — Engine Assembly"
 */
export function buildProductDisplayName(product: ProductCatalogItem): string {
  const title = normalize(product.title);
  const mpn = normalize(product.partNumber);
  const oem = normalize(product.oem);

  const titleHasMpn =
    mpn.length > 0 && title.toLowerCase().includes(mpn.toLowerCase());
  const titleStartsWithOem =
    oem.length > 0 && title.toLowerCase().startsWith(oem.toLowerCase());

  if (titleHasMpn) {
    return titleStartsWithOem ? title : `${oem} ${title}`;
  }

  return `${oem} ${mpn} — ${title}`;
}

/** Product page title (55 chars max so "| TurbinX" keeps total <= 65 chars). */
export function buildProductMetaTitle(product: ProductCatalogItem): string {
  return truncateText(buildProductDisplayName(product), 55);
}

/** Category page title (55 chars max so "| TurbinX" keeps total <= 65 chars). */
export function buildCategoryMetaTitle(category: ProductCategoryItem): string {
  const full = `${category.title}: OEM Spare Parts`;
  return full.length <= 55
    ? full
    : truncateText(`${category.title} Spare Parts`, 55);
}

/** Subcategory page title (55 chars max so "| TurbinX" keeps total <= 65 chars). */
export function buildSubcategoryMetaTitle(subName: string): string {
  const full = `${subName} Spare Parts & Components`;
  return full.length <= 55 ? full : truncateText(`${subName} Spare Parts`, 55);
}

/** Blog article meta title (55 chars max so "| TurbinX" keeps total <= 65 chars). */
export function buildBlogMetaTitle(title: string): string {
  return truncateText(title, 55);
}

/**
 * Product meta description generated from real listing fields. Short catalogue
 * summaries are padded with the part identity and commercial fields rather
 * than being repeated verbatim across thousands of pages.
 */
export function buildProductMetaDescription(product: ProductCatalogItem): string {
  const summary = normalize(product.summary);
  const identity = buildProductDisplayName(product);
  const context = `${product.category} / ${product.subcategory}`;
  const detail =
    summary.length >= 90 ? summary : `${identity} listed under ${context}.`;
  const commercial = `Condition: ${product.condition}. Availability: ${product.availability}.`;

  return truncateText(
    `${detail} ${commercial} Request a verified OEM quote from TurbinX.`,
    158,
  );
}

/** Honest, unique alt text for the representative catalogue image. */
export function buildProductImageAlt(product: ProductCatalogItem): string {
  return truncateText(
    `Representative image of ${buildProductDisplayName(product)}`,
    125,
  );
}

/**
 * Canonical subcategory route. A few part-type names (for example "Valves")
 * collide with legacy category aliases; link to the alias target directly so
 * internal links never pass through a redirect.
 */
export function buildSubcategoryHref(subcategory: string): string {
  const slug = toSlug(subcategory);
  return `/category/${CATEGORY_SLUG_ALIASES[slug] ?? slug}`;
}

/** Product schema description (no marketing call-to-action). */
export function buildProductSchemaDescription(
  product: ProductCatalogItem,
): string {
  const summary = normalize(product.summary);
  if (summary.length >= 70) return summary;

  return `${buildProductDisplayName(product)} is a ${product.subcategory} component in the ${product.category} category, supplied by TurbinX under ${product.condition} condition with ${product.availability.toLowerCase()} status.`;
}

/** Category meta description assembled from the category's real taxonomy. */
export function buildCategoryMetaDescription(
  category: ProductCategoryItem,
): string {
  const subcategories = category.subcategories.slice(0, 4).join(", ");
  const brands = category.featuredBrands.slice(0, 3).join(", ");

  return truncateText(
    `Explore ${category.partsCountLabel.toLowerCase()} in ${category.title} at TurbinX, covering ${subcategories} and more. Compare ${brands} references and request a quote by OEM part number with worldwide export support.`,
    158,
  );
}

/** Subcategory meta description scoped to its parent category when known. */
export function buildSubcategoryMetaDescription(
  subName: string,
  parent?: ProductCategoryItem,
): string {
  const scope = parent
    ? ` within the ${parent.title} division`
    : " across TurbinX system categories";

  return truncateText(
    `Browse ${subName} spare parts${scope}. Request a quote by OEM part number, equipment frame, or drawing revision with worldwide export coordination and traceability documentation.`,
    158,
  );
}

/** Brand meta description using the brand's real directory categories. */
export function buildBrandMetaDescription({
  brandName,
  partsCountLabel,
  groupTitle,
  categories,
}: {
  brandName: string;
  partsCountLabel: string;
  groupTitle: string;
  categories?: string[];
}): string {
  const scope =
    categories && categories.length > 0
      ? categories.slice(0, 3).join(", ")
      : groupTitle;

  return truncateText(
    `Explore ${brandName} spare parts (${partsCountLabel.toLowerCase()}) for ${scope}. TurbinX verifies OEM and qualified aftermarket ${brandName} components by part number and coordinates worldwide export documentation.`,
    158,
  );
}
