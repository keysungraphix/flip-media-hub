import { siteUrl } from "@/data/company";

export const dynamic = "force-static";

// A route handler instead of robots.ts, because Next.js metadata has no Content-Signal field.
// ai-train is left unset on purpose: whether AI companies may train on this site is the owner's call.
const body = `User-agent: *
Content-Signal: search=yes, ai-input=yes
Allow: /
Disallow: /api/

Sitemap: ${siteUrl}/sitemap.xml
`;

export function GET() {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
