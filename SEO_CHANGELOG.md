# SEO changelog — branch `seo/calvo-fixes`

One commit per task. Repo context is in `SEO_REPO_NOTES.md`; open items in `SEO_TODOS.md`.

## Pre-task: scroll position (owner-reported bug)

- `src/components/ScrollReset.tsx` (new) — sets `history.scrollRestoration = "manual"` and scrolls to the top on every route change; #hash links still jump to their section. **Why:** reload and back/forward restored the old position.
- `src/app/layout.tsx` — `data-scroll-behavior="smooth"` on `<html>`. **Why:** Next 16 no longer disables CSS smooth scrolling during navigation unless this attribute is present, so the jump to the top was animated and cut short mid-page.

## Task 1 — canonical host

- `src/lib/site.ts` — `SITE.url` is `https://www.getcalvo.com`; it feeds `metadataBase`, canonicals, `og:url`, JSON-LD ids and the sitemap.
- `src/app/robots.ts` — dropped `Host`, added `Disallow: /api/`, sitemap on www.
- `src/lib/routes.ts` (new) + `src/app/sitemap.ts` — sitemap built from a page list with real per-page `lastmod` (legal pages keep their 2 August 2026 date).
- `scripts/seo-check.mjs` (new) — sitemap/canonical, JSON-LD, shared-text, link and figure checks. `scripts/serve.sh` restarts only the local server on port 3458.
- `SEO_REPO_NOTES.md` (new).

## Remove Digivixo

- `src/app/layout.tsx`, `src/app/privacy/page.tsx`, `src/components/Footer.tsx`, `src/lib/site.ts` — every mention removed. **Why:** owner instruction; the old brand still leaks into search.

## Tasks 2–3 — unique vertical pages and /pricing

- `src/lib/industries.ts` (new) — per-vertical content: setup steps in the vertical's terms, 6–8 call types, two sample calls, owner-controlled escalation rules, a cost note, 6–8 FAQs, related post. **Why:** vertical pages were ~89% shared text.
- `src/components/IndustryBlocks.tsx` — new sections: VerticalSteps, CallTypes, SampleCalls, Decide, CostTeaser, Related.
- `src/app/[industry]/page.tsx` — template now uses those sections; the shared how-it-works, features, marquee and full pricing grid no longer render on vertical pages. Service + BreadcrumbList + FAQPage schema. (Moved to static folders in Task 10.)
- `src/app/pricing/page.tsx` (new) — all six plans, "why Calvo costs more", a cost explainer with "AI receptionist cost" / "answering service cost" / "how much does an AI answering service cost" headings, a price-per-included-minute table (arithmetic on published prices only, labelled as not an overage rate), pricing FAQs, Service with six Offers, BreadcrumbList, FAQPage.
- `src/components/Sections.tsx` — `Faq` takes any list and keeps every answer in the HTML when collapsed (needed for FAQPage); `Pricing` has `home` and `full` variants (home links to /pricing; "why Calvo costs more" moved to /pricing).
- `src/lib/site.ts` — `PRICING_FAQ_QUESTIONS`; nav adds Pricing.
- Fix to my own earlier copy: the restaurant and service-business sample calls no longer say the agent *booked* a table / call-back or *texts a confirmation* (features the site never states).

## Task 4 — structured data

- `src/app/layout.tsx` — sitewide Organization only (www url, `logo.png`, phone, sales ContactPoint in English, no misspelled `alternateName`, no `sameAs` until real profiles exist).
- `src/app/page.tsx` — WebSite, Service, FAQPage (all 18 visible FAQs, verbatim).
- `public/logo.png` + `scripts/make-logo.mjs` — 512px PNG logo rendered from the existing mark.

## Task 5 — what crawlers see

- `src/components/Reveal.tsx` — `CountUp` server-renders the final value (5%, +13%) and only counts up after hydration when below the fold; never with reduced motion.
- `src/components/Sections.tsx` — marquee: one readable copy plus one `aria-hidden` loop copy (was 4–5 copies).
- `src/lib/og.tsx`, `src/app/opengraph-image.tsx`, `twitter-image.tsx`, per-vertical and `/pricing` image routes — branded share images per template, no photos.
- `src/lib/meta.ts` (new) — `pageMeta()` gives every page complete og/twitter tags (Next replaces rather than merges these objects).

## Task 6 — blog

- `src/lib/posts.ts` — three posts as typed content blocks (the repo has no MDX; this follows the existing data-driven pattern), each with a visible FAQ, internal links and `draft: true`.
- `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`, post image routes — Article (author/publisher = Organization), BreadcrumbList, FAQPage, visible byline and dates, CTA. Drafts are `noindex`, unlisted and out of the sitemap.
- `src/app/sitemap.ts` — includes /blog and posts only once published.

## Task 7 — internal linking

- `src/components/Header.tsx` — "Solutions" menu (four verticals) always in the HTML; Pricing in nav; Blog shown once a post is published.
- `src/components/Footer.tsx` — Solutions column with descriptive anchors; legal links smaller.
- `src/components/Sections.tsx` — homepage results copy links restaurants, cafes, service businesses and CPA firms in context.

## Task 8 — performance

- `src/app/layout.tsx`, `src/app/globals.css` — one web font (Inter, 47 KB) instead of three (131 KB); headings use Inter, labels the system monospace stack.
- `src/components/Hero.tsx` — eyebrow, lede, CTAs and stats animate with CSS so the LCP text paints before hydration.
- `src/components/MotionProvider.tsx` (new) + all components — Motion via `LazyMotion`/`m` with `domAnimation`.
- `src/components/IndustryBlocks.tsx`, `Sections.tsx`, `src/app/pricing/page.tsx` — `min-w-0` on grid columns (cards/tables were widening the page at desktop widths).
- `scripts/lighthouse.sh`, `scripts/lh-summary.mjs` — repeatable mobile runs.

## Task 9 — measurement

- `src/components/Analytics.tsx` (new) — GA4 `G-8VK1GRS0MR` (lazy), `page_view` on every route including client-side navigation, CTA/FAQ/form events with `page_path` and `vertical`; disabled off getcalvo.com hosts.
- `src/components/Sections.tsx` — FAQ and demo form dispatch events for analytics.

## Task 10 — hygiene

- `src/app/for-*/` (new static folders) + `src/components/vertical/` — replaces the `[industry]` catch-all, which made every unknown URL return HTTP 200 under `cacheComponents`. Unknown URLs now return 404.
- `src/app/not-found.tsx` — links to home, pricing and all verticals.

## Task 11 — off-site plan

- `OFFSITE_SEO.md` (new).

## 2026-12-20 — AEO/GEO pass + holiday offer

- `src/app/llms-full.txt/route.ts` (new) — the whole site in one Markdown file: summary, plans table, managed-plan inclusions, every vertical's call types/cost/FAQ, the full FAQ and the full text of every published guide. **Why:** AI assistants can read every fact in one fetch; built from the same data as the pages, standard prices only.
- `src/app/llms.txt/route.ts` — names "Calvo AI Receptionist", disambiguates from other Calvos, links llms-full.txt.
- `src/app/robots.ts` — names AI model crawlers and opt-in tokens too (Google-Extended, Applebot-Extended, ClaudeBot, GPTBot, meta-externalagent, Amazonbot, CCBot) plus Perplexity-User, DuckAssistBot, MistralAI-User, Applebot, DuckDuckBot. All allowed; /api/ still blocked. **Why:** being in model training data and live AI answers is the goal for GEO.
- `src/app/page.tsx` — "Calvo in one minute" fact block (`#calvo-at-a-glance`): short, self-contained answers (what it is, who it's for, results, price, guarantee, coverage, contact) in server HTML. **Why:** answer engines quote extractable statements; every line repeats an existing site fact.
- `src/lib/posts.ts` — posts keep their raw Markdown (`markdown`) for llms-full.txt.
- `src/lib/routes.ts` — home and /pricing lastmod 2026-12-20.
- `src/lib/promo.ts` (new), `src/components/Header.tsx`, `src/components/Sections.tsx` — holiday offer: 10% off the first month on every plan, code HOLIDAY10, until 11:59 pm Pacific on 27 Dec 2026. Header bar, discounted first-month price on every plan card, note above the plans, code added to the WhatsApp demo message. **Rendered in the browser only**, so server HTML, JSON-LD and llms files never carry the discount, and it switches itself off at the deadline without a redeploy.
