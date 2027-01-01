import { End, Icon } from "./parts.tsx";
import styles from "./drawings.module.css";

const WAYS_IN = [
  {
    icon:
      "M12 20s-8-5-8-10.5a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8C20 15 12 20 12 20z",
    name: "1. Guardian",
    note: "Would rather cheer, give money or spare five minutes a month",
  },
  {
    icon:
      "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2.5 19a5.5 5.5 0 0 1 11 0M13.5 14.5a5.5 5.5 0 0 1 8 4.5",
    name: "2. Coalition",
    note: "Brings other people, or wants a team total",
  },
  {
    icon: "M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5 20a7 7 0 0 1 14 0",
    name: "3. Solo",
    note: "Everyone else",
  },
] as const;

export default function OutrunWayIn() {
  return (
    <figure
      aria-label="Drawing of the questions: five answers are checked against three ways in, in order, Guardian, then Coalition, then Solo, and the page shows the prices and cards for the first that fits."
      class={styles.merge}
    >
      <End name="Five answers">
        <path d="M0.75 0.75h42v10.5h-42zM50.75 0.75h42v10.5h-42zM100.75 0.75h42v10.5h-42zM0.75 20h42v10.5h-42zM50.75 20h42v10.5h-42zM100.75 20h42v10.5h-42zM0.75 39.25h42v10.5h-42zM50.75 39.25h42v10.5h-42zM100.75 39.25h42v10.5h-42zM0.75 58.5h42v10.5h-42zM50.75 58.5h42v10.5h-42zM100.75 58.5h42v10.5h-42zM0.75 77.75h42v10.5h-42zM50.75 77.75h42v10.5h-42zM100.75 77.75h42v10.5h-42z" />
        <path
          class={styles.solid}
          d="M50.75 0.75h42v10.5h-42zM50.75 20h42v10.5h-42zM0.75 39.25h42v10.5h-42zM0.75 58.5h42v10.5h-42zM50.75 77.75h42v10.5h-42z"
        />
      </End>
      <ul class={styles.branches}>
        {WAYS_IN.map((way) => (
          <li key={way.name}>
            <Icon>
              <path d={way.icon} />
            </Icon>
            <div>
              <p class={styles.name}>{way.name}</p>
              <p class={styles.note}>{way.note}</p>
            </div>
          </li>
        ))}
      </ul>
      <End
        focal
        name="One page"
        note="Shows the prices and cards for the first way in that fits"
      >
        <path d="M.75.75h142.5v87.5H.75zM13 13h55v34H13zM13 59h34v17H13zM55 59h34v17H55zM97 59h34v17H97z" />
        <path class={styles.soft} d="M80 17h51M80 30h51M80 43h34" />
      </End>
    </figure>
  );
}
