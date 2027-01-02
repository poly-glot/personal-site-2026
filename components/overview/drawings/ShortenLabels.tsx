import styles from "./ShortenFlow.module.css";

export default function ShortenLabels() {
  return (
    <figure
      aria-label="Drawing of one click: the click gets a label that says where the visitor is and what device they use. If there is a copy with the same label, it goes straight back. If there isn't, the database is read once."
      class={styles.flow}
    >
      <div class={styles.step}>
        <svg aria-hidden="true" class={styles.picture} viewBox="0 0 144 89">
          <path d="M47.75.75h48.5v87.5h-48.5zM66 80h12" />
          <path class={styles.soft} d="M57 17h30M57 34h21" />
          <path class={styles.solid} d="M57 51h30v13H57z" />
        </svg>
        <p class={styles.name}>A click</p>
        <p class={styles.note}>On an Android phone in India</p>
      </div>
      <span aria-hidden="true" class={styles.arrow} />
      <div class={`${styles.step} ${styles.focal}`}>
        <svg aria-hidden="true" class={styles.picture} viewBox="0 0 144 89">
          <path d="M34.75.75h108.5v87.5H34.75L.75 44.5z" />
          <circle cx="34" cy="44.5" r="5" />
          <path class={styles.soft} d="M55 23h68M55 44.5h47M55 66h55" />
        </svg>
        <p class={styles.name}>Its label</p>
        <p class={styles.note}>Country, region, platform, device</p>
      </div>
      <ul class={styles.fork}>
        <li class={styles.outcome}>
          <p class={styles.name}>There's a copy with this label</p>
          <p class={styles.note}>
            It goes straight back, with no database read
          </p>
        </li>
        <li class={styles.outcome}>
          <p class={styles.name}>There's no copy yet</p>
          <p class={styles.note}>One database read, and the answer is kept</p>
        </li>
      </ul>
    </figure>
  );
}
