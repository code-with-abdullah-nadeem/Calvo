export type Block =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][]; caption?: string } }
  | { note: string }
  | { links: { href: string; label: string }[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  /** Draft posts are noindex, hidden from /blog, the sitemap and navigation until set to false. */
  draft: boolean;
  eyebrow: string;
  blocks: Block[];
  faqs: { q: string; a: string }[];
};

export const POSTS: Post[] = [
  /* ───────────────────────────── 1. Cost ───────────────────────────── */
  {
    slug: "ai-receptionist-cost",
    title: "How much does an AI receptionist cost? Self-configure vs managed plans",
    description:
      "What an AI receptionist costs, why prices differ so much between self-serve tools and managed services, and how to estimate the minutes your business needs.",
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    draft: true,
    eyebrow: "Pricing guide",
    blocks: [
      {
        p: "If you have looked at AI receptionists or AI answering services, you have probably noticed that prices are hard to compare. Some tools advertise a low monthly fee; others quote four figures. Both can be fair prices, because they are often selling different things. This guide explains the two pricing models you will run into, what actually drives the cost, and how to estimate how many minutes your own phone line needs before you talk to anyone.",
      },
      {
        p: "We use Calvo's own published prices as the worked example, because they are the numbers we can stand behind. We do not quote other vendors' prices here: they change often, and you should check them on each vendor's own site.",
      },
      { h2: "The short answer" },
      {
        p: "An AI receptionist is usually priced in one of two ways. In a self-configure (self-serve) model you pay a software subscription and set the agent up yourself. In a managed model the provider builds, connects and maintains the agent for you, and the monthly price includes that work. At Calvo the two look like this:",
      },
      {
        table: {
          head: ["Plan", "Model", "Price per month", "Minutes included"],
          rows: [
            ["Starter", "Self-configure", "$100", "150"],
            ["Growth", "Self-configure", "$150", "250"],
            ["Scale", "Self-configure", "$200", "400"],
            ["Pilot", "Managed", "$1,000", "3,000"],
            ["Standard", "Managed", "$1,700", "5,600"],
            ["Pro", "Managed", "$2,500", "8,150"],
          ],
          caption: "Calvo's published monthly plans. The Pilot is a 30-day pilot with a full refund if there is no measurable improvement.",
        },
      },
      {
        p: "The gap between $200 and $1,000 is not a markup on the same product. It is the difference between buying a tool and buying a service that is run for you.",
      },
      { h2: "Model 1: self-configure AI receptionist cost" },
      {
        p: "On a self-configure plan you get the answering engine and a dashboard. You write down your services, hours and pricing, decide how calls should be routed, point your phone number at the agent and test it yourself. If something changes — new hours, a new service, a different person handling new enquiries — you update it.",
      },
      {
        p: "This is the cheapest way to get an AI answering calls, and it suits businesses with a light, predictable call volume and someone who is comfortable configuring software. At Calvo, self-configure plans run from $100/month for 150 minutes to $200/month for 400 minutes, and include answering, qualifying and routing, call transcripts and outcomes, and email support. Sign-in is for accounts that have already been provisioned, so new customers talk to the team first.",
      },
      { h3: "What you are paying for on a self-configure plan" },
      {
        ul: [
          "The answering engine and its included minutes.",
          "A dashboard to configure the agent and read call transcripts and outcomes.",
          "Support by email (priority email support on the higher tiers).",
        ],
      },
      { h3: "What you are not paying for" },
      {
        ul: [
          "Someone to build and test the agent around your business.",
          "A CRM integration that someone else maintains.",
          "Ongoing tuning against what your callers actually ask.",
        ],
      },
      { h2: "Model 2: managed answering service cost" },
      {
        p: "A managed plan moves that work to the provider. At Calvo the team takes your services, hours, pricing logic and escalation rules and turns them into a working agent, tests it against real call scenarios before it goes live, sets up and owns the CRM integration, tunes the agent weekly against real call outcomes, and runs the telephony, hosting and reporting. None of that is billed as an add-on or per seat.",
      },
      {
        p: "That is why managed plans start at $1,000/month (Pilot, 3,000 minutes), with Standard at $1,700/month (5,600 minutes) and Pro at $2,500/month (8,150 minutes). The Pro tier is designed for busy seasons and can be rotated back down afterwards.",
      },
      { h2: "What actually drives the price" },
      {
        ol: [
          "Minutes. Every plan includes a set number of answering minutes per month. More calls, or longer calls, need more minutes.",
          "Who does the setup. Configuring an agent well takes time: listing services, writing the answers to common questions, deciding escalation rules and testing them. Either you do it, or you pay someone to.",
          "Integration. Getting caller details and call outcomes into your CRM in real time is valuable, but it has to be set up and kept working when your CRM or process changes.",
          "Ongoing tuning. Callers ask things you did not expect. A managed service reviews real calls and adjusts the agent; on a self-serve tool, that is your job.",
          "Seasonality. Businesses with a peak season — tax season for accountants, for example — may need a bigger plan for a few months and a smaller one the rest of the year.",
        ],
      },
      { h2: "How to estimate your monthly minutes" },
      {
        p: "You can get a reasonable first estimate from three numbers you can find in your phone records or your own memory:",
      },
      {
        ul: [
          "How many inbound calls you get on a typical day.",
          "How long a typical call lasts, in minutes.",
          "How many days a month your phone line is busy.",
        ],
      },
      { note: "Monthly minutes ≈ calls per day × average call length (minutes) × days per month" },
      { h3: "Worked example (illustrative)" },
      {
        p: "These numbers are hypothetical, chosen only to show the arithmetic. They are not averages for any industry.",
      },
      {
        table: {
          head: ["Business", "Calls / day", "Avg. length", "Days / month", "Estimated minutes", "Plan with enough minutes"],
          rows: [
            ["Small cafe", "5", "1.5 min", "26", "195", "Growth (250)"],
            ["Busy service business", "12", "2.5 min", "22", "660", "Pilot (3,000)"],
            ["Accounting firm in peak season", "60", "2 min", "24", "2,880", "Pilot (3,000)"],
          ],
          caption: "Illustrative only. Real call lengths vary; check your own phone records.",
        },
      },
      {
        p: "Two cautions. First, if you are currently missing calls, your phone records undercount demand: missed callers often do not call back, and some never show up at all. Second, minutes are only half the decision. A business with modest volume may still prefer a managed plan because nobody on the team has time to build and maintain the agent.",
      },
      { h2: "What about going over your minutes?" },
      {
        p: "Ask every provider exactly what happens when you exceed your included minutes, and get it in writing. At Calvo, overage terms are set per plan and are not published on the site; rather than quote a number it cannot stand behind, the team confirms the exact terms with you on a call before you start.",
      },
      { h2: "Questions to ask any AI receptionist provider about cost" },
      {
        ul: [
          "Is setup included, or is it billed as professional services?",
          "Who builds and tests the agent, and against what scenarios?",
          "Is a CRM integration included, and who fixes it when it breaks?",
          "What happens when I go over my minutes?",
          "Is there a trial or a guarantee, and what counts as success?",
          "Can I keep my existing phone number?",
          "Can I move between plans, including down after a busy season?",
        ],
      },
      { h2: "Which model is right for you?" },
      {
        p: "Choose self-configure if your call volume is light, your business is simple to describe, and someone on your team will own the setup. Choose managed if calls are a meaningful source of revenue, your rules are more involved, you want the CRM integration handled, or you simply do not have the hours to build and maintain it. You can also start on self-configure and move up: at Calvo, self-configure plans can move to a managed plan at any time.",
      },
      {
        links: [
          { href: "/pricing", label: "See Calvo's plans and what each one includes" },
          { href: "/blog/ai-receptionist-vs-answering-service-vs-voicemail", label: "AI receptionist vs answering service vs voicemail" },
          { href: "/for-cafes", label: "How Calvo works for cafes" },
          { href: "/for-businesses", label: "How Calvo works for service businesses" },
        ],
      },
    ],
    faqs: [
      {
        q: "How much does an AI receptionist cost per month?",
        a: "It depends on the model. At Calvo, self-configure plans are $100 to $200 per month for 150 to 400 minutes, and managed plans, where the agent is built and run for you, are $1,000 to $2,500 per month for 3,000 to 8,150 minutes.",
      },
      {
        q: "Why is a managed AI answering service more expensive?",
        a: "Because the price includes work, not just software: building and testing the agent, the CRM integration, weekly tuning and running the telephony, hosting and reporting.",
      },
      {
        q: "How many minutes does my business need?",
        a: "Multiply calls per day by average call length in minutes by the days per month your line is busy. Treat the result as a first estimate, and remember that missed calls are not in your records.",
      },
      {
        q: "What happens if I go over my included minutes?",
        a: "At Calvo, overage terms are set per plan and confirmed with you on a call before you start. With any provider, ask for the terms in writing.",
      },
    ],
  },

  /* ───────────────────────────── 2. Comparison ───────────────────────────── */
  {
    slug: "ai-receptionist-vs-answering-service-vs-voicemail",
    title: "AI receptionist vs answering service vs voicemail: which fits a small business?",
    description:
      "A plain comparison of voicemail, message-taking answering services and AI receptionists: what each does with a call, where each falls short, and how to choose.",
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    draft: true,
    eyebrow: "Comparison",
    blocks: [
      {
        p: "When the phone rings and nobody can pick up, a small business has three common options: let it go to voicemail, pay an answering service to take a message, or use an AI receptionist that handles the call itself. They are often lumped together, but they do very different things with the caller. This guide compares them on what matters — what happens to the call — so you can pick the one that fits how your business runs.",
      },
      { h2: "What each option does with a call" },
      { h3: "Voicemail" },
      {
        p: "Voicemail records a message if the caller chooses to leave one. It costs little or nothing and is always available. Its weakness is that it depends entirely on the caller's patience: some callers hang up rather than leave a message, and those who do then wait for a callback. By the time you call back, they may have called someone else.",
      },
      { h3: "Message-taking answering service" },
      {
        p: "A traditional answering service puts a person or a basic system on the line to take a message: who called, their number, and what they want. That is friendlier than voicemail, because the caller speaks to someone. But the call is still queued, not resolved. Someone at your business has to read the message and call back before anything happens.",
      },
      { h3: "AI receptionist" },
      {
        p: "An AI receptionist answers the call and handles it. Calvo, for example, answers, qualifies the caller and routes or escalates them on rules you set, using an agent trained on your services, hours and pricing logic. It can answer the routine questions on the spot, capture the details of a new enquiry, and put the caller through to a person when your rules say a person should take it. Every call is logged and transcribed.",
      },
      { h2: "Side-by-side comparison" },
      {
        table: {
          head: ["", "Voicemail", "Message-taking service", "AI receptionist"],
          rows: [
            ["Answers the call live", "No", "Yes", "Yes"],
            ["Answers common questions", "No", "Sometimes, from a script", "Yes, from what you configure"],
            ["Qualifies the caller", "No", "Basic details only", "Yes, with the questions you choose"],
            ["Routes or escalates to a person", "No", "Usually passes a message", "Yes, on rules you set"],
            ["Call is resolved or queued", "Queued, if a message is left", "Queued", "Resolved or routed"],
            ["Record of the call", "Audio message", "Written message", "Log and transcript of every call"],
            ["Available after hours", "Yes", "Depends on the service", "Yes, 24/7"],
            ["Phone tree / “press 1”", "No", "No", "No (Calvo uses natural conversation)"],
          ],
          caption: "Capabilities in general terms. Check any specific provider's features and prices on its own site.",
        },
      },
      { h2: "Where each option falls short" },
      {
        ul: [
          "Voicemail loses any caller who will not leave a message, and delays everyone else.",
          "A message-taking service adds a human voice but still leaves the work for later; it is only as useful as how fast you return the calls.",
          "An AI receptionist is only as good as what it knows about your business. It needs to be configured and tested properly, and some calls should always go to a person. Calvo is not a substitute for a person where a call is urgent, medical, legal or safety-critical — that is what escalation rules are for.",
        ],
      },
      { h2: "How to choose" },
      { h3: "Voicemail is enough if…" },
      {
        p: "You rarely miss calls, callers are mostly existing customers who will happily wait, and a missed call does not cost you work.",
      },
      { h3: "A message-taking service fits if…" },
      {
        p: "You want a person's voice on the line, most calls need your personal attention anyway, and you can reliably return calls quickly.",
      },
      { h3: "An AI receptionist fits if…" },
      {
        p: "Calls are a real source of new business, many of them are routine questions, your team cannot pick up during busy periods, or you want every call logged and transcribed. It is especially useful when the phone rings hardest at exactly the times nobody can answer it — the dinner rush, the morning coffee line, the weeks before a tax deadline.",
      },
      { h2: "What to look for in an AI receptionist" },
      {
        ol: [
          "Trained on your business, not a generic script — your services, hours, pricing logic and the questions your callers actually ask.",
          "Escalation on your rules, so you decide which calls always reach a human.",
          "Natural conversation rather than a phone tree.",
          "A transcript and outcome for every call, in a dashboard your team will check.",
          "CRM sync if you use one.",
          "Keeping your existing phone number.",
          "Clear pricing, including what happens when you go over your minutes.",
        ],
      },
      { h2: "What changes for your callers" },
      {
        p: "It helps to picture the same call under each option. A prospective customer rings at 6:30 in the evening with a question and a job they want done this week.",
      },
      {
        ul: [
          "With voicemail, they hear a greeting and a beep. If they leave a message, they wait until you call back the next day; if they do not, you never learn they called.",
          "With a message-taking service, someone answers, writes down their name, number and request, and promises a callback. The caller has been heard, but the question is still open.",
          "With an AI receptionist, the call is answered, their question is answered from what you configured, their details and the job are captured, and — if your rules say so — the call is put through to a person. The transcript is waiting in your dashboard.",
        ],
      },
      {
        p: "None of these options is wrong for every business. The useful question is how much a delayed or lost call costs you, and how often it happens.",
      },
      { h2: "Switching without disrupting your phone number" },
      {
        p: "A common worry is that changing how calls are answered means changing your number. With Calvo it does not: calls are pointed at your Calvo agent, so the number your customers already have keeps working, and on a managed plan the team sets that up for you. Before switching any service, check the same thing with the provider, along with how you can switch back.",
      },
      { h2: "Five questions to ask before you decide" },
      {
        ol: [
          "How many calls did we miss last month, and at what times of day?",
          "Which of our calls are routine, and which genuinely need one of us?",
          "How quickly do we actually return messages today?",
          "Who on the team will own the setup and keep it up to date?",
          "Which calls must always reach a person, no matter what?",
        ],
      },
      {
        p: "If the answers show frequent misses, mostly routine calls and slow callbacks, an AI receptionist is likely to help. If almost every call needs a person's judgement, a human answering service or better call coverage may matter more.",
      },
      { h2: "A note on cost" },
      {
        p: "Voicemail is the cheapest option. Pricing for answering services and AI receptionists differ widely, so compare what is included rather than headline prices. Calvo's own plans range from $100/month (self-configure, 150 minutes) to $2,500/month (managed, 8,150 minutes); our cost guide explains why.",
      },
      {
        links: [
          { href: "/blog/ai-receptionist-cost", label: "How much does an AI receptionist cost?" },
          { href: "/pricing", label: "Calvo pricing and plans" },
          { href: "/for-restaurants", label: "AI answering for restaurants" },
          { href: "/for-businesses", label: "AI receptionist for service businesses" },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between an AI receptionist and an answering service?",
        a: "A message-taking service writes down who called so someone can call them back. An AI receptionist handles the call itself: it answers, qualifies the caller, and routes or escalates them on rules you set.",
      },
      {
        q: "Is an AI receptionist better than voicemail?",
        a: "For businesses that win work by phone, usually yes, because it talks to callers while they are still interested instead of relying on them to leave a message and wait.",
      },
      {
        q: "Can an AI receptionist handle every call?",
        a: "No, and it should not try. Calls that are urgent, sensitive or need a professional's judgement should be escalated to a person on rules you set.",
      },
    ],
  },

  /* ───────────────────────────── 3. CPA ───────────────────────────── */
  {
    slug: "cpa-firm-tax-season-phone-calls",
    title: "How CPA firms can handle tax-season phone calls without hiring seasonal staff",
    description:
      "A practical playbook for accounting firms: the calls that spike in tax season, which ones need a person, how to measure missed calls, and where an AI receptionist fits.",
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    draft: true,
    eyebrow: "For CPA firms",
    blocks: [
      {
        p: "Every accounting firm knows the pattern. For most of the year the phone is manageable. Then tax season arrives, call volume climbs, and it climbs at exactly the moment partners and staff have the least time to answer. The usual fixes — hiring a seasonal receptionist, asking staff to cover the phones, or letting calls go to voicemail — all have costs. This playbook walks through a different approach: understand which calls you get, decide which ones need a person, measure what you are missing, and let an AI receptionist handle the rest.",
      },
      { h2: "Step 1: Know which calls spike in tax season" },
      {
        p: "Start by sorting your calls into types. For many firms, the tax-season spike is made of a handful of recurring requests:",
      },
      {
        ul: [
          "Filing extension questions.",
          "“Where is my return?” and other status calls.",
          "Questions about what documents to send and how to get them to you.",
          "Deadline and office-hours questions, especially if your hours change during the season.",
          "New-client enquiries from people who need a preparer now.",
          "Appointment requests and reschedules.",
          "Calls about a tax notice or other urgent, sensitive issues.",
        ],
      },
      {
        p: "Most of these are routine. They need an accurate answer or a correctly logged request, not a partner's time. A few — a notice, an audit, an upset client — need a person every time.",
      },
      { h2: "Step 2: Decide what must reach a human" },
      {
        p: "Before you change anything about how calls are answered, write down your escalation rules. This is the most important step, because it protects client trust. Rules firms commonly choose include:",
      },
      {
        ol: [
          "Any caller who mentions a notice, an audit or a penalty is put through to a person.",
          "Existing clients go to their account manager; if that person is busy, the request is logged and routed to them.",
          "New-client enquiries that meet your criteria go to whoever handles intake.",
          "Questions that need professional judgement are never answered by the front line — they are routed.",
          "After hours, calls are answered and logged for the team to pick up next morning.",
        ],
      },
      {
        p: "Whatever handles your phones — a person, a service or an AI — should follow these rules exactly.",
      },
      { h2: "Step 3: Measure your missed calls" },
      {
        p: "You cannot fix what you do not measure. Your phone system or carrier can usually show answered and unanswered inbound calls. From that you can work out a missed call rate:",
      },
      { note: "Missed call rate = unanswered inbound calls ÷ total inbound calls" },
      {
        p: "Look at it week by week through the season, and by time of day, and check whether the misses cluster — for example at lunchtime, late in the afternoon, at weekends or in the final weeks before a deadline. Where they cluster are the hours where extra coverage pays off. Keep in mind that the rate understates the problem, because some people who cannot get through never call back.",
      },
      { h2: "Step 4: Compare the options" },
      {
        table: {
          head: ["Option", "Strengths", "Trade-offs"],
          rows: [
            ["Seasonal receptionist", "A person on the phone; can learn your firm", "Hiring and training each season; one person can take one call at a time; limited hours"],
            ["Staff cover the phones", "No new hire; staff know the clients", "Pulls preparers away from returns at the busiest time"],
            ["Voicemail", "Free and always on", "Many callers hang up; every message becomes a callback"],
            ["AI receptionist", "Answers every call, 24/7; follows your rules; logs and transcribes calls", "Needs to be configured and tested well; sensitive calls must be escalated"],
          ],
        },
      },
      { h2: "Step 5: Where an AI receptionist fits" },
      {
        p: "An AI receptionist like Calvo is built to absorb exactly the routine part of the spike. It answers every call, regardless of volume or time of day. It can tell existing clients from new enquiries by asking, answer questions about deadlines, hours and documents from what your firm gives it, and route or escalate the rest on your rules. Every call is logged and transcribed, so partners can see what came in. On managed plans, caller details and outcomes sync to your CRM in real time.",
      },
      {
        p: "For accounting firms, Calvo's agent is configured for the firm alone — never a shared template — and tested against real call scenarios before it takes a live call. That matters, because a bad experience on the phone is a bad experience with your firm.",
      },
      { h3: "One firm's result" },
      {
        p: "One CPA firm client cut its missed call rate from 32% to 5% and attributed a 13% revenue lift to the calls it recovered. Those are one client's numbers rather than a guarantee, but they show the kind of change worth measuring in your own firm.",
      },
      { h2: "Step 6: Plan for the season, not the year" },
      {
        p: "Tax season is temporary, so your phone coverage can be too. Calvo's managed Pro plan is designed for spike seasons and can be rotated back down afterwards. Firms trying an AI receptionist for the first time usually start on the Pilot: $1,000/month with 3,000 minutes, a 30-day pilot with a full refund if there is no measurable improvement. Agree up front what counts as improvement — your missed call rate from Step 3 is a natural measure.",
      },
      { h2: "Step 7: Tell clients what to expect" },
      {
        p: "Clients notice when the phone experience changes, so tell them before the season starts. A short line in your engagement letters or reminder emails is enough: calls are now answered at any hour, routine requests are logged and routed to their account manager, and anything urgent still reaches a person. Clients who know that their call will be logged and routed are less likely to call three times about the same return.",
      },
      { h2: "Step 8: Review after the season" },
      {
        p: "When the deadline passes, look back while the season is fresh. Compare this season's missed call rate with last season's. Read a sample of call transcripts to see which questions came up most and whether the answers were right. Check whether your escalation rules sent the right calls to people, and adjust them for next year. Then decide what coverage you need for the quieter months: on a managed plan you can rotate the Pro tier back down to a smaller plan.",
      },
      {
        p: "The firms that get the most from any change to their phones are the ones that measure it. A clear before-and-after number is worth more than any general claim — including ours.",
      },
      { h2: "A checklist before the season starts" },
      {
        ul: [
          "List your call types and the answer or action for each.",
          "Write down your escalation rules.",
          "Pull last season's answered and unanswered calls and calculate your missed call rate.",
          "Confirm your seasonal office hours and deadline dates.",
          "Decide how new-client enquiries should be screened and who gets them.",
          "Check your call-recording notice and consent obligations.",
          "Set a target for missed calls and a date to review it.",
        ],
      },
      {
        links: [
          { href: "/for-cpa-firms", label: "How Calvo works for CPA and accounting firms" },
          { href: "/pricing", label: "Calvo plans, including the 30-day pilot" },
          { href: "/blog/ai-receptionist-cost", label: "What an AI receptionist costs" },
          { href: "/blog/ai-receptionist-vs-answering-service-vs-voicemail", label: "AI receptionist vs answering service vs voicemail" },
        ],
      },
    ],
    faqs: [
      {
        q: "How can a CPA firm handle more calls in tax season without hiring?",
        a: "Sort calls by type, set clear rules for what must reach a person, and let an AI receptionist answer and route the routine calls 24/7 so staff stay on returns.",
      },
      {
        q: "Should an AI receptionist answer tax questions?",
        a: "No. It should answer from the information your firm provides — hours, deadlines, document processes — and route anything that needs professional judgement to a person.",
      },
      {
        q: "How do I measure missed calls at my firm?",
        a: "Divide unanswered inbound calls by total inbound calls, week by week and by time of day, using your phone system's records.",
      },
      {
        q: "What results has a CPA firm seen with Calvo?",
        a: "One CPA firm client cut their missed call rate from 32% to 5% and attributed a 13% revenue lift to the calls they recovered. Those are one client's numbers rather than a guarantee.",
      },
    ],
  },
];

export const publishedPosts = () => POSTS.filter((p) => !p.draft);
