import { NextResponse } from "next/server";
import {
  SEO_SESSION_COOKIE,
  SEO_SESSION_TTL_SECONDS,
  createSeoSessionToken,
  isSeoAuthConfigured,
  verifySeoCredentials,
} from "@/features/seo-details/lib/seo-auth";

export async function POST(request: Request) {
  if (!isSeoAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "SEO dashboard authentication is not configured in environment variables.",
      },
      { status: 503 },
    );
  }

  try {
    const body = (await request.json()) as {
      email?: unknown;
      password?: unknown;
    };

    const email = typeof body.email === "string" ? body.email : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email.trim() || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 },
      );
    }

    if (!verifySeoCredentials(email, password)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 },
      );
    }

    const token = createSeoSessionToken(email);
    if (!token) {
      return NextResponse.json(
        { error: "Failed to initialize session token." },
        { status: 500 },
      );
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set({
      name: SEO_SESSION_COOKIE,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SEO_SESSION_TTL_SECONDS,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }
}
