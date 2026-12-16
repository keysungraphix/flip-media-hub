import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { PortfolioGrid } from "@/components/sections/portfolio/PortfolioGrid";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { seo } from "@/data/seo";
import { breadcrumbSchema, buildMetadata, graph } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(seo.portfolio);

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
          ]),
        )}
      />
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Growth Stories That <span className="text-lime">Speak for Themselves</span>
          </>
        }
        description={<p>Real brands. Real results. Real flips.</p>}
        className="pb-10 sm:pb-12"
      />
      <section aria-label="Case studies" className="relative pb-8">
        <div className="container-x">
          <PortfolioGrid />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
