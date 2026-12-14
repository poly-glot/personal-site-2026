import type { ChangeStep } from "@/src/types.ts";
import {
  Label,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S3,
  S5,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "Where a send goes. The console, where you press send, calls an API function that prices the send and takes the money. The API function puts the texts on a queue. A send worker picks each one up and hands it to the gateway, which is the only code that passes a text to AWS. AWS sends it on to the phone networks. The back end runs as small functions on AWS Lambda, with one DynamoDB table.";

const ARROW_GAP = 2;
const X = S3;
const W = PANEL_W - 2 * S3;
const MIDDLE_X = PANEL_W / 2;

const STEPS: readonly ChangeStep[] = [
  { lines: ["You press send"], title: "Console" },
  { lines: ["Prices it and takes the money"], title: "API function" },
  { lines: ["Holds the texts"], title: "Queue" },
  { lines: ["Picks each one up"], title: "Send worker" },
  {
    lines: ["The only code that passes a text to AWS"],
    title: "Gateway",
    tone: "focal",
  },
  { lines: ["Sends it on to the phone networks"], title: "AWS" },
];

const STEP_H = nodeHeight(STEPS[0].lines);
const STEP_TOPS = STEPS.map((_, index) => S5 + index * (STEP_H + S3));
const CAPTION_Y = STEP_TOPS[STEPS.length - 1] + STEP_H + S3;
const HEIGHT = CAPTION_Y + S3;

const ARROWS = STEP_TOPS.slice(1).map(
  (top) => `M${MIDDLE_X} ${top - S3} L${MIDDLE_X} ${top - ARROW_GAP}`,
);

export default function TextPath() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Where a send goes"
      height={HEIGHT}
      title="The path a text takes from the console to the phone networks"
    >
      {ARROWS.map((d) => <Wire d={d} key={d} />)}

      {STEPS.map((step, index) => (
        <Node
          key={step.title}
          lines={step.lines}
          title={step.title}
          tone={step.tone}
          w={W}
          x={X}
          y={STEP_TOPS[index]}
        />
      ))}

      <Label
        kind="caption"
        text="The back end runs as small functions on AWS Lambda, with one DynamoDB table"
        x={X}
        y={CAPTION_Y}
      />
    </Panel>
  );
}
