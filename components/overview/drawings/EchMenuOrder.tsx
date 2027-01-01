import drawing from "./drawings.module.css";
import styles from "./Ech.module.css";

interface Question {
  ask: string;
  more?: readonly string[];
  page: string;
}

const QUESTIONS: readonly Question[] = [
  { ask: "Who are they?", page: "About" },
  { ask: "What do they believe?", page: "Our Ethos and Philosophy" },
  {
    ask: "What care do they give?",
    more: [
      "Respite care",
      "Principles of care",
      "Activities",
      "Learning disabilities",
    ],
    page: "Services",
  },
  { ask: "Where would they live?", page: "Homes" },
  { ask: "What comes next?", page: "Future Plans" },
];

export default function EchMenuOrder() {
  return (
    <figure
      aria-label="Drawing of the menu: five questions a family asks, in order, each leading to the page that answers it. Services leads to four more pages."
      class={styles.menu}
    >
      <ol>
        {QUESTIONS.map(({ ask, more, page }) => (
          <li key={page}>
            <p class={`${drawing.heading} ${styles.ask}`}>{ask}</p>
            <svg
              aria-hidden="true"
              class={styles.arrow}
              viewBox="0 0 34 12"
            >
              <path d="M0 6h31M26 1l6 5-6 5" />
            </svg>
            <div
              class={more ? `${styles.page} ${drawing.focal}` : styles.page}
            >
              <p class={drawing.name}>{page}</p>
              {more && (
                <ul>
                  {more.map((name) => <li key={name}>{name}</li>)}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
