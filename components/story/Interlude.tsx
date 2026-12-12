import type { ComponentChildren } from "preact";
import styles from "./Interlude.module.css";

export default function Interlude(
  { children, label, sheet }: {
    children: ComponentChildren;
    label: string;
    sheet?: boolean;
  },
) {
  return (
    <section
      aria-label={label}
      class={`${styles.interlude} ${sheet ? styles.sheet : ""} bleed-panel`}
      data-theme="dark"
    >
      <div class={styles.content}>{children}</div>
    </section>
  );
}
