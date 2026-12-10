import type { Line } from "./site";

export type QA = { q: string; a: string };

export type Industry = {
  slug: string;
  name: string;
  short: string;
  vertical: string; // GA4 "vertical" parameter
  eyebrow: string;
  title: string;
  titleAccent: string;
  lede: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  callLabel: string;
  transcript: Line[];
  problemsTitle: string;
  problems: { title: string; body: string }[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  callTypesTitle: string;
  callTypes: { title: string; body: string }[];
  sampleCalls: { label: string; lines: Line[]; note: string }[];
  decideIntro: string;
  decide: string[];
  costTitle: string;
  cost: string;
  faqs: QA[];
  blogSlug: string;
  showResult?: boolean;
};

export const INDUSTRIES: Industry[] = [
  /* ─────────────────────────── CPA ─────────────────────────── */
  {
    slug: "for-cpa-firms",
    name: "CPA & Accounting Firms",
    short: "CPA firms",
    vertical: "cpa",
    eyebrow: "AI receptionist for CPA & accounting firms",
    title: "Your firm stops losing calls at the",
    titleAccent: "worst time of year.",
    lede: "Calvo answers, qualifies, and routes client calls with the accuracy your clients expect — trained on how your firm actually works.",
    metaTitle: "AI Receptionist for CPA & Accounting Firms | Calvo",
    metaDescription:
      "AI answering service for accounting firms. Handle tax season call volume without adding front desk staff, trained on your services, deadlines and clients.",
    serviceType: "AI receptionist and answering service for CPA and accounting firms",
    callLabel: "Inbound · tax season",
    transcript: [
      { who: "Caller", text: "Hi, I'm calling about my filing extension." },
      { who: "Calvo", text: "I can help with that. Are you an existing client of the firm?" },
      { who: "Caller", text: "Yes — since 2021." },
      { who: "Calvo", text: "Thank you. Your account manager is with a client, so I'm logging this and routing it to them now." },
    ],
    problemsTitle: "What firm partners tell us",
    problems: [
      {
        title: "Missed calls during the tax-season peak",
        body: "Call volume climbs exactly when partners and staff are deepest in returns. The phone rings through lunch, into the evening and over the weekend, and every unanswered call is a client wondering whether their filing is on track.",
      },
      {
        title: "A front desk buried in routine calls",
        body: "Scheduling, “did you get my documents?” and “where is my return?” calls are simple, but they come in all day and pull your front desk away from the work that needs a person.",
      },
      {
        title: "No room for a bad AI experience",
        body: "Accounting clients trust you with their finances. Call handling has to be professional and accurate, so your Calvo agent is configured for your firm alone and tested against real call scenarios before it takes a live call.",
      },
    ],
    stepsTitle: "How Calvo is set up for an accounting firm",
    steps: [
      {
        title: "You walk us through the firm",
        body: "Which services you offer, which clients belong to which account manager, your office hours, the deadlines clients ask about, and the questions your front desk answers ten times a day.",
      },
      {
        title: "We build an agent for your firm only",
        body: "Your agent learns how to tell existing clients from new enquiries, what to say about extensions and document drop-offs, and which calls must go straight to a person. It is tested against real tax-season scenarios before go-live.",
      },
      {
        title: "Calvo answers every line, every hour",
        body: "Clients reach a natural voice instead of voicemail or a phone tree, at 9 a.m. on a Monday or 9 p.m. the week before a deadline. Calls that need a professional are routed or escalated on your rules.",
      },
      {
        title: "Partners see what happened",
        body: "Every call is logged and transcribed with its outcome, so you can see who called, what they needed and where it went. On managed plans, caller details and outcomes sync to your CRM in real time.",
      },
    ],
    callTypesTitle: "Calls Calvo handles for CPA firms",
    callTypes: [
      { title: "Filing extension questions", body: "Takes the client's details and the question, then logs it and routes it to the right account manager." },
      { title: "“Where is my return?” status calls", body: "Identifies the caller as an existing client and passes the request to the person who owns the file, instead of interrupting whoever happens to be free." },
      { title: "Document and drop-off questions", body: "Answers how and when clients can get documents to you, using the process you gave us." },
      { title: "Deadline and office-hours questions", body: "Gives the dates and hours you configured, including any extended tax-season hours." },
      { title: "New-client enquiries", body: "Asks the screening questions you choose — type of return, business or personal, timeline — and routes qualified prospects to a partner." },
      { title: "Appointment requests", body: "Captures who needs a meeting, about what, and when they are available, and logs it for your team." },
      { title: "Notices and other sensitive calls", body: "A caller with a tax notice or an urgent issue can always be put through to a person, if that is the rule you set." },
      { title: "After-hours and weekend calls", body: "Answers 24/7, so the client who calls on Sunday night is heard and logged instead of reaching voicemail." },
    ],
    sampleCalls: [
      {
        label: "Existing client · extension",
        lines: [
          { who: "Caller", text: "Hi, I'm calling about my filing extension." },
          { who: "Calvo", text: "I can help with that. Are you an existing client of the firm?" },
          { who: "Caller", text: "Yes — since 2021." },
          { who: "Calvo", text: "Thank you. Your account manager is with a client, so I'm logging this and routing it to them now." },
        ],
        note: "The agent confirms the caller is a client before routing, so the account manager gets a logged request rather than a missed call.",
      },
      {
        label: "New enquiry · small business owner",
        lines: [
          { who: "Caller", text: "Hello — I run a small landscaping company and I need someone to do my business taxes this year." },
          { who: "Calvo", text: "Thanks for calling. Is this for the business return, your personal return, or both?" },
          { who: "Caller", text: "Both, ideally." },
          { who: "Calvo", text: "Understood. I've noted that, with your name and number, and I'm passing it to one of the partners who handles new business clients." },
        ],
        note: "Screening questions are the ones your firm chooses. The agent qualifies the enquiry and hands it to the person who takes on new clients.",
      },
    ],
    decideIntro: "You set the rules. Firms commonly choose options like these, and you can change them as the season changes:",
    decide: [
      "Calls from existing clients go to their account manager; if that person is busy, the request is logged and routed to them.",
      "Any caller who mentions a notice, an audit or a penalty is put through to a person.",
      "New-client enquiries that meet your criteria go to the partner who handles intake.",
      "Partners' direct clients always reach a human during office hours.",
      "After hours, calls are answered, logged and transcribed for the team to pick up next morning.",
      "Questions that need a professional's judgement are never answered by the agent — they are routed.",
    ],
    costTitle: "What Calvo costs for an accounting firm",
    cost: "Most firms start on the managed Pilot — $1,000/month with 3,000 minutes and a 30-day pilot with a full refund if there is no measurable improvement — and agree up front what counts as improvement. The managed Pro tier is designed for spike seasons and can be rotated back down once filing season ends.",
    faqs: [
      {
        q: "Can an AI receptionist handle tax-season call volume?",
        a: "Yes. Calvo answers every call 24/7 regardless of call volume, so a spike in calls does not mean a spike in voicemail. The managed Pro plan is built for peak season and can be rotated back to a smaller plan afterwards.",
      },
      {
        q: "Will Calvo give tax advice to our clients?",
        a: "No. The agent answers from the information your firm gives it — services, hours, deadlines and processes. Questions that need a professional's judgement are routed or escalated to a person on rules you set.",
      },
      {
        q: "Can Calvo tell existing clients apart from new enquiries?",
        a: "Yes. It asks, as in the sample call above, and then routes existing clients to their account manager and new enquiries to whoever handles intake, following your rules.",
      },
      {
        q: "What happens when a client calls about a tax notice?",
        a: "You decide. Many firms set a rule that any call about a notice, audit or penalty is put straight through to a person. The call is still logged and transcribed.",
      },
      {
        q: "Can calls be routed to a specific account manager?",
        a: "Yes. Routing follows the rules you set. If the account manager is busy, the agent logs the request and routes it to them rather than letting the call drop.",
      },
      {
        q: "Do we have to change the firm's phone number?",
        a: "No. Calls are pointed at your Calvo agent, so the number your clients already have keeps working. On a managed plan we set that up for you.",
      },
      {
        q: "Are client calls recorded and transcribed?",
        a: "Every call is logged and transcribed, with outcomes visible in your dashboard. Your firm is responsible for any call-recording notice or consent your jurisdiction requires, and we provide the configuration to do it.",
      },
      {
        q: "What results has a CPA firm seen with Calvo?",
        a: "One CPA firm client cut their missed call rate from 32% to 5% and attributed a 13% revenue lift to the calls they recovered. Those are one client's numbers rather than a guarantee.",
      },
    ],
    blogSlug: "cpa-firm-tax-season-phone-calls",
    showResult: true,
  },

  /* ─────────────────────────── Restaurants ─────────────────────────── */
  {
    slug: "for-restaurants",
    name: "Restaurants",
    short: "Restaurants",
    vertical: "restaurants",
    eyebrow: "AI answering service for restaurants",
    title: "The phone stops competing with your",
    titleAccent: "dining room.",
    lede: "Calvo answers reservation and takeout calls through the dinner rush — trained on your menu, your hours, and how you seat.",
    metaTitle: "AI Answering Service for Restaurants | Calvo",
    metaDescription:
      "AI phone answering for restaurants. Calvo takes reservation and takeout calls through the dinner rush, 24/7, so your staff stay on the floor.",
    serviceType: "AI phone answering service for restaurants",
    callLabel: "Inbound · Friday 7:42 pm",
    transcript: [
      { who: "Caller", text: "Hi — do you have a table for four tonight, around eight?" },
      { who: "Calvo", text: "I can take that request. Can I get your name and a number in case the team needs to reach you?" },
      { who: "Caller", text: "Sam Ortiz, 555-0148." },
      { who: "Calvo", text: "Thanks, Sam — four people, tonight around eight. I've passed that to the host stand now." },
    ],
    problemsTitle: "What restaurant owners tell us",
    problems: [
      {
        title: "Reservation calls lost in the dinner rush",
        body: "The phone rings hardest between six and eight — the same hours nobody can step away from the floor. A call that rings out on a Friday night is usually a table that books somewhere else.",
      },
      {
        title: "Staff can't answer and serve at once",
        body: "Hosts and servers are seating guests, running plates and closing checks. Picking up the phone means someone in the dining room waits.",
      },
      {
        title: "Details have to be right",
        body: "Party size, time, name, a number to call back, a note about a birthday or an allergy — reservation and takeout details need to be captured quickly and accurately every time.",
      },
    ],
    stepsTitle: "How Calvo is set up for a restaurant",
    steps: [
      {
        title: "You tell us how the restaurant runs",
        body: "Opening hours, kitchen close, how you seat and how large parties work, your takeout process, the menu, parking, and the questions guests ask every night.",
      },
      {
        title: "We build an agent for your restaurant",
        body: "It learns your menu and policies and which calls the host or a manager should take, and it is tested against real dinner-rush calls before it goes live.",
      },
      {
        title: "Calvo picks up during service",
        body: "Guests reach a natural voice instead of a ringing phone, at lunch, at 7:45 on a Saturday or after you close. Calls you want handled by a person are routed on your rules.",
      },
      {
        title: "You see every call",
        body: "Each call is logged and transcribed with its outcome, so the host stand and managers can see what was asked and what needs follow-up.",
      },
    ],
    callTypesTitle: "Calls Calvo handles for restaurants",
    callTypes: [
      { title: "Reservation requests", body: "Captures party size, date, time, name and a callback number, and passes them to your team the way you choose." },
      { title: "Changes and cancellations", body: "Takes the details of the change so the host stand can update the book." },
      { title: "Takeout questions", body: "Answers what is on the menu, how pickup works and when the kitchen closes, from the information you provide." },
      { title: "Hours, directions and parking", body: "The questions that come in every night, answered the same way every time." },
      { title: "Menu and dietary questions", body: "Answers from the menu details you give us; allergy questions can be set to always reach a person." },
      { title: "Large parties and private dining", body: "Captures the date, group size and contact details and routes the enquiry to a manager." },
      { title: "Catering enquiries", body: "Takes the details of the event and passes them to whoever handles catering." },
      { title: "After-hours calls", body: "Answers when you are closed, so tomorrow's bookings are not lost to voicemail tonight." },
    ],
    sampleCalls: [
      {
        label: "Reservation request · Friday night",
        lines: [
          { who: "Caller", text: "Hi — do you have a table for four tonight, around eight?" },
          { who: "Calvo", text: "I can take that request. Can I get your name and a number in case the team needs to reach you?" },
          { who: "Caller", text: "Sam Ortiz, 555-0148." },
          { who: "Calvo", text: "Thanks, Sam — four people, tonight around eight. I've passed that to the host stand now." },
        ],
        note: "Illustrative call with a fictional guest. The agent captures the details and hands them to your team; how they reach the host stand is agreed when we set you up.",
      },
      {
        label: "Large party · enquiry",
        lines: [
          { who: "Caller", text: "We're planning a dinner for about eighteen people next month. Do you do groups that size?" },
          { who: "Calvo", text: "Groups that size go to our manager. What date are you thinking, and what's the best number to reach you?" },
          { who: "Caller", text: "The 14th, and this number is fine." },
          { who: "Calvo", text: "Got it — eighteen guests on the 14th. I've logged that and sent it to the manager to call you back." },
        ],
        note: "Large-party enquiries follow your rule — here, always routed to a manager rather than handled by the agent.",
      },
    ],
    decideIntro: "You choose how the agent behaves during and outside service. Restaurants commonly set rules like these:",
    decide: [
      "Parties above a size you choose always go to a manager.",
      "Allergy and dietary-restriction questions are always put through to a person.",
      "Private-dining and catering enquiries are logged and routed to the person who handles events.",
      "Complaints about a recent visit go straight to a manager.",
      "During service, calls from suppliers or staff are logged rather than put through.",
      "After closing, calls are answered and logged for the morning.",
    ],
    costTitle: "What Calvo costs for a restaurant",
    cost: "Restaurants can configure their own agent on a self-configure plan from $100/month (150 minutes), or have us build and run it on a managed plan, starting with the Pilot at $1,000/month with 3,000 minutes and a 30-day pilot with a full refund if there is no measurable improvement.",
    faqs: [
      {
        q: "Can Calvo take restaurant reservations by phone?",
        a: "Calvo answers reservation calls and captures the party size, date, time, name and a callback number, then passes them to your team the way you choose. Ask us on a call how this would work with the reservation tool you use.",
      },
      {
        q: "Does Calvo integrate with my POS or reservation platform?",
        a: "We do not list specific restaurant POS or reservation-platform integrations. On managed plans, calls, outcomes and caller details sync to your CRM in real time. Tell us which tools you use and we will tell you honestly what is possible.",
      },
      {
        q: "Can it answer menu and allergy questions?",
        a: "It answers menu questions from the information you give it. Many restaurants set a rule that allergy and dietary-restriction questions always go to a person, and you can do the same.",
      },
      {
        q: "What happens with large parties and private events?",
        a: "You choose. A common rule is that parties over a certain size, private dining and catering enquiries are logged with their details and routed to a manager.",
      },
      {
        q: "Will Calvo answer during the dinner rush and after we close?",
        a: "Yes. Agents answer 24/7 regardless of call volume or time of day, so calls are answered during service and after closing.",
      },
      {
        q: "Can guests still reach a manager?",
        a: "Yes. The agent escalates to a person on rules you set — for example complaints, large parties or anything you mark as always needing a human.",
      },
      {
        q: "Do we need a new phone number?",
        a: "No. Calls are pointed at your Calvo agent, so the number your guests already have keeps working. On a managed plan we set that up for you.",
      },
    ],
    blogSlug: "ai-receptionist-vs-answering-service-vs-voicemail",
  },

  /* ─────────────────────────── Cafes ─────────────────────────── */
  {
    slug: "for-cafes",
    name: "Cafes",
    short: "Cafes",
    vertical: "cafes",
    eyebrow: "AI receptionist for cafes & coffee shops",
    title: "A two-person team can't work the bar",
    titleAccent: "and the phone.",
    lede: "Calvo picks up during the rush — orders, hours, catering questions — trained on your menu and how you actually run the counter.",
    metaTitle: "AI Receptionist & Call Answering for Cafes | Calvo",
    metaDescription:
      "AI phone answering for cafes. Calvo handles order, opening hours and catering enquiry calls through the morning rush, so a small team is not stuck on the phone.",
    serviceType: "AI receptionist and call answering for cafes and coffee shops",
    callLabel: "Inbound · morning rush",
    transcript: [
      { who: "Caller", text: "Hey, do you do catering for office meetings?" },
      { who: "Calvo", text: "We do. How many people are you expecting, and when is the meeting?" },
      { who: "Caller", text: "About twenty, next Tuesday morning." },
      { who: "Calvo", text: "Great. I've taken your details and passed them to the manager, who will confirm the order with you." },
    ],
    problemsTitle: "What cafe owners tell us",
    problems: [
      {
        title: "The phone rings during the morning rush",
        body: "The line is out the door, the milk is steaming and the phone starts ringing. With one or two people behind the counter, somebody has to be ignored — usually the caller.",
      },
      {
        title: "The same questions, all day",
        body: "Are you open? Do you have oat milk? Is there parking? Do you do gluten-free? Each call is quick, but together they pull your team off the bar again and again.",
      },
      {
        title: "Catering orders slip away",
        body: "The bigger orders — office mornings, events, standing weekly orders — often arrive by phone. A missed call there is worth more than a missed latte.",
      },
    ],
    stepsTitle: "How Calvo is set up for a cafe",
    steps: [
      {
        title: "You tell us how the counter runs",
        body: "Opening hours and holiday hours, the menu and dietary options, how pickup works, whether you take catering and what you need to know to quote it.",
      },
      {
        title: "We build an agent for your cafe",
        body: "It learns your menu and policies, which calls the owner or manager should take, and is tested against real calls before it goes live.",
      },
      {
        title: "Calvo answers while you serve",
        body: "Callers get an answer instead of a ringing phone, during the rush or before you open. Anything you mark as needing a person is routed to you.",
      },
      {
        title: "You check calls when you have a minute",
        body: "Every call is logged and transcribed, so you can read what came in during the rush without listening back to voicemail.",
      },
    ],
    callTypesTitle: "Calls Calvo handles for cafes",
    callTypes: [
      { title: "Opening and holiday hours", body: "The most common cafe call, answered instantly from the hours you set." },
      { title: "Menu and dietary questions", body: "Milk alternatives, gluten-free and vegan options, answered from the menu details you provide." },
      { title: "Phone orders and pickup questions", body: "Takes the details of what the caller wants and how pickup works, and passes them on the way you choose." },
      { title: "Catering enquiries", body: "Captures headcount, date, time and contact details for office and event orders and routes them to the owner." },
      { title: "Standing and repeat orders", body: "Logs requests from regular business customers for the person who manages them." },
      { title: "Location and parking", body: "Directions, parking and accessibility questions, answered the same way every time." },
      { title: "Event and space bookings", body: "If you host events, captures the enquiry and routes it to whoever handles bookings." },
      { title: "Before-open and after-close calls", body: "Answers 24/7, so early callers and evening enquiries are not lost." },
    ],
    sampleCalls: [
      {
        label: "Catering enquiry · morning rush",
        lines: [
          { who: "Caller", text: "Hey, do you do catering for office meetings?" },
          { who: "Calvo", text: "We do. How many people are you expecting, and when is the meeting?" },
          { who: "Caller", text: "About twenty, next Tuesday morning." },
          { who: "Calvo", text: "Great. I've taken your details and passed them to the manager, who will confirm the order with you." },
        ],
        note: "The agent captures the order details; the owner or manager confirms. Whether you offer catering, and what you need to quote it, is set by you.",
      },
      {
        label: "Quick question · before opening",
        lines: [
          { who: "Caller", text: "Are you open yet, and do you have oat milk?" },
          { who: "Calvo", text: "We open at seven, and yes — oat milk is available on every drink." },
          { who: "Caller", text: "Perfect, see you soon." },
          { who: "Calvo", text: "See you soon." },
        ],
        note: "Illustrative call. Hours and menu answers come from the details you give us, so they are only as current as what you tell us.",
      },
    ],
    decideIntro: "You decide what the agent handles and what comes to you. Cafes commonly set rules like these:",
    decide: [
      "Catering and large orders are logged with their details and sent to the owner.",
      "Allergy questions are always put through to a person.",
      "Calls from suppliers are logged rather than answered with menu information.",
      "Complaints go straight to the owner or manager.",
      "Outside opening hours, callers hear your hours and their messages are logged.",
    ],
    costTitle: "What Calvo costs for a cafe",
    cost: "For a cafe's lighter call volume, the self-configure Starter plan is $100/month with 150 minutes, and you set the agent up yourself in the dashboard. If you would rather we build and run it, managed plans start with the Pilot at $1,000/month with 3,000 minutes.",
    faqs: [
      {
        q: "Is an AI receptionist worth it for a small cafe?",
        a: "It depends on how many calls you miss. The self-configure Starter plan is $100/month for 150 minutes and is meant for the lightest call volume; you can move up or to a managed plan whenever you want.",
      },
      {
        q: "Can Calvo take phone orders for pickup?",
        a: "It answers order calls and captures what the caller wants and how they will pick it up, then passes the details to your team the way you choose. Ask us how this would fit the ordering tools you use.",
      },
      {
        q: "Can it answer questions about our menu and dietary options?",
        a: "Yes, from the menu details you give it. You can set a rule that allergy questions always reach a person.",
      },
      {
        q: "What happens with catering enquiries?",
        a: "The agent captures the headcount, date, time and contact details and routes the enquiry to the owner or whoever handles catering, following your rules.",
      },
      {
        q: "Does it work before we open and after we close?",
        a: "Yes. Agents answer 24/7, regardless of call volume or time of day.",
      },
      {
        q: "Do we have to change our cafe's phone number?",
        a: "No. Calls are pointed at your Calvo agent, so the number your customers already have keeps working.",
      },
    ],
    blogSlug: "ai-receptionist-cost",
  },

  /* ─────────────────────────── Service businesses ─────────────────────────── */
  {
    slug: "for-businesses",
    name: "General Service Businesses",
    short: "Service businesses",
    vertical: "businesses",
    eyebrow: "AI receptionist for small & service businesses",
    title: "Every inbound call gets",
    titleAccent: "answered.",
    lede: "If your business runs on the phone, Calvo makes sure the phone runs — custom-trained on your services, your hours, your edge cases.",
    metaTitle: "AI Receptionist for Small Business | 24/7 Answering | Calvo",
    metaDescription:
      "A virtual receptionist that never misses a call. Calvo answers, qualifies and routes every inbound call 24/7, trained on your services, hours and pricing logic.",
    serviceType: "AI receptionist and 24/7 answering service for small and service businesses",
    callLabel: "Inbound · after hours",
    transcript: [
      { who: "Caller", text: "Hi, I need a quote for a job this week." },
      { who: "Calvo", text: "Happy to help. Can I get the address and a quick description of the work?" },
      { who: "Caller", text: "It's 14 Elm Street — a leaking pipe under the kitchen sink." },
      { who: "Calvo", text: "Got it. I've logged the details and sent them to the team so someone can call you back." },
    ],
    problemsTitle: "What business owners tell us",
    problems: [
      {
        title: "Missed calls are missed revenue",
        body: "When you are on a job, with a customer or closed for the day, the phone goes unanswered. A caller who cannot reach you usually calls the next business on the list.",
      },
      {
        title: "Voicemail does not win work",
        body: "Many callers hang up rather than leave a message. Calvo talks to them while they are still interested and captures what they need.",
      },
      {
        title: "Some calls need a person",
        body: "An emergency, an unhappy customer or a big job should reach you. Calvo handles the routine and escalates exactly when your rules say a person should step in.",
      },
    ],
    stepsTitle: "How Calvo is set up for a service business",
    steps: [
      {
        title: "You explain the business",
        body: "Your services, service area, hours, how you price or quote, what counts as an emergency, and the questions callers ask before they book.",
      },
      {
        title: "We build an agent around it",
        body: "It learns what to ask for each type of job, when to say a person will call back, and which calls must go straight to you — then it is tested against real call scenarios.",
      },
      {
        title: "Calvo answers while you work",
        body: "Callers reach a natural voice instead of voicemail, whether you are on a roof, under a sink or asleep. Urgent calls are escalated on your rules.",
      },
      {
        title: "You get the details, not a voicemail",
        body: "Each call is logged and transcribed with the caller's details and what they need. On managed plans that information syncs to your CRM in real time.",
      },
    ],
    callTypesTitle: "Calls Calvo handles for service businesses",
    callTypes: [
      { title: "New job enquiries", body: "Captures the caller's name, number, address and a description of the work." },
      { title: "Quote requests", body: "Answers from the pricing logic you provide; anything outside it is logged for your team to quote." },
      { title: "Appointment requests", body: "Takes the caller's preferred times and passes them to whoever schedules your work." },
      { title: "Service-area questions", body: "Tells callers whether you cover their area, based on the area you define." },
      { title: "Urgent and emergency calls", body: "Routed to a person immediately when they match the rules you set — day or night." },
      { title: "Existing-customer follow-ups", body: "Logs questions about a job in progress for the person who owns it." },
      { title: "Hours and availability", body: "Answers when you are open, from the hours you give us." },
      { title: "After-hours and weekend calls", body: "Answers 24/7, so evening and weekend callers are captured instead of lost." },
    ],
    sampleCalls: [
      {
        label: "Quote request · after hours",
        lines: [
          { who: "Caller", text: "Hi, I need a quote for a job this week." },
          { who: "Calvo", text: "Happy to help. Can I get the address and a quick description of the work?" },
          { who: "Caller", text: "It's 14 Elm Street — a leaking pipe under the kitchen sink." },
          { who: "Calvo", text: "Got it. I've logged the details and sent them to the team so someone can call you back." },
        ],
        note: "Illustrative call with a fictional address. The agent captures the job details; quotes come from the pricing logic you provide or from your team.",
      },
      {
        label: "Urgent call · evening",
        lines: [
          { who: "Caller", text: "Water is coming through my ceiling right now. Can someone come out?" },
          { who: "Calvo", text: "That sounds urgent. I'm putting you through to the on-call person now — can I take your address in case we get cut off?" },
          { who: "Caller", text: "22 Birch Road." },
          { who: "Calvo", text: "Thank you. Connecting you now." },
        ],
        note: "What counts as an emergency, and who is on call, are your rules. The agent escalates the call instead of taking a message.",
      },
    ],
    decideIntro: "You set the rules for what Calvo handles and what reaches you. Service businesses commonly choose options like these:",
    decide: [
      "Calls that match your definition of an emergency are put through to the on-call person, at any hour.",
      "Jobs above a size or value you choose go to the owner.",
      "Callers outside your service area are told politely and logged.",
      "Existing customers with a job in progress are routed to the person who owns the job.",
      "Complaints always reach a person.",
      "Routine enquiries after hours are logged for a callback the next working day.",
    ],
    costTitle: "What Calvo costs for a service business",
    cost: "You can set up your own agent on a self-configure plan from $100/month (150 minutes) up to $200/month (400 minutes), or have us build and run it on a managed plan, starting with the Pilot at $1,000/month with 3,000 minutes and a 30-day pilot with a full refund if there is no measurable improvement.",
    faqs: [
      {
        q: "What does an AI receptionist do for a small business?",
        a: "It answers your inbound calls, qualifies the caller, and routes or escalates them on rules you set, using an agent trained on your services, hours and pricing logic. Every call is logged and transcribed.",
      },
      {
        q: "Can Calvo give callers a quote?",
        a: "It answers from the pricing logic you give it. Anything outside that is logged for you or your team to quote and follow up.",
      },
      {
        q: "How are emergency calls handled after hours?",
        a: "On rules you set. You define what counts as an emergency and who is on call, and the agent puts those calls through to a person instead of taking a message.",
      },
      {
        q: "Can Calvo book appointments?",
        a: "It captures appointment requests — who, what and when they are available — and passes them to whoever schedules your work. Ask us how this would fit the scheduling tools you use.",
      },
      {
        q: "Does Calvo connect to my CRM?",
        a: "Yes. On managed plans, calls, outcomes and caller details sync to your CRM in real time, and we set the integration up and maintain it when your CRM or process changes.",
      },
      {
        q: "Do I need to change my business phone number?",
        a: "No. Calls are pointed at your Calvo agent, so the number your customers already have keeps working. On a managed plan we set that up for you.",
      },
      {
        q: "Is it better than an answering service that takes messages?",
        a: "A message-taking service writes down who called so someone can call them back. Calvo handles the call itself: it answers, qualifies the caller, and routes or escalates them on rules you set.",
      },
    ],
    blogSlug: "ai-receptionist-vs-answering-service-vs-voicemail",
  },
];
