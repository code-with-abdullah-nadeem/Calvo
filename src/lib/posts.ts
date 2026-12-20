/**
 * Blog posts live as Markdown files in content/blog/<slug>.md (see CONTENT_GUIDE.md).
 * Server-only: reads the filesystem at build time.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  keyword: string;
  datePublished: string;
  dateModified: string;
  /** Draft posts are noindex and left out of /blog, the sitemap, RSS and links. */
  draft: boolean;
  /** Optional: lead the /blog index (e.g. a pillar guide). The newest featured post wins. */
  featured: boolean;
  faqs: { q: string; a: string }[];
  html: string;
  /** Raw Markdown body, used for /llms-full.txt. */
  markdown: string;
  toc: { id: string; text: string }[];
  words: number;
  readingMinutes: number;
};

const DIR = path.join(process.cwd(), "content", "blog");

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function render(md: string) {
  const toc: { id: string; text: string }[] = [];
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const id = slugify(text);
        if (depth === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, "") });
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href) && !href.includes("getcalvo.com");
        const t = title ? ` title="${title}"` : "";
        return external
          ? `<a href="${href}"${t} target="_blank" rel="noopener noreferrer">${text}</a>`
          : `<a href="${href}"${t}>${text}</a>`;
      },
      table(token) {
        // wrap tables so they scroll on small screens
        const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join("");
        const rows = token.rows.map((r) => `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`).join("");
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
    },
  });
  const html = marked.parse(md, { async: false }) as string;
  return { html, toc };
}

function load(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(DIR, file), "utf8");
      const { data, content } = matter(raw);
      const { html, toc } = render(content);
      const words = content.replace(/[#>*|`\-\[\]()]/g, " ").split(/\s+/).filter(Boolean).length;
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title),
        description: String(data.description),
        category: String(data.category ?? "Guide"),
        keyword: String(data.keyword ?? ""),
        datePublished: String(data.datePublished),
        dateModified: String(data.dateModified ?? data.datePublished),
        draft: Boolean(data.draft),
        featured: Boolean(data.featured),
        faqs: (data.faqs ?? []) as { q: string; a: string }[],
        html,
        markdown: content.trim(),
        toc,
        words,
        readingMinutes: Math.max(1, Math.round(words / 230)),
      };
    })
    .sort((a, b) => (a.datePublished < b.datePublished ? 1 : a.datePublished > b.datePublished ? -1 : a.slug.localeCompare(b.slug)));
}

export const POSTS: Post[] = load();
export const publishedPosts = () => POSTS.filter((p) => !p.draft);
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

/** Up to `n` other published posts, same category first. */
export function relatedPosts(post: Post, n = 3) {
  const others = publishedPosts().filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, n);
}

export const categories = () => [...new Set(publishedPosts().map((p) => p.category))];
