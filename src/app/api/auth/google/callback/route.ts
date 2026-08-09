import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { exchangeCodeForGoogleProfile } from "@/lib/google-oauth";
import { signToken, AUTH_COOKIE_NAME, AUTH_COOKIE_OPTIONS } from "@/lib/auth";

const STATE_COOKIE_NAME = "ams_oauth_state";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const loginErrorUrl = (message: string) =>
    NextResponse.redirect(new URL(`/login?error=${encodeURIComponent(message)}`, req.url));

  try {
    const code = req.nextUrl.searchParams.get("code");
    const returnedState = req.nextUrl.searchParams.get("state");
    const expectedState = req.cookies.get(STATE_COOKIE_NAME)?.value;

    if (!code || !returnedState || !expectedState) {
      return loginErrorUrl("Google Sign-In was cancelled or the link expired. Please try again.");
    }

    const [stateToken, encodedRedirect] = returnedState.split(".");
    if (stateToken !== expectedState) {
      return loginErrorUrl("Could not verify the Google Sign-In request. Please try again.");
    }

    const profile = await exchangeCodeForGoogleProfile(code);

    if (!profile.email_verified) {
      return loginErrorUrl("Your Google account's email is not verified.");
    }

    // Match an existing account by googleId first, then by email (so a
    // customer who originally signed up with a password can link Google
    // to the same account), otherwise create a brand-new account.
    let user = await db.user.findUnique({ where: { googleId: profile.sub } });

    if (!user) {
      const existingByEmail = await db.user.findUnique({ where: { email: profile.email } });
      if (existingByEmail) {
        user = await db.user.update({
          where: { id: existingByEmail.id },
          data: {
            googleId: profile.sub,
            emailVerified: true,
            avatar: existingByEmail.avatar || profile.picture,
          },
        });
      } else {
        user = await db.user.create({
          data: {
            name: profile.name,
            email: profile.email,
            googleId: profile.sub,
            avatar: profile.picture,
            emailVerified: true,
            role: "CUSTOMER",
          },
        });
      }
    }

    if (!user.isActive) {
      return loginErrorUrl("This account has been deactivated. Contact support for help.");
    }

    const token = signToken({ userId: user.id, email: user.email, role: user.role });
    const destination = encodedRedirect ? decodeURIComponent(encodedRedirect) : "";
    const redirectTo = destination || (user.role === "ADMIN" ? "/admin" : "/dashboard");

    const response = NextResponse.redirect(new URL(redirectTo, req.url));
    response.cookies.set(AUTH_COOKIE_NAME, token, AUTH_COOKIE_OPTIONS);
    response.cookies.delete(STATE_COOKIE_NAME);
    return response;
  } catch (err) {
    console.error("[GET /api/auth/google/callback]", err);
    return loginErrorUrl("Google Sign-In failed. Please try again or use your password.");
  }
}
