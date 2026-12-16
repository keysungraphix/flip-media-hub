import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProvisionalBadge } from "@/components/ui/ProvisionalBadge";
import { CaseVisual } from "@/components/visuals/CaseVisual";
import type { CaseStudy } from "@/types/content";
import { cn } from "@/lib/utils";

export function CaseStudyCard({ study, headingLevel = "h3", className }: { study: CaseStudy; headingLevel?: "h2" | "h3"; className?: string }) {
  const Heading = headingLevel;
  return (
    <article className={cn("group glass relative flex h-full flex-col overflow-hidden rounded-[1.75rem] transition-[border-color,transform] duration-500 hover:border-lime/40 focus-within:border-lime/60", className)}>
      <div className="relative">
        <CaseVisual
          category={study.category}
          image={study.heroImage}
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[16/10] transition-transform duration-700 ease-[var(--ease-flip)] group-hover:scale-[1.03]"
        />
        <span className="absolute left-5 top-5 rounded-full border border-lime/40 bg-abyss/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-lime backdrop-blur-md">
          {study.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <ProvisionalBadge status={study.verification} />
        <Heading className="mt-3 font-display text-2xl font-bold leading-tight text-white sm:text-[1.65rem]">{study.title}</Heading>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-lime/90">Challenge</p>
        <p className="mt-2 leading-relaxed text-muted">{study.challenge}</p>

        <dl className="mt-7 grid grid-cols-3 gap-2 border-t border-white/10 pt-6">
          {study.results.map((metric) => (
            <div key={metric.label} className="flex min-w-0 flex-col">
              <dt className="order-2 mt-1 text-xs text-subtle sm:text-sm">{metric.label}</dt>
              <dd className="order-1 font-display text-2xl font-bold tracking-tight text-lime sm:text-3xl">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <Link
          href={`/portfolio/${study.slug}`}
          className="mt-8 inline-flex items-center gap-2 self-start font-semibold text-white transition-colors after:absolute after:inset-0 after:rounded-[1.75rem] hover:text-lime"
          data-track="cta_click"
          data-track-label={`case-study:${study.slug}`}
        >
          View Full Case Study<span className="sr-only">: {study.title}</span>
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
