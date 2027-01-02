import { End } from "./parts.tsx";
import styles from "./drawings.module.css";

export default function TxtSplitPrice() {
  return (
    <figure
      aria-label="Drawing of an example send of 10 texts: £0.427 is taken from the balance first. AWS accepts 9 texts, so £0.3843 is kept. It doesn't accept one, so £0.0427 goes back. The balance ends £0.3843 lower."
      class={styles.query}
    >
      <End name="You send 10 texts" note="£0.427 is taken first">
        <path d="M.75 8.75h21v21h-21zM31.25 8.75h21v21h-21zM61.5 8.75h21v21h-21zM91.75 8.75h21v21h-21zM122.25 8.75h21v21h-21zM.75 50.75h21v21h-21zM31.25 50.75h21v21h-21zM61.5 50.75h21v21h-21zM91.75 50.75h21v21h-21zM122.25 50.75h21v21h-21z" />
      </End>
      <div class={styles.parts}>
        <div class={styles.part}>
          <p class={styles.heading}>AWS accepts 9</p>
          <ul>
            <li>The texts go out</li>
            <li>£0.3843 is kept</li>
          </ul>
        </div>
        <div class={`${styles.part} ${styles.focal}`}>
          <p class={styles.heading}>AWS doesn't accept 1</p>
          <ul>
            <li>The text isn't sent</li>
            <li>£0.0427 goes back</li>
          </ul>
        </div>
      </div>
      <End name="Your balance" note="£0.3843 lower">
        <path d="M.75.75h142.5v87.5H.75zM.75 21.5h142.5" />
        <path class={styles.soft} d="M17 38h46M17 55h62M17 72h38" />
        <path d="M99 38h28M99 55h28M99 72h28" />
      </End>
    </figure>
  );
}
