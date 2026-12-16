import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { primaryCta } from "@/data/company";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="relative grid min-h-[80svh] place-items-center overflow-hidden pb-20 pt-32">
      <div aria-hidden="true" className="perspective-grid opacity-60" />
      <div className="container-x relative text-center">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 id="nf-title" className="mt-6 font-display text-display-lg font-extrabold text-white">
          This page didn’t <span className="text-lime">flip</span>.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-muted">
          The page you’re looking for has moved or no longer exists. Let’s get you back on track.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 xs:flex-row">
          <ButtonLink href="/" variant="secondary" icon={false}>
            Back to Home
          </ButtonLink>
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
