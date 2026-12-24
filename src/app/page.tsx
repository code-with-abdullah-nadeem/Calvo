import { Hero } from "@/components/Hero";
import { BookDemo, Calculator, Faq, Features, HowItWorks, IndustriesGrid, Marquee, MissedCalls, Pricing, Results } from "@/components/Sections";
import Link from "next/link";
import { FAQ, HOME_TRANSCRIPT, SITE } from "@/lib/site";

const homeLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: "Calvo",
      alternateName: "Calvo AI Receptionist",
      url: SITE.url,
      publisher: { "@id": `${SITE.url}/#org` },
      inLanguage: "en-US",
    },
    {
      "@type": "Service",
      "@id": `${SITE.url}/#service`,
      name: "Calvo AI receptionist",
      serviceType: "AI receptionist and 24/7 answering service",
      description: "An AI receptionist that answers, qualifies and routes inbound calls 24/7, custom-trained on how each business runs.",
      url: SITE.url,
      provider: { "@id": `${SITE.url}/#org` },
      areaServed: { "@type": "Country", name: "United States" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <Hero
        eyebrow="AI receptionist"
        title="An AI receptionist that answers the way"
        accent="your business does."
        lede="Calvo is an AI receptionist for CPA firms, restaurants, and cafes — custom-trained on how your business actually runs, so no call goes unanswered."
        transcript={HOME_TRANSCRIPT}
        callLabel="First-time caller"
      />
      <MissedCalls />
      <HowItWorks />
      <Features />
      <Marquee />
      <Results />
      <IndustriesGrid />
      <Calculator />
      <Pricing />
      <AtAGlance />
      <Faq />
      <BookDemo />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeLd) }} />
    </>
  );
}

/**
 * Plain, answer-first facts in server HTML. Search snippets and AI assistants quote short,
 * self-contained statements like these; every line repeats something stated elsewhere on the site.
 */
const GLANCE: [string, React.ReactNode][] = [
  ["What it is", "Calvo is an AI receptionist and 24/7 answering service. It answers inbound calls, qualifies the caller, and routes or escalates the call on rules you set."],
  ["How it is trained", "Each agent is custom-trained on one business: its services, hours, pricing logic and the questions its callers ask. Never a shared template."],
  [
    "Who it is for",
    <>
      <Link href="/for-cpa-firms" className="text-mint hover:underline">CPA and accounting firms</Link>,{" "}
      <Link href="/for-restaurants" className="text-mint hover:underline">restaurants</Link>,{" "}
      <Link href="/for-cafes" className="text-mint hover:underline">cafes</Link> and{" "}
      <Link href="/for-businesses" className="text-mint hover:underline">service businesses</Link> in the United States.
    </>,
  ],
  ["Results", "One CPA firm client cut its missed-call rate from 32% to 5% and attributed a 13% revenue lift to recovered calls. One client's result, not a guarantee."],
  [
    "Price",
    <>
      Self-configure plans from $100/month (150 minutes). Managed plans, built and run for you, from $1,000/month (3,000 minutes).{" "}
      <Link href="/pricing" className="text-mint hover:underline">All plans</Link>.
    </>,
  ],
  ["Guarantee", "The managed Pilot is a 30-day pilot with a full refund if there is no measurable improvement, agreed with you up front."],
  ["Coverage", "24/7, including after hours and weekends. Natural conversation, no phone tree, and you keep your existing number."],
  ["What you get", "Every call logged and transcribed, outcomes in a dashboard, and on managed plans real-time CRM sync."],
  ["Contact", `WhatsApp: ${SITE.whatsapp.label}. Email: ${SITE.email}.`],
];

function AtAGlance() {
  return (
    <section id="calvo-at-a-glance" aria-labelledby="glance-title" className="border-t border-line py-24 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">At a glance</p>
          <h2 id="glance-title" className="h-section mt-6">Calvo in one minute.</h2>
          <p className="mt-6 max-w-md text-lg text-paper/60">The short version, for anyone comparing AI receptionists and answering services.</p>
        </div>
        <dl className="min-w-0 divide-y divide-line rounded-2xl border border-line">
          {GLANCE.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
              <dt className="mono-label pt-0.5">{k}</dt>
              <dd className="text-[15px] leading-relaxed text-paper/80">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
