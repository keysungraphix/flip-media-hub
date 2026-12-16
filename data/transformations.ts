import type { ProcessStage, Transformation, Value } from "@/types/content";

/** Home page — "What We Flip" cards. */
export const whatWeFlip: Transformation[] = [
  {
    from: "Scrolls",
    to: "Sales",
    description: "We transform passive scrolling into active purchasing decisions.",
  },
  {
    from: "Views",
    to: "Value",
    description: "Every view becomes a meaningful interaction that drives real business value.",
  },
  {
    from: "Clicks",
    to: "Conversions",
    description: "Strategic campaigns that turn casual clicks into committed customers.",
  },
  {
    from: "Brands",
    to: "Movements",
    description: "Building communities that rally around your brand mission.",
  },
];

/** Short pairs used by the hero ticker and decorative flip moments. */
export const flipPairs: Array<[string, string]> = [
  ["Scrolls", "Sales"],
  ["Views", "Value"],
  ["Clicks", "Conversions"],
  ["Brands", "Movements"],
  ["Ad Spend", "Revenue Growth"],
  ["Visitors", "Conversions"],
  ["Data", "Insights & Action"],
];

/** About page — "Our Story" gaps, taken from the story copy. */
export const storyGaps: Array<[string, string]> = [
  ["Views", "Value"],
  ["Followers", "Fans"],
  ["Clicks", "Conversions"],
];

/** Home page — "How the Growth Flip Works". */
export const processStages: ProcessStage[] = [
  { title: "Discover", description: "Understand your audience, market and current performance." },
  { title: "Define", description: "Set clear goals and the strategy to reach them." },
  { title: "Create", description: "Craft content and campaigns around your brand story." },
  { title: "Launch", description: "Go live on the right channels with tracking in place." },
  { title: "Learn", description: "Measure what matters, optimise and scale what works." },
];

export const processLine =
  "A transparent rhythm keeps strategy, creative and performance moving together.";

/** About page — "What Drives Us". */
export const values: Value[] = [
  { title: "Innovation First", description: "Always pushing boundaries", icon: "lightbulb" },
  { title: "Results Driven", description: "Metrics that matter", icon: "trending" },
  { title: "Client Obsessed", description: "Your success is ours", icon: "heart" },
  { title: "Transparency", description: "Honest, open communication", icon: "eye" },
];
