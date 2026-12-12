import homeData from "@/data/home.json";

export type SocialPlatformId =
  | "whatsapp"
  | "facebook"
  | "instagram"
  | "linkedin"
  | "twitter";

export interface SocialLinkItem {
  id: SocialPlatformId;
  label: string;
  href: string;
  ariaLabel: string;
}

const ENV_SOCIAL_OVERRIDES: Record<SocialPlatformId, string | undefined> = {
  whatsapp: process.env.NEXT_PUBLIC_SOCIAL_WHATSAPP_URL,
  facebook: "https://www.facebook.com/profile.php?id=61597274468375",
  instagram: "https://www.instagram.com/turbi_nx/",
  linkedin: "https://www.linkedin.com/company/turbinx/home/?viewAsMember=true",
  twitter: "https://x.com/TurbinX1",
};

/**
 * Single configurable array variable driving all footer social buttons
 * and outbound messaging channels without hardcoding links in UI components.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = (
  homeData.SOCIAL_LINKS as Array<{
    id: SocialPlatformId;
    label: string;
    href: string;
    ariaLabel: string;
  }>
).map((item) => ({
  id: item.id,
  label: item.label,
  href: ENV_SOCIAL_OVERRIDES[item.id] || item.href,
  ariaLabel: item.ariaLabel,
}));

export const WHATSAPP_QUOTE_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
  homeData.SITE_INFO.whatsappNumber;

/**
 * Builds a pre-filled WhatsApp sourcing inquiry URL for custom / unlisted part searches.
 */
export function buildWhatsAppQuoteUrl(
  partQuery: string,
  scopeLabel?: string,
): string {
  const cleanQuery = partQuery.trim();
  const cleanNumber = WHATSAPP_QUOTE_NUMBER.replace(/\D/g, "");
  const messageLines = [
    "Hello TurbinX Sourcing Team,",
    `Please check availability and send a quote for: ${cleanQuery}`,
    ...(scopeLabel ? [`Scope: ${scopeLabel}`] : []),
    "Please share condition, lead time, and traceability details.",
  ];
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    messageLines.join("\n"),
  )}`;
}

/**
 * Builds a pre-filled mailto quotation URL for exact-part or custom sourcing inquiries.
 */
export function buildQuoteEmailHref(subject: string, bodyLines: string[]): string {
  return `mailto:${homeData.SITE_INFO.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
}
