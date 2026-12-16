"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FlipEngine } from "@/components/3d/FlipEngine";
import { FlipEnginePoster } from "@/components/3d/FlipEnginePoster";
import { ButtonLink } from "@/components/ui/Button";
import { company, primaryCta } from "@/data/company";

export function HomeHero() {
  const wrapper = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: wrapper, offset: ["start start", "end end"] });

  // HUD: the "Scroll → Sale" label flips at the same moment as the 3D card.
  const hudRotate = useTransform(scrollYProgress, [0.36, 0.56], [0, 180]);
  const hudFill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const copyY = useTransform(scrollYProgress, [0.82, 1], [0, -28]);

  return (
    <section
      ref={wrapper}
      aria-labelledby="hero-title"
      className="relative lg:h-[175svh]"
    >
      <div className="relative overflow-hidden lg:sticky lg:top-0 lg:h-svh lg:min-h-[44rem]">
        {/* Atmosphere: volumetric light, perspective grid */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_75%_40%,rgba(219,249,93,0.10),transparent_60%),radial-gradient(60%_70%_at_10%_0%,rgba(0,58,64,0.9),transparent_70%)]" />
          <div className="absolute -top-1/3 right-[10%] h-[120%] w-[30rem] rotate-[18deg] bg-gradient-to-b from-lime/[0.09] via-lime/[0.02] to-transparent blur-3xl" />
          <div className="perspective-grid opacity-70" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        </div>

        <FlipEngine progress={scrollYProgress} />

        <div className="container-x relative z-10 flex flex-col pb-14 pt-28 sm:pt-32 lg:h-full lg:justify-center lg:pb-24 lg:pt-24">
          <m.div style={{ y: copyY }} className="max-w-[40rem] lg:max-w-[46%]">
            <p className="eyebrow flex-wrap gap-y-1">
              Creative &amp; performance marketing <span className="whitespace-nowrap">· {company.country}</span>
            </p>
            {/* Explicit breaks keep the headline four lines tall before and after Syne loads (no layout shift). */}
            <h1
              id="hero-title"
              className="mt-6 font-display text-[clamp(2.3rem,13.4vw_-_0.45rem,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white lg:text-[clamp(3rem,6vw_-_0.5rem,5.25rem)]"
            >
              We Flip <br />
              <span className="relative inline-block text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.85)]">
                Attention
              </span> <br />
              into <br /> <span className="text-lime-gradient is-animated">Action</span>
            </h1>

            <p className="mt-6 flex items-center gap-4 font-display text-xl font-bold text-lime sm:text-2xl">
              <span aria-hidden="true" className="h-px w-10 bg-lime/70" />
              {company.tagline}
            </p>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{company.description}</p>

            <div className="mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              <ButtonLink href={primaryCta.href} size="lg" track="cta_click" trackLabel="hero-primary">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href="/portfolio" size="lg" variant="secondary" icon={false} track="cta_click" trackLabel="hero-secondary">
                View Our Work
              </ButtonLink>
            </div>
          </m.div>

          {/* Mobile / tablet: the CSS Flip Engine sits below the copy */}
          <div className="mx-auto mt-14 w-full max-w-[22rem] sm:max-w-[26rem] lg:hidden">
            <FlipEnginePoster />
            <p className="mt-2 text-center text-sm text-subtle">Tap the card to flip it</p>
          </div>
        </div>

        {/* Desktop HUD + scroll cue */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 hidden lg:block">
          <div className="container-x flex items-end justify-between">
            <a
              href="#what-we-flip"
              className="pointer-events-auto group inline-flex items-center gap-3 text-sm font-medium text-muted transition-colors hover:text-lime"
            >
              <span className="relative block h-11 w-6 rounded-full border border-white/30">
                <span className="absolute left-1/2 top-2 h-2 w-0.5 -translate-x-1/2 rounded-full bg-lime motion-safe:animate-bounce" />
              </span>
              Scroll to explore
            </a>

            <div className="glass flex items-center gap-4 rounded-2xl px-5 py-3.5" aria-hidden="true">
              <div className="h-10 w-1 overflow-hidden rounded-full bg-white/10">
                <m.div style={{ scaleY: hudFill }} className="h-full w-full origin-top rounded-full bg-lime" />
              </div>
              <div className="[perspective:600px]">
                <m.div style={{ rotateX: hudRotate }} className="relative h-10 w-44 [transform-style:preserve-3d]">
                  <div className="absolute inset-0 flex flex-col justify-center [backface-visibility:hidden]">
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/60">Input · Attention</span>
                    <span className="font-display text-lg font-bold text-white">Scroll</span>
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-center [backface-visibility:hidden] [transform:rotateX(180deg)]">
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-lime">Output · Action</span>
                    <span className="font-display text-lg font-bold text-lime">Sale</span>
                  </div>
                </m.div>
              </div>
            </div>
          </div>
        </div>

        <p className="sr-only">
          Decorative animation: a social media post enters The Flip Engine, flips over and becomes a completed sale —
          attention turning into action.
        </p>
      </div>
    </section>
  );
}
