import { End, Icon } from "./parts.tsx";
import styles from "./drawings.module.css";
import own from "./OutrunCampaigns.module.css";

const PAW =
  "M12 20c-3 0-5-1.3-5-3.3 0-2.2 2.7-4.7 5-4.7s5 2.5 5 4.7c0 2-2 3.3-5 3.3zM5 12.5a1.5 2 0 1 0 0-4 1.5 2 0 0 0 0 4zM9.5 8a1.5 2 0 1 0 0-4 1.5 2 0 0 0 0 4zM14.5 8a1.5 2 0 1 0 0-4 1.5 2 0 0 0 0 4zM19 12.5a1.5 2 0 1 0 0-4 1.5 2 0 0 0 0 4z";
const STOPWATCH =
  "M12 21a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM12 13.5V9.5M9.5 3h5M12 3v3";
const PLUS = "M12 5v14M5 12h14";

const CAMPAIGNS = [
  {
    icon: STOPWATCH,
    name: "Outrun Extinction",
    note: "Yellow, five questions, in English and German",
  },
  {
    icon: PAW,
    name: "Paws & Pace",
    note: "Teal, three questions, in English",
  },
  {
    icon: PLUS,
    name: "The next campaign",
    next: true,
    note: "Its own words, colour and questions",
  },
] as const;

export default function OutrunCampaigns() {
  return (
    <figure
      aria-label="Drawing of one site with nine shared sections, leading to two campaigns, Outrun Extinction and Paws & Pace, and to a dashed box for the next one."
      class={`${styles.merge} ${styles.spread} ${own.campaigns}`}
    >
      <End
        focal
        name="Nine shared sections"
        note="Such as the opening film, the questions and the gallery"
      >
        <path d="M0.75 0.75h142.5v17h-142.5zM0.75 24.25h66v17h-66zM77.25 24.25h66v17h-66zM0.75 47.75h42v17h-42zM51 47.75h42v17h-42zM101.25 47.75h42v17h-42zM0.75 71.25h42v17h-42zM51 71.25h42v17h-42zM101.25 71.25h42v17h-42z" />
        <path class={styles.soft} d="M13 9.25h55" />
      </End>
      <ul class={styles.branches}>
        {CAMPAIGNS.map((campaign) => (
          <li
            class={"next" in campaign ? own.next : undefined}
            key={campaign.name}
          >
            <Icon>
              <path d={campaign.icon} />
            </Icon>
            <div>
              <p class={styles.name}>{campaign.name}</p>
              <p class={styles.note}>{campaign.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
