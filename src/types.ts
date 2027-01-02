export type Theme = "light" | "dark";

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  ogType: string;
  ogImage?: string;
  ogImageAlt?: string;
  robots?: string;
}

export type BlogAbstract =
  | "GATE"
  | "FIG"
  | "GRID"
  | "SIGN"
  | "HOOK"
  | "DOTS"
  | "MAP"
  | "BLOCKS";

export type WorkAbstract =
  | "MAP"
  | "FLAG"
  | "BLOCKS"
  | "DOTS"
  | "GRID"
  | "HOOK"
  | "PLANE";

export type WorkKind = "study" | "client";

export type WorkLayout = "prose" | "chapters" | "overview";
export type WorkHeroTheme = "dark";

export interface BlogPost {
  id: string;
  title: string;
  deck: string;
  date: string;
  updated?: string;
  year: number;
  topics: string[];
  readMin: number;
  abstract: BlogAbstract;
  tone: string;
  teaser: string;
  toc: TocEntry[];
  ogImage?: string;
  ogImageAlt?: string;
}

export interface WorkProject {
  id: string;
  order: number;
  name: string;
  tagline: string;
  summary: string;
  story?: Record<string, string>;
  client?: string;
  delivered?: string;
  role?: string;
  kind?: WorkKind;
  layout?: WorkLayout;
  heroPicture?: Picture;
  heroTheme?: WorkHeroTheme;
  stack: string[];
  domains: string[];
  year: number;
  period?: string;
  url: string;
  href: string;
  abstract: WorkAbstract;
  tone: string;
  cover?: string;
  source?: string;
  video?: WorkVideo;
}

export interface WorkVideo {
  captions: string;
  poster: string;
  src: string;
}

export interface BlogFilter {
  topics: string[];
  years: number[];
  reads: string[];
  page: number;
}

export interface BlogVocab {
  years: number[];
}

export interface WorkSelection {
  domains: string[];
  stack: string[];
  years: number[];
  page: number;
}

export interface TocEntry {
  id: string;
  text: string;
}

export interface Term {
  label: string;
  slug: string;
}

export interface WorkVocab {
  domains: string[];
  stack: string[];
  years: number[];
}

export type Tone = "focal" | "ghost" | "next";

export type SketchLayout = "banner" | "form" | "grid" | "hero" | "list";

export interface SketchPage {
  layout: SketchLayout;
  name: string;
}

export interface Picture {
  alt: string;
  h: number;
  src: string;
  w: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface Box {
  bottom: number;
  left: number;
  right: number;
  top: number;
}

export interface ChangeStep {
  lines: readonly string[];
  title: string;
  tone?: Tone;
}

export type Shade = (u: number, v: number) => number;

export interface CursorPath {
  from?: Point;
  to: Point;
}

export interface LaptopShot {
  click?: boolean;
  cursor?: CursorPath;
  h: number;
  scroll?: number;
  w: number;
}

export interface LaptopShotFrame {
  clickAge: number;
  cursor?: Point;
  scrolled: number;
}

export interface LaptopScreen {
  name: string;
  note?: string;
  shot?: LaptopShot;
  src: string;
}

export interface GridScreen {
  alt: string;
  h: number;
  src: string;
  w: number;
}

export interface LaptopTourFrame {
  blend: number;
  index: number;
}

export interface LaptopPose {
  drift: number;
  lidAngle: number;
  lit: number;
  sleep: number;
  turn: number;
  wake: number;
}

export interface PageStack {
  name: string;
  components: string[];
}

export interface PageStacksProps {
  description: string;
  focal: string;
  heading: string;
  pages: [PageStack, PageStack];
  title: string;
}

export interface GoLiveStep {
  title: string;
  lines: string[];
  focal?: boolean;
}

export interface GoLiveColumn {
  caption: string;
  steps: GoLiveStep[];
}

export interface GoLiveProps {
  columns: [GoLiveColumn, GoLiveColumn];
  description: string;
  heading: string;
  title: string;
}
