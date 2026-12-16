/**
 * Shared content types. All business content lives in /data and is typed here so it
 * can be corrected (or moved to a CMS later) without touching page components.
 */

export type IconKey =
  | "megaphone"
  | "pen"
  | "target"
  | "monitor"
  | "compass"
  | "chart"
  | "lightbulb"
  | "trending"
  | "heart"
  | "eye"
  | "search"
  | "rocket"
  | "layers";

export interface NavItem {
  label: string;
  href: string;
}

export interface Transformation {
  from: string;
  to: string;
  description: string;
}

export interface Service {
  slug: string;
  title: string;
  icon: IconKey;
  /** One-line summary used on the home page preview cards. */
  summary: string;
  transformation: { from: string; to: string };
  shortLine: string;
  description: string;
  /** Plain-text service type for Service JSON-LD. */
  serviceType: string;
}

export type CaseCategory = "Social" | "Web" | "Branding" | "Ads";

/**
 * `provisional`: published on the previous website but evidence and permission to publish
 *   have not yet been confirmed by the client.
 * `verified`: the client has confirmed the figures and given permission to publish.
 */
export type VerificationStatus = "provisional" | "verified";

export interface CaseMetric {
  value: string;
  label: string;
}

export interface CaseImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CaseStudy {
  slug: string;
  category: CaseCategory;
  title: string;
  /** Short card description. */
  challenge: string;
  results: CaseMetric[];
  verification: VerificationStatus;
  featured?: boolean;
  /** Optional fields — rendered only when populated. Never fill these with invented content. */
  client?: string;
  industry?: string;
  timeframe?: string;
  heroImage?: CaseImage;
  objective?: string;
  strategy?: string;
  execution?: string;
  deliverables?: string[];
  resultsSummary?: string;
  testimonial?: { quote: string; author: string; role?: string };
  gallery?: CaseImage[];
  /** Service slugs from data/services.ts */
  relatedServices?: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  image?: { src: string; alt: string };
  /** Only members with `verified: true` are rendered. */
  verified: boolean;
}

export interface ClientLogo {
  name: string;
  logo: { src: string; width: number; height: number };
  url?: string;
  /** Only logos with written permission to display should be marked `verified: true`. */
  verified: boolean;
}

export interface SocialLink {
  platform: "Instagram" | "Facebook" | "LinkedIn" | "TikTok" | "YouTube" | "X";
  url: string;
}

export interface ProcessStage {
  title: string;
  description: string;
}

export interface Value {
  title: string;
  description: string;
  icon: IconKey;
}
