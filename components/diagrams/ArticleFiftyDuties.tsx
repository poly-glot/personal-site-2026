import { Chip, Label, Panel, S2, S3, S4, type Tone, Wire } from "./parts.tsx";

interface Cell {
  caption: string;
  text: string;
  tone?: Tone;
}

const COLUMNS = [
  { heading: "Who", w: 120, x: S3 + 1 },
  { heading: "What they add", w: 166, x: 182 },
  { heading: "Who can read it", w: 110, x: 388 },
];

const ROWS: Cell[][] = [
  [
    { caption: "Offers the AI system", text: "Provider" },
    {
      caption: "On what it generates",
      text: "Machine-readable mark",
      tone: "focal",
    },
    { caption: "Can detect the mark", text: "Software" },
  ],
  [
    { caption: "Uses the AI system", text: "Deployer" },
    { caption: "On deep fakes, some text", text: "Visible label" },
    { caption: "Can see the label", text: "People" },
  ],
];

const HEADINGS_Y = 68;
const ROWS_Y = HEADINGS_Y + S2;
const ROW_STEP = S4 + S4 + S3;
const CAPTION_DROP = S4 + S3;
const HEIGHT = ROWS_Y + ROW_STEP + CAPTION_DROP + S3;

const topOf = (row: number) => ROWS_Y + row * ROW_STEP;

export default function ArticleFiftyDuties() {
  return (
    <Panel
      description="Article 50 gives two roles two different duties. The provider, who offers the AI system, adds a mark in the file that software can detect. The deployer, who uses the AI system, adds a visible label to deep fakes and some published text, so that people can see it."
      heading="Two roles, two duties"
      height={HEIGHT}
      title="What providers and deployers owe under Article 50"
    >
      {COLUMNS.map((column) => (
        <Label
          anchor="middle"
          key={column.heading}
          kind="caption"
          text={column.heading}
          x={column.x + column.w / 2}
          y={HEADINGS_Y}
        />
      ))}
      {ROWS.map((cells, row) =>
        cells.map((cell, index) => (
          <g key={cell.text}>
            <Chip
              plain
              text={cell.text}
              tone={cell.tone}
              w={COLUMNS[index].w}
              x={COLUMNS[index].x}
              y={topOf(row)}
            />
            <Label
              anchor="middle"
              kind="caption"
              text={cell.caption}
              x={COLUMNS[index].x + COLUMNS[index].w / 2}
              y={topOf(row) + CAPTION_DROP}
            />
          </g>
        ))
      )}
      {ROWS.map((_, row) =>
        [0, 1].map((index) => (
          <Wire
            d={`M${COLUMNS[index].x + COLUMNS[index].w} ${
              topOf(row) + S4 / 2
            } L${COLUMNS[index + 1].x - 2} ${topOf(row) + S4 / 2}`}
            key={`${row}-${index}`}
          />
        ))
      )}
    </Panel>
  );
}
