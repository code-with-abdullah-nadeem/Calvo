import { Hero } from "@/components/Hero";
import { BookDemo, Calculator, Faq, Features, HowItWorks, IndustriesGrid, Marquee, MissedCalls, Pricing, Results } from "@/components/Sections";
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
      <Faq />
      <BookDemo />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeLd) }} />
    </>
  );
}
