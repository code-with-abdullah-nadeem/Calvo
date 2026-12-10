export type Post = {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  draft: boolean;
};

/** Blog registry. Filled in by the blog task. */
export const POSTS: Post[] = [];
