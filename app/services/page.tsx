import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceGlyph } from "@/components/ui/ServiceGlyph";
import { seo } from "@/data/seo";
import { services } from "@/data/services";
import { breadcrumbSchema, buildMetadata, graph, serviceSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata(seo.services);

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          ...services.map(serviceSchema),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        )}
      />
      <PageHero
        eyebrow="Services"
        title={
          <>
            Services That <span className="text-lime">Flip</span> The Game
          </>
        }
        description={<p>Comprehensive solutions designed to transform every aspect of your digital presence.</p>}
      >
        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap gap-2">
            {services.map((service) => (
              <li key={service.slug}>
                <a
                  href={`#${service.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/[0.03] px-4 text-sm font-medium text-white/85 backdrop-blur-md transition-colors hover:border-lime/60 hover:text-lime"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="relative">
        {services.map((service, index) => {
          const reversed = index % 2 === 1;
          return (
            <section
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-title`}
              className={cn("relative scroll-mt-24 py-20 sm:py-28", index % 2 === 0 ? "bg-ink" : "bg-abyss")}
            >
              <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <Reveal className={cn("order-2", reversed ? "lg:order-1" : "lg:order-2")}>
                  <div className="metal group relative isolate grid aspect-[5/4] place-items-center overflow-hidden rounded-[2rem]">
                    <div aria-hidden="true" className="perspective-grid -z-10 opacity-60" />
                    <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/10 blur-3xl" />
                    <ServiceGlyph icon={service.icon} size="lg" />
                    <span aria-hidden="true" className="glass absolute left-[7%] top-[10%] rounded-full px-4 py-2 text-sm text-white/80 motion-safe:animate-float">
                      {service.transformation.from}
                    </span>
                    <span aria-hidden="true" className="absolute bottom-[10%] right-[7%] rounded-full bg-lime px-4 py-2 text-sm font-semibold text-abyss shadow-[0_10px_30px_-8px_rgba(219,249,93,0.6)] motion-safe:animate-float [animation-delay:-3s]">
                      {service.transformation.to}
                    </span>
                  </div>
                </Reveal>

                <Reveal className={cn("order-1", reversed ? "lg:order-2" : "lg:order-1")}>
                  <p className="font-display text-sm font-semibold tracking-[0.2em] text-lime">
                    {String(index + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </p>
                  <h2 id={`${service.slug}-title`} className="mt-4 font-display text-display-md font-bold text-white">
                    {service.title}
                  </h2>
                  <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-2xl font-bold sm:text-3xl">
                    <span className="text-white">{service.transformation.from}</span>
                    <ArrowRight aria-label="becomes" role="img" className="size-6 self-center text-lime" />
                    <Reveal as="span" variant="flip" delay={250} className="inline-block text-lime">
                      {service.transformation.to}
                    </Reveal>
                  </p>
                  <p className="mt-6 text-xl font-medium leading-snug text-white">{service.shortLine}</p>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{service.description}</p>
                  <div className="mt-9">
                    <ButtonLink
                      href={`/contact?service=${service.slug}#start`}
                      track="cta_click"
                      trackLabel={`flip-my-growth:${service.slug}`}
                    >
                      Flip My Growth
                    </ButtonLink>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <FinalCta />
    </>
  );
}
