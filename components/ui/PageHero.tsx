import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared hero for inner pages: same cinematic environment as Home, lighter (no WebGL). */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
  aside,
  titleId = "page-title",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  titleId?: string;
  className?: string;
}) {
  return (
    <section aria-labelledby={titleId} className={cn("relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_85%_10%,rgba(219,249,93,0.10),transparent_60%),radial-gradient(70%_80%_at_0%_0%,rgba(0,58,64,0.95),transparent_70%)]" />
        <div className="absolute -top-1/3 right-[18%] h-[130%] w-[22rem] rotate-[20deg] bg-gradient-to-b from-lime/[0.08] to-transparent blur-3xl" />
        <div className="perspective-grid opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
      </div>
      <div className="container-x relative">
        <div className={cn("grid items-center gap-12", aside && "lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]")}>
          <div className="min-w-0 max-w-4xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 id={titleId} className="mt-6 font-display text-display-lg font-extrabold text-white">
              {title}
            </h1>
            {description && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{description}</div>}
            {children && <div className="mt-9">{children}</div>}
          </div>
          {aside && <div className="relative">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
