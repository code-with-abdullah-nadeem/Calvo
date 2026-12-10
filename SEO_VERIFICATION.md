# SEO verification report — branch `seo/calvo-fixes` (2026-12-10)

All checks were run against a local production build (`npm run build` + `next start -p 3458`) with `scripts/seo-check.mjs` and `scripts/lighthouse.sh`. The branch is **not pushed or deployed**, so www.getcalvo.com still serves the old build. Live "after" checks have to wait until the branch is merged and the domain is moved (see SEO_TODOS.md).

## Build

`npm run build`, `tsc --noEmit` and `npm run lint` pass on every commit. The final build prerenders 36 static routes.

## 1. Canonical host

**Before (live site, old build):**

```
== http://getcalvo.com/
HTTP/1.0 308 Permanent Redirect
Location: https://getcalvo.com/                    <- extra hop
<link rel="canonical" href="https://getcalvo.com"/>
== https://getcalvo.com/for-cafes
HTTP/1.1 308 Permanent Redirect
Location: https://www.getcalvo.com/for-cafes
<link rel="canonical" href="https://getcalvo.com/for-cafes"/>
== https://www.getcalvo.com/for-cafes
HTTP/1.1 200 OK
<link rel="canonical" href="https://getcalvo.com/for-cafes"/>   <- points at a redirecting URL
robots.txt: Host: https://getcalvo.com / Sitemap: https://getcalvo.com/sitemap.xml
```

**After (this branch, local production build):**

```
== /for-cafes
HTTP/1.1 200 OK
<link rel="canonical" href="https://www.getcalvo.com/for-cafes"/>
== robots.txt
User-Agent: *
Allow: /
Disallow: /api/

Sitemap: https://www.getcalvo.com/sitemap.xml
```

The non-www → www redirect is a Vercel domain setting, not code. Once the domain is on `calvo-v2`, set the apex to redirect straight to `https://www.getcalvo.com` (one hop), then re-run the three `curl -sI` commands.

## 2. Sitemap check (every URL: 200, no redirect, self-canonical)

```
== Sitemap (8 URLs, 2 distinct lastmod values) ==
PASS 200 https://www.getcalvo.com                  canonical=https://www.getcalvo.com
PASS 200 https://www.getcalvo.com/for-cpa-firms    canonical=https://www.getcalvo.com/for-cpa-firms
PASS 200 https://www.getcalvo.com/for-restaurants  canonical=https://www.getcalvo.com/for-restaurants
PASS 200 https://www.getcalvo.com/for-cafes        canonical=https://www.getcalvo.com/for-cafes
PASS 200 https://www.getcalvo.com/for-businesses   canonical=https://www.getcalvo.com/for-businesses
PASS 200 https://www.getcalvo.com/pricing          canonical=https://www.getcalvo.com/pricing
PASS 200 https://www.getcalvo.com/privacy          canonical=https://www.getcalvo.com/privacy
PASS 200 https://www.getcalvo.com/terms            canonical=https://www.getcalvo.com/terms
```

Before: 7 non-www URLs, one shared lastmod. Blog URLs join the sitemap when posts are published. Unknown URLs return **404** (before this work they returned 200).

## 3. JSON-LD validation

Every block parses; required properties are present; every FAQ question **and** answer appears verbatim in the page's visible text; no "Digivixo".

```
PASS /                [WebSite, Service, FAQPage(18), Organization]
PASS /for-cpa-firms   [Service, BreadcrumbList, FAQPage(8), Organization]
PASS /for-restaurants [Service, BreadcrumbList, FAQPage(7), Organization]
PASS /for-cafes       [Service, BreadcrumbList, FAQPage(6), Organization]
PASS /for-businesses  [Service, BreadcrumbList, FAQPage(7), Organization]
PASS /pricing         [Service + 6 Offers, BreadcrumbList, FAQPage(6), Organization]
PASS /privacy         [Organization]
PASS /terms           [Organization]
```

Before: on the homepage 17 of 18 FAQ answers were missing from the server HTML (the accordion rendered only the open answer), and every page carried `alternateName: "Digivixo"`. Blog posts (drafts) also validate: Article, BreadcrumbList, FAQPage.

## 4. Duplicate text on vertical pages (paragraph-level hashing)

| Page | Shared before | Shared after | Unique words after |
|---|---|---|---|
| /for-cpa-firms | 88.3% | **11.3%** | 1,198 |
| /for-restaurants | 89.4% | **11.7%** | 1,034 |
| /for-cafes | 88.8% | **13.5%** | 891 |
| /for-businesses | 90.5% | **12.2%** | 992 |

Target: under 40% shared and at least 800 unique words. Met on all four. "Before" here is my rebuild, which reproduced the old site's structure (old live: the prompt's ~90%).

## 5. Rendering artifacts (homepage server HTML)

```
contains '5%': true | contains '+13%': true | contains '+0%': false
marquee 'Answers on the first ring' copies in HTML: 2   (1 readable + 1 aria-hidden; was 5)
```

## 6. Internal links per page

| Page | Before (live, prompt) | Before task 7 (rebuild) | After: total links / distinct pages linked |
|---|---|---|---|
| / | ~7 | 32 / 9* | 37 / 8 |
| verticals | ~7 | 28 / 9* | 30 / 8 |
| /pricing | — | 27 / 9* | 29 / 8 |
| /privacy, /terms | ~7 | 31–33 / 9* | 33–35 / 8 |

\*Included a "Blog" link to an empty index. Blog now appears in navigation only once a post is published. Every page links to all 8 indexable pages, the maximum the site has. The Solutions menu is now in the HTML on every page; before, it only existed while hovered.

## 7. Mobile Lighthouse (performance, local, simulated throttling)

| Page | Old live (prompt) | Before task 8 | After task 8 | LCP before → after |
|---|---|---|---|---|
| / | 89 | 87 | **95** | 3.9 s → 3.0 s |
| /for-businesses | 92 | 88 | **95** | 3.6 → 3.0 |
| /for-cafes | 89 | 90 | **94** | 3.6 → 3.0 |
| /for-cpa-firms | 91 | 89 | **94** | 3.6 → 3.0 |
| /for-restaurants | 90 | 89 | **92** | 3.6 → 3.0 |
| /pricing | — | 86 | **94** | 3.8 → 3.0 |
| /privacy | 77 | 92 | **96** | 3.3 → 2.8 |
| /terms | 76 | 93 | **96** | 3.3 → 2.8 |

CLS is 0 everywhere; TBT is 30–180 ms. Run-to-run noise is about ±3 points.

**Not met:** the prompt's goals of ≥95 on every money page and LCP < 2.5 s. The LCP element is the hero paragraph on every template. Lighthouse *observed* it painting at 0.32–0.49 s; a real Chrome PerformanceObserver on /privacy reported 0.44 s. The 2.8–3.0 s figure is Lighthouse's simulated slow-4G model, which charges for everything downloaded before that paint: ~47 KB of font and ~228 KB of JS (React ~71 KB, the Next.js runtime ~47 KB, Motion ~46 KB, page code). To get the simulated LCP under 2.5 s, the next step is converting the large client-side `Sections.tsx` into server components with small interactive islands, which cuts page JS. I tried preloading one font, `font-display: optional` and lazy-loading Motion's features; none of them moved the number.

## 8. GA4 (task 9)

Verified in a browser on the local build: `page_view` fires on first load and on client-side navigation with the new page's title; `faq_expand` and `cta_click_call` fire with `page_path` and `vertical`; on localhost GA is disabled and no hits are sent.

**Why Search Console showed impressions while GA4 showed no organic landing pages (Nov 10 – Dec 7):** impressions are not visits. Search Console recorded 13 clicks over about six months, so the four-week window probably had only one or two organic clicks, or none. That is too few for GA4 to show reliably, especially since ad-blockers and privacy browsers block a share of gtag hits. The live site does load `G-8VK1GRS0MR` and no consent banner blocks it. If organic clicks in that window were above about 5, check in GA4 for a data filter (Admin → Data filters) or a misattributed channel (organic sessions recorded as "Direct" because the referrer was stripped). The new build also sends `page_view` on client-side navigation, so visits after the landing page are counted, and keeps localhost/preview traffic out.

## 9. After deployment (owner to do)

1. Merge `seo/calvo-fixes` into `main`; `calvo-v2` deploys it. Move www.getcalvo.com and getcalvo.com from Vercel project `calvo` to `calvo-v2` (apex → 308 to www).
2. Re-run the curl checks in §1 against the live domain, and `node scripts/seo-check.mjs https://www.getcalvo.com`.
3. Search Console: submit `https://www.getcalvo.com/sitemap.xml`; URL Inspection → request indexing for `/`, `/pricing`, `/for-cpa-firms`, `/for-restaurants`, `/for-cafes`, `/for-businesses`.
4. After about a week, recheck URL Inspection: the "Google-selected canonical" must equal the declared www canonical.
5. In 4–6 weeks, review impressions and positions for vertical and cost queries and the non-brand share of impressions.
6. GA4: confirm the stream ID, mark the three key events, turn off history-based page views (SEO_TODOS.md).
