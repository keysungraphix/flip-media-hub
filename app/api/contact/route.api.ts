import { NextResponse } from "next/server";
import { deliver } from "@/lib/delivery";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validation";

/**
 * Contact form endpoint (server mode only — excluded from static exports).
 * Layers: payload size cap → rate limit → schema validation → honeypot → time-trap → delivery.
 */
const MAX_BODY_BYTES = 16_000;
const MIN_FILL_TIME_MS = 2500;

export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientKey(request)}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot filled → pretend success so bots learn nothing.
  if (json && typeof json === "object" && "website" in json && (json as { website?: unknown }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation_failed", issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const data = parsed.data;
  if (data.startedAt && Date.now() - data.startedAt < MIN_FILL_TIME_MS) {
    return NextResponse.json({ ok: false, error: "too_fast" }, { status: 400 });
  }

  const result = await deliver(
    "contact",
    {
      subject: `New enquiry: ${data.service} — ${data.company}`,
      replyTo: data.email,
      fields: [
        ["Name", data.name],
        ["Brand/Company", data.company],
        ["Email", data.email],
        ["Phone", data.phone || undefined],
        ["Service", data.service],
        ["Monthly budget", data.budget || undefined],
        ["Preferred start", data.timeline || undefined],
        ["Goals", data.message],
        ["Consent", "Yes — agreed to be contacted about this enquiry"],
      ],
    },
    {
      name: data.name,
      company: data.company,
      email: data.email,
      phone: data.phone || null,
      service: data.service,
      budget: data.budget || null,
      timeline: data.timeline || null,
      message: data.message,
      consent: true,
    },
  );

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.reason }, { status: result.reason === "not_configured" ? 503 : 502 });
  }
  return NextResponse.json({ ok: true });
}
