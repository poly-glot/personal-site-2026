import {
  Node,
  nodeHeight,
  Pair,
  Panel,
  PANEL_W,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const ONE_ORDER_TEXT =
  "Step one, one paid order for 5 tickets. The webhook function reads the count of tickets sold, which is 70. One transaction, drawn as the subject, moves the count from 70 to 75, adds the order to the ledger and marks it as paid. The order then holds tickets 71 to 75.";

const TWO_ORDERS_TEXT =
  "Step two, two paid orders at once. Order A, for 5 tickets, and order B, for 3, both read a count of 70. Order A goes first and moves the count from 70 to 75, so it holds tickets 71 to 75. Order B is refused, drawn as a dashed outline, because the count isn't 70 any more, and nothing is saved for it. Order B then tries again, drawn as the subject: it reads a count of 75 and holds tickets 76 to 78.";

const ARROW_GAP = 2;
const X = S3;
const INNER = PANEL_W - 2 * S3;
const CENTRE = PANEL_W / 2;

const PAID_LINES = ["Stripe confirms 5 tickets on a debit card."];
const COUNT_LINES = ["70 tickets are sold so far."];
const TRANSACTION_LINES = [
  "Move the count from 70 to 75.",
  "Add the order to the ledger.",
  "Mark the order as paid.",
];
const HOLDS_LINES = ["All three changes are saved, or none."];

const PAID_Y = S5;
const COUNT_Y = PAID_Y + nodeHeight(PAID_LINES) + S4;
const TRANSACTION_Y = COUNT_Y + nodeHeight(COUNT_LINES) + S4;
const HOLDS_Y = TRANSACTION_Y + nodeHeight(TRANSACTION_LINES) + S4;
const HEIGHT = HOLDS_Y + nodeHeight(HOLDS_LINES) + S3;

const COLUMN_W = 222;
const B_X = PANEL_W - S3 - COLUMN_W;
const A_CENTRE = X + COLUMN_W / 2;
const B_CENTRE = B_X + COLUMN_W / 2;

const A_LINES = ["It has 5 tickets and", "reads a count of 70."];
const B_LINES = ["It has 3 tickets and", "reads a count of 70."];
const FIRST_LINES = ["It moves the count", "from 70 to 75."];
const REFUSED_LINES = ["The count isn't 70 now,", "so nothing is saved."];
const AGAIN_LINES = ["It reads a count of 75."];
const ROW_LINES = ["One row in the ledger."];

const RESULT_Y = S5 + nodeHeight(A_LINES) + S4;
const AGAIN_Y = RESULT_Y + nodeHeight(FIRST_LINES) + S4;
const B_HOLDS_Y = AGAIN_Y + nodeHeight(AGAIN_LINES) + S4;

function drop(x: number, from: number, lines: readonly string[]): string {
  const start = from + nodeHeight(lines);

  return `M${x} ${start} L${x} ${start + S4 - ARROW_GAP}`;
}

function OneOrder() {
  return (
    <Panel
      description={ONE_ORDER_TEXT}
      heading="One paid order"
      height={HEIGHT}
      step={1}
      title="How one paid order gets tickets 71 to 75"
    >
      <Wire d={drop(CENTRE, PAID_Y, PAID_LINES)} />
      <Wire d={drop(CENTRE, COUNT_Y, COUNT_LINES)} />
      <Wire d={drop(CENTRE, TRANSACTION_Y, TRANSACTION_LINES)} />

      <Node lines={PAID_LINES} title="Payment" w={INNER} x={X} y={PAID_Y} />
      <Node
        lines={COUNT_LINES}
        title="Ticket counter"
        w={INNER}
        x={X}
        y={COUNT_Y}
      />
      <Node
        lines={TRANSACTION_LINES}
        title="One transaction"
        tone="focal"
        w={INNER}
        x={X}
        y={TRANSACTION_Y}
      />
      <Node
        lines={HOLDS_LINES}
        title="Tickets 71 to 75"
        w={INNER}
        x={X}
        y={HOLDS_Y}
      />
    </Panel>
  );
}

function TwoOrders() {
  return (
    <Panel
      description={TWO_ORDERS_TEXT}
      heading="Two paid orders at once"
      height={HEIGHT}
      step={2}
      title="How two orders that read the same count get different tickets"
    >
      <Wire d={drop(A_CENTRE, S5, A_LINES)} />
      <Wire d={drop(A_CENTRE, RESULT_Y, FIRST_LINES)} />
      <Wire d={drop(B_CENTRE, S5, B_LINES)} />
      <Wire d={drop(B_CENTRE, RESULT_Y, REFUSED_LINES)} />
      <Wire d={drop(B_CENTRE, AGAIN_Y, AGAIN_LINES)} />

      <Node lines={A_LINES} title="Order A" w={COLUMN_W} x={X} y={S5} />
      <Node
        lines={FIRST_LINES}
        title="Goes first"
        w={COLUMN_W}
        x={X}
        y={RESULT_Y}
      />
      <Node
        lines={ROW_LINES}
        title="Tickets 71 to 75"
        w={COLUMN_W}
        x={X}
        y={AGAIN_Y}
      />

      <Node lines={B_LINES} title="Order B" w={COLUMN_W} x={B_X} y={S5} />
      <Node
        lines={REFUSED_LINES}
        title="Refused"
        tone="ghost"
        w={COLUMN_W}
        x={B_X}
        y={RESULT_Y}
      />
      <Node
        lines={AGAIN_LINES}
        title="Tries again"
        tone="focal"
        w={COLUMN_W}
        x={B_X}
        y={AGAIN_Y}
      />
      <Node
        lines={ROW_LINES}
        title="Tickets 76 to 78"
        w={COLUMN_W}
        x={B_X}
        y={B_HOLDS_Y}
      />
    </Panel>
  );
}

export default function TicketLedger() {
  return (
    <Pair>
      <OneOrder />
      <TwoOrders />
    </Pair>
  );
}
