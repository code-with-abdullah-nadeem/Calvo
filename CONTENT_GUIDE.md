# Calvo blog — content guide

The rules every post must follow, whether a person or the weekly routine writes it. The goal is organic traffic from people who need an AI receptionist (owners and office managers of CPA firms, restaurants, cafes and service businesses), turned into demo calls.

`npm run check:posts` enforces the mechanical rules below. A post that fails it must not be published.

## 1. Where posts live

- One file per post: `content/blog/<slug>.md`. The slug is the URL: `/blog/<slug>`.
- Slug: lowercase, hyphens, 3–7 words, contains the primary keyword, no dates or stop-word padding (`ai-receptionist-for-dentists`, not `the-ultimate-guide-to-ai-receptionists-2026`).
- Frontmatter (all required):

```yaml
---
title: "…"                 # 40–65 characters. Primary keyword near the start.
description: "…"           # 140–160 characters. A specific promise; keyword once.
category: "…"              # One of the categories in §5.
keyword: "…"               # The single primary keyword this post targets.
datePublished: "YYYY-MM-DD"
dateModified: "YYYY-MM-DD"
draft: false
featured: false             # optional; true only for a pillar guide that should lead /blog
faqs:                      # 3–5 questions. Shown on the page AND used for FAQPage schema.
  - q: "…?"
    a: "…"                 # 1–3 sentences, self-contained, no links.
---
```

- Body is Markdown: `##` and `###` headings, lists, tables, `>` for a formula or key takeaway, links. No `#` (the title is the H1). No raw HTML, no images.

## 2. Facts: what may and may not be claimed

**Calvo facts you may use, exactly as written:**

- Calvo is an AI receptionist and answering service. It answers inbound calls, qualifies the caller, and routes or escalates them on rules the business sets.
- Each agent is custom-trained on the business's services, hours, pricing logic and the questions its callers ask. It is configured for that business alone, never a shared template, and tested against real call scenarios before it takes a live call.
- Answers 24/7, regardless of call volume or time of day. Natural, low-latency conversation; no phone tree, no "press 1".
- Every call is logged and transcribed, with outcomes in a dashboard.
- On managed plans, calls, outcomes and caller details sync to the client's CRM in real time; Calvo sets the integration up and maintains it.
- The business keeps its existing phone number.
- Self-configure plans: Starter $100/month (150 minutes), Growth $150/month (250 minutes), Scale $200/month (400 minutes). Sign-in is only for accounts Calvo has already provisioned.
- Managed plans: Pilot $1,000/month (3,000 minutes, 30-day pilot, full refund if there is no measurable improvement), Standard $1,700/month (5,600 minutes, 48-hour setup), Pro $2,500/month (8,150 minutes, built for peak seasons, can be rotated back down).
- Overage terms are not published; they are confirmed with you on WhatsApp.
- The only result: **one CPA firm client cut its missed call rate from 32% to 5% and attributed a 13% revenue lift to recovered calls.** Always add "one client's numbers, not a guarantee". Never apply it to other industries.
- Calvo is not a substitute for a person when a call is urgent, medical, legal or safety-critical; escalation rules exist for that.
- Contact: **WhatsApp only**, +1 (425) 477-8523 (https://wa.me/14254778523). Never publish a phone number to call, and never tell readers to "call us"; say "message us on WhatsApp".

**Never write:**

- Any statistic, percentage or dollar figure that is not in the list above, unless it comes from a primary source (a government body, regulator, statute or the organisation that produced the data) **and** is linked inline to that source. Vendor blog statistics ("X% of calls go unanswered") are not acceptable sources.
- Integrations, booking into a reservation, ordering or calendar system, SMS/text messages, languages, HIPAA or other certifications, customer names, testimonials, reviews or ratings. None of these are stated on the site.
- Competitor prices, or claims about specific competitors' features. You may describe categories (voicemail, message-taking services, phone trees) in general terms.
- Free trials, discounts or "from $X" prices other than the plans above.
- The name "Digivixo".
- Legal, tax or medical advice. Explain what a rule is, link the primary source, say "check the rules that apply to you" and "this is not legal advice".

Worked examples with numbers are allowed only when they are clearly hypothetical: label them "illustrative" and say the numbers are not industry averages.

## 3. SEO checklist (every post)

- **One primary keyword** that no other post already targets (check `keyword:` in existing files and `content/BACKLOG.md`). Use it in the title, the slug, the description, the first 100 words and one `##` heading. Use it naturally: no stuffing, no exact-match repetition beyond that.
- **Search intent first.** Answer the question in the opening paragraph, then go deeper. Informational queries get guides; "vs" and "best" queries get comparisons with a table; "how to" queries get numbered steps.
- **Length:** 1,200–2,000 words of body text (pillar guides up to 2,800). Cover the topic completely; don't pad.
- **Structure:** 5–9 `##` sections with descriptive headings that read as questions or answers, plus at least one list or table.
- **Internal links (3–6):** at least one to a money page (`/pricing` or the matching `/for-…` page) and at least two to other blog posts. Use descriptive anchor text, not "click here". Then add a link back **to** the new post from 1–2 older related posts (edit them and bump their `dateModified`).
- **External links (0–3):** only primary, authoritative sources (fcc.gov, ftc.gov, irs.gov, sba.gov, bls.gov, state government sites, statutes). Never link competitors.
- **FAQs:** 3–5 real questions people search, each answer self-contained. They must not repeat another post's FAQ word for word.
- **E-E-A-T:** practical, specific, honest about limits (when *not* to use an AI receptionist). Write from the perspective of a team that builds and runs these agents.
- **Voice:** plain English, short paragraphs, second person ("you"), no hype words ("revolutionary", "game-changer", "unlock"), no emojis, US spelling.
- **Ending:** close with a practical checklist or next step, then a short "Related reading" list. The page template adds the demo CTA, FAQ and related posts automatically, so don't add those.

## 4. Weekly cadence

- **4 posts per week**, taken from the top of `content/BACKLOG.md` (skip any item already covered; rewrite the angle if two items overlap).
- Mix each week: at least one vertical post (CPA, restaurant, cafe, service business or a new vertical) and at least one commercial-intent post (cost, comparison, "best", buyer's guide).
- Mark each used backlog item `[x]` with its slug, and add 4 new researched topics to the bottom so the backlog never runs dry.
- Every 6–8 weeks, refresh one older post (update facts, links and `dateModified`) instead of only adding new ones.

## 5. Categories

Use exactly one of: `Pricing guide`, `Comparison`, `Buyer's guide`, `For CPA firms`, `For restaurants`, `For cafes`, `For service businesses`, `Operations`, `Compliance`.

## 6. Before publishing

```bash
npm run check:posts      # frontmatter, lengths, links, banned claims, duplicate keywords
npm run build            # must pass
```

Then commit with a message like `Blog: 4 posts for week of YYYY-MM-DD` and push to `main` (Vercel deploys it).
