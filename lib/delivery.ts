import "server-only";
import { company } from "@/data/company";
import { escapeHtml } from "@/lib/utils";

/**
 * Server-side delivery of form submissions.
 * Providers (first configured wins):
 *   1. Resend email API  — RESEND_API_KEY + CONTACT_FROM_EMAIL + CONTACT_TO_EMAIL
 *   2. Webhook           — CONTACT_WEBHOOK_URL / NEWSLETTER_WEBHOOK_URL (JSON POST)
 * Secrets are only read here, on the server, and never reach the browser.
 */

export type DeliveryResult = { ok: true; provider: string } | { ok: false; reason: "not_configured" | "provider_error" };

interface Message {
  subject: string;
  replyTo?: string;
  fields: Array<[label: string, value: string | undefined]>;
}

function resendConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || company.email;
  return apiKey && from ? { apiKey, from, to } : null;
}

async function sendWithResend(message: Message): Promise<boolean> {
  const config = resendConfig();
  if (!config) return false;

  const rows = message.fields.filter(([, v]) => v);
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top" style="color:#555;white-space:nowrap">${escapeHtml(label)}</th><td style="white-space:pre-wrap">${escapeHtml(
          value ?? "",
        )}</td></tr>`,
    )
    .join("")}</table>`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      subject: message.subject,
      text,
      html,
      ...(message.replyTo ? { reply_to: message.replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    console.error("[delivery] Resend error", response.status, await response.text().catch(() => ""));
    throw new Error("resend_failed");
  }
  return true;
}

async function sendToWebhook(url: string | undefined, payload: Record<string, unknown>): Promise<boolean> {
  if (!url) return false;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    console.error("[delivery] Webhook error", response.status);
    throw new Error("webhook_failed");
  }
  return true;
}

export async function deliver(
  kind: "contact" | "newsletter",
  message: Message,
  payload: Record<string, unknown>,
): Promise<DeliveryResult> {
  const webhook = kind === "contact" ? process.env.CONTACT_WEBHOOK_URL : process.env.NEWSLETTER_WEBHOOK_URL;
  const hasResend = Boolean(resendConfig());

  if (!hasResend && !webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[delivery] No provider configured — ${kind} submission (development only):`, payload);
      return { ok: true, provider: "dev-console" };
    }
    console.error(`[delivery] No provider configured for ${kind} submissions.`);
    return { ok: false, reason: "not_configured" };
  }

  try {
    // Deliver to every configured destination; succeed if at least one accepts.
    const results = await Promise.allSettled([
      hasResend ? sendWithResend(message) : Promise.resolve(false),
      sendToWebhook(webhook, { type: kind, submittedAt: new Date().toISOString(), ...payload }),
    ]);
    const delivered = results.some((r) => r.status === "fulfilled" && r.value === true);
    if (!delivered) return { ok: false, reason: "provider_error" };
    return { ok: true, provider: hasResend ? "resend" : "webhook" };
  } catch (error) {
    console.error("[delivery] Unexpected error", error);
    return { ok: false, reason: "provider_error" };
  }
}
