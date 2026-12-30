import { assertEquals, assertThrows } from "@std/assert";
import { getPost } from "@/data/content.ts";
import { linkedPost } from "./linkedPost.ts";

Deno.test("Posts shows the title and reading time of a known post", () => {
  const post = getPost("zig-bplus-tree")!;

  assertEquals(linkedPost("zig-bplus-tree"), {
    href: "/blog/zig-bplus-tree/",
    readingTime: `${post.readMin} min read`,
    title: post.title,
  });
});

Deno.test("Posts refuses the id of a post that does not exist", () => {
  assertThrows(
    () => linkedPost("no-such-post"),
    Error,
    'Unknown blog post "no-such-post" in Posts',
  );
});
