import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { Handles, Problems } from "@/components/IndustryBlocks";
import { BookDemo, Features, HowItWorks, IndustriesGrid, Marquee, Pricing, Results } from "@/components/Sections";
import { INDUSTRIES } from "@/lib/site";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string }> }): Promise<Metadata> {
  const { industry } = await params;
  const i = INDUSTRIES.find((x) => x.slug === industry);
  if (!i) return {};
  return {
    title: i.metaTitle,
    description: i.metaDescription,
    alternates: { canonical: `/${i.slug}` },
    openGraph: { title: i.metaTitle, description: i.metaDescription, url: `/${i.slug}` },
    twitter: { title: i.metaTitle, description: i.metaDescription },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ industry: string }> }) {
  const { industry } = await params;
  const i = INDUSTRIES.find((x) => x.slug === industry);
  if (!i) notFound();
  return (
    <>
      <Hero
        eyebrow={i.eyebrow}
        title={i.title}
        accent={i.titleAccent}
        lede={i.lede}
        transcript={i.transcript}
        callLabel={i.callLabel}
        calls={3}
        secondaryHref="#the-problem"
      />
      <Problems industry={i} />
      <Handles industry={i} />
      <HowItWorks />
      <Features />
      <Marquee />
      {i.showResult && <Results heading="What changed for this firm." showCopy={false} />}
      <Pricing />
      <IndustriesGrid exclude={i.slug} title="One answering engine, rebuilt for each business." />
      <BookDemo />
    </>
  );
}
