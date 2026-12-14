// Validates every post in content/blog against CONTENT_GUIDE.md.
// Usage: npm run check:posts            (exit code 1 on any error)
import { readdirSync, readFileSync } from "node:fs";
import matter from "gray-matter";

const DIR = new URL("../content/blog/", import.meta.url);
const CATEGORIES = ["Pricing guide", "Comparison", "Buyer's guide", "For CPA firms", "For restaurants", "For cafes", "For service businesses", "Operations", "Compliance"];
const PAGES = ["/", "/pricing", "/for-cpa-firms", "/for-restaurants", "/for-cafes", "/for-businesses", "/privacy", "/terms", "/blog"];
const MONEY = ["/pricing", "/for-cpa-firms", "/for-restaurants", "/for-cafes", "/for-businesses", "/#book-a-demo"];
const EXTERNAL_OK = /\.(gov|mil)(\/|$)|(^|\.)(ftc|fcc|irs|sba|bls|census)\.gov|law\.cornell\.edu|congress\.gov|ecfr\.gov|federalregister\.gov|\.state\.[a-z]{2}\.us/;
// Dollar figures allowed anywhere (Calvo's published plans). Others need "illustrative" in the same paragraph.
const DOLLARS_OK = new Set(["$100", "$150", "$200", "$1,000", "$1,700", "$2,500"]);
const PCT_OK = new Set(["32%", "5%", "13%"]);
const BANNED = [
  [/digivixo/i, "mentions Digivixo"],
  [/480[-. )]*480[-. ]*6524|\bcall us\b|give us a call|tel:/i, "phone contact (Calvo is WhatsApp-only)"],
  [/\bfree trial\b(?![^.]*\b(no|not|isn't|doesn't)\b)/i, "offers a free trial (Calvo has a pilot, not a free trial)"],
  [/\bHIPAA[- ]compliant\b|\bSOC ?2\b|\bcertified\b/i, "certification claim"],
  [/\b(sends?|texts?) (an? )?(SMS|text message|confirmation text)/i, "SMS feature claim"],
  [/\b(integrates?|syncs?) (directly )?with (OpenTable|Resy|Toast|Square|Clover|Yelp|Calendly|Google Calendar|Outlook|HubSpot|Salesforce)/i, "named integration claim"],
  [/\b(game[- ]changer|revolutioni[sz]e|unlock the power|in today's fast-paced)\b/i, "hype phrase"],
  [/\b\d(\.\d)?\/5 stars?\b|\btrusted by \d/i, "rating / social-proof claim"],
];

const files = readdirSync(DIR).filter((f) => f.endsWith(".md"));
const slugs = new Set(files.map((f) => f.slice(0, -3)));
const keywords = new Map();
let errors = 0;
let warnings = 0;

for (const file of files) {
  const slug = file.slice(0, -3);
  const raw = readFileSync(new URL(file, DIR), "utf8");
  const { data: d, content } = matter(raw);
  const err = [];
  const warn = [];

  // frontmatter
  for (const k of ["title", "description", "category", "keyword", "datePublished", "dateModified"]) if (!d[k]) err.push(`missing frontmatter: ${k}`);
  if (typeof d.draft !== "boolean") err.push("draft must be true or false");
  if (d.title && (d.title.length < 40 || d.title.length > 65)) err.push(`title is ${d.title.length} chars (40-65)`);
  if (d.description && (d.description.length < 140 || d.description.length > 160)) err.push(`description is ${d.description.length} chars (140-160)`);
  if (d.category && !CATEGORIES.includes(d.category)) err.push(`unknown category "${d.category}"`);
  for (const k of ["datePublished", "dateModified"]) if (d[k] && !/^\d{4}-\d{2}-\d{2}$/.test(d[k])) err.push(`${k} must be YYYY-MM-DD`);
  if (d.dateModified < d.datePublished) err.push("dateModified is before datePublished");
  if (!/^[a-z0-9]+(-[a-z0-9]+){1,8}$/.test(slug)) err.push("slug must be lowercase-hyphenated, 2-9 words");
  const faqs = d.faqs ?? [];
  if (faqs.length < 3 || faqs.length > 5) err.push(`${faqs.length} FAQs (3-5)`);
  for (const f of faqs) if (!f?.q || !f?.a) err.push("FAQ entry missing q or a");

  // keyword placement + uniqueness
  const kw = String(d.keyword ?? "").toLowerCase();
  if (kw) {
    if (keywords.has(kw)) err.push(`keyword "${kw}" already used by ${keywords.get(kw)}`);
    keywords.set(kw, slug);
    const first100 = content.split(/\s+/).slice(0, 100).join(" ").toLowerCase();
    const loose = (s) => kw.split(" ").filter((w) => w.length > 2).every((w) => s.toLowerCase().includes(w.replace(/s$/, "")));
    if (!loose(d.title ?? "")) warn.push("keyword words not all in title");
    if (!loose(d.description ?? "")) warn.push("keyword words not all in description");
    if (!loose(first100)) warn.push("keyword words not all in first 100 words");
    if (!content.split("\n").filter((l) => l.startsWith("## ")).some((h) => loose(h))) warn.push("keyword not in any ## heading");
  }

  // body
  if (/^# /m.test(content)) err.push("body contains an H1 (# ...); the title is the H1");
  if (/<[a-z][^>]*>/i.test(content)) err.push("raw HTML in body");
  if (/!\[/.test(content)) err.push("images are not supported");
  const words = content.replace(/[#>*|`\-[\]()]/g, " ").split(/\s+/).filter(Boolean).length;
  if (words < 1200 || words > 2800) err.push(`${words} words (1,200-2,800)`);
  const h2 = content.split("\n").filter((l) => l.startsWith("## ")).length;
  if (h2 < 4) err.push(`${h2} ## sections (need at least 4)`);

  // links
  const links = [...content.matchAll(/\]\(([^)\s]+)[^)]*\)/g)].map((m) => m[1]);
  const internal = links.filter((h) => h.startsWith("/"));
  const external = links.filter((h) => /^https?:/.test(h));
  for (const h of internal) {
    const p = h.split("#")[0] || "/";
    const ok = PAGES.includes(p) || (p.startsWith("/blog/") && slugs.has(p.slice(6)));
    if (!ok) err.push(`broken internal link ${h}`);
    if (p === `/blog/${slug}`) err.push("links to itself");
  }
  if (internal.length < 3) err.push(`${internal.length} internal links (need 3+)`);
  if (!internal.some((h) => MONEY.some((m) => h.startsWith(m)))) err.push("no link to /pricing or a /for-… page");
  if (internal.filter((h) => h.startsWith("/blog/")).length < Math.min(2, slugs.size - 1)) err.push("needs links to at least 2 other posts");
  for (const h of external) if (!EXTERNAL_OK.test(new URL(h).hostname + new URL(h).pathname)) err.push(`external link not on the primary-source allow-list: ${h}`);
  if (external.length > 3) warn.push(`${external.length} external links (guide says 0-3)`);

  // claims
  const text = content + "\n" + faqs.map((f) => `${f.q} ${f.a}`).join("\n");
  for (const [re, msg] of BANNED) if (re.test(text)) err.push(msg);
  const paras = text.split(/\n\s*\n/);
  for (const para of paras) {
    const illustrative = /illustrative|hypothetical|example/i.test(para);
    const sourced = /\]\(https?:\/\/[^)]*\.gov/i.test(para);
    for (const m of para.matchAll(/\$\d[\d,]*(\.\d+)?/g)) {
      if (!DOLLARS_OK.has(m[0]) && !illustrative && !sourced) err.push(`unapproved dollar figure ${m[0]} (label the paragraph illustrative or cite a .gov source)`);
    }
    for (const m of para.matchAll(/\b\d+(\.\d+)?%/g)) {
      if (!PCT_OK.has(m[0]) && !illustrative && !sourced) err.push(`unapproved percentage ${m[0]} (only 32%/5%/13%, or cite a .gov source)`);
    }
  }
  if (/\b32%/.test(text) && !/one client|one CPA firm/i.test(text)) err.push("32% result used without 'one client' framing");

  const status = err.length ? "FAIL" : "PASS";
  console.log(`${status} ${slug} (${words} words, ${internal.length} internal / ${external.length} external links)`);
  for (const e of err) console.log(`   ✗ ${e}`);
  for (const w of warn) console.log(`   ! ${w}`);
  errors += err.length;
  warnings += warn.length;
}

console.log(`\n${files.length} posts, ${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);
