import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { verifiedClients } from "@/data/clients";

/**
 * Shows verified client logos when supplied (data/clients.ts). Until then it renders a
 * truthful capabilities statement — no invented trust signals.
 */
const capabilities = ["Social media", "Content", "Paid ads", "Web design", "Brand strategy", "Analytics"];

export function TrustSection() {
  if (verifiedClients.length > 0) {
    return (
      <section aria-labelledby="clients-title" className="border-y border-line py-16">
        <div className="container-x">
          <h2 id="clients-title" className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-muted">
            Brands we’ve worked with
          </h2>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {verifiedClients.map((client) => (
              <li key={client.name}>
                <Image
                  src={client.logo.src}
                  alt={client.name}
                  width={client.logo.width}
                  height={client.logo.height}
                  className="h-9 w-auto opacity-80 brightness-0 invert transition-opacity hover:opacity-100"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="trust-title" className="relative border-y border-line py-16 sm:py-20">
      <div className="container-x">
        <Reveal className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <h2 id="trust-title" className="max-w-2xl font-display text-display-md font-bold text-white">
            Built for ambitious brands ready to turn{" "}
            <span className="text-lime">attention into action.</span>
          </h2>
          <ul className="flex max-w-md flex-wrap gap-2.5 lg:justify-end" aria-label="What we bring together">
            {capabilities.map((item) => (
              <li key={item} className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white/85">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
