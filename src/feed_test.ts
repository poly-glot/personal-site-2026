import { assertEquals, assertStringIncludes } from "@std/assert";
import { POSTS } from "@/data/content.gen.ts";
import { buildFeed } from "./feed.ts";

Deno.test("the feed has one entry per post", () => {
  const entries = buildFeed(POSTS).match(/<entry>/g) ?? [];

  assertEquals(entries.length, POSTS.length);
});

Deno.test("the feed escapes markup in titles", () => {
  const post = { ...POSTS[0], title: `Fish & "chips" <b>` };

  assertStringIncludes(
    buildFeed([post]),
    "<title>Fish &amp; &quot;chips&quot; &lt;b&gt;</title>",
  );
});

Deno.test("the feed is dated by its newest post", () => {
  const older = { ...POSTS[0], date: "2025-01-02" };
  const newer = { ...POSTS[0], date: "2026-03-04" };

  assertStringIncludes(
    buildFeed([older, newer]),
    "<id>https://junaid.guru/blog/</id>\n  <updated>2026-03-04T00:00:00.000Z</updated>",
  );
});

Deno.test("an updated post keeps its own date as published", () => {
  const post = { ...POSTS[0], date: "2025-01-02", updated: "2026-03-04" };

  assertStringIncludes(
    buildFeed([post]),
    "<published>2025-01-02T00:00:00.000Z</published>\n    <updated>2026-03-04T00:00:00.000Z</updated>",
  );
});
