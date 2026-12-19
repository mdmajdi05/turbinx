import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SEO_SESSION_COOKIE = "turbinx_seo_session";
export const SEO_SESSION_TTL_SECONDS = 12 * 60 * 60; // 12 hours

interface SeoEnvConfig {
  email: string;
  password: string;
  secret: string;
}

interface SeoSessionPayload {
  email: string;
  iat: number;
  exp: number;
}

function getSeoEnvConfig(): SeoEnvConfig | null {
  const email = process.env.SEO_DASHBOARD_EMAIL?.trim() ?? "";
  const password = process.env.SEO_DASHBOARD_PASSWORD?.trim() ?? "";
  const secret = process.env.SEO_DASHBOARD_SECRET?.trim() ?? "";

  if (!email || !password || !secret) {
    return null;
  }

  return { email, password, secret };
}

function safeCompare(a: string, b: string): boolean {
  const digestA = createHash("sha256").update(a, "utf8").digest();
  const digestB = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(digestA, digestB);
}

function signPayload(encodedPayload: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

export function isSeoAuthConfigured(): boolean {
  return getSeoEnvConfig() !== null;
}

export function verifySeoCredentials(
  inputEmail: string,
  inputPassword: string,
): boolean {
  const config = getSeoEnvConfig();
  if (!config) return false;

  const emailMatches = safeCompare(
    inputEmail.trim().toLowerCase(),
    config.email.toLowerCase(),
  );
  const passwordMatches = safeCompare(inputPassword, config.password);
  return emailMatches && passwordMatches;
}

export function createSeoSessionToken(email: string): string | null {
  const config = getSeoEnvConfig();
  if (!config) return null;

  const now = Date.now();
  const payload: SeoSessionPayload = {
    email: email.trim().toLowerCase(),
    iat: now,
    exp: now + SEO_SESSION_TTL_SECONDS * 1000,
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  const signature = signPayload(encodedPayload, config.secret);
  return `${encodedPayload}.${signature}`;
}

export function verifySeoSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const config = getSeoEnvConfig();
  if (!config) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [encodedPayload, providedSignature] = parts;
  if (!encodedPayload || !providedSignature) return false;

  const expectedSignature = signPayload(encodedPayload, config.secret);
  const sigA = Buffer.from(providedSignature, "utf8");
  const sigB = Buffer.from(expectedSignature, "utf8");
  if (sigA.length !== sigB.length || !timingSafeEqual(sigA, sigB)) {
    return false;
  }

  try {
    const raw = Buffer.from(encodedPayload, "base64url").toString("utf8");
    const parsed = JSON.parse(raw) as Partial<SeoSessionPayload>;
    if (
      typeof parsed.email !== "string" ||
      typeof parsed.exp !== "number" ||
      parsed.exp <= Date.now()
    ) {
      return false;
    }

    return safeCompare(parsed.email.toLowerCase(), config.email.toLowerCase());
  } catch {
    return false;
  }
}

export async function isSeoAuthenticated(): Promise<boolean> {
  if (!isSeoAuthConfigured()) return false;
  const cookieStore = await cookies();
  const token = cookieStore.get(SEO_SESSION_COOKIE)?.value;
  return verifySeoSessionToken(token);
}
