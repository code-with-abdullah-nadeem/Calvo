import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import { POSTS, getPost, relatedPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";
import { Faq } from "@/components/Sections";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    ...pageMeta({ title: p.title.length <= 51 ? `${p.title} | Calvo` : p.title, description: p.description, path: `/blog/${p.slug}`, ownImage: true, type: "article" }),
    ...(p.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const url = `${SITE.url}/blog/${p.slug}`;
  const related = relatedPosts(p);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: p.title,
        description: p.description,
        datePublished: p.datePublished,
        dateModified: p.dateModified,
        wordCount: p.words,
        articleSection: p.category,
        ...(p.keyword ? { keywords: p.keyword } : {}),
        inLanguage: "en-US",
        author: { "@id": `${SITE.url}/#org` },
        publisher: { "@id": `${SITE.url}/#org` },
        mainEntityOfPage: url,
        url,
        image: `${url}/opengraph-image`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
          { "@type": "ListItem", position: 3, name: p.title, item: url },
        ],
      },
      ...(p.faqs.length
        ? [{ "@type": "FAQPage", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }]
        : []),
    ],
  };
  return (
    <>
      <article className="pt-36 pb-10">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            {p.draft && (
              <p className="mb-8 rounded-xl border border-amber/40 bg-amber/10 px-4 py-3 text-[14px] text-amber">
                Draft — not indexed and not linked from the site until it is published.
              </p>
            )}
            <nav aria-label="Breadcrumb" className="mono-label">
              <Link href="/" className="hover:text-paper">Home</Link> / <Link href="/blog" className="hover:text-paper">Blog</Link>
            </nav>
            <p className="eyebrow mt-8">{p.category}</p>
            <h1 className="mt-5 font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.04] font-medium tracking-[-0.035em]">{p.title}</h1>
            <p className="mt-6 text-lg text-paper/60">{p.description}</p>
            <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 border-y border-line py-4 text-[14px] text-mute">
              <span>By <span className="text-paper">the Calvo team</span></span>
              <span>Published <time dateTime={p.datePublished}>{fmt(p.datePublished)}</time></span>
              {p.dateModified !== p.datePublished && <span>Updated <time dateTime={p.dateModified}>{fmt(p.dateModified)}</time></span>}
              <span>{p.readingMinutes} min read</span>
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-12 lg:grid-cols-[1fr_220px]">
            <div className="prose-calvo min-w-0" dangerouslySetInnerHTML={{ __html: p.html }} />
            {p.toc.length > 2 && (
              <nav aria-label="On this page" className="hidden lg:block">
                <div className="sticky top-32">
                  <p className="mono-label">On this page</p>
                  <ul className="mt-4 space-y-2 border-l border-line">
                    {p.toc.map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="-ml-px block border-l border-transparent py-0.5 pl-3 text-[13.5px] text-mute transition hover:border-mint hover:text-paper">
                          {t.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
            )}
          </div>

          <div className="mx-auto max-w-3xl">
            <aside className="pane mt-14 p-8">
              <h2 className="font-display text-2xl font-medium tracking-tight">See Calvo answer your phone</h2>
              <p className="mt-2 text-paper/60">A short WhatsApp chat, a look at how your agent would handle your real callers, and a straight answer on whether Calvo fits.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/#book-a-demo" className="btn-primary">Book a demo</Link>
                <Link href="/pricing" className="btn-ghost">See pricing</Link>
              </div>
            </aside>
          </div>
        </div>
      </article>
      {p.faqs.length > 0 && <Faq items={p.faqs} id="post-faq" eyebrow="FAQ" title="Questions," accent="answered." />}
      {related.length > 0 && (
        <section className="border-t border-line py-20">
          <div className="container-x">
            <h2 className="mono-label">Keep reading</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/blog/${r.slug}`} className="pane group flex h-full flex-col p-6 transition hover:border-mint/40">
                    <span className="mono-label text-mint">{r.category}</span>
                    <span className="mt-3 font-display text-xl font-medium tracking-tight group-hover:text-mint">{r.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
