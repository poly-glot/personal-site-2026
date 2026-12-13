import { Chip, Label, Panel, S2, S3, S4, S5 } from "./parts.tsx";

interface Hour {
  focal?: boolean;
  memoryCost: number;
  name: string;
}

const CPU_COST = 0.092;
const HOURS: readonly Hour[] = [
  { memoryCost: 0.0096, name: "Spring Boot" },
  { focal: true, memoryCost: 0.0048, name: "Go" },
  { memoryCost: 0.0048, name: "Helidon" },
];

const HEIGHT = 429;
const NAME_X = S3;
const BAR_X = 130;
const BAR_H = S4;
const FIRST_BAR = S5 + S4;
const ROW_PITCH = S5 + S4;
const CAPTION_Y = S5 + S2;
const BAR_NAME_DROP = 22;
const VALUE_DROP = BAR_H + S3;
const ASIDE_Y = FIRST_BAR + 2 * ROW_PITCH + VALUE_DROP + S4;

const POUND_WIDTH = 3000;
const TOTAL_GAP = S2;

const HOUR_TEXT =
  "What one busy hour costs on Cloud Run, per runtime: 3,600 seconds of 1 vCPU plus the memory set, as the CPU cost plus the memory cost. Spring Boot is £0.092 of CPU and £0.0096 of memory, £0.102 in total. Go is £0.092 and £0.0048, £0.097 in total. Helidon is £0.092 and £0.0048, £0.097 in total. CPU is over 90% of every bar, so memory moves the bill very little. Cloud Run list price in London: £0.0000256 a vCPU-second, £0.00000267 a GiB-second. Go is drawn as the subject.";

function barY(row: number): number {
  return FIRST_BAR + row * ROW_PITCH;
}

function RowName({ name, row }: { name: string; row: number }) {
  return (
    <Label
      kind="aside"
      text={name}
      x={NAME_X}
      y={barY(row) + BAR_NAME_DROP}
    />
  );
}

function HourRows() {
  return (
    <g>
      {HOURS.map((hour, row) => {
        const cpuW = CPU_COST * POUND_WIDTH;
        const memoryW = hour.memoryCost * POUND_WIDTH;
        const total = (CPU_COST + hour.memoryCost).toFixed(3);
        const end = BAR_X + cpuW + memoryW;

        return (
          <g key={hour.name}>
            <RowName name={hour.name} row={row} />
            <Chip
              h={BAR_H}
              text={`CPU £${CPU_COST}`}
              tone={hour.focal ? "focal" : undefined}
              w={cpuW}
              x={BAR_X}
              y={barY(row)}
            />
            <Chip
              h={BAR_H}
              tone={hour.focal ? "focal" : undefined}
              w={memoryW}
              x={BAR_X + cpuW}
              y={barY(row)}
            />
            <Label
              kind="data"
              text={`£${total}`}
              x={end + TOTAL_GAP}
              y={barY(row) + BAR_NAME_DROP}
            />
            <Label
              anchor="end"
              kind="data"
              text={`Memory £${hour.memoryCost}`}
              x={end}
              y={barY(row) + VALUE_DROP}
            />
          </g>
        );
      })}
    </g>
  );
}

export default function AzadiHourCost() {
  return (
    <Panel
      description={HOUR_TEXT}
      heading="What one busy hour costs"
      height={HEIGHT}
      title="What one busy hour costs on each runtime"
    >
      <Label
        kind="caption"
        text="One hour: 3,600 s of 1 vCPU plus the memory set."
        x={NAME_X}
        y={CAPTION_Y}
      />
      <HourRows />
      <Label
        kind="aside"
        text="CPU is over 90% of every bar."
        x={NAME_X}
        y={ASIDE_Y}
      />
      <Label
        kind="note"
        text="Cloud Run list price in London:"
        x={NAME_X}
        y={ASIDE_Y + S4}
      />
      <Label
        kind="note"
        text="£0.0000256 a vCPU-second, £0.00000267 a GiB-second"
        x={NAME_X}
        y={ASIDE_Y + S4 + S3}
      />
    </Panel>
  );
}
