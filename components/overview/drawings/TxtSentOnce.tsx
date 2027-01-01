import { End, Icon } from "./parts.tsx";
import styles from "./drawings.module.css";

export default function TxtSentOnce() {
  return (
    <figure
      aria-label="Drawing of one text whose job arrives twice: the worker picks up each copy and looks for a record of an attempt to send that text. The first copy finds none, writes one and sends the text. The second copy finds the record, and a dashed path leads to nothing being sent."
      class={styles.write}
    >
      <End name="One text" note="Its job can arrive twice">
        <path class={styles.soft} d="M31 .75h112.25v61H132" />
        <path d="M.75 14.75h118.5v54H35l-16 16v-16H.75z" />
        <path class={styles.soft} d="M19 34h77M19 50h46" />
      </End>
      <End name="The worker" note="Picks up each copy">
        <path d="M17.75.75h108.5v87.5H17.75zM17.75 21.5h108.5" />
        <path class={styles.solid} d="M28 8h7v7h-7zM41 8h7v7h-7z" />
        <path d="M52 55h40M80 43l12 12-12 12" />
      </End>
      <End focal name="The record" note="This text, to this number">
        <path d="M.75.75h142.5v87.5H.75zM.75 29.5h142.5M.75 59h142.5" />
        <path class={styles.soft} d="M17 15h68M17 73.5h54" />
        <path class={styles.solid} d="M17 40h9v9h-9z" />
        <path d="M38 44.5h85" />
      </End>
      <p class={styles.line}>Only one copy gets past the record</p>
      <ul class={styles.outcomes}>
        <li>
          <Icon>
            <path d="M3 4h18v12H10l-4 4v-4H3z" />
            <path d="M7 8.5h10M7 11.5h6" />
          </Icon>
          <div>
            <p class={styles.name}>First copy</p>
            <p class={styles.note}>The text is sent</p>
          </div>
        </li>
        <li>
          <Icon>
            <circle cx="12" cy="12" r="9" />
            <path d="M5.7 5.7l12.6 12.6" />
          </Icon>
          <div>
            <p class={styles.name}>Second copy</p>
            <p class={styles.note}>Nothing is sent</p>
          </div>
        </li>
      </ul>
    </figure>
  );
}
