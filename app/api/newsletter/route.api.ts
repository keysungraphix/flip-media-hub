import { NextResponse } from "next/server";
import { deliver } from "@/lib/delivery";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { newsletterSchema } from "@/lib/validation";

/** Newsletter sign-up endpoint (server mode only). */
export async function POST(request: Request) {
  const limit = rateLimit(`newsletter:${clientKey(request)}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const raw = await request.text();
  if (raw.length > 2_000) return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  if (json && typeof json === "object" && (json as { website?: unknown }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = newsletterSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation_failed" }, { status: 422 });
  }

  const result = await deliver(
    "newsletter",
    {
      subject: "New newsletter sign-up — Join The Flip",
      replyTo: parsed.data.email,
      fields: [
        ["Email", parsed.data.email],
        ["Consent", "Yes — subscribed via the website footer"],
      ],
    },
    { email: parsed.data.email, consent: true, source: "website-footer" },
  );

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.reason }, { status: result.reason === "not_configured" ? 503 : 502 });
  }
  return NextResponse.json({ ok: true });
}
