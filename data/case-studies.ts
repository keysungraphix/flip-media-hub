import type { CaseCategory, CaseStudy } from "@/types/content";

/**
 * Case studies.
 *
 * ⚠ CONTENT STATUS: every entry below is `verification: "provisional"`.
 * The titles, challenges, approach and figures are carried over from the previous
 * website. The client has not yet confirmed the supporting evidence or permission to
 * publish them. Change an entry to `"verified"` only once confirmed.
 *
 * Client names are intentionally omitted (not verified). Only add `client`,
 * `testimonial`, `heroImage` or `gallery` with real, approved material.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "low-reach-to-high-revenue-brand-flip",
    category: "Social",
    title: "From Low Reach to High Revenue — A Complete Brand Flip",
    industry: "E-commerce",
    challenge:
      "A growing e-commerce brand struggled with low social media engagement and minimal sales conversions despite having a strong product line.",
    strategy:
      "We developed a comprehensive social media strategy combining user-generated content, strategic influencer partnerships, and targeted paid campaigns to build community and drive sales.",
    resultsSummary:
      "Within six months, the brand saw a 200% increase in social reach, tripled their lead generation, and achieved 150% revenue growth through social channels.",
    timeframe: "6 months",
    results: [
      { value: "+200%", label: "Reach" },
      { value: "3x", label: "Leads" },
      { value: "+150%", label: "Revenue" },
    ],
    relatedServices: ["social-media-marketing", "content-creation", "paid-advertising"],
    verification: "provisional",
    featured: true,
  },
  {
    slug: "website-redesign-tripled-conversions",
    category: "Web",
    title: "Website Redesign That Tripled Conversion Rates",
    industry: "B2B SaaS",
    challenge:
      "A B2B SaaS company had an outdated website with poor user experience, resulting in high bounce rates and low demo requests.",
    strategy:
      "We rebuilt their entire digital presence with a modern, conversion-focused design, optimised user journeys, and strategic CTAs throughout the site.",
    resultsSummary:
      "The new website delivered a 180% increase in organic traffic, tripled conversion rates for demo requests, and reduced bounce rates by 45%.",
    results: [
      { value: "+180%", label: "Traffic" },
      { value: "3x", label: "Conversions" },
      { value: "-45%", label: "Bounce Rate" },
    ],
    relatedServices: ["web-design-development", "analytics-optimisation"],
    verification: "provisional",
    featured: true,
  },
  {
    slug: "rebrand-startup-to-industry-leader",
    category: "Branding",
    title: "Rebranding Success: From Startup to Industry Leader",
    industry: "Technology",
    challenge:
      "A tech startup needed to position itself as an industry leader but lacked a cohesive brand identity that resonated with enterprise clients.",
    strategy:
      "We created a complete brand overhaul including new visual identity, messaging framework, and go-to-market strategy targeting enterprise decision-makers.",
    resultsSummary:
      "Brand recognition increased 300%, engagement metrics rose 85%, and they doubled their market share within the enterprise segment.",
    results: [
      { value: "+300%", label: "Recognition" },
      { value: "+85%", label: "Engagement" },
      { value: "2x", label: "Market Share" },
    ],
    relatedServices: ["brand-strategy", "content-creation"],
    verification: "provisional",
    featured: true,
  },
  {
    slug: "paid-ads-campaign-500-roi",
    category: "Ads",
    title: "Paid Ads Campaign With 500% ROI",
    industry: "Fitness",
    challenge:
      "A fitness brand was spending heavily on ads but seeing poor returns due to ineffective targeting and creative that didn’t resonate.",
    strategy:
      "We restructured their entire ad strategy with audience segmentation, compelling creative variations, and data-driven optimisation.",
    resultsSummary:
      "Achieved 500% ROI on ad spend, reduced cost per acquisition by 60%, and generated 250% more qualified leads.",
    results: [
      { value: "500%", label: "ROI" },
      { value: "-60%", label: "CPA" },
      { value: "+250%", label: "Leads" },
    ],
    relatedServices: ["paid-advertising", "analytics-optimisation"],
    verification: "provisional",
    featured: true,
  },
];

export const caseCategories: Array<"All" | CaseCategory> = ["All", "Social", "Web", "Branding", "Ads"];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function getNextCaseStudy(slug: string) {
  const index = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(index + 1) % caseStudies.length];
}

export const featuredCaseStudies = caseStudies.filter((c) => c.featured);
