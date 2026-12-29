import { type ComponentChildren, h } from "preact";
import intro from "@/components/BlogIntro/BlogIntro.module.css";
import styles from "./Credit.module.css";

export default function Credit(
  { children, lead, name }: {
    children?: ComponentChildren;
    lead: string;
    name: string;
  },
) {
  return (
    <footer class={`${styles.credit} bleed-panel`}>
      <p class={styles.statement}>
        <span class={intro.lead}>{lead}</span>{" "}
        <span class={`${intro.word} ${styles.name}`}>{name}</span>
      </p>
      {h("div", { class: `${styles.source} bleed-divider-top` }, children)}
    </footer>
  );
}
