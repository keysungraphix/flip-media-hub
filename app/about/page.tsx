import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/sections/FinalCta";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TransformationFlip } from "@/components/ui/TransformationFlip";
import { JsonLd } from "@/components/ui/JsonLd";
import { verifiedTeam } from "@/data/team";
import { storyGaps, values } from "@/data/transformations";
import { seo } from "@/data/seo";
import { breadcrumbSchema, buildMetadata, graph } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(seo.about);

const story = [
  "In a world saturated with content, we noticed a critical gap: brands were getting views, but not value. Followers, but not fans. Clicks, but not conversions.",
  "That’s when we decided to flip the script. The Flip Media Hub was born from a simple belief—that social media marketing shouldn’t just be about going viral. It should be about driving real, measurable growth.",
  "We combine creative storytelling with performance-driven strategies to help brands not just show up online, but stand out and sell out. Every campaign we create is designed to transform passive scrolling into active engagement, and engagement into lasting customer relationships.",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]))} />
      <PageHero
        eyebrow="About us"
        title={
          <>
            We’re Not Just Marketers. <span className="text-lime">We’re Growth Flippers.</span>
          </>
        }
        description={
          <p>
            We believe in transforming passive engagement into active results. From scrolls to goals, we flip the game for
            brands ready to grow.
          </p>
        }
      />

      {/* Our story */}
      <section aria-labelledby="story-title" className="relative py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading id="story-title" eyebrow="Our story" title="Our Story" />
              <Reveal className="metal mt-10 rounded-[1.75rem] p-7 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lime/90">The gap we saw</p>
                <ul className="mt-6 space-y-5">
                  {storyGaps.map(([from, to], i) => (
                    <li key={from} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-5 font-display text-2xl font-bold last:border-0 last:pb-0 sm:text-3xl">
                      <TransformationFlip from={from} to={to} delay={300 + i * 250} />
                      <span aria-hidden="true" className="text-sm font-sans font-medium text-subtle">
                        0{i + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
          <div className="space-y-8 lg:col-span-7 lg:pt-24">
            {story.map((paragraph, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className={i === 0 ? "font-display text-2xl font-semibold leading-snug text-white sm:text-3xl" : "text-lg leading-relaxed text-muted sm:text-xl"}>
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section aria-labelledby="mission-title" className="relative bg-abyss py-20 sm:py-28">
        <h2 id="mission-title" className="sr-only">
          Mission and vision
        </h2>
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal variant="flip" className="glass relative overflow-hidden rounded-[1.75rem] p-8 sm:p-12">
            <span aria-hidden="true" className="absolute -right-10 -top-10 size-48 rounded-full bg-lime/10 blur-3xl" />
            <div className="flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-lime text-abyss">
                <Icon name="target" className="size-6" />
              </span>
              <h3 className="font-display text-3xl font-bold text-white">Our Mission</h3>
            </div>
            <p className="mt-8 text-xl leading-relaxed text-white/90 sm:text-2xl">
              To help brands stop scrolling for results—and start achieving them. We’re here to flip the game from attention
              to action, views to value, and scrolls to goals.
            </p>
          </Reveal>
          <Reveal variant="flip" delay={120} className="glass relative overflow-hidden rounded-[1.75rem] p-8 sm:p-12">
            <span aria-hidden="true" className="absolute -right-10 -top-10 size-48 rounded-full bg-lime/10 blur-3xl" />
            <div className="flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-2xl border border-lime/50 text-lime">
                <Icon name="rocket" className="size-6" />
              </span>
              <h3 className="font-display text-3xl font-bold text-white">Our Vision</h3>
            </div>
            <p className="mt-8 text-xl leading-relaxed text-white/90 sm:text-2xl">
              To become Australia’s most innovative performance-creative agency—known for transforming brands into
              movements and turning social presence into business success.
            </p>
          </Reveal>
        </div>
      </section>

      {/* What drives us */}
      <section aria-labelledby="values-title" className="relative py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading id="values-title" eyebrow="Our values" title="What Drives Us" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <Reveal as="li" key={value.title} delay={i * 90} variant="flip" className="metal group rounded-[1.5rem] p-7">
                <span className="grid size-12 place-items-center rounded-2xl border border-lime/40 bg-lime/[0.07] text-lime transition-colors duration-500 group-hover:bg-lime group-hover:text-abyss">
                  <Icon name={value.icon} className="size-6" />
                </span>
                <h3 className="mt-8 font-display text-2xl font-bold text-white">{value.title}</h3>
                <p className="mt-2 text-muted">{value.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Team — rendered only when verified team data exists (data/team.ts) */}
      {verifiedTeam.length > 0 && (
        <section aria-labelledby="team-title" className="relative bg-abyss py-20 sm:py-28">
          <div className="container-x">
            <SectionHeading id="team-title" eyebrow="Our team" title="The team behind your growth" />
            <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {verifiedTeam.map((member) => (
                <li key={member.name} className="glass overflow-hidden rounded-[1.5rem]">
                  {member.image && (
                    <div className="relative aspect-[4/5]">
                      <Image src={member.image.src} alt={member.image.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-white">{member.name}</h3>
                    <p className="mt-1 text-lime">{member.role}</p>
                    {member.bio && <p className="mt-3 text-sm leading-relaxed text-muted">{member.bio}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FinalCta />
    </>
  );
}
