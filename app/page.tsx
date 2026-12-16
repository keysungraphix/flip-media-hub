import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { FeaturedWork } from "@/components/sections/home/FeaturedWork";
import { GrowthProcess } from "@/components/sections/home/GrowthProcess";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { ServicesPreview } from "@/components/sections/home/ServicesPreview";
import { TrustSection } from "@/components/sections/home/TrustSection";
import { WhatWeFlip } from "@/components/sections/home/WhatWeFlip";
import { seo } from "@/data/seo";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ ...seo.home, absoluteTitle: true });

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WhatWeFlip />
      <ServicesPreview />
      <GrowthProcess />
      <FeaturedWork />
      <TrustSection />
      <FinalCta />
    </>
  );
}
