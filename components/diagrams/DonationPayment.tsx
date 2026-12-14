import {
  Boundary,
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
  "Paying for an order, in three steps that zigzag down the page across a dashed blue line. On the left of the line is Charity Raffle, on the right is Stripe. First, the api function checks the licence rules, saves the order as pending and creates a payment with Stripe, then sends the checkout page a client secret. Second, the page shows Stripe's own card form on the right of the line, so the card number goes to Stripe and nowhere else. Third, the webhook function, drawn as the subject, receives a signed message from Stripe when the charge succeeds. Only then are ticket numbers handed out.";

const ARROW_GAP = 2;
const NODE_W = 222;
const LEFT_X = S3;
const RIGHT_X = PANEL_W - S3 - NODE_W;
const LEFT_CENTRE = LEFT_X + NODE_W / 2;
const RIGHT_CENTRE = RIGHT_X + NODE_W / 2;
const BOUNDARY_X = PANEL_W / 2;

const API_LINES = [
  "Checks the licence rules,",
  "saves a pending order",
  "and creates the payment.",
];
const CARD_LINES = [
  "The card number goes to",
  "Stripe and nowhere else.",
  "It uses the client secret.",
];
const WEBHOOK_LINES = [
  "Stripe sends a signed",
  "message when the charge",
  "succeeds. Only then do",
  "tickets go out.",
];

const API_Y = S5;
const API_BOTTOM = API_Y + nodeHeight(API_LINES);
const CARD_Y = API_BOTTOM + S4;
const CARD_BOTTOM = CARD_Y + nodeHeight(CARD_LINES);
const WEBHOOK_Y = CARD_BOTTOM + S4;
const WEBHOOK_BOTTOM = WEBHOOK_Y + nodeHeight(WEBHOOK_LINES);
const CAPTION_Y = WEBHOOK_BOTTOM + S4;
const HEIGHT = CAPTION_Y + S3;

function middle(y: number, lines: readonly string[]): number {
  return y + nodeHeight(lines) / 2;
}

const API_TO_CARD = `M${LEFT_CENTRE} ${API_BOTTOM} L${LEFT_CENTRE} ${
  middle(CARD_Y, CARD_LINES)
} L${RIGHT_X - ARROW_GAP} ${middle(CARD_Y, CARD_LINES)}`;
const CARD_TO_WEBHOOK = `M${RIGHT_CENTRE} ${CARD_BOTTOM} L${RIGHT_CENTRE} ${
  middle(WEBHOOK_Y, WEBHOOK_LINES)
} L${LEFT_X + NODE_W + ARROW_GAP} ${middle(WEBHOOK_Y, WEBHOOK_LINES)}`;

export default function DonationPayment() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Paying for an order"
      height={HEIGHT}
      title="How a card payment becomes ticket numbers: the api function, Stripe's card form, then the webhook"
    >
      <Wire d={API_TO_CARD} />
      <Wire d={CARD_TO_WEBHOOK} />

      <Node
        lines={API_LINES}
        title="api function"
        w={NODE_W}
        x={LEFT_X}
        y={API_Y}
      />
      <Node
        lines={CARD_LINES}
        title="Stripe's card form"
        w={NODE_W}
        x={RIGHT_X}
        y={CARD_Y}
      />
      <Node
        lines={WEBHOOK_LINES}
        title="Webhook function"
        tone="focal"
        w={NODE_W}
        x={LEFT_X}
        y={WEBHOOK_Y}
      />

      <Boundary
        bottom={WEBHOOK_BOTTOM}
        label="Card details stay with Stripe"
        labelY={CAPTION_Y}
        top={S5}
        x={BOUNDARY_X}
      />
    </Panel>
  );
}
