export const SITE = {
  name: "Calvo",
  url: "https://getcalvo.com",
  tagline: "AI calling agents, custom-trained per business.",
  phone: { label: "+1 (480) 480-6524", href: "tel:+14804806524" },
  whatsapp: { label: "+1 (425) 477-8523", href: "https://wa.me/14254778523" },
  signIn: "https://agents.getcalvo.com/",
  formerly: "Digivixo",
};

export const NAV = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "What you get", href: "/#what-you-get" },
  { label: "Results", href: "/#results" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export type Line = { who: "Caller" | "Calvo"; text: string };

export type Industry = {
  slug: string;
  name: string;
  short: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  lede: string;
  metaTitle: string;
  metaDescription: string;
  callLabel: string;
  transcript: Line[];
  problemsTitle: string;
  problems: { title: string; body: string }[];
  handles: string[];
  showResult?: boolean;
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "for-cpa-firms",
    name: "CPA & Accounting Firms",
    short: "CPA firms",
    eyebrow: "For CPA & accounting firms",
    title: "Your firm stops losing calls at the",
    titleAccent: "worst time of year.",
    lede: "Calvo answers, qualifies, and routes client calls with the accuracy your clients expect — trained on how your firm actually works.",
    metaTitle: "AI Receptionist for CPA & Accounting Firms | Calvo",
    metaDescription:
      "AI answering service for accounting firms. Handle tax season call volume without adding front desk staff, trained on your services, deadlines and clients.",
    callLabel: "Inbound · tax season",
    transcript: [
      { who: "Caller", text: "Hi, I'm calling about my filing extension." },
      { who: "Calvo", text: "I can help with that. Are you an existing client of the firm?" },
      { who: "Caller", text: "Yes — since 2021." },
      { who: "Calvo", text: "Thank you. Your account manager is with a client, so I'm logging this and routing it to them now." },
    ],
    problemsTitle: "What firm partners tell us",
    problems: [
      { title: "Peak-season overflow", body: "Missed calls stack up during tax season, exactly when every client needs an answer." },
      { title: "A front desk buried in status calls", body: "Routine scheduling and “where is my return?” calls eat the hours your staff need for real work." },
      { title: "No room for a bad AI experience", body: "Client trust depends on professional, accurate call handling. Calvo is tested against your real scenarios before it goes live." },
    ],
    handles: ["Extension & deadline questions", "New-client intake", "Appointment booking", "Document status routing", "Partner escalation", "After-hours coverage"],
    showResult: true,
  },
  {
    slug: "for-restaurants",
    name: "Restaurants",
    short: "Restaurants",
    eyebrow: "For restaurants",
    title: "The phone stops competing with your",
    titleAccent: "dining room.",
    lede: "Calvo takes reservations and answers questions through the dinner rush — trained on your menu, your hours, and how you seat.",
    metaTitle: "AI Answering Service for Restaurants | Calvo",
    metaDescription:
      "AI phone answering for restaurants. Calvo takes reservation and takeout calls through the dinner rush, 24/7, so your staff stay on the floor.",
    callLabel: "Inbound · Friday 7:42 pm",
    transcript: [
      { who: "Caller", text: "Hi — do you have a table for four tonight, around eight?" },
      { who: "Calvo", text: "Let me check. I can do 8:15 on the patio or 8:45 inside. Which would you prefer?" },
      { who: "Caller", text: "8:15 on the patio is perfect." },
      { who: "Calvo", text: "Done — four at 8:15 on the patio. I'll text you a confirmation now." },
    ],
    problemsTitle: "What restaurant owners tell us",
    problems: [
      { title: "Reservations lost in the rush", body: "The phone rings hardest at 7 pm — when nobody can step away from the floor to answer it." },
      { title: "Staff stretched across two jobs", body: "Servers and hosts can't take a phone order and run a table at the same time." },
      { title: "Accuracy matters", body: "Orders, party sizes and allergies need to be captured fast and right, every time." },
    ],
    handles: ["Reservations & changes", "Takeout questions", "Hours & directions", "Menu & allergy questions", "Private dining enquiries", "Large-party escalation"],
  },
  {
    slug: "for-cafes",
    name: "Cafes",
    short: "Cafes",
    eyebrow: "For cafes",
    title: "A two-person team can't work the bar",
    titleAccent: "and the phone.",
    lede: "Calvo picks up during the rush — orders, hours, catering questions — trained on your menu and how you actually run the counter.",
    metaTitle: "AI Receptionist & Call Answering for Cafes | Calvo",
    metaDescription:
      "AI phone answering for cafes. Calvo handles order, opening hours and catering enquiry calls through the morning rush, so a small team is not stuck on the phone.",
    callLabel: "Inbound · morning rush",
    transcript: [
      { who: "Caller", text: "Hey, do you do catering for office meetings?" },
      { who: "Calvo", text: "We do — coffee boxes and pastry trays for 10 to 40 people. How many are you expecting?" },
      { who: "Caller", text: "About twenty, next Tuesday." },
      { who: "Calvo", text: "Great. I've taken your details and the manager will confirm the order with you by this afternoon." },
    ],
    problemsTitle: "What cafe owners tell us",
    problems: [
      { title: "Peak hours, small team", body: "The morning rush is when the phone rings most — and when nobody behind the bar has a free hand." },
      { title: "The same questions, all day", body: "Opening hours, oat milk, parking, gluten-free. Calvo answers them so your team doesn't have to." },
      { title: "Catering leads slipping away", body: "The big orders come in by phone. Calvo captures every one and hands it to the right person." },
    ],
    handles: ["Opening hours", "Menu & dietary questions", "Catering enquiries", "Order questions", "Event bookings", "Owner escalation"],
  },
  {
    slug: "for-businesses",
    name: "General Service Businesses",
    short: "Service businesses",
    eyebrow: "For service businesses",
    title: "Every inbound call gets",
    titleAccent: "answered.",
    lede: "If your business runs on the phone, Calvo makes sure the phone runs — custom-trained on your services, your hours, your edge cases.",
    metaTitle: "AI Receptionist for Small Business | 24/7 Answering | Calvo",
    metaDescription:
      "A virtual receptionist that never misses a call. Calvo answers, qualifies and routes every inbound call 24/7, trained on your services, hours and pricing logic.",
    callLabel: "Inbound · after hours",
    transcript: [
      { who: "Caller", text: "Hi, I need a quote for a job this week." },
      { who: "Calvo", text: "Happy to help. Can I get the address and a quick description of the work?" },
      { who: "Caller", text: "It's 14 Elm Street — a leaking pipe under the kitchen sink." },
      { who: "Calvo", text: "Got it. I've booked you a call-back first thing tomorrow and sent the details to the team." },
    ],
    problemsTitle: "What business owners tell us",
    problems: [
      { title: "Missed calls are missed revenue", body: "Every call you don't pick up goes to whoever does — usually a competitor." },
      { title: "Voicemail doesn't convert", body: "Most callers hang up instead of leaving a message. Calvo talks to them while they're still interested." },
      { title: "Edge cases need a human", body: "Calvo handles the routine and escalates exactly when your rules say a person should step in." },
    ],
    handles: ["Quotes & enquiries", "Appointment booking", "Job intake", "Service-area questions", "Urgent escalation", "After-hours coverage"],
  },
];

export const STEPS = [
  { title: "Tell us how your business runs", body: "We learn your services, hours, pricing logic, and the specific questions your callers actually ask." },
  { title: "We build and train your agent", body: "Your Calvo agent is custom-configured — not a shared template — and tested against real call scenarios before it goes live." },
  { title: "Calvo answers, every call", body: "Your agent handles inbound calls 24/7, escalating to a human exactly when it should." },
  { title: "You see everything", body: "Transcripts, call outcomes, and performance are all visible in your dashboard." },
];

export type Plan = {
  name: string;
  note: string;
  price: number;
  minutes: string;
  features: string[];
  cta: { label: string; href: string };
  badge?: string;
  highlight?: boolean;
  footnote?: string;
};

export const SELF_PLANS: Plan[] = [
  {
    name: "Starter",
    note: "Lightest call volume",
    price: 100,
    minutes: "150",
    features: ["Set up your own agent in the dashboard", "Answering, qualifying, and routing", "Call transcripts and outcomes", "Email support"],
    cta: { label: "Sign in to get started", href: SITE.signIn },
  },
  {
    name: "Growth",
    note: "Steady call volume",
    price: 150,
    minutes: "250",
    features: ["Everything in Starter", "More included minutes for a busier line", "Priority email support"],
    cta: { label: "Sign in to get started", href: SITE.signIn },
    highlight: true,
  },
  {
    name: "Scale",
    note: "Busiest self-serve tier",
    price: 200,
    minutes: "400",
    features: ["Everything in Growth", "Highest self-serve minute allowance", "Move to a managed plan whenever you want"],
    cta: { label: "Sign in to get started", href: SITE.signIn },
  },
];

export const MANAGED_PLANS: Plan[] = [
  {
    name: "Pilot",
    note: "Start here",
    price: 1000,
    minutes: "3,000",
    features: ["30-day risk-free pilot", "Full refund guarantee", "24/7 AI coverage", "Custom agent training", "Real-time CRM sync"],
    cta: { label: "Start with a pilot", href: "#book-a-demo" },
    badge: "Best for first-timers",
    footnote: "30-day pilot · Full refund if no measurable improvement",
  },
  {
    name: "Standard",
    note: "After your pilot",
    price: 1700,
    minutes: "5,600",
    features: ["Real-time dashboard", "24/7 AI coverage", "Weekly optimization", "48hr setup", "Custom agent training"],
    cta: { label: "Book a demo", href: "#book-a-demo" },
  },
  {
    name: "Pro",
    note: "After your pilot",
    price: 2500,
    minutes: "8,150",
    features: ["Everything in Standard", "Priority support", "Spike season ready", "Rotate back anytime"],
    cta: { label: "Book a demo", href: "#book-a-demo" },
    badge: "★ Peak season · Most popular",
    highlight: true,
  },
];

export const WHY = [
  { title: "We build and configure the agent", body: "You do not write prompts, record greetings, or map call flows. We take your services, hours, pricing logic, and escalation rules and turn them into a working agent." },
  { title: "We own the CRM integration", body: "Calls, outcomes, and caller details sync to your CRM in real time. We set the integration up and we keep it working when your CRM or your process changes." },
  { title: "We keep tuning it after launch", body: "Weekly optimization against your real call outcomes, not a one-time setup you are then left to maintain yourself." },
  { title: "Telephony, hosting, and reporting are ours to run", body: "Numbers, call handling, transcripts, and the dashboard are all part of the service. There is no separate infrastructure bill and no per-seat licence." },
];

export const FAQ = [
  { q: "What is an AI receptionist?", a: "Calvo is an AI receptionist and answering service. It answers your inbound calls, qualifies the caller, and routes or escalates them — trained on how your specific business runs rather than a generic script." },
  { q: "How much does an AI receptionist cost?", a: "There are two products. Self-configure plans are $100/month for 150 minutes, $150/month for 250 minutes, and $200/month for 400 minutes. Managed plans, where we build and run the agent for you, are $1,000/month for 3,000 minutes (Pilot), $1,700/month for 5,600 minutes (Standard), and $2,500/month for 8,150 minutes (Pro)." },
  { q: "What is the difference between the self-configure and managed plans?", a: "On a self-configure plan you set your own agent up in the dashboard and point your calls at it. On a managed plan we do that work: we configure the agent, own the CRM integration, and keep tuning it after launch. Same answering engine, different amount of work on your side." },
  { q: "Why are the managed plans so much more expensive?", a: "Because they are run for you rather than sold as software. Building and configuring the agent, the CRM integration, weekly optimization against real call outcomes, and the telephony, hosting and reporting are all included in every managed plan rather than billed as add-ons, per seat, or as professional services." },
  { q: "Is there a trial or a guarantee?", a: "The Pilot plan is a 30-day pilot with a full refund if there is no measurable improvement. What counts as measurable improvement is agreed with you up front — ask us and we will put it in writing." },
  { q: "How is the AI receptionist trained on my business?", a: "It learns your service list, your hours, your pricing logic, and the specific questions your callers actually ask. It is configured for your business alone, never a shared template, and tested against real call scenarios before it takes a live call." },
  { q: "Does the AI receptionist integrate with my CRM?", a: "Yes. On managed plans, calls, outcomes and caller details sync to your CRM in real time, and we set the integration up and maintain it when your CRM or process changes." },
  { q: "Does an AI receptionist sound like a robot?", a: "It is built for natural, low-latency conversation rather than an IVR menu — no phone trees and no “press 1 for”." },
  { q: "What happens when the AI cannot handle a call?", a: "It escalates to a person, on rules you set. You decide which situations should always reach a human." },
  { q: "Do I get call recordings and transcripts?", a: "Yes. Every call is logged and transcribed, with outcomes and performance visible in your dashboard." },
  { q: "Can it answer calls 24/7, after hours and at weekends?", a: "Yes, agents answer 24/7 regardless of call volume or time of day." },
  { q: "How quickly can an AI answering service go live?", a: "The Standard managed plan quotes 48-hour setup. Timing for your business depends on how much configuration it needs, so confirm it with us on a call." },
  { q: "What kinds of businesses use an AI answering service?", a: "Accounting and CPA firms are where Calvo has the deepest track record. It also answers for restaurants, cafes, and general service businesses — the agent is rebuilt around each one." },
  { q: "Do you have results you can share?", a: "One CPA firm client cut their missed call rate from 32% to 5% and attributed a 13% revenue lift to the calls they recovered. Those are one client's numbers rather than a guarantee." },
  { q: "What happens if I go over my included minutes?", a: "Overage terms are set per plan and are not published on the site. Rather than quote a number we cannot stand behind, we confirm the exact terms with you on a call before you start." },
  { q: "Can I move between plans?", a: "Yes. Self-configure plans can move up to a managed plan at any time, and the managed Pro tier is designed to be rotated back down after a peak season." },
  { q: "What is the difference between an AI receptionist and an answering service?", a: "A message-taking service writes down who called so someone can call them back. Calvo handles the call itself: it answers, qualifies the caller, and routes or escalates them on rules you set, using an agent trained on your services, hours and pricing logic. The call is resolved rather than queued." },
  { q: "Do I have to change my phone number?", a: "No. Calls are pointed at your Calvo agent, so the number your customers already have keeps working. On a managed plan we set that up for you." },
];

export const HOME_TRANSCRIPT: Line[] = [
  { who: "Caller", text: "Hi — I need to talk to someone about getting set up." },
  { who: "Calvo", text: "Of course. Are you an existing client, or is this your first call with us?" },
  { who: "Caller", text: "First time." },
  { who: "Calvo", text: "Thanks. I have your number and what you need — putting you through to the right person now." },
];

export const MARQUEE = ["Answers on the first ring", "Trained on your business", "Never on hold", "Books while you work", "Escalates when it should", "Every call accounted for"];
