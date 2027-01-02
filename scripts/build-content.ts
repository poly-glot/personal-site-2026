import { extract } from "@std/front-matter/yaml";
import {
  extractHeadings,
  firstParagraphFromSource,
} from "@/scripts/mdx-headings.ts";
import type {
  BlogAbstract,
  BlogPost,
  Picture,
  WorkAbstract,
  WorkHeroTheme,
  WorkKind,
  WorkLayout,
  WorkProject,
  WorkVideo,
} from "@/src/types.ts";

function wordCountFromSource(markdown: string): number {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`[\]()-]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .length;
}

async function readPost(path: string): Promise<BlogPost> {
  const raw = await Deno.readTextFile(path);
  const { attrs, body: markdown } = extract(raw);
  const fm = attrs as Record<string, unknown>;
  const headings = extractHeadings(markdown);
  const toc = headings
    .filter((h) => h.depth === 2)
    .map((h) => ({ id: h.id, text: h.text }));
  const words = wordCountFromSource(markdown);

  return {
    id: fm.id as string,
    title: fm.title as string,
    deck: fm.deck as string,
    date: fm.date as string,
    updated: fm.updated as string | undefined,
    year: Number(fm.year ?? new Date(fm.date as string).getFullYear()),
    topics: fm.topics as string[],
    readMin: fm.readMin !== undefined
      ? Number(fm.readMin)
      : Math.max(1, Math.round(words / 200)),
    abstract: fm.abstract as BlogAbstract,
    tone: fm.tone as string,
    teaser: (fm.teaser ?? fm.deck) as string,
    toc,
    ogImage: fm.ogImage as string | undefined,
    ogImageAlt: fm.ogImageAlt as string | undefined,
  };
}

async function readProject(path: string): Promise<WorkProject> {
  const raw = await Deno.readTextFile(path);
  const { attrs, body: markdown } = extract(raw);
  const fm = attrs as Record<string, unknown>;

  return {
    id: fm.id as string,
    order: Number(fm.order),
    name: fm.name as string,
    tagline: fm.tagline as string,
    summary: (fm.summary as string) ?? firstParagraphFromSource(markdown),
    story: fm.story as Record<string, string> | undefined,
    client: fm.client as string | undefined,
    delivered: fm.delivered as string | undefined,
    role: fm.role as string | undefined,
    kind: fm.kind as WorkKind | undefined,
    layout: fm.layout as WorkLayout | undefined,
    heroPicture: fm.heroPicture as Picture | undefined,
    heroTheme: fm.heroTheme as WorkHeroTheme | undefined,
    stack: fm.stack as string[],
    domains: fm.domains as string[],
    year: Number(fm.year),
    period: fm.period as string | undefined,
    url: fm.url as string,
    href: fm.href as string,
    abstract: fm.abstract as WorkAbstract,
    tone: fm.tone as string,
    cover: fm.cover as string | undefined,
    source: fm.source as string | undefined,
    video: fm.video as WorkVideo | undefined,
  };
}

async function readDir<T>(
  dir: string,
  read: (path: string) => Promise<T>,
  ext: string,
): Promise<T[]> {
  const entries: string[] = [];
  for await (const entry of Deno.readDir(dir)) {
    if (entry.isFile && entry.name.endsWith(ext)) {
      entries.push(`${dir}/${entry.name}`);
    }
  }
  entries.sort();

  return Promise.all(entries.map(read));
}

function tonesCss(
  posts: BlogPost[],
  projects: WorkProject[],
): string {
  const rules = [
    ...posts.map((p) => [p.id, p.tone] as const),
    ...projects.map((p) => [p.id, p.tone] as const),
  ].map(([id, tone]) => `[data-tone="${id}"] {\n  --bw-tone: ${tone};\n}`);

  return `${rules.join("\n\n")}\n`;
}

function workTransitionsCss(projects: WorkProject[]): string {
  const rules = projects.map((project) =>
    `[data-work="${project.id}"] {\n  view-transition-name: work-${project.id};\n}`
  );

  return `${rules.join("\n\n")}\n`;
}

function byOrder(a: WorkProject, b: WorkProject): number {
  return a.order - b.order;
}

async function build(): Promise<void> {
  const posts = await readDir("content/blog", readPost, ".mdx");
  const unordered = await readDir("content/work", readProject, ".mdx");
  const projects = unordered.toSorted(byOrder);

  const banner =
    `import type { BlogPost, WorkProject } from "@/src/types.ts";\n\n`;
  const postsOut = `export const POSTS: BlogPost[] = ${
    JSON.stringify(posts, null, 2)
  };\n\n`;
  const projectsOut = `export const PROJECTS: WorkProject[] = ${
    JSON.stringify(projects, null, 2)
  };\n`;

  await Deno.writeTextFile(
    "data/content.gen.ts",
    banner + postsOut + projectsOut,
  );
  await Deno.writeTextFile(
    "styles/content-tones.gen.css",
    tonesCss(posts, projects),
  );
  await Deno.writeTextFile(
    "styles/work-transitions.gen.css",
    workTransitionsCss(projects),
  );
}

if (import.meta.main) {
  await build();
}
