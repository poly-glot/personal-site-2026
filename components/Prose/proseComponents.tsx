import { type ComponentChildren, h } from "preact";
import Callout from "@/components/Callout/Callout.tsx";
import AgentLoop from "@/components/diagrams/AgentLoop.tsx";
import AgentTeam from "@/components/diagrams/AgentTeam.tsx";
import NotAgentic from "@/components/diagrams/NotAgentic.tsx";
import { CodeWalk, Step } from "@/components/CodeWalk/CodeWalk.tsx";
import Checklist from "@/components/Checklist/Checklist.tsx";
import Credit from "@/components/Credit/Credit.tsx";
import { Highlight, LargeWords } from "@/components/Highlight/Highlight.tsx";
import { External } from "@/components/Icons/Icons.tsx";
import { Lead, Rule, Rules, Take } from "@/components/Rules/Rules.tsx";
import Summary from "@/components/Summary/Summary.tsx";
import Table from "@/components/Table/Table.tsx";
import styles from "./proseComponents.module.css";

interface HeadingProps {
  id?: string;
  children?: ComponentChildren;
}

const H2 = (p: HeadingProps) =>
  h("h2", { id: p.id, class: `${styles.h2} display` }, p.children);

const H3 = (p: HeadingProps) =>
  h("h3", { id: p.id, class: styles.h3 }, p.children);

export function Link(
  { children, href }: { children?: ComponentChildren; href?: string },
) {
  if (!href?.startsWith("http")) {
    return <a class={styles.a} href={href}>{children}</a>;
  }

  return (
    <a class={styles.a} href={href} rel="noopener" target="_blank">
      {children}
      <span class="sr-only">&nbsp;(opens in a new tab)</span>
      <span aria-hidden="true" class={styles.out}>
        {"\u2060"}
        <External />
      </span>
    </a>
  );
}

export const proseComponents = {
  h2: H2,
  h3: H3,
  H2,
  H3,
  p: (p: { children?: ComponentChildren }) =>
    h("p", { class: styles.p }, p.children),
  a: Link,
  ul: (p: { children?: ComponentChildren }) => (
    <ul class={styles.list}>{p.children}</ul>
  ),
  ol: (p: { children?: ComponentChildren }) => (
    <ol class={styles.list}>{p.children}</ol>
  ),
  li: (p: { children?: ComponentChildren }) => h("li", null, p.children),
  blockquote: (p: { children?: ComponentChildren }) => (
    <blockquote class={styles.pull}>{p.children}</blockquote>
  ),
  pre: (p: { children?: ComponentChildren }) => (
    <pre class={`${styles.code} mono`} tabIndex={0}>{p.children}</pre>
  ),
  AgentLoop,
  AgentTeam,
  Callout,
  CodeWalk,
  Step,
  Checklist,
  Credit,
  Highlight,
  LargeWords,
  Lead,
  NotAgentic,
  Rule,
  Rules,
  Summary,
  Table,
  Take,
  Wide: (p: { bleed?: boolean; children?: ComponentChildren }) => (
    <div class={`${styles.wide} ${p.bleed ? styles.bleed : ""}`} data-wide>
      {p.children}
    </div>
  ),
};
