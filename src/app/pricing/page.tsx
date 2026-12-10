import type { Metadata } from "next";
import Link from "next/link";
import { BookDemo, Faq, Pricing } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { FAQ, INDUSTRIES, MANAGED_PLANS, PRICING_FAQ_QUESTIONS, SELF_PLANS, SITE } from "@/lib/site";

const title = "Calvo Pricing: AI Receptionist & Answering Service Cost";
const description =
  "AI receptionist cost, plan by plan: self-configure plans from $100/month or managed plans from $1,000/month with a 30-day pilot. See what each plan includes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { title, description, url: "/pricing" },
  twitter: { title, description },
};

const pricingFaq = PRICING_FAQ_QUESTIONS.map((q) => FAQ.find((f) => f.q === q)!).filter(Boolean);

const perMinute = (price: number, minutes: string) => (price / Number(minutes.replace(/,/g, ""))).toFixed(2);

export default function PricingPage() {
  const url = `${SITE.url}/pricing`;
  const plans = [
    ...SELF_PLANS.map((p) => ({ ...p, kind: "Self-configure" })),
    ...MANAGED_PLANS.map((p) => ({ ...p, kind: "Managed" })),
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Calvo AI receptionist and answering service",
        serviceType: "AI receptionist and 24/7 answering service",
        url,
        provider: { "@id": `${SITE.url}/#org` },
        areaServed: { "@type": "Country", name: "United States" },
        offers: plans.map((p) => ({
          "@type": "Offer",
          name: `${p.kind} — ${p.name}`,
          description: `${p.minutes} minutes included per month`,
          price: p.price,
          priceCurrency: "USD",
          url,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: p.price,
            priceCurrency: "USD",
            unitText: "month",
            billingDuration: "P1M",
            billingIncrement: 1,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Pricing", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: pricingFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <section className="relative isolate overflow-hidden pt-36 pb-16 sm:pt-44">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black,transparent)]" />
          <div className="absolute top-[-30%] left-1/2 size-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(62,132,107,0.3),transparent_62%)]" />
        </div>
        <div className="container-x text-center">
          <p className="eyebrow">Pricing</p>
          <h1 className="h-display mx-auto mt-6 max-w-5xl text-[clamp(2.8rem,6.4vw,5.6rem)]">
            AI receptionist pricing, <span className="text-gradient italic">plan by plan.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-paper/65">
            Two ways to pay: set the agent up yourself from $100/month, or have us build and run it from $1,000/month. Every price below is the full monthly price for the minutes shown.
          </p>
        </div>
      </section>

      <Pricing variant="full" />

      <section className="border-y border-line bg-ink-2 py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">AI receptionist cost, explained</p>
            <h2 className="h-section mt-6">How much does an AI answering service cost?</h2>
            <p className="mt-6 max-w-md text-lg text-paper/60">
              With Calvo, the biggest thing that changes the price is not your call volume. It is who does the work of setting the agent up and keeping it right.
            </p>
          </div>
          <div className="space-y-12">
            <Reveal>
              <h3 className="font-display text-2xl font-medium tracking-tight">AI receptionist cost on a self-configure plan</h3>
              <p className="mt-3 leading-relaxed text-paper/65">
                Self-configure plans are $100/month for 150 minutes (Starter), $150/month for 250 minutes (Growth) and $200/month for 400 minutes (Scale). You configure your own agent in the dashboard and point your calls at it. It is the same answering engine as the managed plans, with none of the setup done for you. Sign-in is for accounts we have already provisioned, so new customers talk to us first.
              </p>
            </Reveal>
            <Reveal>
              <h3 className="font-display text-2xl font-medium tracking-tight">Answering service cost on a managed plan</h3>
              <p className="mt-3 leading-relaxed text-paper/65">
                Managed plans are $1,000/month for 3,000 minutes (Pilot), $1,700/month for 5,600 minutes (Standard) and $2,500/month for 8,150 minutes (Pro). We configure the agent, own the CRM integration, keep tuning it weekly against your real call outcomes, and run the telephony, hosting and reporting. The Pilot is a 30-day pilot with a full refund if there is no measurable improvement.
              </p>
            </Reveal>
            <Reveal>
              <h3 className="font-display text-2xl font-medium tracking-tight">What drives the price</h3>
              <ul className="mt-4 space-y-3 text-paper/70">
                {[
                  ["Included minutes.", "Each plan includes a set number of answering minutes per month."],
                  ["Who builds the agent.", "On self-configure plans you do it in the dashboard; on managed plans we do it for you."],
                  ["Integration and tuning.", "Managed plans include the CRM integration and weekly optimization rather than billing them separately."],
                  ["Seasonal peaks.", "The managed Pro tier is designed for busy seasons and can be rotated back down afterwards."],
                ].map(([b, t]) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
                    <span>
                      <strong className="font-medium text-paper">{b}</strong> {t}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <h3 className="font-display text-2xl font-medium tracking-tight">Price per included minute</h3>
              <p className="mt-3 leading-relaxed text-paper/65">
                Dividing each plan&apos;s monthly price by its included minutes gives a rough comparison between plans. This is arithmetic on the published prices, not an overage rate: overage terms are set per plan and confirmed with you on a call.
              </p>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[520px] text-left text-[14.5px]">
                  <thead className="bg-white/[0.03]">
                    <tr className="mono-label">
                      <th className="px-5 py-3 font-normal">Plan</th>
                      <th className="px-5 py-3 font-normal">Type</th>
                      <th className="px-5 py-3 font-normal">Price / month</th>
                      <th className="px-5 py-3 font-normal">Minutes</th>
                      <th className="px-5 py-3 font-normal">$ per included minute</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plans.map((p) => (
                      <tr key={p.kind + p.name} className="border-t border-line">
                        <td className="px-5 py-3 font-medium">{p.name}</td>
                        <td className="px-5 py-3 text-paper/65">{p.kind}</td>
                        <td className="px-5 py-3 font-mono">${p.price.toLocaleString("en-US")}</td>
                        <td className="px-5 py-3 font-mono">{p.minutes}</td>
                        <td className="px-5 py-3 font-mono text-mint">${perMinute(p.price, p.minutes)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
            <Reveal>
              <h3 className="font-display text-2xl font-medium tracking-tight">Pricing for your kind of business</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {INDUSTRIES.map((i) => (
                  <li key={i.slug}>
                    <Link href={`/${i.slug}`} className="text-mint underline-offset-4 hover:underline">
                      AI receptionist for {i.name.replace("General ", "").toLowerCase().replace("cpa", "CPA")} →
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <Faq items={pricingFaq} id="pricing-faq" eyebrow="Pricing questions" title="Answering service cost" accent="questions." />
      <BookDemo />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
