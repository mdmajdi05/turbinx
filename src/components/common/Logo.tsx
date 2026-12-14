import Image from "next/image";
import logoOnLight from "../../../public/images/turbinx-logo.webp";
import logoOnDark from "../../../public/images/turbinx-logo-light.webp";

/**
 * TurbinX brand logo rendered from the WebP artwork.
 *
 * `variant="light"` is for light backgrounds (dark artwork) and
 * `variant="dark"` is for dark backgrounds (white artwork with emerald accent).
 * The WebP files are already optimised, so they are served as-is
 * (`unoptimized`) — this keeps the rendered <img> attributes identical on the
 * server and the client, avoiding hydration differences caused by generated
 * `srcSet`/`sizes` values.
 */
export function TurbinxLogo({
  variant = "light",
  className = "h-9 w-auto",
  eager = false,
}: {
  variant?: "light" | "dark";
  className?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={variant === "dark" ? logoOnDark : logoOnLight}
      alt="TurbinX Industrial Supply"
      className={`${className} transition-transform duration-200 group-hover:scale-[1.03]`}
      loading={eager ? "eager" : undefined}
      unoptimized
    />
  );
}
