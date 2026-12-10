import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { publishedPosts } from "@/lib/posts";

const title = "Calvo Blog: AI Receptionist Guides for Small Business";
const description = "Guides on AI receptionists and answering services: what they cost, how they compare with voicemail, and how to handle busy-season calls.";

export function generateMetadata(): Metadata {
  const posts = publishedPosts();
  return {
    ...pageMeta({ title, description, path: "/blog" }),
    // Keep the index out of search until at least one post is published.
    ...(posts.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default function BlogIndex() {
  const posts = publishedPosts();
  return (
    <section className="container-x min-h-[70vh] pt-36 pb-24">
      <p className="eyebrow">Blog</p>
      <h1 className="h-display mt-6 text-[clamp(2.8rem,6vw,5.2rem)]">
        Guides for businesses <span className="text-gradient italic">that run on the phone.</span>
      </h1>
      {posts.length === 0 ? (
        <p className="mt-8 max-w-xl text-lg text-paper/60">
          The first guides are on their way. Meanwhile, see{" "}
          <Link href="/pricing" className="text-mint hover:underline">
            Calvo pricing
          </Link>{" "}
          or the{" "}
          <Link href="/#faq" className="text-mint hover:underline">
            AI receptionist FAQ
          </Link>
          .
        </p>
      ) : (
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="pane group flex h-full flex-col p-7 transition hover:border-mint/40">
                <span className="mono-label text-mint">{p.eyebrow}</span>
                <h2 className="mt-4 font-display text-2xl font-medium tracking-tight group-hover:text-mint">{p.title}</h2>
                <p className="mt-3 flex-1 text-[14.5px] text-paper/60">{p.description}</p>
                <time dateTime={p.datePublished} className="mono-label mt-6">
                  {p.datePublished}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
