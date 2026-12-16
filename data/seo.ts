/**
 * Route-level SEO copy. Titles are kept under ~60 characters and descriptions under
 * ~160 characters where possible.
 */
export const seo = {
  home: {
    title: "The Flip Media Hub | Creative & Performance Marketing Australia",
    description:
      "The Flip Media Hub combines creative storytelling, social media marketing, paid advertising, branding and web design to turn attention into measurable growth.",
    path: "/",
  },
  about: {
    title: "About Us | We’re Growth Flippers",
    description:
      "We’re not just marketers. We’re growth flippers. Learn how The Flip Media Hub helps Australian brands stop scrolling for results and start achieving them.",
    path: "/about",
  },
  services: {
    title: "Services | Social, Content, Ads, Web, Brand & Analytics",
    description:
      "Social media marketing, content creation, paid advertising, web design, brand strategy and analytics — services designed to flip attention into measurable growth.",
    path: "/services",
  },
  portfolio: {
    title: "Portfolio | Growth Stories & Case Studies",
    description:
      "Real brands. Real results. Real flips. Explore case studies across social media, web design, branding and paid advertising from The Flip Media Hub.",
    path: "/portfolio",
  },
  contact: {
    title: "Contact | Start Your Growth Flip",
    description:
      "Ready to flip the game for your brand? Contact The Flip Media Hub on +61 493 014 845 or theflipmediahub@gmail.com to start your growth flip.",
    path: "/contact",
  },
} as const;

export const defaultOgImage = {
  url: "/og/og-default.png",
  width: 1200,
  height: 630,
  alt: "The Flip Media Hub — We Flip Attention into Action. From Scrolls to Goals.",
};
