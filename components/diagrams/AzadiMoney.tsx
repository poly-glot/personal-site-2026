import {
  Boundary,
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
  "Two kinds of detail are kept apart by a dashed blue line that says the portal never sees a card number. On the bank side, held by the portal, three confirmation boxes are ticked in the browser, the account number and sort code are encrypted with AES-256-GCM before they are saved, and only the last 4 digits of the account, the last 2 of the sort code and the account holder's name stay readable. On the card side, held by Stripe and drawn as the subject, the card number is typed into Stripe's own field and goes to Stripe, the portal's server gets only the amount and the agreement, and Stripe holds the amount on the card. The portal marks a payment as paid only on a signed message from Stripe. Below both sides, payments and changes to bank or contact details are written to an audit trail.";

const ARROW_GAP = 2;
const GAP = S4;
const BANK_X = S3;
const COLUMN_GAP = S4;
const COLUMN_W = (PANEL_W - 2 * S3 - COLUMN_GAP) / 2;
const CARD_X = BANK_X + COLUMN_W + COLUMN_GAP;
const BOUNDARY_X = (BANK_X + COLUMN_W + CARD_X) / 2;
const AUDIT_W = CARD_X + COLUMN_W - BANK_X;

const CAPTION_Y = S5 + S2;
const COLUMN_Y = CAPTION_Y + S2;

const CONFIRM_LINES = ["Three boxes ticked in", "the browser first."];
const ENCRYPT_LINES = [
  "Account number and sort",
  "code, encrypted with",
  "AES-256-GCM, then saved.",
];
const STORED_LINES = [
  "Readable: last 4 digits",
  "of the account, last 2 of",
  "the sort code, and the",
  "account holder's name.",
];
const CARD_LINES = [
  "Typed into Stripe's own",
  "field. The portal gets",
  "only the amount and",
  "the agreement.",
];
const STRIPE_LINES = [
  "Holds the amount on the",
  "card. The portal marks a",
  "payment as paid only on",
  "a signed message from",
  "Stripe.",
];
const AUDIT_LINES = [
  "Payments and changes to bank or contact",
  "details are written to it.",
];

const CONFIRM_Y = COLUMN_Y;
const ENCRYPT_Y = CONFIRM_Y + nodeHeight(CONFIRM_LINES) + GAP;
const STORED_Y = ENCRYPT_Y + nodeHeight(ENCRYPT_LINES) + GAP;
const CARD_Y = COLUMN_Y;
const STRIPE_Y = CARD_Y + nodeHeight(CARD_LINES) + GAP;
const BOUNDARY_LABEL_Y = STORED_Y + nodeHeight(STORED_LINES) + S4;
const AUDIT_Y = BOUNDARY_LABEL_Y + S3;
const HEIGHT = AUDIT_Y + nodeHeight(AUDIT_LINES) + S3;

function down(x: number, from: number, to: number): string {
  return `M${x} ${from} L${x} ${to - ARROW_GAP}`;
}

export default function AzadiMoney() {
  const bankMiddle = BANK_X + COLUMN_W / 2;
  const cardMiddle = CARD_X + COLUMN_W / 2;

  return (
    <Panel
      description={DESCRIPTION}
      heading="Money and bank details"
      height={HEIGHT}
      title="Bank details stay with the portal and the card number goes straight to Stripe"
    >
      <Wire
        d={down(bankMiddle, CONFIRM_Y + nodeHeight(CONFIRM_LINES), ENCRYPT_Y)}
      />
      <Wire
        d={down(bankMiddle, ENCRYPT_Y + nodeHeight(ENCRYPT_LINES), STORED_Y)}
      />
      <Wire
        d={down(cardMiddle, CARD_Y + nodeHeight(CARD_LINES), STRIPE_Y)}
      />

      <Label
        kind="caption"
        text="Bank details, held by the portal"
        x={BANK_X}
        y={CAPTION_Y}
      />
      <Label
        kind="caption"
        text="Card number, held by Stripe"
        x={CARD_X}
        y={CAPTION_Y}
      />

      <Node
        lines={CONFIRM_LINES}
        title="Confirmations"
        w={COLUMN_W}
        x={BANK_X}
        y={CONFIRM_Y}
      />
      <Node
        lines={ENCRYPT_LINES}
        title="Encrypted"
        w={COLUMN_W}
        x={BANK_X}
        y={ENCRYPT_Y}
      />
      <Node
        lines={STORED_LINES}
        title="Stored"
        w={COLUMN_W}
        x={BANK_X}
        y={STORED_Y}
      />

      <Node
        lines={CARD_LINES}
        title="Card number"
        tone="focal"
        w={COLUMN_W}
        x={CARD_X}
        y={CARD_Y}
      />
      <Node
        lines={STRIPE_LINES}
        title="Stripe"
        w={COLUMN_W}
        x={CARD_X}
        y={STRIPE_Y}
      />

      <Boundary
        bottom={BOUNDARY_LABEL_Y}
        label="The portal never sees a card number"
        labelY={BOUNDARY_LABEL_Y}
        top={S5}
        x={BOUNDARY_X}
      />

      <Node
        lines={AUDIT_LINES}
        title="Audit trail"
        w={AUDIT_W}
        x={BANK_X}
        y={AUDIT_Y}
      />
    </Panel>
  );
}
