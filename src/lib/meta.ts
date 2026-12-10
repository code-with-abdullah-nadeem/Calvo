import type { Metadata } from "next";

/**
 * Per-page metadata with complete Open Graph / Twitter fields.
 * Next.js replaces (not merges) openGraph/twitter objects, so every page builds them here.
 * Routes with their own opengraph-image file get that image automatically; others fall back to the root one.
 */
export function pageMeta({
  title,
  description,
  path,
  ownImage = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  ownImage?: boolean;
  type?: "website" | "article";
}): Metadata {
  const fallback = ownImage ? undefined : [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Calvo — AI receptionist" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: "Calvo", locale: "en_US", title, description, url: path, ...(fallback ? { images: fallback } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(fallback ? { images: ["/twitter-image"] } : {}) },
  };
}
