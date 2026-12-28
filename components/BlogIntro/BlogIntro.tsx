import styles from "./BlogIntro.module.css";

const WELCOME =
  "This is my little corner of the internet, where I talk about writing, technology, and other topics that interest me.";

const REASON =
  "Sometimes, I write about technical topics to understand them better. In other words, I’m just trying to follow Confucius’ advice:";

const HEAR = "I hear and I forget.";
const SEE = "I see and I remember.";
const DO = "I do and I understand.";

export function ListingIntro() {
  return (
    <section class={styles.intro}>
      <h1 class={styles.welcome}>{WELCOME}</h1>
      <div>
        <p class={styles.reason}>{REASON}</p>
        <p class={styles.quote}>
          <span class={styles.line}>“{HEAR}</span>{" "}
          <span class={styles.line}>{SEE}</span>{" "}
          <span class={styles.line}>
            <span class={styles.point}>{DO}</span>”
          </span>
        </p>
      </div>
    </section>
  );
}

export function BandIntro() {
  return (
    <p class="port-foot-copy">
      {WELCOME} {REASON} “<strong>{HEAR} {SEE} {DO}</strong>”
    </p>
  );
}
