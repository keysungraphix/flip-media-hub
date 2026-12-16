import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    icon: "megaphone",
    summary: "Engaging campaigns that convert followers into customers.",
    transformation: { from: "Engagement", to: "Community & Customers" },
    shortLine: "We flip engagement into community and followers into customers.",
    description:
      "Strategic campaigns across all major platforms that build genuine connections and drive conversions through authentic storytelling and data-driven targeting.",
    serviceType: "Social media marketing",
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    icon: "pen",
    summary: "Compelling content that tells your brand story.",
    transformation: { from: "Generic Posts", to: "Brand Stories" },
    shortLine: "We flip generic content into compelling brand narratives.",
    description:
      "From stunning visuals to captivating copy, we create content that resonates with your audience and reinforces your brand identity at every touchpoint.",
    serviceType: "Content creation",
  },
  {
    slug: "paid-advertising",
    title: "Paid Advertising",
    icon: "target",
    summary: "ROI-focused campaigns that deliver measurable results.",
    transformation: { from: "Ad Spend", to: "Revenue Growth" },
    shortLine: "We flip advertising budgets into measurable ROI.",
    description:
      "Performance-optimised campaigns on Facebook, Instagram, Google and LinkedIn that maximise your return on ad spend through continuous testing and optimisation.",
    serviceType: "Paid advertising management",
  },
  {
    slug: "web-design-development",
    title: "Web Design & Development",
    icon: "monitor",
    summary: "Modern, responsive websites that convert visitors.",
    transformation: { from: "Visitors", to: "Conversions" },
    shortLine: "We flip website traffic into qualified leads and sales.",
    description:
      "Modern, responsive websites built for performance and conversion. Every design element is strategically placed to guide visitors toward taking action.",
    serviceType: "Web design and development",
  },
  {
    slug: "brand-strategy",
    title: "Brand Strategy",
    icon: "compass",
    summary: "Building powerful brand identities that resonate.",
    transformation: { from: "Business", to: "Movement" },
    shortLine: "We flip brands into movements that people rally behind.",
    description:
      "Comprehensive brand development from positioning and messaging to visual identity, creating a cohesive brand experience that stands out in crowded markets.",
    serviceType: "Brand strategy",
  },
  {
    slug: "analytics-optimisation",
    title: "Analytics & Optimisation",
    icon: "chart",
    summary: "Data-driven insights for continuous improvement.",
    transformation: { from: "Data", to: "Insights & Action" },
    shortLine: "We flip raw data into actionable growth strategies.",
    description:
      "Deep-dive analytics and continuous optimisation ensure every campaign performs at its peak. We measure what matters and adjust in real time.",
    serviceType: "Marketing analytics and conversion optimisation",
  },
];

export const serviceTitles = services.map((s) => s.title) as [string, ...string[]];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
