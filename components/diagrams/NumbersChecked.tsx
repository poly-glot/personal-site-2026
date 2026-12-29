import { Chip, Label, Panel, S2, S3, S4 } from "./parts.tsx";

const ANSWERS = [
  "1",
  "2",
  "Fizz",
  "4",
  "Buzz",
  "Fizz",
  "7",
  "8",
  "Fizz",
  "Buzz",
  "11",
  "Fizz",
  "13",
  "14",
  "FizzBuzz",
];
const CHECKED = new Set([1, 3, 5, 6, 10, 15]);

const COLUMNS = 5;
const CHIP_W = 85;
const TOP = 68;
const ROW = S4 + S4 + S2;
const HEIGHT = TOP + ROW * 3;

const leftOf = (index: number) => S3 + 1 + (index % COLUMNS) * (CHIP_W + S2);
const topOf = (index: number) => TOP + Math.floor(index / COLUMNS) * ROW;

export default function NumbersChecked() {
  return (
    <Panel
      description="The answers for 1 to 15. The first tests check 1, 3, 5, 6, 10 and 15. Nothing checks 2, 4, 7, 8, 9, 11, 12, 13 or 14, so the only plain number with a test is 1."
      heading="What the first tests check"
      height={HEIGHT}
      title="What the first tests check"
    >
      {ANSWERS.map((answer, index) => (
        <g key={index}>
          <Label
            anchor="middle"
            kind="caption"
            text={String(index + 1)}
            x={leftOf(index) + CHIP_W / 2}
            y={topOf(index) - 8}
          />
          <Chip
            plain
            text={answer}
            tone={CHECKED.has(index + 1) ? "focal" : "ghost"}
            w={CHIP_W}
            x={leftOf(index)}
            y={topOf(index)}
          />
        </g>
      ))}
      <Label
        kind="caption"
        text="Blue has a test. Dashed has none."
        x={S3}
        y={HEIGHT - S3}
      />
    </Panel>
  );
}
