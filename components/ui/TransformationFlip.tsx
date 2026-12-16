"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A word that physically flips from its "before" to its "after" state when it scrolls into
 * view. Screen readers get the complete transformation as plain text.
 */
export function TransformationFlip({
  from,
  to,
  className,
  delay = 250,
}: {
  from: string;
  to: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(() => setFlipped(true), delay);
          io.disconnect();
        }
      },
      { threshold: 0.8 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [delay]);

  return (
    <span ref={ref} className={cn("inline-grid align-bottom", className)}>
      <span className="sr-only">
        {from} to {to}
      </span>
      <span aria-hidden="true" className="inline-grid [perspective:800px]">
        <span
          className="relative inline-grid transition-transform duration-[900ms] ease-[var(--ease-flip)] [transform-style:preserve-3d] motion-reduce:transition-none"
          style={{ transform: flipped ? "rotateX(180deg)" : "rotateX(0deg)" }}
        >
          <span className="[grid-area:1/1] text-white/45 line-through decoration-lime/60 decoration-2 [backface-visibility:hidden] motion-reduce:hidden">
            {from}
          </span>
          <span className="[grid-area:1/1] text-lime [backface-visibility:hidden] [transform:rotateX(180deg)] motion-reduce:[transform:none]">
            {to}
          </span>
        </span>
      </span>
    </span>
  );
}
