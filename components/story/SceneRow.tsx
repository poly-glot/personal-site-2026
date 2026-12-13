import type { ComponentChildren } from "preact";
import styles from "./SceneRow.module.css";

export default function SceneRow(
  { children }: { children: ComponentChildren },
) {
  return (
    <div class={`${styles.row} bleed-rule`} data-bleed="both">
      {children}
    </div>
  );
}
