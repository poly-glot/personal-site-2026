import {
  Bubble,
  bubbleHeight,
  bubbleWidth,
  Chip,
  Label,
  Panel,
  S2,
  S3,
  S4,
  Wire,
} from "./parts.tsx";

const JOBS = [
  { name: "First job", year: "2016" },
  { name: "Second job", year: "2019" },
  { name: "Now", year: "2023" },
];

const REASONS = [
  ["I wanted to own", "a product."],
  ["I wanted to", "lead a team."],
];

const CHIP_W = 120;
const CHIP_GAP = 59;
const BUBBLE_TOP = 68;
const BUBBLE_BOTTOM = BUBBLE_TOP + bubbleHeight(REASONS[0]);
const CHIP_Y = BUBBLE_BOTTOM + S2 + S2;
const CHIP_MIDDLE = CHIP_Y + S4 / 2;
const YEAR_Y = CHIP_Y + S4 + S3;
const HEIGHT = YEAR_Y + S4;

const LEFTS = JOBS.map((_, index) => S3 + index * (CHIP_W + CHIP_GAP));
const GAP_MIDDLES = REASONS.map((_, index) =>
  LEFTS[index] + CHIP_W + CHIP_GAP / 2
);

export default function CareerReasons() {
  return (
    <Panel
      description="Three jobs in a row, first job, second job and now. Above each move is the reason the candidate gives for it: they wanted to own a product, then they wanted to lead a team. Under each job is only the year it started."
      heading="A reason at every move"
      height={HEIGHT}
      title="A reason at every move"
    >
      {REASONS.map((lines, index) => (
        <Bubble
          key={lines[0]}
          lines={lines}
          tailX={GAP_MIDDLES[index]}
          tone="focal"
          x={GAP_MIDDLES[index] - bubbleWidth(lines) / 2}
          y={BUBBLE_TOP}
        />
      ))}
      {JOBS.map((job, index) => (
        <g key={job.name}>
          <Chip
            plain
            text={job.name}
            w={CHIP_W}
            x={LEFTS[index]}
            y={CHIP_Y}
          />
          <Label
            anchor="middle"
            kind="data"
            text={job.year}
            x={LEFTS[index] + CHIP_W / 2}
            y={YEAR_Y}
          />
        </g>
      ))}
      {REASONS.map((lines, index) => (
        <Wire
          d={`M${LEFTS[index] + CHIP_W} ${CHIP_MIDDLE} L${
            LEFTS[index + 1] - 2
          } ${CHIP_MIDDLE}`}
          key={lines[0]}
        />
      ))}
    </Panel>
  );
}
