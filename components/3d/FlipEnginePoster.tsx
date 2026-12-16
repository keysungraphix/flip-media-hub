"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * CSS-only Flip Engine. Renders instantly (no layout shift, no WebGL), acts as the
 * placeholder while the 3D scene loads and as the full fallback on mobile, low-power
 * devices, reduced motion and browsers without WebGL. Tap/click flips the card.
 */
export function FlipEnginePoster({ className, interactive = true }: { className?: string; interactive?: boolean }) {
  const [flipped, setFlipped] = useState(false);

  // Flip once shortly after load so the transformation is always demonstrated.
  useEffect(() => {
    const id = window.setTimeout(() => setFlipped(true), 1600);
    return () => window.clearTimeout(id);
  }, []);

  const layers = [0, 1, 2, 3];

  const card = (
    <div className={cn("flip-scene absolute left-[4%] top-[6%] w-[46%]", flipped && "is-flipped")} style={{ transform: "translateZ(150px)" }}>
      <div className="flip-inner aspect-[16/21] w-full">
        {/* Front: the scroll */}
        <div className="flip-face flip-face--front flex flex-col overflow-hidden rounded-[1.1rem] border border-white/15 bg-gradient-to-br from-[#0d4248] to-abyss p-[7%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-2">
            <span className="size-5 rounded-full bg-white/85" />
            <span className="h-1.5 w-1/2 rounded-full bg-white/45" />
          </div>
          <div className="relative mt-[8%] flex-1 overflow-hidden rounded-xl bg-gradient-to-br from-[#14565d] to-[#06303a]">
            <span className="absolute -right-4 top-3 size-20 rounded-full bg-lime/20" />
            <span className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(160deg,transparent_45%,rgba(255,255,255,0.07)_46%)]" />
          </div>
          <div className="mt-[7%] space-y-1.5">
            <span className="block h-1.5 w-4/5 rounded-full bg-white/35" />
            <span className="block h-1.5 w-3/5 rounded-full bg-white/20" />
          </div>
          <p className="mt-[8%] text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-lime/85">Input · Attention</p>
          <p className="font-display text-xl font-bold text-white sm:text-2xl">Scroll</p>
        </div>
        {/* Back: the sale */}
        <div className="flip-face flip-face--back flex flex-col overflow-hidden rounded-[1.1rem] border-2 border-lime/70 bg-gradient-to-br from-[#08363b] to-abyss p-[7%] shadow-[0_30px_70px_-20px_rgba(219,249,93,0.35)]">
          <div className="flex items-center justify-between">
            <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-lime">Output · Action</p>
            <span className="rounded-full bg-lime px-2 py-0.5 text-[0.55rem] font-bold text-abyss">Converted</span>
          </div>
          <svg viewBox="0 0 100 60" className="mt-[10%] w-full flex-1" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="poster-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#DBF95D" stopOpacity="0.45" />
                <stop offset="1" stopColor="#DBF95D" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 55 L10 52 L20 53 L30 46 L40 42 L50 43 L60 34 L70 26 L80 27 L90 15 L100 5 L100 60 L0 60 Z" fill="url(#poster-area)" />
            <path d="M0 55 L10 52 L20 53 L30 46 L40 42 L50 43 L60 34 L70 26 L80 27 L90 15 L100 5" fill="none" stroke="#DBF95D" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="mt-[8%] flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-full bg-lime text-[0.7rem] font-black text-abyss">✓</span>
            <p className="font-display text-xl font-bold text-white sm:text-2xl">Sale</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={cn("relative aspect-[5/6] w-full select-none", className)} style={{ perspective: "1400px" }}>
      <div
        className="absolute inset-0 motion-safe:animate-float"
        style={{ transformStyle: "preserve-3d", transform: "rotateY(-24deg) rotateX(9deg) rotateZ(1deg)" }}
      >
        {layers.map((k) => (
          <div
            key={k}
            aria-hidden="true"
            className="metal absolute inset-x-[16%] inset-y-[10%] rounded-[1.4rem]"
            style={{
              transform: `translate3d(${(k - 1.5) * 16}px, ${-(k - 1.5) * 12}px, ${(k - 1.5) * 46}px)`,
              borderColor: "rgba(219,249,93,0.22)",
              opacity: 0.72 + k * 0.08,
            }}
          >
            <div className="absolute inset-[8%] flex flex-col">
              <span className="h-1.5 w-1/3 rounded-full bg-lime/60" />
              <span className="mt-3 h-px w-full bg-white/10" />
              <div className="mt-auto flex h-1/2 items-end gap-[6%]">
                {[0.35, 0.5, 0.45, 0.65, 0.8, 0.95].map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t-md"
                    style={{
                      height: `${(h * (0.55 + k * 0.15)) * 100}%`,
                      background: i === 5 ? "#DBF95D" : "rgba(219,249,93,0.28)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
        <div aria-hidden="true" className="absolute inset-0 [transform-style:preserve-3d]">
          {card}
        </div>
      </div>

      {interactive && (
        <button
          type="button"
          onClick={() => setFlipped((v) => !v)}
          aria-pressed={flipped}
          aria-label="Flip the card: scroll becomes sale"
          className="absolute inset-0 z-10 cursor-pointer rounded-3xl"
        />
      )}

      {/* Glowing data path */}
      <svg aria-hidden="true" viewBox="0 0 400 480" className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="poster-path" x1="0" x2="1">
            <stop offset="0" stopColor="#DBF95D" stopOpacity="0" />
            <stop offset="0.5" stopColor="#DBF95D" stopOpacity="0.9" />
            <stop offset="1" stopColor="#DBF95D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M-20 120 C 90 150, 160 220, 210 250 S 330 330, 430 380" fill="none" stroke="rgba(219,249,93,0.18)" strokeWidth="1.5" />
        <path
          d="M-20 120 C 90 150, 160 220, 210 250 S 330 330, 430 380"
          fill="none"
          stroke="url(#poster-path)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="70 520"
          className="motion-safe:animate-[dash_4.5s_linear_infinite]"
        />
      </svg>
    </div>
  );
}
