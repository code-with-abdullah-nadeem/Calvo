import { ogImage, ogSize } from "@/lib/og";
import { POSTS } from "@/lib/posts";

export const alt = "Calvo blog";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug) ?? POSTS[0];
  return ogImage({ eyebrow: p.category, title: p.title, footer: ["Calvo blog", "www.getcalvo.com"] });
}
