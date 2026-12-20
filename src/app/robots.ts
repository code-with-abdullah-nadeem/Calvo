import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Search engines, AI search/answer crawlers and AI model crawlers are named deliberately and all
 * allowed: Calvo wants to be found, cited and known by every assistant. Each named group replaces
 * the `*` group for that bot, so every group repeats the /api/ rule.
 */
const SEARCH_BOTS = [
  // Search engines (Bing also feeds ChatGPT search and Copilot)
  "Googlebot", "Bingbot", "Applebot", "DuckDuckBot",
  // AI search and live answer fetchers
  "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "DuckAssistBot", "MistralAI-User",
  // AI model crawlers and opt-in tokens (Gemini, Apple Intelligence, Claude, GPT, Meta, Amazon, Common Crawl)
  "Google-Extended", "Applebot-Extended", "ClaudeBot", "GPTBot", "meta-externalagent", "Amazonbot", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: SEARCH_BOTS, allow: "/", disallow: "/api/" },
      { userAgent: "*", allow: "/", disallow: "/api/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
