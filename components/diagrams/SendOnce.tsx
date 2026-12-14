import type { ChangeStep } from "@/src/types.ts";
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

const DESCRIPTION =
  "The same job, delivered twice. The queue can deliver a job twice. The worker claims the text first: one transaction writes the row and a marker for that send and number. It then marks the text as attempted, only if nobody else has, and calls the gateway once. A repeat job finds the marker and stops, unless the first worker died before marking the text attempted. Then the repeat takes over.";

const ARROW_GAP = 2;
const X = S3;
const CHAIN_W = 285;
const GHOST_W = PANEL_W - S3 - X - CHAIN_W - S4;
const GHOST_X = X + CHAIN_W + S4;
const MIDDLE_X = X + CHAIN_W / 2;

const STEPS: readonly ChangeStep[] = [
  { lines: ["Can deliver a job twice"], title: "Queue" },
  {
    lines: [
      "One transaction writes the row",
      "and a marker for that send",
      "and number",
    ],
    title: "Claim the text",
  },
  { lines: ["Only if nobody else has"], title: "Mark attempted" },
  { lines: ["Called once"], title: "Gateway", tone: "focal" },
];
const REPEAT: ChangeStep = {
  lines: ["Finds the marker", "and stops"],
  title: "Repeat job",
  tone: "ghost",
};

const STEP_TOPS = STEPS.reduce<number[]>(
  (tops, _, index) =>
    index === 0
      ? [S5]
      : [...tops, tops[index - 1] + nodeHeight(STEPS[index - 1].lines) + S4],
  [],
);
const CLAIM_Y = STEP_TOPS[1];
const CLAIM_H = nodeHeight(STEPS[1].lines);
const CLAIM_MIDDLE = CLAIM_Y + CLAIM_H / 2;
const LAST = STEPS.length - 1;
const HEIGHT = STEP_TOPS[LAST] + nodeHeight(STEPS[LAST].lines) + S3;

const ARROWS = STEP_TOPS.slice(1).map(
  (top) => `M${MIDDLE_X} ${top - S4} L${MIDDLE_X} ${top - ARROW_GAP}`,
);
const REPEAT_TO_CLAIM = `M${GHOST_X} ${CLAIM_MIDDLE} L${
  X + CHAIN_W + ARROW_GAP
} ${CLAIM_MIDDLE}`;

export default function SendOnce() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="The same job, delivered twice"
      height={HEIGHT}
      title="How the send worker calls the gateway once for a job delivered twice"
    >
      {ARROWS.map((d) => <Wire d={d} key={d} />)}
      <Wire d={REPEAT_TO_CLAIM} />

      {STEPS.map((step, index) => (
        <Node
          key={step.title}
          lines={step.lines}
          title={step.title}
          tone={step.tone}
          w={CHAIN_W}
          x={X}
          y={STEP_TOPS[index]}
        />
      ))}
      <Node
        h={CLAIM_H}
        lines={REPEAT.lines}
        title={REPEAT.title}
        tone={REPEAT.tone}
        w={GHOST_W}
        x={GHOST_X}
        y={CLAIM_Y}
      />
    </Panel>
  );
}
