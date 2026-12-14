import {
  Label,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "An example campaign of 10 UK texts, in two steps. Reserve is one transaction with two writes: take 427,000 from the balance if the balance covers it, and add a ledger row. Settle runs once every text has gone through or failed. AWS accepted 9 of the 10, so txtlocal keeps 384,300 and refunds 42,700 in one refund row. Amounts are in micro-pounds, and one UK text is 42,700.";

const ARROW_GAP = 2;
const X = S3;
const W = PANEL_W - 2 * S3;
const WIRE_X = PANEL_W / 2;

const RESERVE_LINES = [
  "Take 427,000 if the balance covers it",
  "Add a ledger row",
];
const NO_LINES: readonly string[] = [];

const RESERVE_CAPTION_Y = S5 + S2;
const RESERVE_Y = RESERVE_CAPTION_Y + S2;
const RESERVE_BOTTOM = RESERVE_Y + nodeHeight(RESERVE_LINES);
const SETTLE_Y = RESERVE_BOTTOM + S5;
const SETTLE_CAPTION_Y = RESERVE_BOTTOM + S4;
const REFUND_Y = SETTLE_Y + nodeHeight(NO_LINES) + S2;
const AMOUNTS_Y = REFUND_Y + nodeHeight(NO_LINES) + S4;
const HEIGHT = AMOUNTS_Y + S3;

const TO_SETTLE = `M${WIRE_X} ${RESERVE_BOTTOM} L${WIRE_X} ${
  SETTLE_Y - ARROW_GAP
}`;

export default function ReserveSettle() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="An example campaign of 10 UK texts"
      height={HEIGHT}
      title="How a campaign reserves the money, then settles the difference"
    >
      <Label kind="caption" text="Reserve" x={X} y={RESERVE_CAPTION_Y} />
      <Label kind="caption" text="Settle" x={X} y={SETTLE_CAPTION_Y} />

      <Wire d={TO_SETTLE} />

      <Node
        lines={RESERVE_LINES}
        title="One transaction, two writes"
        w={W}
        x={X}
        y={RESERVE_Y}
      />
      <Node
        lines={NO_LINES}
        title="AWS accepted 9: keep 384,300"
        w={W}
        x={X}
        y={SETTLE_Y}
      />
      <Node
        lines={NO_LINES}
        title="Refund 42,700 in one refund row"
        tone="focal"
        w={W}
        x={X}
        y={REFUND_Y}
      />

      <Label
        kind="caption"
        text="Amounts in micro-pounds. One UK text is 42,700."
        x={X}
        y={AMOUNTS_Y}
      />
    </Panel>
  );
}
