import styles from "./Guessr.module.css";

export default function GuessrScore() {
  return (
    <figure
      aria-label="Drawing of one guess: the browser sends only the pin, OpenGuessr measures the distance to the real place, and the distance becomes points."
      class={styles.score}
    >
      <div class={styles.stop}>
        <svg aria-hidden="true" class={styles.picture} viewBox="0 0 144 89">
          <path d="M.75.75h142.5v87.5H.75z" />
          <path
            class={styles.soft}
            d="M17 62c13-21 34-8 42-26s34-13 46-5 21 3 22 3M68 72c13-8 30-3 47-10"
          />
          <path
            class={styles.solid}
            d="M72 58c-9-13-14-19-14-27a14 14 0 0 1 28 0c0 8-5 14-14 27z"
          />
        </svg>
        <p class={styles.name}>Your browser</p>
        <p class={styles.note}>Sends the pin, with no score</p>
      </div>
      <div class={`${styles.stop} ${styles.focal}`}>
        <svg aria-hidden="true" class={styles.picture} viewBox="0 0 144 89">
          <circle cx="72" cy="50" r="38" />
          <path
            class={styles.soft}
            d="M34 50h76M72 12c-21 21-21 55 0 76M72 12c21 21 21 55 0 76"
          />
          <path class={styles.measure} d="M42.9 25.6A38 38 0 0 1 101.1 25.6" />
          <circle class={styles.solid} cx="42.9" cy="25.6" r="5" />
          <circle class={styles.solid} cx="101.1" cy="25.6" r="5" />
        </svg>
        <p class={styles.name}>OpenGuessr</p>
        <p class={styles.note}>Measures how far it is from the real place</p>
      </div>
      <div class={styles.stop}>
        <dl class={styles.points}>
          <div>
            <dt>On the spot</dt>
            <dd>5,000</dd>
            <svg
              aria-hidden="true"
              preserveAspectRatio="none"
              viewBox="0 0 5000 1"
            >
              <path d="M0 0h5000v1H0z" />
            </svg>
          </div>
          <div>
            <dt>1,000 km away</dt>
            <dd>3,033</dd>
            <svg
              aria-hidden="true"
              preserveAspectRatio="none"
              viewBox="0 0 5000 1"
            >
              <path d="M0 0h3033v1H0z" />
            </svg>
          </div>
          <div>
            <dt>5,000 km away</dt>
            <dd>410</dd>
            <svg
              aria-hidden="true"
              preserveAspectRatio="none"
              viewBox="0 0 5000 1"
            >
              <path d="M0 0h410v1H0z" />
            </svg>
          </div>
        </dl>
        <p class={styles.name}>Your points</p>
      </div>
    </figure>
  );
}
