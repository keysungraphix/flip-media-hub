import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyCard } from "@/components/sections/portfolio/CaseStudyCard";
import { featuredCaseStudies } from "@/data/case-studies";

export function FeaturedWork() {
  if (featuredCaseStudies.length === 0) return null;
  return (
    <section aria-labelledby="work-title" className="relative overflow-hidden bg-abyss py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-lime/[0.06] blur-3xl" />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="work-title"
            eyebrow="04 — Selected work"
            title="Growth Stories That Speak for Themselves"
            description="Real brands. Real results. Real flips."
          />
          <Reveal className="shrink-0">
            <ButtonLink href="/portfolio" variant="secondary" icon={false} track="cta_click" trackLabel="featured-view-work">
              View Our Work
            </ButtonLink>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {featuredCaseStudies.map((study, index) => (
            <Reveal as="li" key={study.slug} delay={(index % 2) * 120}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
