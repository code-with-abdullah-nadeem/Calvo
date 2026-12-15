import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Search engines and AI search/answer crawlers are named deliberately (each named group
 * replaces the `*` group for that bot, so every group repeats the /api/ rule).
 */
const SEARCH_BOTS = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: SEARCH_BOTS, allow: "/", disallow: "/api/" },
      { userAgent: "*", allow: "/", disallow: "/api/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
