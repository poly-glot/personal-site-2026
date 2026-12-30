import { type ComponentChildren, h, toChildArray, type VNode } from "preact";
import styles from "./Rules.module.css";

export function Lead(
  { children }: { children?: ComponentChildren; headline?: boolean },
) {
  return h("div", { class: styles.lead, "data-wide": true }, children);
}

export function Rules({ children }: { children?: ComponentChildren }) {
  return h(
    "ol",
    { class: styles.rules, "data-wide": true, role: "list" },
    children,
  );
}

export function Take(
  { children, dotted = false, label }: {
    children?: ComponentChildren;
    dotted?: boolean;
    label: string;
  },
) {
  return (
    <div class={dotted ? styles.misunderstood : styles.sticks}>
      <dt>{label}</dt>
      {h("dd", null, children)}
    </div>
  );
}

function isTake(node: ComponentChildren): boolean {
  return (node as VNode | null)?.type === Take;
}

export function Rule(
  { children, mine = false, misunderstood, number, sticks }: {
    children?: ComponentChildren;
    mine?: boolean;
    misunderstood?: string;
    number?: string;
    sticks?: string;
  },
) {
  const nodes = toChildArray(children);
  const takes = nodes.filter(isTake);
  const statement = nodes.filter((node) => !isTake(node));
  const isBrief = takes.length === 0 && !sticks && !misunderstood;

  const classes = [
    styles.rule,
    isBrief && styles.brief,
    mine && styles.mine,
    "bleed-divider",
  ];

  return (
    <li class={classes.filter(Boolean).join(" ")} data-number={number}>
      {h("div", { class: styles.statement }, statement)}
      {isBrief && mine && <p class={styles.label}>Mine</p>}
      {!isBrief && (
        <dl class={styles.takes}>
          {sticks && <Take label="What sticks">{sticks}</Take>}
          {misunderstood && (
            <Take dotted label="What's misunderstood">{misunderstood}</Take>
          )}
          {takes}
        </dl>
      )}
    </li>
  );
}
