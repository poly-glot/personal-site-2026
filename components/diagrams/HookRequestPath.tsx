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
  "A request to /w/{id} goes through six steps in order, from top to bottom. The server checks the endpoint: an unknown or switched-off endpoint gets 404. It checks the rate limit: over 100 requests a minute gets 429. It checks the body size: over 1 MiB gets 413. Then it runs the script in a sandbox Worker, drawn as the subject. The Worker cleans up the reply, inside the same Worker. Last, the server sends the reply and starts writing the record to Firestore and BigQuery without waiting for either.";

interface Step {
  note: string;
  title: string;
}

const STEPS: readonly Step[] = [
  { note: "Unknown or switched off: 404", title: "Check the endpoint" },
  { note: "Over 100 a minute: 429", title: "Check the rate limit" },
  { note: "Over 1 MiB: 413", title: "Check the body size" },
  { note: "In a sandbox Worker", title: "Run the script" },
  { note: "Inside the same Worker", title: "Clean up the reply" },
  {
    note: "Record written to Firestore and BigQuery, not awaited",
    title: "Reply and record",
  },
];

const FOCAL_STEP = 3;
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
      title="One request to /w/{id}: three checks, the script, the clean-up and the reply"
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
