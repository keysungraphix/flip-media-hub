import type { SocialLink } from "@/types/content";

/**
 * CLIENT TO SUPPLY: official social profile URLs.
 * The previous website did not publish any. Social icons stay hidden until real,
 * complete URLs are added here (never use "#" placeholders).
 *
 * Example: { platform: "Instagram", url: "https://www.instagram.com/your-handle/" }
 */
export const socialLinks: SocialLink[] = [];

export const activeSocialLinks = socialLinks.filter((link) => /^https:\/\/\S+$/.test(link.url));
