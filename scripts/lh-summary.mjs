// Summarise Lighthouse JSON reports: node scripts/lh-summary.mjs <dir>
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
const dir = process.argv[2];
for (const f of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
  const r = JSON.parse(readFileSync(join(dir, f), "utf8"));
  const a = r.audits;
  const el = a["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.snippet || "";
  console.log(
    f.replace(".json", "").replace(/^_/, "/").padEnd(18),
    "perf", String(Math.round(r.categories.performance.score * 100)).padEnd(4),
    "LCP", (a["largest-contentful-paint"].displayValue || "").padEnd(7),
    "FCP", (a["first-contentful-paint"].displayValue || "").padEnd(7),
    "TBT", (a["total-blocking-time"].displayValue || "").padEnd(8),
    "CLS", (a["cumulative-layout-shift"].displayValue || "").padEnd(6),
    "LCP el:", el.slice(0, 60),
  );
}
