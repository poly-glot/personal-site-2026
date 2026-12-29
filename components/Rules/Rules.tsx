import { type ComponentChildren, h } from "preact";
import styles from "./Rules.module.css";

export function Lead({ children }: { children?: ComponentChildren }) {
  return h("div", { class: styles.lead, "data-wide": true }, children);
}

export function Rules({ children }: { children?: ComponentChildren }) {
  return h(
    "ol",
    { class: styles.rules, "data-wide": true, role: "list" },
    children,
  );
}

export function Rule(
  { children, misunderstood, sticks }: {
    children?: ComponentChildren;
    misunderstood: string;
    sticks: string;
  },
) {
  return (
    <li class={`${styles.rule} bleed-divider`}>
      {h("div", { class: styles.statement }, children)}
      <dl class={styles.takes}>
        <div class={styles.sticks}>
          <dt>What sticks</dt>
          <dd>{sticks}</dd>
        </div>
        <div class={styles.misunderstood}>
          <dt>What's misunderstood</dt>
          <dd>{misunderstood}</dd>
        </div>
      </dl>
    </li>
  );
}
