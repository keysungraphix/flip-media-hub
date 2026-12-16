import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceGlyph } from "@/components/ui/ServiceGlyph";
import { TiltCard } from "@/components/ui/TiltCard";
import { services } from "@/data/services";

export function ServicesPreview() {
  return (
    <section aria-labelledby="services-title" className="relative overflow-hidden bg-abyss py-24 sm:py-32">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_30%,black,transparent)]" />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-title"
            eyebrow="02 — Capabilities"
            title="Our Services"
            description="Comprehensive solutions to elevate your brand"
          />
          <Reveal className="hidden lg:block">
            <ButtonLink href="/services" variant="secondary" icon={false}>
              View All Services
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal as="li" key={service.slug} delay={(index % 3) * 90} className="h-full">
              <TiltCard className="rounded-[1.75rem]">
                <Link
                  href={`/services#${service.slug}`}
                  data-track="service_card_click"
                  data-track-label={service.title}
                  className="group glass relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 transition-[border-color,transform] duration-300 hover:border-lime/40 focus-visible:border-lime active:scale-[0.985] sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <ServiceGlyph icon={service.icon} className="-ml-3 -mt-3" />
                    <span className="font-display text-sm font-semibold text-subtle">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{service.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-lime">
                    Explore Service
                    <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </ul>

        <div className="mt-12 flex justify-center lg:hidden">
          <ButtonLink href="/services" variant="secondary" icon={false}>
            View All Services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
