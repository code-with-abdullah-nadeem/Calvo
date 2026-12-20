# SEO TODOs — things only the owner can supply or confirm

Every item below is either missing information or a claim you should verify before it goes live. Pages read correctly without them.

## Holiday offer (until 27 Dec 2026)

- **TODO(owner): honour HOLIDAY10 by hand.** The site only displays the offer; nothing applies it automatically. Customers quote the code on WhatsApp (the demo form adds it to the message). Give 10% off their first month.
- **TODO(owner): remove `src/lib/promo.ts` usages after 28 Dec** (optional — the offer already hides itself after the deadline).

## Before deploying this branch

- **TODO(owner): move the domain.** www.getcalvo.com still points at the old Vercel project `calvo`. To ship this branch, merge it to `main` (Vercel project `calvo-v2` deploys `main`), then in Vercel remove `getcalvo.com` + `www.getcalvo.com` from `calvo` and add them to `calvo-v2`. Set **www.getcalvo.com as primary** and `getcalvo.com` → **308 redirect to www** (Vercel → Project → Settings → Domains). Today `http://getcalvo.com/` takes two hops (http→https apex→www); configuring the apex as a redirect to `https://www.getcalvo.com` makes it one.
- **TODO(owner): confirm the GA4 tag.** `src/components/Analytics.tsx:11` uses `G-8VK1GRS0MR`, copied from the live site. Confirm in GA4 (Admin → Data streams) that this stream belongs to property **548256365**.
- **TODO(owner): mark key events in GA4.** In GA4 → Admin → Events, mark as key events: `demo_form_submit`, `cta_click_whatsapp` (the site is WhatsApp-only since 2026-12-15, so `cta_click_call` no longer fires). (They appear in the list after they first fire on www.)
- **TODO(owner): enhanced measurement.** The site now sends `page_view` itself on every route change. In the GA4 web stream's enhanced measurement, turn **off** "Page changes based on browser history events" so client-side navigations are not double-counted.
- **TODO(owner): privacy policy vs analytics cookies.** `src/app/privacy/page.tsx:86` says the site uses "only the cookies needed to serve and secure the pages". GA4 sets first-party analytics cookies (`_ga`, `_ga_*`), and the old live site already did this. Either update that sentence to mention analytics cookies, or tell me to configure GA4 without cookies. I did **not** add a consent banner (not asked for); whether you need one depends on where your visitors are (for example the EU/UK). Line 32 already says the site records pages visited for analytics purposes.

## Facts to confirm (copy written from the site's stated capabilities)

- **TODO(owner): restaurant bookings.** `src/lib/industries.ts:274` — can Calvo *create* a booking in a reservation system, or only take the details and pass them on? Copy currently says it captures details and passes them on, and that you'll discuss the reservation tool on a call. If it can write bookings, tell me which systems.
- **TODO(owner): POS / reservation integrations.** `src/lib/industries.ts:278` says no specific restaurant POS or reservation-platform integrations are listed. Name any that exist.
- **TODO(owner): cafe phone orders.** `src/lib/industries.ts:409` — same question for pickup orders: details only, or into an ordering system?
- **TODO(owner): appointment booking.** `src/lib/industries.ts:545` — service businesses: does Calvo book into a calendar, or capture requests only?
- **TODO(owner): new vertical copy.** All call types, sample calls, "what you decide" rules and FAQs in `src/lib/industries.ts` were written by me from capabilities already on the site. Read each vertical page once and correct anything that doesn't match how you actually deliver. Sample calls use fictional names, numbers and addresses and are labelled illustrative (lines 191, 245, 450, 504, 514).
- **TODO(owner): "Is an AI receptionist worth it for a small cafe?"** (`src/lib/industries.ts:405`) points cafes at the $100 Starter plan. Confirm that's the plan you want to steer cafes to.

## Blog

- **TODO(owner): approve the three drafts** in `src/lib/posts.ts` (lines 33, 190, 327: `draft: true`). While drafts they are `noindex`, not listed on `/blog`, not in the sitemap and not linked from nav. Preview them on the deployment at `/blog/ai-receptionist-cost`, `/blog/ai-receptionist-vs-answering-service-vs-voicemail`, `/blog/cpa-firm-tax-season-phone-calls`. Set `draft: false` and bump `dateModified` to publish; "Blog" then appears in the header and footer automatically, and each vertical's Related block links its post.
- Claims to double-check in the posts: the worked minute estimates are labelled hypothetical; the only statistic used is the CPA client's 32% → 5% and +13%; competitor prices are not mentioned.
- **TODO(owner): byline.** Posts are bylined "the Calvo team" (Article author = Organization). If you want a named author, give a name and a profile URL.

## Structured data

- **TODO(owner): `sameAs` profiles.** No social or directory profile URLs exist in the repo, so Organization has no `sameAs`. Send the LinkedIn company page, Crunchbase, X, YouTube, G2/Capterra URLs as they're created and I'll add them in `src/app/layout.tsx` (Organization block, around line 49).
- **Logo:** `public/logo.png` (512×512) was generated from the existing SVG mark (`scripts/make-logo.mjs`). Replace it with an official asset if you have one.

## Content and dates

- **TODO(owner): update `src/lib/routes.ts`** `updated:` dates whenever a page's copy changes, so the sitemap `lastmod` stays truthful.
- **TODO(owner): demo video.** Your existing demo video shows the old "Digivixo" name; it must be re-edited or re-recorded before any upload (see OFFSITE_SEO.md).

## Digivixo removals (done; listed as requested)

- `src/app/layout.tsx` — Organization `alternateName: "Digivixo"` removed.
- `src/app/privacy/page.tsx` — "Calvo was formerly known as Digivixo." removed.
- `src/components/Footer.tsx` + `src/lib/site.ts` — "Calvo was formerly Digivixo." footer line and the `formerly` constant removed.
- Outside this repo: Vercel projects `digi-vixo-os5r` (www.digivixo.com) and `lms-digivixo` still exist on your Vercel account. If digivixo.com is still live, consider a 301 from digivixo.com to www.getcalvo.com so the old brand's search impressions consolidate, or take it down.
