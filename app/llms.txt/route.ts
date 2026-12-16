import { company, siteUrl } from "@/data/company";
import { services } from "@/data/services";

export const dynamic = "force-static";

/** Markdown overview for AI tools (https://llmstxt.org), built from the same data as the pages. */
const body = `# ${company.name}

> ${company.summary}

Tagline: ${company.tagline}. Based in ${company.country} and serving businesses across ${company.country}.

## Services

${services.map((s) => `- [${s.title}](${siteUrl}/services#${s.slug}): ${s.description}`).join("\n")}

## Pages

- [Home](${siteUrl}/): What the agency does and how it works
- [About](${siteUrl}/about): Who we are, our approach and our values
- [Services](${siteUrl}/services): Every service in detail
- [Portfolio](${siteUrl}/portfolio): Case studies across social, web, branding and ads
- [Contact](${siteUrl}/contact): Enquiry form, phone and email

## Contact

- Phone: ${company.phone.display}
- Email: ${company.email}
- Enquiries: ${siteUrl}/contact
`;

export function GET() {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
