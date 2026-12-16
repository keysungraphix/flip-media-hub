"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, RefreshCw } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whatWeFlip } from "@/data/transformations";
import { cn } from "@/lib/utils";
import type { Transformation } from "@/types/content";

function TransformCard({ item, index }: { item: Transformation; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const canHover = useRef(false);

  // Touch devices: flip automatically as each card scrolls into view (once).
  useEffect(() => {
    canHover.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (canHover.current || !ref.current) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(() => setFlipped(true), 350 + index * 180);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [index]);

  const number = String(index + 1).padStart(2, "0");
  // Syne ExtraBold runs ~1em per character: size each word to fit ~84% of the card width.
  const fit = (word: string) => ({ fontSize: `clamp(1.35rem, ${Math.min(12.5, 84 / word.length).toFixed(2)}cqw, 3rem)` });

  return (
    <li
      ref={ref}
      className={cn("flip-scene relative rounded-[1.75rem] @container", flipped && "is-flipped")}
      onMouseEnter={() => canHover.current && setFlipped(true)}
      onMouseLeave={() => canHover.current && setFlipped(false)}
    >
      <h3 className="sr-only">
        {item.from} to {item.to}
      </h3>
      <p className="sr-only">{item.description}</p>
      <div aria-hidden="true" className="flip-inner h-[16rem] w-full sm:h-[22rem]">
        {/* Front — the input */}
        <div className="flip-face flip-face--front metal flex flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 sm:p-7">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold tracking-[0.18em] text-lime/90">{number}</span>
            <span className="uppercase tracking-[0.18em] text-subtle">Input</span>
          </div>
          <div>
            <p style={fit(item.from)} className="font-display font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.9)]">
              {item.from}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-muted">
              <RefreshCw className="size-4 text-lime" />
              <span className="[@media(hover:hover)]:hidden">Tap to flip</span>
              <span className="hidden [@media(hover:hover)]:inline">Hover to flip</span>
            </p>
          </div>
          <span className="pointer-events-none absolute -bottom-16 -right-16 size-44 rounded-full bg-lime/10 blur-2xl" />
        </div>

        {/* Back — the outcome */}
        <div className="flip-face flip-face--back flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[linear-gradient(150deg,#e6fb8a_0%,#dbf95d_45%,#c5e64a_100%)] p-6 text-abyss shadow-[0_30px_80px_-30px_rgba(219,249,93,0.6)] sm:p-7">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-abyss/10 px-3 py-1">
              {item.from} <ArrowRight className="size-3.5" /> {item.to}
            </span>
            <span className="uppercase tracking-[0.18em]">Output</span>
          </div>
          <div>
            <p style={fit(item.to)} className="font-display font-extrabold leading-none">
              {item.to}
            </p>
            <p className="mt-4 text-[0.98rem] font-medium leading-snug text-abyss/85">{item.description}</p>
          </div>
        </div>
      </div>
      {/* Transparent control layered over the card: keyboard focus, tap and screen-reader toggle. */}
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={`Flip ${item.from} into ${item.to}`}
        onFocus={() => setFlipped(true)}
        onBlur={() => canHover.current && setFlipped(false)}
        onClick={() => !canHover.current && setFlipped((v) => !v)}
        className="absolute inset-0 z-10 rounded-[1.75rem]"
      />
    </li>
  );
}

export function WhatWeFlip() {
  return (
    <section id="what-we-flip" aria-labelledby="what-we-flip-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="what-we-flip-title"
            eyebrow="01 — The flip"
            title="What We Flip"
            description="Transforming metrics into meaningful results"
          />
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {whatWeFlip.map((item, index) => (
            <TransformCard key={item.from} item={item} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
