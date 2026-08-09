import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { buildGoogleAuthUrl } from "@/lib/google-oauth";

const STATE_COOKIE_NAME = "ams_oauth_state";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  try {
    const state = crypto.randomBytes(16).toString("hex");
    const redirectParam = req.nextUrl.searchParams.get("redirect") || "";

    // Pack the redirect destination into the state value so the callback
    // can send the user back where they started (e.g. /checkout).
    const statePayload = `${state}.${encodeURIComponent(redirectParam)}`;

    const response = NextResponse.redirect(buildGoogleAuthUrl(statePayload));
    response.cookies.set(STATE_COOKIE_NAME, state, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 10, // 10 minutes — just long enough to complete the redirect round-trip
      path: "/",
    });
    return response;
  } catch (err) {
    console.error("[GET /api/auth/google]", err);
    const message = err instanceof Error ? err.message : "Google Sign-In is not configured yet.";
    return NextResponse.redirect(
      new URL(`/login?error=${encodeURIComponent(message)}`, req.url)
    );
  }
}
