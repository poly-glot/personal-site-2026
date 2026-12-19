import { Chip, Label, Panel, PANEL_W, S3, S4, Wire, Zone } from "./parts.tsx";

const STEPS = [
  { text: "Webhook arrives" },
  { text: "Script runner" },
  { text: "Worker thread", tone: "focal" as const },
];

const CHIP_W = 120;
const CHIP_GAP = S4;
const ZONE_X = S3;
const ZONE_Y = 81;
const ZONE_W = PANEL_W - S3 * 2;
const ROW_W = STEPS.length * CHIP_W + (STEPS.length - 1) * CHIP_GAP;
const FIRST_X = ZONE_X + (ZONE_W - ROW_W) / 2;
const LEFTS = STEPS.map((_, index) => FIRST_X + index * (CHIP_W + CHIP_GAP));
const CHIP_Y = ZONE_Y + S3;
const MIDDLE = CHIP_Y + S4 / 2;
const WORKER_CENTRE = LEFTS[2] + CHIP_W / 2;
const NOTE_Y = CHIP_Y + S4 + S3;
const NOTES = ["No network, files or env", "10 second limit"];
const ZONE_H = NOTE_Y + S3 + S3 - ZONE_Y;
const HEIGHT = ZONE_Y + ZONE_H + S3;

const ARROWS = [0, 1].map((index) =>
  `M${LEFTS[index] + CHIP_W} ${MIDDLE} L${LEFTS[index + 1] - 2} ${MIDDLE}`
);

export default function OneServer() {
  return (
    <Panel
      description="HookLab as one Deno server on Cloud Run. A webhook arrives, goes to the script runner, and the stranger's script runs in a Worker thread with no network, files or environment variables that is stopped within 10 seconds, all inside the same server."
      heading="One server, with the script kept apart"
      height={HEIGHT}
      title="One server, with the script kept apart"
    >
      <Label
        kind="caption"
        text="One Deno server on Cloud Run"
        x={ZONE_X}
        y={68}
      />
      <Zone h={ZONE_H} w={ZONE_W} x={ZONE_X} y={ZONE_Y} />
      {STEPS.map((step, index) => (
        <Chip
          key={step.text}
          plain
          text={step.text}
          tone={step.tone}
          w={CHIP_W}
          x={LEFTS[index]}
          y={CHIP_Y}
        />
      ))}
      {ARROWS.map((d) => <Wire d={d} key={d} />)}
      {NOTES.map((note, index) => (
        <Label
          anchor="middle"
          key={note}
          kind="note"
          text={note}
          x={WORKER_CENTRE}
          y={NOTE_Y + index * S3}
        />
      ))}
    </Panel>
  );
}
