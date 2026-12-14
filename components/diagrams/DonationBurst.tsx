import { Chip, Label, Panel, S1, S2, S3, S4 } from "./parts.tsx";

const DESCRIPTION =
  "Three bursts of orders arriving in the same instant on the live site: 40, 80 and 160. For each, two bars show how many orders were accepted first time. On the raffle with one ticket counter, 35 of 40, 66 of 80 and 117 of 160 were accepted, and the rest, drawn as dashed outlines, were refused and sent again. On a demo raffle with eight counters, drawn as the subject, all 40, all 80 and all 160 were accepted. Every refused order got its tickets when it was sent again.";

interface Burst {
  eight: number;
  one: number;
  sent: number;
}

const BURSTS: readonly Burst[] = [
  { eight: 40, one: 35, sent: 40 },
  { eight: 80, one: 66, sent: 80 },
  { eight: 160, one: 117, sent: 160 },
];

const UNIT = 2.3;
const ORIGIN_X = S3;
const BAR_H = S3;
const LEGEND_Y = 68;
const KEY_SIZE = S2;
const FIRST_GROUP_Y = 100;
const GROUP_H = S2 + S2 + BAR_H + S1 + BAR_H;
const PITCH = GROUP_H + S4;
const ASIDE_Y = FIRST_GROUP_Y + BURSTS.length * PITCH;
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

function Group({ burst, index }: { burst: Burst; index: number }) {
  const top = FIRST_GROUP_Y + index * PITCH;
  const oneY = top + S2 + S2;
  const eightY = oneY + BAR_H + S1;
  const sentW = burst.sent * UNIT;
  const labelX = ORIGIN_X + sentW + S1;

  return (
    <g>
      <Label
        kind="caption"
        text={`${burst.sent} orders in the same instant`}
        x={ORIGIN_X}
        y={top + S2}
      />

      <Chip h={BAR_H} tone="ghost" w={sentW} x={ORIGIN_X} y={oneY} />
      <Chip h={BAR_H} w={burst.one * UNIT} x={ORIGIN_X} y={oneY} />
      <Label
        kind="data"
        text={String(burst.one)}
        x={labelX}
        y={oneY + TEXT_DROP}
      />

      <Chip h={BAR_H} tone="ghost" w={sentW} x={ORIGIN_X} y={eightY} />
      <Chip
        h={BAR_H}
        tone="focal"
        w={burst.eight * UNIT}
        x={ORIGIN_X}
        y={eightY}
      />
      <Label
        kind="data"
        text={String(burst.eight)}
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
      title="Orders accepted first time in three bursts, on one ticket counter and on eight"
    >
      <Key label="One counter" x={ORIGIN_X} />
      <Key label="Eight counters" tone="focal" x={ORIGIN_X + 124} />
      <Key label="Refused, sent again" tone="ghost" x={ORIGIN_X + 268} />

      {BURSTS.map((burst, index) => (
        <Group burst={burst} index={index} key={burst.sent} />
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
