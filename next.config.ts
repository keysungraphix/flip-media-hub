import type { NextConfig } from "next";

/**
 * Two deployment modes:
 *  - Server mode (default): full Next.js runtime with secure API routes for the
 *    contact and newsletter forms (Vercel, Netlify, Node hosting, Hostinger Node apps…).
 *  - Static mode (STATIC_EXPORT=true): plain HTML export in `out/` for static hosts.
 *    API route files (`*.api.ts`) are excluded and forms post to the external
 *    endpoints configured in NEXT_PUBLIC_CONTACT_FORM_ENDPOINT / NEXT_PUBLIC_NEWSLETTER_ENDPOINT.
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];
// Next.js lets CDNs keep pages for a year, but each deploy deletes the scripts older pages load.
const pageCache = [{ key: "Cache-Control", value: "public, max-age=0, s-maxage=60, must-revalidate" }];
const llmsTxtLink = { key: "Link", value: '</llms.txt>; rel="describedby"; type="text/plain"' };

const nextConfig: NextConfig = {
  // Cache Components / Partial Prefetching are not supported by static export, and every
  // route on this site is fully static, so both modes use the classic rendering model.
  cacheComponents: false,
  output: isStaticExport ? "export" : undefined,
  trailingSlash: isStaticExport,
  // Route handlers live in `route.api.ts` files so the static build can drop them.
  pageExtensions: isStaticExport ? ["tsx", "ts"] : ["tsx", "ts", "api.ts"],
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: isStaticExport,
    formats: ["image/avif", "image/webp"],
  },
  env: {
    NEXT_PUBLIC_STATIC_EXPORT: isStaticExport ? "true" : "false",
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
    optimizePackageImports: ["lucide-react", "framer-motion", "@react-three/drei"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isStaticExport
    ? {}
    : {
        async headers() {
          return [{ source: "/:path*", headers: [...securityHeaders, llmsTxtLink] }, { source: "/((?!_next/|api/)[^.]*)", headers: pageCache }, { source: "/:file(robots\\.txt|llms\\.txt)", headers: pageCache }];
        },
      // One public address: send theflipmediahub.com to www.theflipmediahub.com.
      redirects: async () => [{ source: "/:path*", has: [{ type: "host" as const, value: "theflipmediahub.com" }], destination: "https://www.theflipmediahub.com/:path*", permanent: true }],
      }),
};

export default nextConfig;
