import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { ROUTES } from "@/lib/routes";
import { publishedPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = publishedPosts();
  return [
    ...ROUTES.map((r) => ({
      url: `${SITE.url}${r.path}`,
      lastModified: new Date(r.updated),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    // The blog index and posts are listed only once a post is published (draft: false).
    ...(posts.length
      ? [
          { url: `${SITE.url}/blog`, lastModified: new Date(posts.map((p) => p.dateModified).sort().at(-1)!), changeFrequency: "weekly" as const, priority: 0.6 },
          ...posts.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.dateModified), changeFrequency: "monthly" as const, priority: 0.6 })),
        ]
      : []),
  ];
}
