import drawing from "./drawings.module.css";
import styles from "./Ech.module.css";

interface Question {
  ask: string;
  more?: readonly string[];
  pages: readonly string[];
}

const QUESTIONS: readonly Question[] = [
  { ask: "Who are they?", pages: ["About"] },
  { ask: "What do they believe?", pages: ["Our Ethos", "Philosophy"] },
  {
    ask: "What care do they give?",
    more: [
      "Respite care",
      "Principles of care",
      "Activities",
      "Learning disabilities",
    ],
    pages: ["Services"],
  },
  { ask: "Where would they live?", pages: ["Homes"] },
  { ask: "What do they plan next?", pages: ["Future Plans"] },
];

export default function EchMenuOrder() {
  return (
    <figure
      aria-label="Drawing of the six menu pages after Home: five questions a family asks, in order, each leading to the page or the two pages that answer it. Services leads to four more pages."
      class={styles.menu}
    >
      <ol>
        {QUESTIONS.map(({ ask, more, pages }) => (
          <li key={ask}>
            <p class={`${drawing.heading} ${styles.ask}`}>{ask}</p>
            <svg
              aria-hidden="true"
              class={styles.arrow}
              viewBox="0 0 34 12"
            >
              <path d="M0 6h31M26 1l6 5-6 5" />
            </svg>
            <div class={styles.answers}>
              {pages.map((page) => (
                <div
                  class={more ? `${styles.page} ${drawing.focal}` : styles.page}
                  key={page}
                >
                  <p class={drawing.name}>{page}</p>
                  {more && (
                    <ul>
                      {more.map((name) => <li key={name}>{name}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
