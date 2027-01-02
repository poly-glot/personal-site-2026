import { Chip, Label, Panel, S2, S3, S4, S5 } from "./parts.tsx";

interface Hour {
  memory: number;
  name: string;
}

const PROCESSOR = 9.2;
const HOURS: readonly Hour[] = [
  { memory: 0.48, name: "Go" },
  { memory: 0.96, name: "Spring Boot" },
  { memory: 0.48, name: "Helidon" },
];

const PRICES: readonly string[] = [
  "Cloud Run list price in London:",
  "£0.0000256 a processor-second",
  "£0.00000267 a GiB-second",
];

const PENNY_W = 36;
const BAR_X = S3;
const BAR_H = S4;
const PROCESSOR_W = PROCESSOR * PENNY_W;
const CAPTION_Y = S5 + S2;
const FIRST_NAME_Y = CAPTION_Y + S4;
const ROW_PITCH = S2 + BAR_H + S5;
const ASIDE_Y = FIRST_NAME_Y + 3 * ROW_PITCH;
const PRICES_Y = ASIDE_Y + S4;
const HEIGHT = PRICES_Y + PRICES.length * S3;

const HOUR_TEXT =
  "What one busy hour costs on Cloud Run for each build: one processor for 3,600 seconds, plus the memory I set. Go is 9.2p of processor and 0.5p of memory, 9.7p in total. Spring Boot is 9.2p and 1.0p, 10.2p in total. Helidon is 9.2p and 0.5p, 9.7p in total. The processor, drawn as the subject, is over 90% of every bar. Cloud Run list price in London: £0.0000256 a processor-second, £0.00000267 a GiB-second.";

function pence(amount: number): string {
  return `${amount.toFixed(1)}p`;
}

function HourRow({ hour, row }: { hour: Hour; row: number }) {
  const nameY = FIRST_NAME_Y + row * ROW_PITCH;
  const y = nameY + S2;
  const memoryX = BAR_X + PROCESSOR_W;
  const memoryW = hour.memory * PENNY_W;

  return (
    <g>
      <Label
        kind="aside"
        text={`${hour.name}, ${pence(PROCESSOR + hour.memory)}`}
        x={BAR_X}
        y={nameY}
      />
      <Chip
        h={BAR_H}
        text={`Processor ${pence(PROCESSOR)}`}
        tone="focal"
        w={PROCESSOR_W}
        x={BAR_X}
        y={y}
      />
      <Chip h={BAR_H} w={memoryW} x={memoryX} y={y} />
      <Label
        anchor="end"
        kind="data"
        text={`Memory ${pence(hour.memory)}`}
        x={memoryX + memoryW}
        y={y + BAR_H + S3}
      />
    </g>
  );
}

export default function AzadiHourCost() {
  return (
    <Panel
      description={HOUR_TEXT}
      heading="What one busy hour costs"
      height={HEIGHT}
      title="What one busy hour costs on each build"
    >
      <Label
        kind="caption"
        text="One processor for an hour, plus the memory I set"
        x={BAR_X}
        y={CAPTION_Y}
      />
      {HOURS.map((hour, row) => (
        <HourRow hour={hour} key={hour.name} row={row} />
      ))}
      <Label
        kind="aside"
        text="The processor is over 90% of every bar."
        x={BAR_X}
        y={ASIDE_Y}
      />
      {PRICES.map((line, index) => (
        <Label
          key={line}
          kind="note"
          text={line}
          x={BAR_X}
          y={PRICES_Y + index * S3}
        />
      ))}
    </Panel>
  );
}
