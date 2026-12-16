import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/company";
import { caseStudies } from "@/data/case-studies";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes: Array<{ path: string; priority: number; changeFrequency: "monthly" | "weekly" }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/portfolio", priority: 0.8, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  ];
  const trailing = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
  const url = (path: string) => (path === "/" ? `${siteUrl}/` : `${siteUrl}${path}${trailing ? "/" : ""}`);

  return [
    ...routes.map((r) => ({ url: url(r.path), lastModified, changeFrequency: r.changeFrequency, priority: r.priority })),
    ...caseStudies.map((study) => ({
      url: url(`/portfolio/${study.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
