import styles from "./Guessr.module.css";

export default function GuessrReveal() {
  return (
    <figure
      aria-label="Drawing of one round: three players guess at different times, each guess is locked in, and the result opens for all three together."
      class={styles.reveal}
    >
      <ul class={styles.players}>
        <li class={styles.early}>
          <p class={styles.heading}>First to guess</p>
          <p class={styles.looking}>Looking</p>
          <p class={styles.locked}>Locked in</p>
        </li>
        <li class={styles.later}>
          <p class={styles.heading}>Second to guess</p>
          <p class={styles.looking}>Looking around</p>
          <p class={styles.locked}>Locked in</p>
        </li>
        <li>
          <p class={styles.heading}>Last to guess</p>
          <p class={styles.looking}>Looking around</p>
        </li>
      </ul>
      <div class={`${styles.result} ${styles.focal}`}>
        <svg aria-hidden="true" class={styles.picture} viewBox="0 0 144 89">
          <path d="M.75.75h142.5v87.5H.75z" />
          <path class={styles.dashes} d="M38 64l61-34" />
          <circle class={styles.solid} cx="38" cy="64" r="6" />
          <circle cx="102" cy="28" r="7" />
        </svg>
        <p class={styles.name}>The result</p>
        <p class={styles.note}>Opens for everybody at once</p>
      </div>
    </figure>
  );
}
