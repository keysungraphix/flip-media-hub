import type { Metadata } from "next";
import { company, siteUrl } from "@/data/company";
import { defaultOgImage } from "@/data/seo";
import { services } from "@/data/services";
import { activeSocialLinks } from "@/data/social";
import type { Service } from "@/types/content";

interface PageSeo {
  title: string;
  description: string;
  path: string;
  /** Use the title verbatim (no " | The Flip Media Hub" suffix). */
  absoluteTitle?: boolean;
  type?: "website" | "article";
}

export function absoluteUrl(path = "/") {
  return path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
}

export function buildMetadata({ title, description, path, absoluteTitle, type = "website" }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${company.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: fullTitle,
      description,
      siteName: company.name,
      locale: company.locale,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [defaultOgImage.url],
    },
  };
}

/* ───────────────────────────── JSON-LD ───────────────────────────── */

const orgId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

export function organizationSchema() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId,
    name: company.name,
    alternateName: company.shortName,
    slogan: company.tagline,
    description: company.summary,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}${company.logo.src}`,
      width: company.logo.width,
      height: company.logo.height,
    },
    image: `${siteUrl}${company.logo.src}`,
    email: company.email,
    telephone: company.phone.e164,
    areaServed: { "@type": "Country", name: company.country },
    address: { "@type": "PostalAddress", addressCountry: company.countryCode },
    knowsAbout: services.map((service) => service.serviceType),
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: services.map((service) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: service.title, description: service.summary, url: absoluteUrl("/services#" + service.slug) } })) },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: company.phone.e164,
      email: company.email,
      areaServed: company.countryCode,
      availableLanguage: ["English"],
    },
    ...(activeSocialLinks.length ? { sameAs: activeSocialLinks.map((s) => s.url) } : {}),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: absoluteUrl("/"),
    name: company.name,
    description: company.description,
    inLanguage: company.language,
    publisher: { "@id": orgId },
  };
}

export function serviceSchema(service: Service) {
  return {
    "@type": "Service",
    "@id": `${siteUrl}/services#${service.slug}`,
    name: service.title,
    serviceType: service.serviceType,
    description: service.description,
    url: absoluteUrl(`/services#${service.slug}`),
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: company.country },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function contactPageSchema(description: string) {
  return {
    "@type": "ContactPage",
    "@id": `${siteUrl}/contact#webpage`,
    url: absoluteUrl("/contact"),
    name: `Contact ${company.name}`,
    description,
    inLanguage: company.language,
    isPartOf: { "@id": websiteId },
    about: { "@id": orgId },
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
