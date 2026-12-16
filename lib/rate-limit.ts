/**
 * Minimal sliding-window rate limiter (in-memory, per server instance).
 *
 * Good enough to blunt form spam on a single Node server. On serverless platforms each
 * instance keeps its own memory, so limits are per-instance — swap this for a shared store
 * (e.g. Upstash Redis) if you need a strict global limit.
 */
const buckets = new Map<string, number[]>();
const MAX_KEYS = 5000;

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);

  if (hits.length >= limit) {
    buckets.set(key, hits);
    const retryAfter = Math.ceil((windowMs - (now - hits[0])) / 1000);
    return { ok: false as const, retryAfter };
  }

  hits.push(now);
  buckets.set(key, hits);

  if (buckets.size > MAX_KEYS) {
    // Drop the oldest keys to bound memory.
    const excess = buckets.size - MAX_KEYS;
    let removed = 0;
    for (const k of buckets.keys()) {
      buckets.delete(k);
      if (++removed >= excess) break;
    }
  }

  return { ok: true as const, remaining: limit - hits.length };
}

export function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return ip;
}
