import { getPost } from "@/data/content.ts";

export interface LinkedPost {
  href: string;
  readingTime: string;
  title: string;
}

export function linkedPost(id: string): LinkedPost {
  const post = getPost(id);
  if (!post) throw new Error(`Unknown blog post "${id}" in Posts`);

  return {
    href: `/blog/${id}/`,
    readingTime: `${post.readMin} min read`,
    title: post.title,
  };
}
