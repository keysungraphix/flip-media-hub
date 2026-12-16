import type { TeamMember } from "@/types/content";

/**
 * Team members.
 *
 * CLIENT TO SUPPLY: The previous website listed four team members whose identities,
 * roles and photographs have not been confirmed. They are deliberately NOT included.
 * Add real people here with `verified: true` and the About page team section appears
 * automatically. While this list is empty (or unverified), the section is not rendered.
 *
 * Example:
 * { name: "Full Name", role: "Creative Director", bio: "…",
 *   image: { src: "/team/full-name.webp", alt: "Full Name, Creative Director" }, verified: true }
 */
export const team: TeamMember[] = [];

export const verifiedTeam = team.filter((member) => member.verified);
