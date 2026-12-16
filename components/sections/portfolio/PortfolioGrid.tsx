"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { CaseStudyCard } from "@/components/sections/portfolio/CaseStudyCard";
import { caseCategories, caseStudies } from "@/data/case-studies";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Filter = (typeof caseCategories)[number];

export function PortfolioGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? caseStudies : caseStudies.filter((c) => c.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter case studies by category" className="flex flex-wrap gap-2">
        {caseCategories.map((category) => {
          const active = filter === category;
          const count = category === "All" ? caseStudies.length : caseStudies.filter((c) => c.category === category).length;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(category);
                track("portfolio_filter", { category });
              }}
              className={cn(
                "relative inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors",
                active ? "border-lime text-abyss" : "border-white/15 bg-white/[0.03] text-white/85 hover:border-lime/60 hover:text-white",
              )}
            >
              {active && (
                <m.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
              )}
              <span className="relative">{category}</span>
              <span className={cn("relative text-xs", active ? "text-abyss/70" : "text-subtle")}>{count}</span>
            </button>
          );
        })}
      </div>

      <p role="status" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? "case study" : "case studies"}
        {filter === "All" ? "" : ` in ${filter}`}.
      </p>

      <m.ul layout className="mt-10 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((study) => (
            <m.li
              key={study.slug}
              layout
              initial={{ opacity: 0, rotateY: -25, scale: 0.96 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: 25, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 1200 }}
            >
              <CaseStudyCard study={study} headingLevel="h2" />
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
    </>
  );
}
