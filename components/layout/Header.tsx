"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { company, primaryCta } from "@/data/company";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Glass state after scrolling — only re-renders when the threshold is crossed.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when navigating to another route (adjusting state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock scroll, trap focus and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = [menuButtonRef.current!, ...focusables()];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-[background-color,border-color,backdrop-filter] duration-500",
          solid
            ? "border-b border-line bg-abyss/75 backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-3 sm:gap-6 lg:h-20">
          <Logo priority />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-md">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative block rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors",
                        active ? "text-abyss" : "text-white/80 hover:text-white",
                      )}
                    >
                      {active && (
                        <m.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full bg-lime"
                          transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        />
                      )}
                      <span className="relative">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <ButtonLink href={primaryCta.href} track="cta_click" trackLabel="nav">
                {primaryCta.label}
              </ButtonLink>
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white backdrop-blur-md transition-colors hover:border-lime/60 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-abyss/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container-x flex min-h-full flex-col pb-10 pt-6">
              <nav aria-label="Mobile">
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {mainNav.map((item, i) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <m.li
                        key={item.href}
                        initial={{ opacity: 0, rotateX: -50, y: 12 }}
                        animate={{ opacity: 1, rotateX: 0, y: 0 }}
                        transition={{ delay: 0.04 * i + 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: "50% 0%", transformPerspective: 600 }}
                      >
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center justify-between py-4 font-display text-3xl font-bold",
                            active ? "text-lime" : "text-white",
                          )}
                        >
                          {item.label}
                          {active && <span className="size-2.5 rounded-full bg-lime" aria-hidden="true" />}
                        </Link>
                      </m.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-8">
                <ButtonLink href={primaryCta.href} size="md" className="w-full" track="cta_click" trackLabel="mobile-menu">
                  {primaryCta.label}
                </ButtonLink>
              </div>

              <div className="mt-auto space-y-3 pt-10 text-muted">
                <a href={`tel:${company.phone.e164}`} className="flex items-center gap-3 py-1.5 hover:text-lime">
                  <Phone className="size-4 text-lime" aria-hidden="true" />
                  {company.phone.display}
                </a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 py-1.5 break-all hover:text-lime">
                  <Mail className="size-4 shrink-0 text-lime" aria-hidden="true" />
                  {company.email}
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
