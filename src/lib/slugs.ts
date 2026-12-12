export function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/\//g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const CATEGORY_SLUG_ALIASES: Record<string, string> = {
  turbines: "turbine-parts",
  "gas-turbine-parts": "turbine-parts",
  compressors: "compressor-parts",
  "compressors-pumps": "compressor-parts",
  "compressors-and-pumps": "compressor-parts",
  valves: "valves-actuators",
  "valves-and-actuators": "valves-actuators",
  automation: "automation-controls",
  "automation-and-controls": "automation-controls",
  electrical: "electrical-motors",
  "electrical-and-motors": "electrical-motors",
  "mechanical-power-transmission": "mechanical-transmission-bearings",
  "mechanical-transmission": "mechanical-transmission-bearings",
  "seals-filters-consumables": "seals-filters",
  "seals-filters-and-consumables": "seals-filters",
  "piping-and-fittings": "piping-fittings",
  "aerospace-defense-components": "aerospace-defense",
  "aerospace-and-defense-components": "aerospace-defense",
};

export const BRAND_SLUG_ALIASES: Record<string, string> = {
  "general-electric": "ge",
  "pratt-and-whitney": "pratt-whitney",
  prattwhitney: "pratt-whitney",
  "allen-bradley-rockwell": "allen-bradley",
  rockwell: "allen-bradley",
  allenbradley: "allen-bradley",
  "bently-nevada-ge": "bently-nevada",
  bentlynevada: "bently-nevada",
  atlascopco: "atlas-copco",
  itt: "itt-goulds",
  goulds: "itt-goulds",
  miltonroy: "milton-roy",
  zenith: "zenith-pumps",
  leslie: "leslie-controls",
  aerodyne: "aerodyne-controls",
  "american-air-filter": "aaf",
  aitek: "ai-tek",
  gefanuc: "ge-fanuc",
};

export function resolveCategoryAlias(rawSlug: string): string {
  const normalized = toSlug(decodeURIComponent(rawSlug));
  return CATEGORY_SLUG_ALIASES[normalized] ?? normalized;
}

export function resolveBrandAlias(rawSlug: string): string {
  const normalized = toSlug(decodeURIComponent(rawSlug));
  return BRAND_SLUG_ALIASES[normalized] ?? normalized;
}
