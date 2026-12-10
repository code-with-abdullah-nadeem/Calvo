import { Hero } from "@/components/Hero";
import { BookDemo, Calculator, Faq, Features, HowItWorks, IndustriesGrid, Marquee, MissedCalls, Pricing, Results } from "@/components/Sections";
import { FAQ, HOME_TRANSCRIPT } from "@/lib/site";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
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
        callLabel="Inbound · first-time caller"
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
