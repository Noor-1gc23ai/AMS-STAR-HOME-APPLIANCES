// ─────────────────────────────────────────────────────────────────────────────
// In-memory rate limiter.
//
// Scope/limitation, stated plainly: this state lives in the Node.js process
// memory. It works correctly for a single-instance deployment (one server,
// one process — which is what most small businesses actually run). It does
// NOT share state across multiple instances/regions or serverless
// invocations. If this app is ever deployed behind a multi-instance
// autoscaler, swap this for a shared store (Redis/Upstash) — the interface
// below (`checkRateLimit`) is designed so that swap only touches this file.
// ─────────────────────────────────────────────────────────────────────────────

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

// Periodically clear stale buckets so this Map doesn't grow forever.
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000;
let lastCleanup = Date.now();

function cleanupIfNeeded() {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;
  lastCleanup = now;
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt < now) buckets.delete(key);
  }
}

/**
 * Returns { allowed, retryAfterSeconds }. Call with a key unique to the
 * identity + action being limited, e.g. `login:${ip}` — different actions
 * must use different key prefixes so a burst on one endpoint doesn't lock
 * out another.
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSeconds: number } {
  cleanupIfNeeded();
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (bucket.count >= limit) {
    return { allowed: false, retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000) };
  }

  bucket.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

/** Best-effort client IP extraction behind common proxies/load balancers. */
export function getClientIp(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  const realIp = headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}
