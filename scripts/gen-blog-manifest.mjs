// Writes src/lib/blog-slugs.json (all post slugs in content/blog) for the Proxy 404 check.
// Runs automatically before `npm run dev` and `npm run build`.
import { readdirSync, writeFileSync, existsSync } from "node:fs";
const dir = new URL("../content/blog/", import.meta.url);
const slugs = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)).sort() : [];
writeFileSync(new URL("../src/lib/blog-slugs.json", import.meta.url), JSON.stringify(slugs, null, 2) + "\n");
console.log(`blog manifest: ${slugs.length} posts`);
