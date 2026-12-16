/**
 * Single source of truth for company details.
 * Contact details are verified from the existing website (theflipmediahub.com).
 * Do not hard-code these values anywhere else — import from here.
 */
export const company = {
  name: "The Flip Media Hub",
  shortName: "Flip Media Hub",
  tagline: "From Scrolls to Goals",
  statement: "We Flip Attention into Action",
  /** Plain-English summary for search engines and AI tools (JSON-LD, llms.txt). */
  summary: "The Flip Media Hub is an Australian creative and digital marketing agency offering social media marketing, content creation, paid advertising, web design and development, brand strategy, and analytics and optimisation.",
  description:
    "Creative storytelling meets performance-driven strategy to turn passive attention into measurable business growth.",
  footerDescription:
    "We flip attention into action. Australia’s performance-creative agency transforming brands from scrolls to goals.",
  country: "Australia",
  countryCode: "AU",
  locale: "en_AU",
  language: "en-AU",
  phone: {
    display: "+61 493 014 845",
    e164: "+61493014845",
  },
  email: "theflipmediahub@gmail.com",
  logo: {
    src: "/brand/flip-media-hub-logo.png",
    width: 501,
    height: 501,
    alt: "The Flip Media Hub logo",
  },
  /**
   * CLIENT TO SUPPLY: URL of the published privacy policy.
   * When set, the contact and newsletter consent text links to it.
   */
  privacyPolicyUrl: null as string | null,
} as const;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.theflipmediahub.com").replace(
  /\/$/,
  "",
);

/** Primary conversion destination used across every page. */
export const primaryCta = {
  label: "Start Your Growth Flip",
  href: "/contact#start",
} as const;
