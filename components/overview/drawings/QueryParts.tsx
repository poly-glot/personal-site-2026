import { End, SpeechBubble } from "./parts.tsx";
import styles from "./drawings.module.css";

export default function QueryParts() {
  return (
    <figure
      aria-label="Drawing of the reporting chat: a question becomes one query in two parts, and the query comes back as an answer."
      class={styles.query}
    >
      <End name="Your question">
        <SpeechBubble />
      </End>
      <div class={styles.parts}>
        <div class={styles.part}>
          <p class={styles.heading}>Gemini supplies</p>
          <ul>
            <li>The columns</li>
            <li>An extra condition</li>
            <li>The grouping and ordering</li>
          </ul>
        </div>
        <div class={`${styles.part} ${styles.focal}`}>
          <p class={styles.heading}>The server writes</p>
          <ul>
            <li>The user filter</li>
            <li>The time window</li>
            <li>The row limit</li>
          </ul>
        </div>
      </div>
      <End name="Your answer">
        <path d="M.75.75v87.5h142.5" />
        <path d="M21 88V55h17v33M55 88V34h17v54M89 88V45h17v43M123 88V13h17v75" />
      </End>
    </figure>
  );
}
