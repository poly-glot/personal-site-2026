import { getAllPosts } from "@/data/content.ts";
import { buildFeed } from "@/src/feed.ts";
import { define } from "@/utils/state.ts";

export const handler = define.handlers({
  GET(_ctx) {
    return new Response(buildFeed(getAllPosts()), {
      headers: { "content-type": "application/atom+xml; charset=utf-8" },
    });
  },
});
