# The Flip Media Hub — website

Marketing site for **The Flip Media Hub**, an Australian performance-driven creative and digital marketing agency. *From Scrolls To Goals.*

Built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, React Three Fiber/Three.js/Drei (the "Flip Engine" hero), Framer Motion, React Hook Form + Zod and Lucide icons. Headings use Syne and body text uses Space Grotesk, both self-hosted via `next/font`.

---

## Quick start

Requires Node.js 20.9 or later.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Open http://localhost:3000.

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (server mode, includes the API routes) |
| `npm run build:static` | Static export to `./out` (no API routes) |
| `npm start` | Serve the server-mode production build |
| `npm run lint` | ESLint (Next.js + React Compiler rules) |
| `npm run typecheck` | TypeScript, no emit |
| `npm run check` | typecheck + lint + build |

---

## Project structure

```
app/                     Routes (/, /about, /services, /portfolio, /portfolio/[slug], /contact),
                         sitemap, robots, manifest, icons, 404
app/api/*/route.api.ts   Contact + newsletter handlers (server mode only — see "Deployment")
components/3d/           Flip Engine: WebGL scene, CSS poster fallback, canvas textures
components/layout/       Header, footer, logo, newsletter, sticky mobile CTA
components/sections/     Page sections (home, portfolio, contact, final CTA)
components/ui/           Buttons, reveal, flip cards, headings, breadcrumbs, badges
components/analytics/    Conditional analytics loader + click tracking
data/                    ALL site content (edit here, not in components)
lib/                     SEO/JSON-LD, analytics, validation, rate limit, delivery, device checks
styles/globals.css       Brand tokens, utilities, keyframes
types/content.ts         Content types
public/brand/            Original logo (unchanged)
public/og/               Default social share image (1200×630)
```

---

## Deployment

The project builds two ways. Choose the one that matches your host.

### A. Server mode (recommended): Vercel, Netlify, Node hosting

```bash
npm run build
```

```bash
npm start
```

- The contact and newsletter forms post to the built-in `/api/contact` and `/api/newsletter` routes. Secrets (`RESEND_API_KEY`, webhook URLs) stay on the server.
- On Vercel, import the repo and add the environment variables in Project → Settings → Environment Variables. No other config is needed.
- Security headers (nosniff, referrer policy, frame options, permissions policy) are set in `next.config.ts`.
- The built-in rate limiter is in-memory, so it's per instance. That's fine for a single Node server. On serverless with many instances it's best-effort. Put a WAF or edge rate limit in front if spam becomes a problem.

### B. Static export: Hostinger shared hosting, any static host or CDN

```bash
npm run build:static
```

Upload the contents of `./out` to the web root (for example `public_html`).

- API routes are excluded automatically. Handlers are named `route.api.ts`, and that extension is only enabled in server mode.
- Forms must post to an external endpoint. Set `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` and `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` **before building**, because these values are baked into the bundle.
- URLs use trailing slashes (`/about/`), so each page is a folder with `index.html` and works on Apache with no rewrite rules.
- Images are served unoptimised in this mode. Supply web-sized JPG/WebP files.
- Set the security headers in your host's control panel or `.htaccess` if required.

---

## Environment variables

See `.env.example` for the full annotated list. **Anything prefixed `NEXT_PUBLIC_` is visible in the browser, so never put a secret in it.**

| Variable | Mode | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | both | Canonical URL (no trailing slash). Drives canonicals, sitemap, OG and JSON-LD. |
| `STATIC_EXPORT` | build | `true` builds a static export (use `npm run build:static`). |
| `NEXT_PUBLIC_SHOW_CONTENT_FLAGS` | both | `true` shows "Provisional" badges on unverified case-study figures (always on in `npm run dev`). Keep `false` in production. |
| `RESEND_API_KEY` | server | Resend API key. Enables email delivery of enquiries. |
| `CONTACT_FROM_EMAIL` | server | Verified sender on your Resend domain. |
| `CONTACT_TO_EMAIL` | server | Inbox that receives enquiries (default `theflipmediahub@gmail.com`). |
| `CONTACT_WEBHOOK_URL` | server | Optional webhook (Zapier, Make, n8n, CRM) that receives each enquiry as JSON. |
| `NEWSLETTER_WEBHOOK_URL` | server | Optional webhook for newsletter sign-ups (otherwise emailed via Resend). |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | static | External form endpoint, e.g. Formspree. |
| `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` | static | External newsletter endpoint. |
| `NEXT_PUBLIC_GA4_ID` | both | GA4 measurement ID (`G-XXXXXXX`). |
| `NEXT_PUBLIC_GTM_ID` | both | Google Tag Manager container (`GTM-XXXXXX`). |
| `NEXT_PUBLIC_META_PIXEL_ID` | both | Meta Pixel ID. |
| `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` | both | LinkedIn Insight Tag partner ID. |
| `NEXT_PUBLIC_LINKEDIN_CONVERSION_ID` | both | Optional LinkedIn conversion fired on enquiry. |

---

## Forms

### Contact form (`/contact#start`)

- Fields: name, email, phone (optional), company, service, budget (optional), start time (optional), message and a consent checkbox.
- Validation runs on the client and on the server with the same Zod schema (`lib/validation.ts`).
- `/contact?service=<slug>` preselects a service. The service pages link this way.

**Spam protection:**

- hidden honeypot field (bots get a fake success and nothing is delivered);
- time trap (submissions faster than 2.5s are rejected);
- 5 requests per 10 minutes per IP;
- 16 KB body limit.

**Delivery (server mode, `lib/delivery.ts`):**

- Resend email (reply-to set to the enquirer, HTML-escaped).
- Webhook JSON POST.
- Or both. Delivery counts as successful if at least one channel accepts.

**Nothing is lost silently:**

- If no provider is configured in production, the API returns `503`.
- If the provider fails, it returns `502`.
- In both cases the form shows an error that keeps everything typed, and offers an **"Email my details instead"** link (a pre-filled `mailto:` containing the whole enquiry) plus a call link.

In development with no provider, submissions are logged to the server console and succeed.

**Static mode:** the form posts JSON to `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`. With Formspree, create a form, copy its `https://formspree.io/f/…` URL, set the variable and rebuild. Enable Formspree's own spam filtering, because the honeypot and time trap are only checked server-side in server mode.

### Newsletter ("Join The Flip", in the footer)

Uses the same delivery channels as the contact form: `NEWSLETTER_WEBHOOK_URL`, Resend to `CONTACT_TO_EMAIL`, or `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` in static mode. To push sign-ups straight into Mailchimp, Klaviyo and similar tools, point the webhook at a Zapier or Make scenario, or use the platform's own form endpoint.

### Testing the forms

1. Point `CONTACT_WEBHOOK_URL` at a request bin (for example webhook.site) and submit a test enquiry.
2. Unset all providers and run `npm run build && npm start`. Check that the error state appears and that the mailto fallback contains your data.

---

## Analytics

Each script loads **only** when its ID is set. With no IDs set, no third-party requests are made. Events go to every loaded provider through `lib/analytics.ts`:

| Event | Fired when | Meta standard event |
| --- | --- | --- |
| `cta_click` | Primary/secondary CTA clicked (`label` param) | — |
| `phone_click` | Any `tel:` link | Contact |
| `email_click` | Any `mailto:` link | Contact |
| `contact_form_start` | First interaction with the contact form | — |
| `contact_form_submit` | Successful enquiry (also LinkedIn conversion) | Lead |
| `contact_form_error` | Submission failed | — |
| `service_card_click` | Service card on the home page | — |
| `portfolio_filter` | Portfolio filter changed | — |
| `case_study_view` | Case-study page viewed | — |
| `newsletter_signup` | Successful newsletter sign-up | Subscribe |

If you use GTM, events are pushed to `dataLayer` as `{ event: "<name>", ...params }`. Create GTM triggers on those names. Avoid loading GA4 both directly and through GTM, or page views will be counted twice.

Add cookie consent before enabling tracking if your audience or legal advice requires it. No consent banner is included.

---

## Editing content

All copy lives in `/data`. Components read from it, so you rarely need to touch JSX.

| File | Contents |
| --- | --- |
| `data/company.ts` | Name, tagline, phone, email, privacy-policy URL, primary CTA |
| `data/navigation.ts` | Header and footer links |
| `data/services.ts` | The six services (copy, transformation line, slug) |
| `data/transformations.ts` | "What We Flip" pairs, process stages, values, about-page gaps |
| `data/case-studies.ts` | Portfolio case studies |
| `data/team.ts` | Team members (empty until verified) |
| `data/clients.ts` | Client logos (empty until verified) |
| `data/social.ts` | Social profile URLs (empty until supplied) |
| `data/seo.ts` | Per-page titles and descriptions, default OG image |

### Content verification rules

- **Case studies:** every study has `verification: "provisional" | "verified"`. All four are currently **provisional**: the figures came from the previous site and have not been confirmed. With `NEXT_PUBLIC_SHOW_CONTENT_FLAGS=true` (or in dev), provisional figures show a badge. Once the client supplies evidence, change the study to `"verified"`, and add the client name, industry, timeframe and images if they're approved for publication.
- **Team:** entries only render with `verified: true`, and the section is hidden while the list is empty. Do **not** add the old placeholder names.
- **Clients:** logos only render with `verified: true`. Until then the home page shows a capabilities statement instead of a logo wall.
- **Social links:** only `https://` URLs render. Icons stay hidden until real profiles are added. Never use `#`.

---

## Replacing assets

| Asset | Where | Notes |
| --- | --- | --- |
| Logo | `public/brand/flip-media-hub-logo.png`, `app/icon.png`, `app/apple-icon.png` | The original logo, unchanged. If replacing it, keep a square PNG at least 512×512. |
| Social share image | `public/og/og-default.png` | 1200×630 PNG, under 300 KB. Referenced in `data/seo.ts`. |
| Case-study images | Add to `public/work/<slug>/…` and set `heroImage` / `gallery` in `data/case-studies.ts` | Without images, each study shows a branded vector visual. Use 1600px-wide WebP or JPG with meaningful `alt` text. |
| Team photos | `public/team/…` + `data/team.ts` | Square, at least 600px. |
| Client logos | `public/clients/…` + `data/clients.ts` | SVG preferred, single-colour works best on the dark theme. |
| Privacy policy | `privacyPolicyUrl` in `data/company.ts` | Linked from the contact-form and newsletter consent text once set. |

Brand colours are defined once in `styles/globals.css` (`@theme`). Per the brief, don't change the background colour system without client approval.

---

## The Flip Engine (3D hero)

`components/3d/` holds the hero visual: a layered "engine" with a social card that slides in on scroll, flips from **Scroll** to **Sale**, and a camera that pushes forward.

- **Lazy:** Three.js only downloads after the page is idle, and only on capable devices: at least 1024px wide, real GPU (software renderers such as SwiftShader are rejected), not low-power, and reduced motion off. It never blocks the headline or the LCP.
- **Fallbacks:** mobile, reduced motion, no WebGL, slow GPUs (auto-detected at runtime by `PerformanceMonitor`), and errors all get the CSS 3D poster. The poster has the same layered panels and a tappable flip card, with no WebGL.
- **Cost controls:** DPR is capped at 1.5, rendering pauses when the hero is off-screen, and the particle count drops on slow frames.
- **QA override:** append `?engine=force` to force the WebGL scene on any device for testing.

**Why no GSAP?** Every scroll effect (hero progress, process timeline, sticky story) is handled by Framer Motion's `useScroll`, which the site already loads. Adding GSAP would have duplicated ~40 KB of JavaScript with no visual gain.

---

## Quality notes

- Accessibility (WCAG 2.2 AA):
  - skip link, landmarks and one `h1` per page;
  - visible focus rings and keyboard-operable flip cards;
  - focus-trapped mobile menu with Escape support;
  - `aria-current` navigation and live regions on filters and forms;
  - reduced-motion support throughout;
  - 44px touch targets.
- SEO:
  - per-page metadata, canonical, Open Graph and Twitter tags;
  - `sitemap.xml` and `robots.txt`;
  - JSON-LD: Organization, ProfessionalService, WebSite, Service, BreadcrumbList and ContactPage;
  - visible breadcrumbs on case studies.
- Australian English throughout (`lang="en-AU"`, `en_AU` OG locale).
