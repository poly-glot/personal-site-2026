import { type ComponentChildren, Fragment, h } from "preact";
import styles from "./Highlight.module.css";

export function Highlight({ children }: { children?: ComponentChildren }) {
  return h("mark", { class: styles.highlight }, children);
}

export function LargeWords(
  { lead, tail, words }: {
    lead: string;
    tail: string;
    words: readonly string[];
  },
) {
  return (
    <p class={styles.large}>
      <span class={styles.edge}>{lead}</span>{" "}
      {words.map((word) => (
        <Fragment key={word}>
          <span class={styles.word}>{word}</span>
          {" "}
        </Fragment>
      ))}
      <span class={styles.edge}>{tail}</span>
    </p>
  );
}
