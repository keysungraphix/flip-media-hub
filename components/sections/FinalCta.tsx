import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { primaryCta } from "@/data/company";

/** Shared closing CTA used on every page except Contact. */
export function FinalCta({
  title = "Ready to Flip Your Growth?",
  description = "Let’s transform your digital presence from scrolls to goals.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section aria-labelledby="final-cta-title" className="relative py-24 sm:py-32" data-primary-cta>
      <div className="container-x">
        <Reveal variant="flip">
          <div className="metal relative isolate overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12 sm:py-24">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute left-1/2 top-0 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-lime/15 blur-3xl" />
              <div className="perspective-grid opacity-60" />
            </div>
            <p className="eyebrow justify-center">From scrolls to goals</p>
            <h2 id="final-cta-title" className="mx-auto mt-6 max-w-3xl font-display text-display-lg font-extrabold text-white">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted sm:text-xl">{description}</p>
            <div className="mt-10 flex justify-center">
              <ButtonLink href={primaryCta.href} size="lg" track="cta_click" trackLabel="final-cta">
                {primaryCta.label}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
