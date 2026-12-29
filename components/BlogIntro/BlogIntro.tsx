import styles from "./BlogIntro.module.css";

const LEAD = "This is my";
const WORD = "little corner";
const TAIL =
  "of the internet, where I talk about writing, technology, and other topics that interest me.";

const REASON =
  "Sometimes, I write about technical topics to understand them better. In other words, I’m just trying to follow Confucius’ advice:";

const HEAR = ["I hear", "and I forget."];
const SEE = ["I see", "and I remember."];
const DO = ["I do", "and I understand."];

export function ListingIntro() {
  return (
    <section class={styles.intro}>
      <h1 class={styles.title}>
        <span class={styles.lead}>{LEAD}</span>{" "}
        <span class={styles.word}>{WORD}</span>{" "}
        <span class={styles.tail}>{TAIL}</span>
      </h1>
      <p class={styles.reason}>{REASON}</p>
      <p class={styles.quote}>
        <span class={styles.line}>
          “{HEAR[0]} <span class={styles.half}>{HEAR[1]}</span>
        </span>{" "}
        <span class={styles.line}>
          {SEE[0]} <span class={styles.half}>{SEE[1]}</span>
        </span>{" "}
        <span class={styles.line}>
          {DO[0]} <span class={styles.half}>{DO[1]}”</span>
        </span>
      </p>
    </section>
  );
}

export function BandIntro() {
  const quote = [HEAR, SEE, DO].flat().join(" ");

  return (
    <p class="port-foot-copy">
      {LEAD} {WORD} {TAIL} {REASON} “<strong>{quote}</strong>”
    </p>
  );
}
