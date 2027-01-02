import { Chip, Label, Panel, S1, S2, S3 } from "./parts.tsx";

const DESCRIPTION =
  "Five runs on the live site. Three are bursts of orders arriving in the same instant: 40, 80 and 160. Two are paced: 20 orders a second for 5 seconds, and 50 a second for 3 seconds. For each run, two bars show how many orders were accepted first time. On the raffle with one counter, 35 of 40, 66 of 80, 117 of 160, 100 of 100 and 93 of 150 were accepted, and the rest, drawn as dashed outlines, were refused. On a demo raffle with eight counters, drawn as the subject, all 40, all 80, all 160 and all 100 were accepted, and 107 of 150. Every refused order got its tickets when it was sent again.";

interface Run {
  eight: number;
  label: string;
  one: number;
  sent: number;
}

const RUNS: readonly Run[] = [
  { eight: 40, label: "40 orders in the same instant", one: 35, sent: 40 },
  { eight: 80, label: "80 orders in the same instant", one: 66, sent: 80 },
  { eight: 160, label: "160 orders in the same instant", one: 117, sent: 160 },
  { eight: 100, label: "20 a second for 5 seconds", one: 100, sent: 100 },
  { eight: 107, label: "50 a second for 3 seconds", one: 93, sent: 150 },
];

const UNIT = 1.8;
const ORIGIN_X = S3;
const BAR_H = S3;
const LEGEND_Y = 68;
const KEY_SIZE = S2;
const FIRST_GROUP_Y = 100;
const GROUP_H = S2 + S2 + BAR_H + S1 + BAR_H;
const PITCH = GROUP_H + S3;
const ASIDE_Y = FIRST_GROUP_Y + RUNS.length * PITCH + S2;
const HEIGHT = ASIDE_Y + S3;
const TEXT_DROP = 16;

function Key(
  { label, tone, x }: {
    label: string;
    tone?: "focal" | "ghost";
    x: number;
  },
) {
  return (
    <g>
      <Chip
        h={KEY_SIZE}
        tone={tone}
        w={KEY_SIZE}
        x={x}
        y={LEGEND_Y - KEY_SIZE + 2}
      />
      <Label kind="caption" text={label} x={x + KEY_SIZE + S1} y={LEGEND_Y} />
    </g>
  );
}

function Group({ run, index }: { run: Run; index: number }) {
  const top = FIRST_GROUP_Y + index * PITCH;
  const oneY = top + S2 + S2;
  const eightY = oneY + BAR_H + S1;
  const sentW = run.sent * UNIT;
  const labelX = ORIGIN_X + sentW + S1;

  return (
    <g>
      <Label
        kind="caption"
        text={run.label}
        x={ORIGIN_X}
        y={top + S2}
      />

      <Chip h={BAR_H} tone="ghost" w={sentW} x={ORIGIN_X} y={oneY} />
      <Chip h={BAR_H} w={run.one * UNIT} x={ORIGIN_X} y={oneY} />
      <Label
        kind="data"
        text={`${run.one} of ${run.sent}`}
        x={labelX}
        y={oneY + TEXT_DROP}
      />

      <Chip h={BAR_H} tone="ghost" w={sentW} x={ORIGIN_X} y={eightY} />
      <Chip
        h={BAR_H}
        tone="focal"
        w={run.eight * UNIT}
        x={ORIGIN_X}
        y={eightY}
      />
      <Label
        kind="data"
        text={`${run.eight} of ${run.sent}`}
        x={labelX}
        y={eightY + TEXT_DROP}
      />
    </g>
  );
}

export default function DonationBurst() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Orders accepted first time"
      height={HEIGHT}
      title="Orders accepted first time in five runs, on one ticket counter and on eight"
    >
      <Key label="One counter" x={ORIGIN_X} />
      <Key label="Eight counters" tone="focal" x={ORIGIN_X + 113} />
      <Key label="Refused" tone="ghost" x={ORIGIN_X + 239} />

      {RUNS.map((run, index) => (
        <Group index={index} key={run.label} run={run} />
      ))}

      <Label
        kind="aside"
        text="Every refused order got its tickets on the resend."
        x={ORIGIN_X}
        y={ASIDE_Y}
      />
    </Panel>
  );
}
