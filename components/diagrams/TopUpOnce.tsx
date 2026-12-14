import {
  Label,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "Stripe sends the same event twice. The webhook arrives and txtlocal checks the signature, turning away anything over 5 minutes old. One transaction then records the event id, adds the money and writes the ledger row. When the second copy of the event arrives, its event id is already recorded, so the whole transaction fails and the balance stays as it was.";

const ARROW_GAP = 2;
const X = S3;
const W = PANEL_W - 2 * S3;
const WIRE_X = X + S3;
const LABEL_X = WIRE_X + S3;

const SIGNATURE_LINES = ["Turn away anything over 5 minutes old"];
const TRANSACTION_LINES = [
  "Record the event id",
  "Add the money",
  "Write the ledger row",
];
const DUPLICATE_LINES = [
  "The whole transaction fails, the balance stays as it was",
];

const WEBHOOK_Y = S5;
const WEBHOOK_BOTTOM = WEBHOOK_Y + nodeHeight([]);
const SIGNATURE_Y = WEBHOOK_BOTTOM + S4;
const SIGNATURE_BOTTOM = SIGNATURE_Y + nodeHeight(SIGNATURE_LINES);
const TRANSACTION_Y = SIGNATURE_BOTTOM + S4;
const TRANSACTION_BOTTOM = TRANSACTION_Y + nodeHeight(TRANSACTION_LINES);
const DUPLICATE_Y = TRANSACTION_BOTTOM + S4;
const LABEL_Y = TRANSACTION_BOTTOM + S3;
const HEIGHT = DUPLICATE_Y + nodeHeight(DUPLICATE_LINES) + S3;

function drop(from: number, to: number): string {
  return `M${WIRE_X} ${from} L${WIRE_X} ${to - ARROW_GAP}`;
}

export default function TopUpOnce() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Stripe sends the same event twice"
      height={HEIGHT}
      title="Why a repeated Stripe event adds the money only once"
    >
      <Wire d={drop(WEBHOOK_BOTTOM, SIGNATURE_Y)} />
      <Wire d={drop(SIGNATURE_BOTTOM, TRANSACTION_Y)} />
      <Wire d={drop(TRANSACTION_BOTTOM, DUPLICATE_Y)} />

      <Node lines={[]} title="Stripe webhook" w={W} x={X} y={WEBHOOK_Y} />
      <Node
        lines={SIGNATURE_LINES}
        title="Check the signature"
        w={W}
        x={X}
        y={SIGNATURE_Y}
      />
      <Node
        lines={TRANSACTION_LINES}
        title="One transaction"
        tone="focal"
        w={W}
        x={X}
        y={TRANSACTION_Y}
      />
      <Node
        lines={DUPLICATE_LINES}
        title="Event id already recorded"
        tone="ghost"
        w={W}
        x={X}
        y={DUPLICATE_Y}
      />

      <Label
        kind="caption"
        text="The second copy of the event"
        x={LABEL_X}
        y={LABEL_Y}
      />
    </Panel>
  );
}
