"use client";

import { m, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processLine, processStages } from "@/data/transformations";
import { cn } from "@/lib/utils";

const PATH = "M0 80 L100 80 C200 80 200 36 300 36 C400 36 400 80 500 80 C600 80 600 36 700 36 C800 36 800 80 900 80 L1000 80";
const NODE_Y = [80, 36, 80, 36, 80];

export function GrowthProcess() {
  const section = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const [reached, setReached] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    // Node i lights up when the energy reaches its position on the path (10%, 30%, …).
    const count = processStages.filter((_, i) => v >= (0.1 + i * 0.2) * 0.98).length;
    setReached((prev) => (prev === count ? prev : count));
  });

  const active = reduce ? processStages.length : reached;

  return (
    <section aria-labelledby="process-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="process-title" eyebrow="03 — The rhythm" title="How the Growth Flip Works" description={processLine} />

        <div ref={section} className="relative mt-16">
          {/* Desktop: luminous data path */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-[120px] lg:block">
            <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="size-full overflow-visible">
              <defs>
                <filter id="path-glow" x="-10%" y="-200%" width="120%" height="500%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
              </defs>
              <path d={PATH} fill="none" stroke="rgba(219,249,93,0.16)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="4 8" />
              <m.path d={PATH} fill="none" stroke="#DBF95D" strokeWidth="6" strokeOpacity="0.45" vectorEffect="non-scaling-stroke" filter="url(#path-glow)" style={{ pathLength: reduce ? 1 : progress }} />
              <m.path d={PATH} fill="none" stroke="#DBF95D" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: reduce ? 1 : progress }} />
            </svg>
          </div>

          {/* Mobile: vertical energy line */}
          <div aria-hidden="true" className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-lime/15 lg:hidden">
            <m.div style={{ scaleY: reduce ? 1 : progress }} className="absolute inset-0 origin-top bg-lime shadow-[0_0_12px_rgba(219,249,93,0.8)]" />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {processStages.map((stage, i) => {
              const on = i < active;
              return (
                <li key={stage.title} className="relative flex gap-6 lg:flex-col lg:gap-0 lg:text-center">
                  <div className="relative shrink-0 lg:flex lg:h-[120px] lg:justify-center">
                    <span
                      className={cn(
                        "relative z-10 grid size-11 place-items-center rounded-full border font-display text-sm font-bold transition-all duration-500 lg:absolute lg:top-[var(--node-y)] lg:-translate-y-1/2",
                        on
                          ? "border-lime bg-lime text-abyss shadow-[0_0_0_6px_rgba(219,249,93,0.12),0_0_30px_rgba(219,249,93,0.55)]"
                          : "border-lime/30 bg-abyss text-lime",
                      )}
                      style={{ "--node-y": `${NODE_Y[i]}px` } as React.CSSProperties}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className={cn("glass flex-1 rounded-2xl p-6 transition-colors duration-500 lg:mt-4", on && "border-lime/35")}>
                    <h3 className={cn("font-display text-2xl font-bold transition-colors duration-500", on ? "text-white" : "text-white/80")}>
                      {stage.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">{stage.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
