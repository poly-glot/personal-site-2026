import styles from "./ShortenFlow.module.css";

export default function ShortenNight() {
  return (
    <figure
      aria-label="Drawing of the nightly count: the log has a line for each click, one job reads the day before's lines each night, and one total for each link comes out."
      class={styles.flow}
    >
      <div class={styles.step}>
        <svg aria-hidden="true" class={styles.picture} viewBox="0 0 144 89">
          <path d="M.75.75h142.5v87.5H.75z" />
          <path
            class={styles.soft}
            d="M34 17h89M34 31h68M34 45h89M34 59h76M34 73h55M13 17h8M13 31h8M13 45h8M13 59h8M13 73h8"
          />
        </svg>
        <p class={styles.name}>CloudFront's log</p>
        <p class={styles.note}>A line for each click it receives</p>
      </div>
      <span aria-hidden="true" class={styles.arrow} />
      <div class={`${styles.step} ${styles.focal}`}>
        <svg aria-hidden="true" class={styles.picture} viewBox="0 0 144 89">
          <circle cx="72" cy="44.5" r="43.75" />
          <path d="M72 17v27.5l21 13" />
        </svg>
        <p class={styles.name}>One job a night</p>
        <p class={styles.note}>Adds up the day before</p>
      </div>
      <span aria-hidden="true" class={styles.arrow} />
      <div class={styles.step}>
        <svg aria-hidden="true" class={styles.picture} viewBox="0 0 144 89">
          <path d="M.75.75v87.5h142.5" />
          <path d="M21 88V55h17v33M55 88V34h17v54M89 88V45h17v43M123 88V13h17v75" />
        </svg>
        <p class={styles.name}>A daily total for each link</p>
        <p class={styles.note}>Ready the next day</p>
      </div>
    </figure>
  );
}
