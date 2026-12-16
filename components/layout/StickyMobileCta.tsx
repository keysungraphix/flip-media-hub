"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { primaryCta } from "@/data/company";
import { cn } from "@/lib/utils";

/**
 * Thumb-friendly CTA that appears on small screens once the visitor scrolls past the hero.
 * Hidden on the contact page and whenever another primary CTA ([data-primary-cta]) or the
 * footer is on screen, so two competing CTAs never share a viewport.
 */
export function StickyMobileCta() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [suppressed, setSuppressed] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setSuppressed(visible.size > 0);
    });
    const targets = document.querySelectorAll("[data-primary-cta], footer");
    targets.forEach((t) => io.observe(t));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  if (pathname.startsWith("/contact")) return null;
  const show = pastHero && !suppressed;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 transition-[transform,opacity] duration-500 ease-[var(--ease-flip)] lg:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
      aria-hidden={!show}
    >
      <div className="mx-auto max-w-md rounded-full bg-abyss/80 p-1.5 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <ButtonLink href={primaryCta.href} className="w-full" tabIndex={show ? 0 : -1} track="cta_click" trackLabel="sticky-mobile">
          {primaryCta.label}
        </ButtonLink>
      </div>
    </div>
  );
}
