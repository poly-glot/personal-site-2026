import type { ComponentChildren } from "preact";
import type { Tone } from "@/src/types.ts";
import {
  Chip,
  Label,
  NARROW_W,
  Node,
  nodeHeight,
  Panel,
  S1,
  S2,
  S3,
  S4,
  S5,
  Trio,
  Wire,
} from "./parts.tsx";

const CAPACITY_TEXT =
  "More capacity for the table. All paid orders change the same counter. An arrow leads to the table's capacity, drawn as the subject: there are more write units each second, so the table throttles later. The next arrow leads to one counter, where still only one write is saved at a time. The counter's limit doesn't move.";

const COUNTERS_TEXT =
  "Several counters. A hash of the order id picks one counter for each paid order. An arrow leads to a row of eight counters, numbered 1 to 8, and lands on counter 3, drawn as the subject. The next arrow leads from counter 3 to the ticket numbers: there are eight sequences, so a ticket reads 3-412. Each counter takes an eighth of the orders.";

const QUEUE_TEXT =
  "A queue with one writer. Each webhook goes onto a queue. An arrow leads to the queue and its one writer, drawn as a dashed outline because it isn't built, where the writer takes ten orders at a time. The next arrow leads to one counter that only the writer changes. It is designed, and not built yet.";

const ARROW_GAP = 2;
const INNER = NARROW_W - 2 * S3;
const CENTRE = NARROW_W / 2;

const LINES_PER_NODE = 2;
const ROW_H = nodeHeight(Array(LINES_PER_NODE).fill(""));
const FIRST_Y = S5;
const SECOND_Y = FIRST_Y + ROW_H + S4;
const THIRD_Y = SECOND_Y + ROW_H + S4;
const FOOT_Y = THIRD_Y + ROW_H + S4;
const HEIGHT = FOOT_Y + S3;

const COUNTERS = ["1", "2", "3", "4", "5", "6", "7", "8"];
const PICKED = COUNTERS.indexOf("3");
const CHIP_W = (INNER - (COUNTERS.length - 1) * S1) / COUNTERS.length;
const CHIP_Y = SECOND_Y + (ROW_H - S4) / 2;
const PICKED_CENTRE = chipX(PICKED) + CHIP_W / 2;

interface Step {
  lines: readonly string[];
  title: string;
  tone?: Tone;
}

function chipX(index: number): number {
  return S3 + index * (CHIP_W + S1);
}

function Row({ lines, title, tone, y }: Step & { y: number }) {
  return (
    <Node
      lines={lines}
      title={title}
      tone={tone}
      w={INNER}
      x={S3}
      y={y}
    />
  );
}

function Down(
  { from, to, x = CENTRE }: { from: number; to: number; x?: number },
) {
  return <Wire d={`M${x} ${from} V${to - ARROW_GAP}`} />;
}

function Approach(
  { children, description, first, foot, heading, last }: {
    children: ComponentChildren;
    description: string;
    first: Step;
    foot: string;
    heading: string;
    last: Step;
  },
) {
  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      narrow
      title={heading}
    >
      <Row {...first} y={FIRST_Y} />
      {children}
      <Row {...last} y={THIRD_Y} />
      <Label kind="aside" text={foot} x={S3} y={FOOT_Y} />
    </Panel>
  );
}

function MiddleNode(step: Step) {
  return (
    <g>
      <Down from={FIRST_Y + ROW_H} to={SECOND_Y} />
      <Row {...step} y={SECOND_Y} />
      <Down from={SECOND_Y + ROW_H} to={THIRD_Y} />
    </g>
  );
}

function EightCounters() {
  return (
    <g>
      <Down from={FIRST_Y + ROW_H} to={CHIP_Y} x={PICKED_CENTRE} />
      <Label
        anchor="end"
        kind="caption"
        text="Eight counters"
        x={S3 + INNER}
        y={CHIP_Y - S2}
      />
      {COUNTERS.map((text, index) => (
        <Chip
          key={text}
          text={text}
          tone={index === PICKED ? "focal" : undefined}
          w={CHIP_W}
          x={chipX(index)}
          y={CHIP_Y}
        />
      ))}
      <Down from={CHIP_Y + S4} to={THIRD_Y} x={PICKED_CENTRE} />
    </g>
  );
}

export default function DonationApproaches() {
  return (
    <Trio>
      <Approach
        description={CAPACITY_TEXT}
        first={{
          lines: ["All of them change", "the same counter."],
          title: "Paid orders",
        }}
        foot="The counter's limit doesn't move."
        heading="More capacity for the table"
        last={{
          lines: ["Still one write saved", "at a time."],
          title: "One counter",
        }}
      >
        <MiddleNode
          lines={[
            "More write units each second,",
            "so the table throttles later.",
          ]}
          title="Table capacity"
          tone="focal"
        />
      </Approach>

      <Approach
        description={COUNTERS_TEXT}
        first={{
          lines: ["A hash of the order id", "picks one counter."],
          title: "Paid orders",
        }}
        foot="An eighth of the orders at each."
        heading="Several counters"
        last={{
          lines: ["Eight sequences, so a ticket", "reads 3-412."],
          title: "Ticket numbers",
        }}
      >
        <EightCounters />
      </Approach>

      <Approach
        description={QUEUE_TEXT}
        first={{
          lines: ["Each webhook goes", "onto a queue."],
          title: "Paid orders",
        }}
        foot="Designed, and not built yet."
        heading="A queue with one writer"
        last={{
          lines: ["Only the writer", "changes it."],
          title: "One counter",
        }}
      >
        <MiddleNode
          lines={["The writer takes ten", "orders at a time."]}
          title="Queue and one writer"
          tone="ghost"
        />
      </Approach>
    </Trio>
  );
}
