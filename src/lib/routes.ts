/**
 * Indexable pages and the date their content last changed.
 * Update `updated` when a page's copy changes; the sitemap uses it as lastmod.
 */
export const ROUTES: { path: string; updated: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "", updated: "2026-12-10", priority: 1, changeFrequency: "weekly" },
  { path: "/for-cpa-firms", updated: "2026-12-10", priority: 0.9, changeFrequency: "monthly" },
  { path: "/for-restaurants", updated: "2026-12-10", priority: 0.8, changeFrequency: "monthly" },
  { path: "/for-cafes", updated: "2026-12-10", priority: 0.8, changeFrequency: "monthly" },
  { path: "/for-businesses", updated: "2026-12-10", priority: 0.8, changeFrequency: "monthly" },
  { path: "/pricing", updated: "2026-12-10", priority: 0.9, changeFrequency: "monthly" },
  { path: "/privacy", updated: "2026-08-02", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", updated: "2026-08-02", priority: 0.2, changeFrequency: "yearly" },
];
