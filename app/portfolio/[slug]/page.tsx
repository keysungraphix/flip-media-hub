import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Quote } from "lucide-react";
import { TrackOnMount } from "@/components/analytics/Analytics";
import { FinalCta } from "@/components/sections/FinalCta";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProvisionalBadge } from "@/components/ui/ProvisionalBadge";
import { Reveal } from "@/components/ui/Reveal";
import { CaseVisual } from "@/components/visuals/CaseVisual";
import { caseStudies, getCaseStudy, getNextCaseStudy } from "@/data/case-studies";
import { getService } from "@/data/services";
import { breadcrumbSchema, buildMetadata, graph } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

function truncate(text: string, max: number) {
  return text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s\S*$/, "")}…`;
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return buildMetadata({
    title: `${study.title} — Case Study`,
    description: truncate(`${study.category} case study: ${study.challenge}`, 158),
    path: `/portfolio/${study.slug}`,
    type: "article",
  });
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="grid gap-4 border-t border-white/10 py-10 md:grid-cols-12 md:gap-10">
      <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-lime md:col-span-4">{label}</h2>
      <div className="text-lg leading-relaxed text-muted md:col-span-8 [&_strong]:text-white">{children}</div>
    </Reveal>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const next = getNextCaseStudy(study.slug);
  const related = (study.relatedServices ?? []).map(getService).filter((s) => s !== undefined);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: study.title, path: `/portfolio/${study.slug}` },
  ];

  const facts = [
    study.client && { label: "Client", value: study.client },
    study.industry && { label: "Industry", value: study.industry },
    { label: "Category", value: study.category },
    study.timeframe && { label: "Timeframe", value: study.timeframe },
  ].filter(Boolean) as Array<{ label: string; value: string }>;

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
      <TrackOnMount event="case_study_view" params={{ slug: study.slug, category: study.category }} />

      <article>
        <header className="relative overflow-hidden pb-14 pt-32 sm:pt-36">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_85%_0%,rgba(219,249,93,0.09),transparent_60%),radial-gradient(70%_80%_at_0%_0%,rgba(0,58,64,0.95),transparent_70%)]" />
          <div className="container-x relative">
            <Breadcrumbs items={crumbs} />
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-lime/40 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-lime">
                {study.category}
              </span>
              <ProvisionalBadge status={study.verification} />
            </div>
            <h1 className="mt-6 max-w-5xl font-display text-display-lg font-extrabold text-white">{study.title}</h1>

            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-subtle">{fact.label}</dt>
                  <dd className="mt-1 text-lg font-medium text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="container-x">
          <Reveal variant="flip">
            <CaseVisual
              category={study.category}
              image={study.heroImage}
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="aspect-[16/9] rounded-[2rem] border border-line sm:aspect-[21/9]"
            />
          </Reveal>

          {/* Results first: the flip at a glance */}
          <Reveal as="section" aria-labelledby="results-title" className="mt-10 grid gap-4 sm:grid-cols-3">
            <h2 id="results-title" className="sr-only">
              Results
            </h2>
            {study.results.map((metric) => (
              <div key={metric.label} className="metal min-w-0 rounded-[1.5rem] p-6 sm:p-7">
                <p className="font-display text-4xl font-extrabold tracking-tight text-lime lg:text-5xl">{metric.value}</p>
                <p className="mt-2 text-lg text-white/85">{metric.label}</p>
              </div>
            ))}
          </Reveal>

          <div className="mt-16">
            <Block label="The challenge">
              <p>{study.challenge}</p>
            </Block>
            {study.objective && (
              <Block label="Objective">
                <p>{study.objective}</p>
              </Block>
            )}
            {study.strategy && (
              <Block label="Strategy">
                <p>{study.strategy}</p>
              </Block>
            )}
            {study.execution && (
              <Block label="Execution">
                <p>{study.execution}</p>
              </Block>
            )}
            {study.deliverables && study.deliverables.length > 0 && (
              <Block label="Deliverables">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {study.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-lime" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Block>
            )}
            {study.resultsSummary && (
              <Block label="The results">
                <p className="text-white">{study.resultsSummary}</p>
              </Block>
            )}
            {study.testimonial && (
              <Reveal as="figure" className="glass my-10 rounded-[2rem] p-8 sm:p-12">
                <Quote aria-hidden="true" className="size-10 text-lime" />
                <blockquote className="mt-6 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
                  “{study.testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 text-muted">
                  <span className="font-semibold text-white">{study.testimonial.author}</span>
                  {study.testimonial.role && <>, {study.testimonial.role}</>}
                </figcaption>
              </Reveal>
            )}
            {study.gallery && study.gallery.length > 0 && (
              <Reveal as="section" aria-labelledby="gallery-title" className="border-t border-white/10 py-10">
                <h2 id="gallery-title" className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-lime">
                  Gallery
                </h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {study.gallery.map((img) => (
                    <li key={img.src} className="overflow-hidden rounded-[1.5rem] border border-line">
                      <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            {related.length > 0 && (
              <Block label="Related services">
                <ul className="flex flex-wrap gap-2">
                  {related.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services#${service.slug}`}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-base text-white transition-colors hover:border-lime hover:text-lime"
                      >
                        {service.title}
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Block>
            )}
          </div>

          {next && next.slug !== study.slug && (
            <nav aria-label="Next case study" className="mt-10 border-t border-white/10 pt-10">
              <Link
                href={`/portfolio/${next.slug}`}
                className="group glass flex flex-col gap-4 rounded-[2rem] p-8 transition-colors hover:border-lime/50 sm:flex-row sm:items-center sm:justify-between sm:p-10"
              >
                <span>
                  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-lime">Next case study · {next.category}</span>
                  <span className="mt-3 block font-display text-2xl font-bold text-white sm:text-3xl">{next.title}</span>
                </span>
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-lime text-abyss transition-transform duration-500 group-hover:translate-x-1">
                  <ArrowRight aria-hidden="true" className="size-6" />
                </span>
              </Link>
            </nav>
          )}
        </div>
      </article>

      <FinalCta />
    </>
  );
}
