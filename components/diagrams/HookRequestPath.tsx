import {
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";
import styles from "./HookRequestPath.module.css";

const DESCRIPTION =
  "A request to /w/{id} goes through six steps in order, from top to bottom. The server checks the body size: over 1 MiB gets 413. It checks the endpoint: an unknown or switched-off endpoint gets 404. It checks the rate limit: over 100 requests a minute gets 429. It checks the daily limit: over 100 a day for a guest, or 10,000 for a registered user, gets 429. Then it runs the script in a process of its own, drawn as the subject, and checks the script's reply. Last, the server sends the response and starts writing the record to Firestore and BigQuery without waiting for either.";

interface Step {
  note: string;
  title: string;
}

const STEPS: readonly Step[] = [
  { note: "Over 1 MiB: 413", title: "Check the body size" },
  { note: "Unknown or switched off: 404", title: "Check the endpoint" },
  { note: "Over 100 a minute: 429", title: "Check the rate limit" },
  {
    note: "Guest over 100 a day, registered over 10,000: 429",
    title: "Check the daily limit",
  },
  {
    note: "In its own process, then the server checks its reply",
    title: "Run the script",
  },
  {
    note: "Record written to Firestore and BigQuery, not awaited",
    title: "Respond and record",
  },
];

const FOCAL_STEP = 4;
const ARROW_GAP = 2;
const X = S3;
const NODE_W = PANEL_W - 2 * S3;
const CENTRE = X + NODE_W / 2;
const NODE_H = Math.max(...STEPS.map((step) => nodeHeight([step.note])));
const PITCH = NODE_H + S4;
const FIRST_Y = S5;
const HEIGHT = FIRST_Y + STEPS.length * PITCH - S4 + S3;

function stepY(index: number): number {
  return FIRST_Y + index * PITCH;
}

function drop(from: number, to: number): string {
  return `M${CENTRE} ${from} L${CENTRE} ${to - ARROW_GAP}`;
}

export default function HookRequestPath() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="One request to /w/{id}"
      height={HEIGHT}
      title="One request to /w/{id}: four checks, the script and the response"
    >
      <g class={styles.steps}>
        {STEPS.map((step, index) => (
          <g data-cue="" key={step.title}>
            {index > 0 && (
              <Wire d={drop(stepY(index - 1) + NODE_H, stepY(index))} />
            )}
            <Node
              lines={[step.note]}
              title={step.title}
              tone={index === FOCAL_STEP ? "focal" : undefined}
              w={NODE_W}
              x={X}
              y={stepY(index)}
            />
          </g>
        ))}
      </g>
    </Panel>
  );
}
