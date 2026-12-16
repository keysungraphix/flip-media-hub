import { isStaticExport } from "@/lib/utils";

/**
 * Client-side submission helper.
 * - Server mode: posts to the built-in API route.
 * - Static mode: posts to the external endpoint (e.g. Formspree) from env.
 * Returns a typed status so the UI can always show success or a recoverable error.
 */
export type SubmitStatus = "success" | "invalid" | "rate_limited" | "not_configured" | "error";

const endpoints = {
  contact: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT,
  newsletter: process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT,
} as const;

export async function submitForm(kind: "contact" | "newsletter", data: Record<string, unknown>): Promise<SubmitStatus> {
  const external = endpoints[kind];
  const url = external || (isStaticExport ? null : `/api/${kind}`);
  if (!url) return "not_configured";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(external ? { ...data, _subject: `${kind === "contact" ? "New enquiry" : "Newsletter sign-up"} — The Flip Media Hub` } : data),
    });
    if (response.ok) return "success";
    if (response.status === 400 || response.status === 422) return "invalid";
    if (response.status === 429) return "rate_limited";
    if (response.status === 503) return "not_configured";
    return "error";
  } catch {
    return "error";
  }
}
