import type { ComponentChildren } from "preact";
import styles from "./Wish.module.css";

export default function Wish({ children }: { children: ComponentChildren }) {
  return <p class={styles.wish}>{children}</p>;
}
