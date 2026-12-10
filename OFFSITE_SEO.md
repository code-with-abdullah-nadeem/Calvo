# Off-site SEO plan — Calvo (getcalvo.com)

A plan to execute by hand. Nothing here has been done. No paid link packages, no link dropping.

## 1. Current backlink profile

- 5 backlinks in total, all spam: guest-post ad pages and "SEO agency" pages, spam score 25–70, anchors like "Powerful Guest Post Service…".
- **Do not file a disavow.** Google ignores links like these on its own. Disavow only if Search Console shows a *manual action* for unnatural links (Search Console → Security & Manual Actions).
- Pattern to watch: the same spam networks tend to add more links in bursts. Check the Links report monthly. If it grows sharply alongside a manual action, revisit.
- What's missing is *any* real link. Every step below aims at a small number of genuine, relevant mentions.

## 2. Brand consistency first (do before listing anywhere)

"Calvo" is confusable with "Callvo", "Calvio" and "Kalvo", and the old "Digivixo" name still leaks into search.

- Use one name everywhere: **"Calvo AI Receptionist"** as the listing/profile name, "Calvo" in running text, and **www.getcalvo.com** as the URL.
- Same one-line description everywhere: *"Calvo is an AI receptionist and answering service, custom-trained on how each business runs."*
- Same logo (`public/logo.png`) and the same phone number (+1 480 480 6524).
- Never write "formerly Digivixo" on new profiles. Where old Digivixo profiles exist, rename or close them.
- As each profile goes live, send me the URL to add to the Organization `sameAs` list (see SEO_TODOS.md). That helps Google connect "Calvo" the company to the site.

## 3. Ordered checklist

1. **LinkedIn company page** — name "Calvo AI Receptionist", website www.getcalvo.com, industry "Software Development", the description above. Post the CPA result (32% → 5% missed calls, one client, not a guarantee) as the first update.
2. **Crunchbase** — create the organisation profile with the same name, URL, description and founding details. Link the LinkedIn page.
3. **G2, Capterra, GetApp, Software Advice** — claim free vendor listings (Capterra, GetApp and Software Advice share one Gartner Digital Markets vendor account). Category: "AI receptionist" / "Answering service" / "Virtual receptionist". Use only published prices. Ask 3–5 real customers for honest reviews; never pay for or script reviews.
4. **AI-tool directories** — submit to a handful of established, human-reviewed AI directories in the voice-agent / receptionist category. Skip any that charge for a "dofollow link"; they are link schemes.
5. **Product Hunt launch** — see §4.
6. **Google Business Profile** — only if Calvo has a real business address where it operates. If not, skip it; a virtual-office address risks suspension.

## 4. Product Hunt launch plan

- Prepare: a 60–90 second demo video (see §5 — must not show "Digivixo"), 4–5 screenshots of the dashboard, tagline "An AI receptionist that answers the way your business does", first comment from the maker explaining who it's for (CPA firms, restaurants, cafes, service businesses) and the 30-day pilot.
- Launch Tuesday–Thursday, 12:01 a.m. Pacific. Tell existing users and your network that day, and ask them to try and comment, not "upvote".
- Reply to every comment the same day. Afterwards, add the Product Hunt URL to `sameAs`.

## 5. YouTube

- **The existing demo video still shows the old "Digivixo" name. Re-edit or re-record it before uploading anywhere.**
- Upload one clear demo per vertical over time (a CPA tax-season call first, as it has the proof point). Title pattern: "AI receptionist for CPA firms — live call demo | Calvo".
- Paste a cleaned transcript into the description and link www.getcalvo.com/for-cpa-firms. Optionally embed the video on the matching vertical page with its transcript.

## 6. Community and answer platforms

Search results for vertical queries already show Reddit threads (average position 3.5), so genuine participation there can be seen by searchers.

- Where: small-business, restaurant-owner and accounting/tax-professional communities (for example r/smallbusiness, r/restaurantowners, r/Accounting, r/taxpros), plus relevant Facebook/LinkedIn groups.
- Rules to follow:
  - Read and follow each community's self-promotion rules. Many ban links outright.
  - Answer the question asked (missed calls, tax-season phones, reservation calls during service) with useful, vendor-neutral advice first.
  - Disclose that you run Calvo whenever you mention it. Link only when someone asks, or when the rules allow it.
  - No sock-puppet accounts, no fake "has anyone tried Calvo?" posts, no vote manipulation.
- Aim for a few genuinely helpful answers a week, not volume.

## 7. Guest posts and podcasts

Angles that are useful to the audience on their own merits:

- **Accountants:** "How we cut a CPA firm's missed calls from 32% to 5% in tax season" (case study, one client, not a guarantee); "What to route to a human: phone rules for tax season"; "Measuring your firm's missed-call rate". Targets: accounting-practice blogs and newsletters, practice-management podcasts, state CPA society newsletters.
- **Restaurateurs and cafe owners:** "The dinner-rush phone problem: what to automate and what never to"; "Allergy questions should always reach a person — designing phone rules for restaurants". Targets: restaurant-operator newsletters and podcasts, local hospitality associations.

**Outreach template** (one paragraph, personalise every time):

> Hi {name} — I run Calvo, an AI receptionist for small businesses. Your piece on {specific article} made me think your readers might find something we've seen useful: {one-sentence angle, e.g. how one CPA firm cut missed calls from 32% to 5% during tax season and which calls they still route to a person}. I'd be glad to write an original, non-promotional piece on {angle} for {publication}, or join the podcast to talk it through — no links required beyond a byline. Would that be useful?

## 8. What to measure

- Search Console: impressions and average position for non-brand queries ("ai receptionist for accountants", "answering service cost", vertical queries); non-brand share of total impressions; clicks to `/pricing` and the four vertical pages.
- Search Console Links report: count of *real* referring domains (target: a first handful from LinkedIn, Crunchbase, G2/Capterra, Product Hunt and one or two guest posts).
- Brand: impressions for misspellings ("callvo", "calvio") should fall relative to "calvo" as profiles become consistent.
- GA4: organic sessions by landing page, and the key events `demo_form_submit`, `cta_click_call`, `cta_click_whatsapp` from organic traffic.
- Review monthly; judge after 4–6 weeks for on-site changes and 3–6 months for off-site work.
