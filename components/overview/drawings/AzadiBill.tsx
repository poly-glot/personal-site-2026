import styles from "./drawings.module.css";
import azadi from "./AzadiDrawings.module.css";

interface Bar {
  amount: number;
  name: string;
  text: string;
}

interface Chart {
  bars: readonly Bar[];
  focal?: boolean;
  heading: string;
  note: string;
}

const CHARTS: readonly Chart[] = [
  {
    bars: [
      { amount: 74, name: "Spring Boot", text: "74 MiB" },
      { amount: 8, name: "Go", text: "8 MiB" },
      { amount: 104, name: "Helidon", text: "104 MiB" },
    ],
    heading: "Memory each build used",
    note:
      "Median over the 30 days to 13 December 2026. A MiB is about a megabyte.",
  },
  {
    bars: [
      { amount: 10.2, name: "Spring Boot", text: "10.2p" },
      { amount: 9.7, name: "Go", text: "9.7p" },
      { amount: 9.7, name: "Helidon", text: "9.7p" },
    ],
    focal: true,
    heading: "What one busy hour costs",
    note: "At Cloud Run's list price in London",
  },
];

function BarChart({ bars, focal, heading, note }: Chart) {
  const longest = Math.max(...bars.map(({ amount }) => amount));

  return (
    <div>
      <p class={styles.heading}>{heading}</p>
      <ul class={focal ? `${azadi.bars} ${azadi.cost}` : azadi.bars}>
        {bars.map(({ amount, name, text }) => (
          <li key={name}>
            <span class={styles.name}>{name}</span>
            <svg
              aria-hidden="true"
              class={azadi.bar}
              preserveAspectRatio="none"
              viewBox={`0 0 ${longest} 1`}
            >
              <rect height="1" width={amount} />
            </svg>
            <span class={styles.data}>{text}</span>
          </li>
        ))}
      </ul>
      <p class={styles.note}>{note}</p>
    </div>
  );
}

export default function AzadiBill() {
  return (
    <figure
      aria-label="Two bar charts of Spring Boot, Go and Helidon: the memory they used is very different, and the cost of one busy hour is almost the same."
      class={azadi.bill}
    >
      {CHARTS.map((chart) => <BarChart key={chart.heading} {...chart} />)}
    </figure>
  );
}
