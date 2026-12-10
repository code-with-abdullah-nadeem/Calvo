// SEO checks against a running build.
// Usage: node scripts/seo-check.mjs [baseUrl]   (default http://localhost:3458)
// Canonicals are expected on https://www.getcalvo.com; paths are fetched from baseUrl.
import { createHash } from "node:crypto";

const BASE = (process.argv[2] || "http://localhost:3458").replace(/\/$/, "");
const SITE = "https://www.getcalvo.com";
const VERTICALS = ["/for-cpa-firms", "/for-restaurants", "/for-cafes", "/for-businesses"];

const get = async (path) => {
  const res = await fetch(BASE + path, { redirect: "manual" });
  return { status: res.status, location: res.headers.get("location"), html: await res.text() };
};

const strip = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/[a-z]+>/gi, " ");

// visible text blocks (p, li, h1-h4, td) inside <main>
function blocks(html) {
  const main = (html.match(/<main[\s\S]*<\/main>/i) || [html])[0];
  const out = [];
  for (const m of strip(main).matchAll(/<(p|li|h[1-4]|td|dd|dt)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const t = m[2].replace(/<[^>]+>/g, " ").replace(/&nbsp;| /g, " ").replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
    if (t.split(" ").length >= 4) out.push(t);
  }
  return out;
}
const words = (arr) => arr.reduce((n, t) => n + t.split(" ").length, 0);
const visibleText = (html) => strip(html).replace(/<[^>]+>/g, " ").replace(/&nbsp;| /g, " ").replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ");

const report = { sitemap: [], jsonld: [], duplicate: [], links: [] };

// 1. sitemap: every URL 200, no redirect, self canonical
const sm = await get("/sitemap.xml");
const urls = [...sm.html.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const lastmods = [...sm.html.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1]);
const pages = {};
for (const u of urls) {
  const path = u.replace(/^https?:\/\/[^/]+/, "") || "/";
  const r = await get(path);
  pages[path] = r.html;
  const canon = (r.html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  const ok = u.startsWith(SITE) && r.status === 200 && canon === u;
  report.sitemap.push({ url: u, status: r.status, canonical: canon, ok });
}
console.log(`\n== Sitemap (${urls.length} URLs, ${new Set(lastmods).size} distinct lastmod values) ==`);
for (const s of report.sitemap) console.log(`${s.ok ? "PASS" : "FAIL"} ${s.status} ${s.url}  canonical=${s.canonical}`);

// 2. JSON-LD: parse, required props, FAQ text visible
const REQUIRED = {
  Organization: ["name", "url", "logo"],
  WebSite: ["name", "url"],
  Service: ["name", "provider", "serviceType"],
  FAQPage: ["mainEntity"],
  BreadcrumbList: ["itemListElement"],
  Article: ["headline", "author", "datePublished", "dateModified"],
  BlogPosting: ["headline", "author", "datePublished", "dateModified", "image"],
};
console.log("\n== JSON-LD ==");
for (const [path, html] of Object.entries(pages)) {
  const text = visibleText(html);
  const types = [];
  const errs = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try {
      data = JSON.parse(m[1]);
    } catch {
      errs.push("unparseable JSON-LD");
      continue;
    }
    const nodes = data["@graph"] || [data];
    for (const n of nodes) {
      types.push(n["@type"]);
      for (const k of REQUIRED[n["@type"]] || []) if (n[k] == null) errs.push(`${n["@type"]} missing ${k}`);
      if (n["@type"] === "FAQPage")
        for (const q of n.mainEntity) {
          if (!text.includes(q.name)) errs.push(`FAQ question not visible: ${q.name}`);
          if (!text.includes(q.acceptedAnswer.text)) errs.push(`FAQ answer not visible: ${q.name}`);
        }
      if (JSON.stringify(n).toLowerCase().includes("digivixo")) errs.push("mentions Digivixo");
    }
  }
  console.log(`${errs.length ? "FAIL" : "PASS"} ${path}  [${types.join(", ")}]${errs.length ? "\n   - " + errs.join("\n   - ") : ""}`);
}

// 3. duplicate text on vertical pages (paragraph hashing)
console.log("\n== Shared text on vertical pages ==");
const hash = (t) => createHash("sha1").update(t.toLowerCase()).digest("hex");
const pageBlocks = Object.fromEntries(Object.entries(pages).map(([p, h]) => [p, blocks(h)]));
for (const v of VERTICALS) {
  if (!pageBlocks[v]) continue;
  const others = new Set(Object.entries(pageBlocks).filter(([p]) => p !== v).flatMap(([, b]) => b.map(hash)));
  const mine = pageBlocks[v];
  const shared = mine.filter((t) => others.has(hash(t)));
  const total = words(mine);
  const sharedW = words(shared);
  console.log(`${v.padEnd(18)} words=${total}  unique=${total - sharedW}  shared=${((sharedW / total) * 100).toFixed(1)}%`);
}

// 4. internal links per page
console.log("\n== Internal links per page ==");
for (const [path, html] of Object.entries(pages)) {
  const all = [...html.matchAll(/<a[^>]+href="([^"]+)"/g)]
    .map((m) => m[1])
    .filter((h) => h.startsWith("/") || h.startsWith("#") || h.startsWith(SITE))
    .map((h) => (h.startsWith("#") ? path + h : h.replace(SITE, "") || "/"));
  const distinctPages = new Set(all.map((h) => h.split("#")[0] || "/"));
  console.log(`${path.padEnd(28)} total=${String(all.length).padEnd(4)} distinct pages linked=${distinctPages.size}`);
}

// 5. homepage figures + marquee copies
const home = pages["/"] || (await get("/")).html;
console.log("\n== Homepage server HTML ==");
console.log("contains '5%':", /\b5%/.test(visibleText(home)), "| contains '+13%':", visibleText(home).includes("+13%"), "| contains '+0%':", visibleText(home).includes("+0%"));
console.log("marquee 'Answers on the first ring' copies in HTML:", (home.match(/Answers on the first ring/g) || []).length);
