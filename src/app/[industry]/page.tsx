import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { CallTypes, CostTeaser, Decide, Problems, Related, SampleCalls, VerticalSteps } from "@/components/IndustryBlocks";
import { BookDemo, Faq, Results } from "@/components/Sections";
import { INDUSTRIES, SITE } from "@/lib/site";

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

  const url = `${SITE.url}/${i.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Calvo — ${i.serviceType}`,
        serviceType: i.serviceType,
        description: i.metaDescription,
        url,
        provider: { "@id": `${SITE.url}/#org` },
        areaServed: { "@type": "Country", name: "United States" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: i.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: i.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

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
        secondaryHref="#how-it-works"
      />
      <Problems industry={i} />
      <VerticalSteps industry={i} />
      <CallTypes industry={i} />
      <SampleCalls industry={i} />
      <Decide industry={i} />
      {i.showResult && <Results heading="What changed for this firm." showCopy={false} />}
      <CostTeaser industry={i} />
      <Faq items={i.faqs} eyebrow={`${i.short} FAQ`} title={`Questions from ${i.short === "Service businesses" ? "service businesses" : i.short === "CPA firms" ? "CPA firms" : i.short.toLowerCase()},`} accent="answered." />
      <Related industry={i} />
      <BookDemo />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
