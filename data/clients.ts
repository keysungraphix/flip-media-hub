import type { ClientLogo } from "@/types/content";

/**
 * Client logos for the home page trust section.
 *
 * CLIENT TO SUPPLY: The previous website showed generic company names that have not been
 * confirmed as real clients, so none are listed. Add logos (SVG or WebP in /public/clients)
 * with written permission and `verified: true`. Until then the trust section shows a
 * truthful capabilities statement instead of a logo strip.
 */
export const clients: ClientLogo[] = [];

export const verifiedClients = clients.filter((client) => client.verified);
