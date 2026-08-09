export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";
import { verifyToken, AUTH_COOKIE_NAME } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const ADMIN_PAGE_PATHS = ["/admin"];
const ADMIN_API_PATHS = ["/api/admin"];
const AUTH_REQUIRED_PATHS = ["/dashboard", "/checkout"];

// Auth endpoints are the highest-value brute-force / credential-stuffing /
// spam targets, so they get a tighter limit than the rest of the API.
const RATE_LIMITED_AUTH_ROUTES: Record<string, { limit: number; windowMs: number }> = {
  "/api/auth/login": { limit: 10, windowMs: 60_000 }, // 10 attempts / minute / IP
  "/api/auth/register": { limit: 5, windowMs: 60_000 },
  "/api/auth/forgot-password": { limit: 5, windowMs: 15 * 60_000 }, // 5 / 15 min — this triggers an email send
};

export function middleware(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

  // ---- Rate limiting on sensitive auth endpoints ----
  const rateLimitRule = RATE_LIMITED_AUTH_ROUTES[pathname];
  if (rateLimitRule && request.method === "POST") {
    const ip = getClientIp(request.headers);
    const { allowed, retryAfterSeconds } = checkRateLimit(
      `${pathname}:${ip}`,
      rateLimitRule.limit,
      rateLimitRule.windowMs
    );
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } }
      );
    }
  }

  // ---- Admin routes (both pages and API) — require ADMIN role ----
  const isAdminPage = ADMIN_PAGE_PATHS.some((p) => pathname.startsWith(p));
  const isAdminApi = ADMIN_API_PATHS.some((p) => pathname.startsWith(p));

  if (isAdminPage || isAdminApi) {
    if (!token) {
      return isAdminApi
        ? NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        : NextResponse.redirect(new URL("/login?redirect=" + encodeURIComponent(pathname), request.url));
    }
    const payload = verifyToken(token);
    if (!payload) {
      if (isAdminApi) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete(AUTH_COOKIE_NAME);
      return response;
    }
    if (payload.role !== "ADMIN") {
      return isAdminApi
        ? NextResponse.json({ error: "Forbidden" }, { status: 403 })
        : NextResponse.redirect(new URL("/403", request.url));
    }
  }

  // ---- Customer-protected pages — require any valid auth ----
  if (AUTH_REQUIRED_PATHS.some((p) => pathname.startsWith(p))) {
    if (!token) {
      return NextResponse.redirect(new URL("/login?redirect=" + encodeURIComponent(pathname), request.url));
    }
    const payload = verifyToken(token);
    if (!payload) {
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete(AUTH_COOKIE_NAME);
      return response;
    }
  }

  // ---- Redirect logged-in users away from auth pages ----
  if (pathname === "/login" || pathname === "/register") {
    if (token && verifyToken(token)) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  const response = NextResponse.next();

  // ---- Security headers on every response this middleware touches ----
  // (Full site-wide headers, including CSP, are set in next.config.ts —
  // these are duplicated defensively here since middleware runs first.)
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  return response;
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    "/dashboard/:path*",
    "/checkout/:path*",
    "/login",
    "/register",
    "/api/auth/login",
    "/api/auth/register",
    "/api/auth/forgot-password",
  ],
};
