import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Syne } from "next/font/google";
import "@/styles/globals.css";
import { Analytics } from "@/components/analytics/Analytics";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { StickyMobileCta } from "@/components/layout/StickyMobileCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { company, siteUrl } from "@/data/company";
import { seo } from "@/data/seo";
import { buildMetadata, graph, organizationSchema, websiteSchema } from "@/lib/seo";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const home = buildMetadata({ ...seo.home, absoluteTitle: true });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...home,
  title: { default: seo.home.title, template: `%s | ${company.name}` },
  applicationName: company.name,
  authors: [{ name: company.name, url: siteUrl }],
  creator: company.name,
  publisher: company.name,
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true },
  category: "Marketing",
};

export const viewport: Viewport = {
  themeColor: "#00272B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${syne.variable} ${spaceGrotesk.variable}`}>
      <body className="relative">
        <a
          href="#main"
          className="fixed left-4 top-3 z-[100] -translate-y-24 rounded-full bg-lime px-5 py-3 font-semibold text-abyss transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
        {/* Film grain: one fixed inline SVG for the whole site (not an LCP image candidate). */}
        <svg aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] size-full opacity-[0.045]">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1} className="relative outline-none">
            {children}
          </main>
          <Footer />
          <StickyMobileCta />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
