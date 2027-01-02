import { SITE_NAME, SITE_ORIGIN } from "@/src/site.ts";
import type { BlogPost } from "@/src/types.ts";

const XML_ENTITIES: Record<string, string> = {
  '"': "&quot;",
  "&": "&amp;",
  "'": "&apos;",
  "<": "&lt;",
  ">": "&gt;",
};

function escapeXml(text: string): string {
  return text.replace(/["&'<>]/g, (character) => XML_ENTITIES[character]);
}

function timestamp(date: string): string {
  return new Date(date).toISOString();
}

function feedEntry(post: BlogPost): string {
  const url = `${SITE_ORIGIN}/blog/${post.id}/`;

  return `  <entry>
    <title>${escapeXml(post.title)}</title>
    <link href="${url}"/>
    <id>${url}</id>
    <published>${timestamp(post.date)}</published>
    <updated>${timestamp(post.updated ?? post.date)}</updated>
    <summary>${escapeXml(post.deck)}</summary>
  </entry>`;
}

export function buildFeed(posts: BlogPost[]): string {
  const newest = posts.map((post) => post.updated ?? post.date).toSorted()
    .at(-1);
  const updated = timestamp(newest ?? "1970-01-01");

  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en-GB">
  <title>${SITE_NAME} — Blog</title>
  <link href="${SITE_ORIGIN}/blog/"/>
  <link rel="self" type="application/atom+xml" href="${SITE_ORIGIN}/feed.xml"/>
  <id>${SITE_ORIGIN}/blog/</id>
  <updated>${updated}</updated>
  <author>
    <name>${SITE_NAME}</name>
  </author>
${posts.map(feedEntry).join("\n")}
</feed>
`;
}
