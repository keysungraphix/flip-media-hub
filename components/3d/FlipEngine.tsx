"use client";

import dynamic from "next/dynamic";
import type { MotionValue } from "framer-motion";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { FlipEnginePoster } from "@/components/3d/FlipEnginePoster";
import { canRunHeroScene } from "@/lib/device";
import { cn } from "@/lib/utils";

// Three.js, R3F and Drei live in their own chunk, fetched only when the scene can run.
const FlipEngineScene = dynamic(() => import("@/components/3d/FlipEngineScene"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

type Mode = "poster" | "loading" | "ready";

/**
 * The single, reusable 3D environment for the site.
 * Desktop: lazy WebGL scene layered over the hero, with the CSS poster shown until the
 * first frame is rendered (cross-fade, no layout shift).
 * Mobile / reduced motion / low power / no WebGL: the CSS poster only.
 */
export function FlipEngine({ progress }: { progress: MotionValue<number> }) {
  const [mode, setMode] = useState<Mode>("poster");
  const [active, setActive] = useState(true);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canRunHeroScene()) return;
    const schedule = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = schedule(() => setMode("loading"), { timeout: 1500 });

    // Drop back to the poster if the viewport shrinks or motion preferences change.
    const queries = [window.matchMedia("(min-width: 1024px)"), window.matchMedia("(prefers-reduced-motion: reduce)")];
    const onChange = () => {
      if (!canRunHeroScene()) setMode("poster");
    };
    queries.forEach((q) => q.addEventListener("change", onChange));
    return () => {
      cancel(id);
      queries.forEach((q) => q.removeEventListener("change", onChange));
    };
  }, []);

  // Pause rendering when the hero is off-screen.
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const showScene = mode !== "poster";

  return (
    <>
      {/* WebGL layer: covers the hero so particles can drift behind the copy; never intercepts input. */}
      <div ref={container} aria-hidden="true" className="pointer-events-none absolute inset-0">
        {showScene && (
          <div className={cn("absolute inset-0 transition-opacity duration-1000", mode === "ready" ? "opacity-100" : "opacity-0")}>
            <SceneBoundary onError={() => setMode("poster")}>
              <FlipEngineScene
                progress={progress}
                active={active}
                onReady={() => setMode("ready")}
                onContextLost={() => setMode("poster")}
              />
            </SceneBoundary>
          </div>
        )}
      </div>

      {/* CSS poster: desktop placeholder (fades out once WebGL is ready) */}
      <div
        className={cn(
          "pointer-events-none absolute right-[3%] top-1/2 hidden w-[min(38vw,34rem)] -translate-y-1/2 transition-opacity duration-700 lg:block xl:right-[6%]",
          mode === "ready" && "opacity-0",
        )}
        aria-hidden="true"
      >
        <FlipEnginePoster interactive={false} />
      </div>
    </>
  );
}
