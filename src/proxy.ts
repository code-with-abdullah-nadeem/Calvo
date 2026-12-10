import { NextResponse, type NextRequest } from "next/server";
import slugs from "@/lib/blog-slugs.json";

// Other routes that live directly under /blog/.
const known = new Set<string>([...slugs, "rss.xml"]);

/**
 * With Cache Components a missing /blog/<slug> would stream a 200 + noindex.
 * Checking the slug here, before rendering starts, returns a real 404.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !known.has(slug)) {
    return NextResponse.rewrite(new URL("/__missing-post", request.url));
  }
}

export const config = {
  matcher: "/blog/:slug",
};
