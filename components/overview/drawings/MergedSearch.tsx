import { End, Icon, SpeechBubble } from "./parts.tsx";
import styles from "./drawings.module.css";

export default function MergedSearch() {
  return (
    <figure
      aria-label="Drawing of the search: one sentence goes to three searches, and their three lists come back as one list of results."
      class={styles.merge}
    >
      <End name="Your sentence">
        <SpeechBubble />
      </End>
      <ul class={styles.searches}>
        <li>
          <Icon>
            <circle cx="10.5" cy="10.5" r="7" />
            <path d="M15.7 15.7l5 5" />
          </Icon>
          <div>
            <p class={styles.name}>Keyword search</p>
            <p class={styles.note}>Finds the words you typed</p>
          </div>
        </li>
        <li>
          <Icon>
            <path d="M4 3.5V20h16.5" />
            <circle cx="9" cy="14.5" r="1.5" />
            <circle cx="12.5" cy="7.5" r="1.5" />
            <circle cx="17.5" cy="11.5" r="1.5" />
          </Icon>
          <div>
            <p class={styles.name}>Semantic search</p>
            <p class={styles.note}>
              Finds sites that mean the same in other words
            </p>
          </div>
        </li>
        <li>
          <Icon>
            <path d="M3 19.5v-15h6.5l2 2.5H21v12.5zM3 10.5h18" />
          </Icon>
          <div>
            <p class={styles.name}>The editors' topics</p>
            <p class={styles.note}>
              Finds sites filed under the nearest topics
            </p>
          </div>
        </li>
      </ul>
      <End focal name="One list of results">
        <path d="M.75.75h21v21h-21zM.75 34h21v21h-21zM.75 67.25h21v21h-21z" />
        <path d="M34 7h109M34 40.25h89M34 73.5h72" />
        <path class={styles.soft} d="M34 17h68M34 50.25h55M34 83.5h34" />
      </End>
    </figure>
  );
}
