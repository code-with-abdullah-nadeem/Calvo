import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { categories, publishedPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";

const title = "Calvo Blog: AI Receptionist Guides for Small Business";
const description =
  "Practical guides on AI receptionists and answering services: costs, comparisons, setup, and handling busy-season calls for CPA firms, restaurants, cafes and service businesses.";

export const metadata: Metadata = {
  ...pageMeta({ title, description, path: "/blog" }),
  alternates: { canonical: "/blog", types: { "application/rss+xml": `${SITE.url}/blog/rss.xml` } },
};

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

export default function BlogIndex() {
  const posts = publishedPosts();
  const cats = categories();
  const lead = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== lead);
  return (
    <section className="container-x min-h-[70vh] pt-36 pb-24">
      <p className="eyebrow">Blog</p>
      <h1 className="h-display mt-6 max-w-5xl text-[clamp(2.8rem,6vw,5.2rem)]">
        Guides for businesses <span className="text-gradient italic">that run on the phone.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-paper/60">{description}</p>

      {cats.length > 1 && (
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Topics">
          {cats.map((c) => (
            <li key={c}>
              <a href={`#${c.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="rounded-full border border-line-2 px-4 py-1.5 text-[13.5px] text-paper/75 transition hover:border-mint/50 hover:text-mint">
                {c}
              </a>
            </li>
          ))}
        </ul>
      )}

      {lead && (
        <Link href={`/blog/${lead.slug}`} className="pane group mt-12 grid gap-6 p-8 transition hover:border-mint/40 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <span className="mono-label text-mint">Latest · {lead.category}</span>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight group-hover:text-mint sm:text-4xl">{lead.title}</h2>
          </div>
          <div>
            <p className="text-paper/60">{lead.description}</p>
            <p className="mono-label mt-5">
              <time dateTime={lead.datePublished}>{fmt(lead.datePublished)}</time> · {lead.readingMinutes} min read
            </p>
          </div>
        </Link>
      )}

      {cats.map((c) => {
        const list = rest.filter((p) => p.category === c);
        if (!list.length) return null;
        return (
          <section key={c} id={c.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="mt-16 scroll-mt-32">
            <h2 className="font-display text-2xl font-medium tracking-tight">{c}</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="pane group flex h-full flex-col p-7 transition hover:border-mint/40">
                    <h3 className="font-display text-xl font-medium tracking-tight group-hover:text-mint">{p.title}</h3>
                    <p className="mt-3 flex-1 text-[14.5px] text-paper/60">{p.description}</p>
                    <p className="mono-label mt-6">
                      <time dateTime={p.datePublished}>{fmt(p.datePublished)}</time> · {p.readingMinutes} min read
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </section>
  );
}
