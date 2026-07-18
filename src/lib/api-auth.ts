import { NextRequest, NextResponse } from "next/server";
import { verifyToken, JWTPayload, AUTH_COOKIE_NAME } from "@/lib/auth";

export function getAuthUser(req: NextRequest): JWTPayload | null {
  const token = req.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export function unauthorized(message = "Unauthorized"): NextResponse {
  return NextResponse.json({ error: message }, { status: 401 });
}

export function forbidden(message = "Forbidden"): NextResponse {
  return NextResponse.json({ error: message }, { status: 403 });
}

export function badRequest(message: string): NextResponse {
  return NextResponse.json({ error: message }, { status: 400 });
}

export function notFound(message = "Not found"): NextResponse {
  return NextResponse.json({ error: message }, { status: 404 });
}

/**
 * Standard 500 response. Pass the caught error so its real message reaches
 * the client (and the toast the user sees) in development — production
 * still returns a generic message so internals are never leaked.
 */
export function serverError(err?: unknown, fallback = "Internal server error"): NextResponse {
  const detail = err instanceof Error ? err.message : typeof err === "string" ? err : undefined;
  const message = process.env.NODE_ENV !== "production" && detail ? detail : fallback;
  return NextResponse.json({ error: message }, { status: 500 });
}

export function ok<T>(data: T, status = 200, headers?: HeadersInit): NextResponse {
  return NextResponse.json(data, { status, headers });
}

/** Require a valid auth token. Returns the payload or a 401 response. */
export function requireAuth(
  req: NextRequest
): { user: JWTPayload; error: null } | { user: null; error: NextResponse } {
  const user = getAuthUser(req);
  if (!user) return { user: null, error: unauthorized() };
  return { user, error: null };
}

/** Require an ADMIN role. Returns the payload or an appropriate error response. */
export function requireAdmin(
  req: NextRequest
): { user: JWTPayload; error: null } | { user: null; error: NextResponse } {
  const user = getAuthUser(req);
  if (!user) return { user: null, error: unauthorized() };
  if (user.role !== "ADMIN") return { user: null, error: forbidden() };
  return { user, error: null };
}

export function generateBookingNumber(): string {
  const now = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `BK-${now}-${rand}`;
}

export function generateOrderNumber(): string {
  const now = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ORD-${now}-${rand}`;
}
