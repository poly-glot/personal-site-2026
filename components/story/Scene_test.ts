import { assertEquals } from "@std/assert";
import { getAllProjects } from "@/data/content.ts";

const freshServerPath = new URL("../../_fresh/server.js", import.meta.url);

const built = await Deno.stat(freshServerPath).then(() => true).catch(() =>
  false
);

const SCENE_OPENING = /<section[^>]*id="(scene-\d+)"[^>]*>([\s\S]*?)<h2/g;

function eyebrowLinks(html: string): { href: string; target: string }[] {
  return [...html.matchAll(SCENE_OPENING)].map(([, id, opening]) => ({
    href: opening.match(/href="([^"]*)"/)?.[1] ?? "",
    target: `#${id}`,
  }));
}

Deno.test({
  name: "every case-study scene's eyebrow links to its own scene",
  ignore: !built,
  async fn() {
    const mod = await import(freshServerPath.href);
    const server = mod.default as {
      fetch: (req: Request) => Promise<Response>;
    };
    const studies = getAllProjects().filter((project) =>
      project.layout === "chapters"
    );

    for (const study of studies) {
      const res = await server.fetch(
        new Request(`http://localhost/work/${study.id}/`),
      );
      const links = eyebrowLinks(await res.text());

      assertEquals(links.length > 0, true, study.id);
      assertEquals(
        links.map((link) => link.href),
        links.map((link) => link.target),
        study.id,
      );
    }
  },
});
