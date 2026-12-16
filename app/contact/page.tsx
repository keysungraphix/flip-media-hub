import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/data/company";
import { seo } from "@/data/seo";
import { breadcrumbSchema, buildMetadata, contactPageSchema, graph } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(seo.contact);

export default function ContactPage() {
  const details = [
    { icon: Phone, label: "Call us", value: company.phone.display, href: `tel:${company.phone.e164}` },
    {
      icon: Mail,
      label: "Email us",
      // Allow a clean line break after the "@" on narrow columns.
      value: (
        <>
          {company.email.split("@")[0]}@<wbr />
          {company.email.split("@")[1]}
        </>
      ),
      href: `mailto:${company.email}`,
    },
    { icon: MapPin, label: "Based in", value: company.country },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          contactPageSchema(seo.contact.description),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        )}
      />
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Ready to Flip the Game <span className="text-lime">for Your Brand?</span>
          </>
        }
        description={<p>Let’s transform your digital presence from scrolls to goals.</p>}
        className="pb-8 sm:pb-12"
      />

      <section aria-label="Contact details and enquiry form" className="relative pb-24 sm:pb-32">
        <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-4 lg:col-span-4">
            {details.map(({ icon: IconComponent, label, value, href }, i) => {
              const content = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-lime/40 bg-lime/[0.07] text-lime transition-colors duration-300 group-hover:bg-lime group-hover:text-abyss">
                    <IconComponent aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-subtle">{label}</span>
                    <span className="block font-display text-lg font-bold text-white [overflow-wrap:anywhere] sm:text-xl lg:text-lg xl:text-xl">{value}</span>
                  </span>
                  {href && <ArrowUpRight aria-hidden="true" className="ml-auto size-5 shrink-0 text-lime opacity-60 transition-opacity group-hover:opacity-100" />}
                </>
              );
              return (
                <Reveal key={label} delay={i * 80}>
                  {href ? (
                    <a href={href} className="group glass flex items-center gap-4 rounded-[1.5rem] p-5 transition-colors hover:border-lime/50 sm:p-6">
                      {content}
                    </a>
                  ) : (
                    <div className="group glass flex items-center gap-4 rounded-[1.5rem] p-5 sm:p-6">{content}</div>
                  )}
                </Reveal>
              );
            })}
            <Reveal delay={260} className="metal rounded-[1.5rem] p-6 sm:p-7">
              <p className="font-display text-xl font-bold text-white">Prefer to talk it through?</p>
              <p className="mt-2 leading-relaxed text-muted">
                Call or email us directly — tell us where your brand is today and where you want it to go.
              </p>
            </Reveal>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <div id="start" className="glass scroll-mt-28 rounded-[2rem] p-6 sm:p-10">
              <h2 className="font-display text-display-md font-bold text-white">Start Your Growth Flip</h2>
              <p className="mb-8 mt-3 text-muted">Tell us about your brand and what you’d like to achieve.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
