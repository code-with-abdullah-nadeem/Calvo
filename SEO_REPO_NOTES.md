# SEO repo notes — getcalvo.com

**Which repo this is.** The SEO prompt refers to GitHub `theabdullahnadeem/Calvo` (Vercel project `calvo`, PR #3 "Seo-updates", commit `57dcd3d`). That source is not on this machine. Because of the GitHub suspension it was rebuilt from scratch on 2026-12-10 in **`code-with-abdullah-nadeem/Calvo`** (this repo), at the owner's request, from the copy, prices and results on the live site. It deploys to a separate Vercel project, **`calvo-v2`** (https://calvo-v2.vercel.app). The live domain www.getcalvo.com still points at the old `calvo` project until the owner moves it. All SEO work below is done on this rebuilt repo; the live-site numbers in the prompt describe the old build.

## Framework

- Next.js **16.5.1** (App Router, Turbopack, `cacheComponents: true`), React 19.3, TypeScript.
- One web font (Inter via `next/font`); headings use Inter, labels the system monospace stack.
- Tailwind CSS 4.3 (CSS-first config in `src/app/globals.css`; custom classes are `@utility` blocks).
- Motion 15 (`motion/react`) for animation.

## Metadata, sitemap, robots

- Site constants (canonical origin, phones, sign-in URL) are in `src/lib/site.ts` → `SITE`.
- Default metadata, `metadataBase`, Organization JSON-LD: `src/app/layout.tsx`.
- Per-page metadata: `export const metadata` / `generateMetadata` in each `page.tsx`.
- Sitemap: `src/app/sitemap.ts`. Robots: `src/app/robots.ts`. OG image: `src/app/opengraph-image.tsx` (generated with `next/og`).
- JSON-LD is rendered inline with `<script type="application/ld+json">` in each page.

## Where copy lives

- Almost all copy is data in `src/lib/site.ts`: navigation, industries (hero, transcripts, problems, call types, FAQs), steps, plans, FAQ.
- Legal copy is inline in `src/app/privacy/page.tsx` and `src/app/terms/page.tsx`.

## Shared sections

- `src/components/Sections.tsx`: MissedCalls, HowItWorks, Features, Marquee, Results, Calculator, Pricing, Faq, BookDemo, IndustriesGrid.
- `src/components/Hero.tsx` + `LiveConsole.tsx`: hero and animated call console, used by home and every industry page.
- `src/components/IndustryBlocks.tsx`: industry-only sections.
- `src/components/vertical/VerticalPage.tsx`: one template for the four `/for-*` pages, each a static folder in `src/app/for-*/` (a dynamic catch-all made unknown URLs return 200).
- Industry copy lives in `src/lib/industries.ts`; blog posts in `src/lib/posts.ts`; page list + sitemap dates in `src/lib/routes.ts`.
- Header/Footer/Assistant/ScrollReset are in `src/app/layout.tsx`.

## Analytics

- `src/components/Analytics.tsx` (rendered in `src/app/layout.tsx`): GA4 `G-8VK1GRS0MR` (from the live site), lazy-loaded, page_view per route, CTA/FAQ/form events. Sends hits only on getcalvo.com hosts.

## Checks

- `bash scripts/serve.sh` restarts the local production server on :3458 (kills only that port).
- `bash scripts/lighthouse.sh <dir>` + `node scripts/lh-summary.mjs <dir>` — mobile Lighthouse for every page.
- `node scripts/seo-check.mjs [baseUrl]` — sitemap/canonical, JSON-LD, shared-text %, internal links, homepage figures. Run against `npx next start -p 3458` after `npm run build`.
