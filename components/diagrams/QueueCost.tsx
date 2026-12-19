import { Chip, Label, Pair, Panel, S3, S4, type Tone, Wire } from "./parts.tsx";

interface Box {
  column: number;
  row: number;
  text: string;
  tone?: Tone;
}

interface Route {
  arrows: readonly string[];
  boxes: readonly Box[];
  description: string;
  heading: string;
  note: string;
  noteColumn: number;
  step: number;
}

const CHIP_W = 136;
const CHIP_GAP = S4;
const LEFTS = [0, 1, 2].map((column) => S3 + 1 + column * (CHIP_W + CHIP_GAP));
const TOPS = [0, 1, 2].map((row) => 68 + row * (S4 + S4));
const HEIGHT = TOPS[2] + S4 + S3;

function centreX(column: number): number {
  return LEFTS[column] + CHIP_W / 2;
}

function middleY(row: number): number {
  return TOPS[row] + S4 / 2;
}

function across(row: number, from: number): string {
  return `M${LEFTS[from] + CHIP_W} ${middleY(row)} L${LEFTS[from + 1] - 2} ${
    middleY(row)
  }`;
}

function down(column: number, from: number): string {
  return `M${centreX(column)} ${TOPS[from] + S4} L${centreX(column)} ${
    TOPS[from + 1] - 2
  }`;
}

const ROUTES: readonly Route[] = [
  {
    arrows: [across(0, 0), across(0, 1)],
    boxes: [
      { column: 0, row: 0, text: "Press send" },
      { column: 1, row: 0, text: "Price and charge" },
      { column: 2, row: 0, text: "Hand to AWS" },
    ],
    description:
      "Sending while you wait: pressing send prices and charges, then hands the text to AWS, and the console waits for every text to go.",
    heading: "Sending while you wait",
    note: "The console waits for every text.",
    noteColumn: 0,
    step: 1,
  },
  {
    arrows: [across(0, 0), across(0, 1), down(2, 0), down(2, 1)],
    boxes: [
      { column: 0, row: 0, text: "API function" },
      { column: 1, row: 0, text: "Queue" },
      { column: 2, row: 0, text: "Send worker" },
      { column: 2, row: 1, text: "Claim it first", tone: "focal" },
      { column: 2, row: 2, text: "Hand to AWS" },
    ],
    description:
      "Sending from a queue: the API function puts the texts on a queue and a send worker picks them up. The queue can deliver the same job twice, so the worker claims each message first, then hands it to AWS.",
    heading: "Sending from a queue",
    note: "Can deliver a job twice",
    noteColumn: 1,
    step: 2,
  },
];

function Route({ route }: { route: Route }) {
  const { arrows, boxes, description, heading, note, noteColumn, step } = route;

  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      step={step}
      title={heading}
    >
      {boxes.map((box) => (
        <Chip
          key={box.text}
          plain
          text={box.text}
          tone={box.tone}
          w={CHIP_W}
          x={LEFTS[box.column]}
          y={TOPS[box.row]}
        />
      ))}
      {arrows.map((d) => <Wire d={d} key={d} />)}
      <Label
        anchor={noteColumn === 0 ? "start" : "middle"}
        kind="note"
        text={note}
        x={noteColumn === 0 ? LEFTS[0] : centreX(noteColumn)}
        y={TOPS[0] + S4 + S3 + 4}
      />
    </Panel>
  );
}

export default function QueueCost() {
  return (
    <Pair>
      {ROUTES.map((route) => <Route key={route.heading} route={route} />)}
    </Pair>
  );
}
