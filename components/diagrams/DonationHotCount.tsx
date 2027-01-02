import {
  Label,
  Line,
  Node,
  nodeHeight,
  Pair,
  Panel,
  PANEL_W,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const ONE_ORDER_TEXT =
  "One paid order for three tickets has read 412 from the counter. A line runs down from it with an arrow into each of the three writes in its transaction. The counter, drawn as the subject, changes from 412 to 415 if it still holds 412. The ledger gets a new row that says who holds tickets 413 to 415. The order changes from unpaid to paid, if it is still unpaid. A note at the foot says that all three writes are saved, or none.";

const THREE_ORDERS_TEXT =
  "Three paid orders, A, B and C, sit side by side, and each one reads 412. Their lines join into one arrow that points to the counter, drawn as the subject. The counter holds 412, and one order's transaction is saved. From the counter, one line splits into two arrows. One points to the order that is saved: it gets tickets 413 to 415, and the counter then holds 415. The other points to a dashed outline for the two orders that are cancelled: nothing is saved for them, and each reads the counter again. A note at the foot says that after 10 lost attempts an order is refused.";

const ARROW_GAP = 2;
const INNER = PANEL_W - 2 * S3;
const CENTRE = PANEL_W / 2;

const ORDER_W = (INNER - 2 * S2) / 3;
const ORDER_LINES = ["Reads 412."];
const ORDERS = ["Order A", "Order B", "Order C"].map((title, index) => {
  const x = S3 + index * (ORDER_W + S2);

  return { centre: x + ORDER_W / 2, title, x };
});

const COUNTER_LINES = ["It holds 412. One order's transaction is saved."];

const PAID_LINES = ["It's for three tickets.", "It read 412 from the counter."];
const WRITES = [
  {
    lines: ["412 becomes 415, if it still holds 412."],
    title: "The counter",
    tone: "focal",
  },
  { lines: ["A new row says who holds 413 to 415."], title: "The ledger" },
  { lines: ["Unpaid becomes paid, if it's still unpaid."], title: "The order" },
] as const;

const BUS_X = S3 + S2;
const WRITE_X = S3 + S4;
const PAID_BOTTOM = S5 + nodeHeight(PAID_LINES);
const WRITE_H = nodeHeight(WRITES[0].lines);
const PLACED_WRITES = WRITES.map((write, index) => {
  const y = PAID_BOTTOM + S4 + index * (WRITE_H + S2);

  return { ...write, middle: y + WRITE_H / 2, y };
});
const LAST_WRITE = PLACED_WRITES[PLACED_WRITES.length - 1];

const FOOT_Y = LAST_WRITE.y + WRITE_H + S4;
const HEIGHT = FOOT_Y + S3;

const OUTCOME_W = (INNER - S4) / 2;
const CANCELLED_X = PANEL_W - S3 - OUTCOME_W;
const SAVED_CENTRE = S3 + OUTCOME_W / 2;
const CANCELLED_CENTRE = CANCELLED_X + OUTCOME_W / 2;
const SAVED_LINES = ["It gets 413 to 415.", "The counter holds 415."];
const CANCELLED_LINES = ["Nothing is saved. Each", "reads the counter again."];

const ORDERS_BOTTOM = S5 + nodeHeight(ORDER_LINES);
const JOIN_Y = ORDERS_BOTTOM + S3;
const COUNTER_Y = JOIN_Y + S4;
const COUNTER_BOTTOM = COUNTER_Y + nodeHeight(COUNTER_LINES);
const OUTCOME_Y = FOOT_Y - S4 - nodeHeight(SAVED_LINES);
const SPLIT_Y = OUTCOME_Y - S4;

const JOIN = [
  ...ORDERS.map(({ centre }) => `M${centre} ${ORDERS_BOTTOM} V${JOIN_Y}`),
  `M${ORDERS[0].centre} ${JOIN_Y} H${ORDERS[2].centre}`,
].join(" ");

const SPLIT = [
  `M${CENTRE} ${COUNTER_BOTTOM} V${SPLIT_Y}`,
  `M${SAVED_CENTRE} ${SPLIT_Y} H${CANCELLED_CENTRE}`,
].join(" ");

function OneOrder() {
  return (
    <Panel
      description={ONE_ORDER_TEXT}
      heading="One order's transaction"
      height={HEIGHT}
      step={1}
      title="The three writes in one paid order's transaction"
    >
      <Line d={`M${BUS_X} ${PAID_BOTTOM} V${LAST_WRITE.middle}`} />

      <Node
        lines={PAID_LINES}
        title="Paid order"
        w={INNER}
        x={S3}
        y={S5}
      />

      {PLACED_WRITES.map(({ middle, y, ...write }) => (
        <g key={write.title}>
          <Wire d={`M${BUS_X} ${middle} H${WRITE_X - ARROW_GAP}`} />
          <Node {...write} w={PANEL_W - S3 - WRITE_X} x={WRITE_X} y={y} />
        </g>
      ))}

      <Label
        kind="aside"
        text="All three writes are saved, or none."
        x={S3}
        y={FOOT_Y}
      />
    </Panel>
  );
}

function ThreeOrders() {
  return (
    <Panel
      description={THREE_ORDERS_TEXT}
      heading="Three orders paid in the same instant"
      height={HEIGHT}
      step={2}
      title="What happens when three orders read the counter at once"
    >
      <Line d={JOIN} />
      <Wire d={`M${CENTRE} ${JOIN_Y} V${COUNTER_Y - ARROW_GAP}`} />
      <Line d={SPLIT} />
      <Wire d={`M${SAVED_CENTRE} ${SPLIT_Y} V${OUTCOME_Y - ARROW_GAP}`} />
      <Wire d={`M${CANCELLED_CENTRE} ${SPLIT_Y} V${OUTCOME_Y - ARROW_GAP}`} />

      {ORDERS.map(({ title, x }) => (
        <Node
          key={title}
          lines={ORDER_LINES}
          title={title}
          w={ORDER_W}
          x={x}
          y={S5}
        />
      ))}

      <Node
        lines={COUNTER_LINES}
        title="The counter"
        tone="focal"
        w={INNER}
        x={S3}
        y={COUNTER_Y}
      />

      <Node
        lines={SAVED_LINES}
        title="One is saved"
        w={OUTCOME_W}
        x={S3}
        y={OUTCOME_Y}
      />
      <Node
        lines={CANCELLED_LINES}
        title="Two are cancelled"
        tone="ghost"
        w={OUTCOME_W}
        x={CANCELLED_X}
        y={OUTCOME_Y}
      />

      <Label
        kind="aside"
        text="After 10 lost attempts an order is refused."
        x={S3}
        y={FOOT_Y}
      />
    </Panel>
  );
}

export default function DonationHotCount() {
  return (
    <Pair>
      <OneOrder />
      <ThreeOrders />
    </Pair>
  );
}
