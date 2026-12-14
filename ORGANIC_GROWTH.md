# Organic growth plan — getcalvo.com (2026-12-15)

Based on Search Console (sc-domain:getcalvo.com, 11 Sep – 11 Dec 2026) and GA4 (property 548256365, 15 Nov – 13 Dec 2026).

## Where things stand

| Signal | Number | What it means |
|---|---|---|
| Search Console clicks (3 months) | 6 | Almost no search traffic yet |
| Impressions per day | ~7 in Sept → 20–47 in Dec | Google is showing the site more often |
| GA4 sessions (last 30 days) | 33 (29 Direct, 4 Organic Social, **0 Organic Search**) | Organic search hasn't started yet |
| Brand query "calvo" | 173 impressions, **avg position 11.3**, 0 clicks | You don't rank #1 for your own name; other "Calvo"s outrank you |
| Misspellings "callvo" / "calvio" | 38 at pos 1.7 / 37 at pos 74 | People look for you but mistype |
| "digivixo.com" | 44 impressions, pos 24.8 | Old brand still pulls searches |
| Non-brand queries | "ai receptionist for coffee shops" pos 74, "ai receptionist for accountants" pos 77–97, "orange county smb ai receptionist" pos 24 | Early signs that the right audience is finding you |
| /for-restaurants, /for-businesses | pos 9.8 and 12.9 | Already close to page 1 |

**Index status (checked today):** the homepage and the four industry pages are indexed. **`/pricing` is "discovered, not indexed"**, and **`/blog` and every blog post are unknown to Google**. Google is still reading the old sitemap address `https://getcalvo.com/sitemap.xml`.

## Done today

1. **Homepage title leads with the brand.** It is now "Calvo: AI Receptionist & 24/7 Answering Service", and the Organization and WebSite schema use the alternate name "Calvo AI Receptionist". Together these help Google separate you from other Calvos.
2. **IndexNow.** The key file is live at `/d86dec253c9f40f699b1cf4f2132d438.txt`, and all 20 sitemap URLs have been submitted to Bing, Yandex and the other IndexNow engines.
3. **The weekly blog task** now pings IndexNow after each publish and follows the WhatsApp-only rule.

## What you need to do (in order of impact)

These need you, signed into your own accounts.

1. **Search Console → Sitemaps.** Submit `https://www.getcalvo.com/sitemap.xml`. If the old `https://getcalvo.com/sitemap.xml` is listed, remove it. *This is the biggest single blocker: Google doesn't know your blog exists.*
2. **Search Console → URL Inspection → Request indexing** for these pages (Google allows a few each day):
   - `https://www.getcalvo.com/pricing`
   - `https://www.getcalvo.com/blog`
   - `https://www.getcalvo.com/blog/what-is-an-ai-receptionist`
   - `https://www.getcalvo.com/blog/ai-receptionist-for-accountants`
   - `https://www.getcalvo.com/blog/ai-receptionist-cost`
   - `https://www.getcalvo.com/blog/ai-receptionist-for-coffee-shops`
3. **Redirect digivixo.com to www.getcalvo.com with a permanent 301.** It gets 44 impressions a quarter. A redirect passes that interest and any old links to Calvo. Your Vercel project `digi-vixo-os5r` serves digivixo.com; I can set this up if you confirm.
4. **Bing Webmaster Tools.** Sign in and import from Search Console (one click). Bing also powers ChatGPT search and Copilot, which matters for an AI product.
5. **Brand profiles, for the "calvo" ranking problem.** Use the same name, "Calvo AI Receptionist", and link www.getcalvo.com on each: LinkedIn company page, Crunchbase, G2, Capterra and Product Hunt. Send me the URLs and I'll add them to the schema as `sameAs`. These are the strongest signals that "Calvo" the company is this website (details in OFFSITE_SEO.md).
6. **GA4.** Mark `demo_form_submit` and `cta_click_whatsapp` as key events, so we can see which pages bring enquiries.

## What to expect

- Within 1–2 weeks of steps 1–2, the blog posts and `/pricing` should show as indexed and start collecting impressions.
- Rankings for new posts usually settle over 4–12 weeks. The weekly task adds 4 posts a week, so the number of pages that can rank grows steadily.
- The brand query should move toward position 1 as the new title, the schema and the profiles from step 5 take effect.

## What I'll check next time you ask

- Index status of `/pricing`, `/blog` and every post (URL Inspection).
- Brand position for "calvo" (target: top 3).
- Impressions and clicks for non-brand queries, and which posts earn them.
- Pages ranking in positions 5–20 (one push from page 1), to improve those first.
- GA4 organic sessions and WhatsApp clicks by landing page.
