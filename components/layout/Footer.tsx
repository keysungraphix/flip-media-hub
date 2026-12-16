import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { company } from "@/data/company";
import { mainNav } from "@/data/navigation";
import { activeSocialLinks } from "@/data/social";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-abyss pb-28 pt-20 lg:pb-10">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] max-w-[140vw] -translate-x-1/2 rounded-full bg-lime/[0.07] blur-3xl" />

      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm leading-relaxed text-muted">{company.footerDescription}</p>
            {activeSocialLinks.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
                {activeSocialLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 px-4 text-sm text-white/85 transition-colors hover:border-lime hover:text-lime"
                    >
                      {link.platform}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-lime">Quick links</h2>
            <ul className="mt-5 space-y-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block py-1.5 text-white/85 transition-colors hover:text-lime">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-lime">Contact</h2>
            <ul className="mt-5 space-y-3 text-white/85">
              <li>
                <a href={`tel:${company.phone.e164}`} className="inline-flex items-center gap-2.5 py-1 transition-colors hover:text-lime">
                  <Phone className="size-4 shrink-0 text-lime" aria-hidden="true" />
                  {company.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2.5 py-1 break-all transition-colors hover:text-lime">
                  <Mail className="size-4 shrink-0 text-lime" aria-hidden="true" />
                  {company.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 py-1">
                <MapPin className="size-4 shrink-0 text-lime" aria-hidden="true" />
                {company.country}
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-bold text-white">Join The Flip</h2>
            <p className="mb-5 mt-2 text-muted">Subscribe to get the latest insights on digital growth.</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {company.name}. All rights reserved.
          </p>
          <p className="font-display font-semibold uppercase tracking-[0.2em] text-lime/90">{company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
