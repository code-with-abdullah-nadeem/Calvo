import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import { POSTS, type Block } from "@/lib/posts";
import { SITE } from "@/lib/site";
import { Faq } from "@/components/Sections";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    ...pageMeta({ title: `${p.title} | Calvo`, description: p.description, path: `/blog/${p.slug}`, ownImage: true, type: "article" }),
    ...(p.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function render(b: Block, i: number) {
  if ("h2" in b) return <h2 key={i} className="mt-14 font-display text-3xl font-medium tracking-tight">{b.h2}</h2>;
  if ("h3" in b) return <h3 key={i} className="mt-9 font-display text-xl font-medium tracking-tight">{b.h3}</h3>;
  if ("p" in b) return <p key={i} className="mt-5 text-[17px] leading-[1.75] text-paper/75">{b.p}</p>;
  if ("ul" in b)
    return (
      <ul key={i} className="mt-5 space-y-2.5 text-[17px] leading-relaxed text-paper/75">
        {b.ul.map((t) => (
          <li key={t} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-mint" />{t}</li>
        ))}
      </ul>
    );
  if ("ol" in b)
    return (
      <ol key={i} className="mt-5 space-y-3 text-[17px] leading-relaxed text-paper/75">
        {b.ol.map((t, n) => (
          <li key={t} className="flex gap-4"><span className="font-mono text-[13px] text-mint">0{n + 1}</span><span>{t}</span></li>
        ))}
      </ol>
    );
  if ("note" in b) return <p key={i} className="mt-6 rounded-2xl border border-mint/25 bg-mint/[0.06] px-6 py-5 font-mono text-[15px] text-paper">{b.note}</p>;
  if ("table" in b)
    return (
      <figure key={i} className="mt-7">
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[560px] text-left text-[14.5px]">
            <thead className="bg-white/[0.03]">
              <tr>{b.table.head.map((h) => <th key={h} className="mono-label px-4 py-3 font-normal">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.table.rows.map((r) => (
                <tr key={r.join()} className="border-t border-line">
                  {r.map((c, n) => <td key={n} className={`px-4 py-3 ${n === 0 ? "font-medium" : "text-paper/70"}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {b.table.caption && <figcaption className="mt-2 text-[13px] text-mute">{b.table.caption}</figcaption>}
      </figure>
    );
  if ("links" in b)
    return (
      <nav key={i} aria-label="Related reading" className="mt-14 rounded-2xl border border-line p-6">
        <p className="mono-label">Related reading</p>
        <ul className="mt-4 space-y-2">
          {b.links.map((l) => (
            <li key={l.href}><Link href={l.href} className="text-mint underline-offset-4 hover:underline">{l.label} →</Link></li>
          ))}
        </ul>
      </nav>
    );
  return null;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const url = `${SITE.url}/blog/${p.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: p.title,
        description: p.description,
        datePublished: p.datePublished,
        dateModified: p.dateModified,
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
      { "@type": "FAQPage", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <>
      <article className="pt-36 pb-10">
        <div className="container-x max-w-3xl">
          {p.draft && (
            <p className="mb-8 rounded-xl border border-amber/40 bg-amber/10 px-4 py-3 text-[14px] text-amber">
              Draft — not indexed and not linked from the site until the facts are confirmed.
            </p>
          )}
          <nav aria-label="Breadcrumb" className="mono-label">
            <Link href="/" className="hover:text-paper">Home</Link> / <Link href="/blog" className="hover:text-paper">Blog</Link>
          </nav>
          <p className="eyebrow mt-8">{p.eyebrow}</p>
          <h1 className="mt-5 font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.04] font-medium tracking-[-0.035em]">{p.title}</h1>
          <p className="mt-6 text-lg text-paper/60">{p.description}</p>
          <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 border-y border-line py-4 text-[14px] text-mute">
            <span>By <span className="text-paper">the Calvo team</span></span>
            <span>Published <time dateTime={p.datePublished}>{fmt(p.datePublished)}</time></span>
            {p.dateModified !== p.datePublished && <span>Updated <time dateTime={p.dateModified}>{fmt(p.dateModified)}</time></span>}
          </p>
          <div className="mt-4">{p.blocks.map(render)}</div>
          <aside className="pane mt-14 p-8">
            <h2 className="font-display text-2xl font-medium tracking-tight">See Calvo answer your phone</h2>
            <p className="mt-2 text-paper/60">A short call, a look at how your agent would handle your real callers, and a straight answer on whether Calvo fits.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/#book-a-demo" data-cta="book_demo" className="btn-primary">Book a demo</Link>
              <Link href="/pricing" className="btn-ghost">See pricing</Link>
            </div>
          </aside>
        </div>
      </article>
      <Faq items={p.faqs} id="post-faq" eyebrow="FAQ" title="Questions," accent="answered." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
