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
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "Signing in to the admin console, in three steps that zigzag down the page. On the left is the browser, on the right is AWS. First, the admin console sends you to Cognito's sign-in page, and Cognito checks your password and hands back a code. Second, the console swaps the code for an access token and keeps it in the browser tab only. Third, every call carries that token to the draw function, drawn as the subject, which checks the token's signature, who issued it, which app it was for, what kind of token it is and when it expires before it reads the request. A dashed blue line is captioned: the check is in the function, not the page.";

const ARROW_GAP = 2;
const NODE_W = 222;
const LEFT_X = S3;
const RIGHT_X = PANEL_W - S3 - NODE_W;
const LEFT_CENTRE = LEFT_X + NODE_W / 2;
const RIGHT_CENTRE = RIGHT_X + NODE_W / 2;
const BOUNDARY_X = PANEL_W / 2;

const CONSOLE_LINES = ["Sends you to the", "Cognito sign-in page."];
const COGNITO_LINES = ["Checks your password", "and hands back a code."];
const TOKEN_LINES = [
  "The console swaps the",
  "code for a token and keeps",
  "it in this tab only.",
];
const ADMIN_LINES = [
  "Checks the signature, the",
  "issuer, the app, the kind",
  "of token and the expiry",
  "date, before it reads",
  "the request.",
];

const COLUMN_CAPTION_Y = 68;
const FIRST_Y = COLUMN_CAPTION_Y + S2;
const FIRST_H = nodeHeight(CONSOLE_LINES);
const TOKEN_Y = FIRST_Y + FIRST_H + S4;
const TOKEN_BOTTOM = TOKEN_Y + nodeHeight(TOKEN_LINES);
const ADMIN_Y = TOKEN_BOTTOM + S4;
const ADMIN_BOTTOM = ADMIN_Y + nodeHeight(ADMIN_LINES);
const CAPTION_Y = ADMIN_BOTTOM + S4;
const HEIGHT = CAPTION_Y + S3;

const FIRST_MIDDLE = FIRST_Y + FIRST_H / 2;
const TOKEN_MIDDLE = TOKEN_Y + nodeHeight(TOKEN_LINES) / 2;
const ADMIN_MIDDLE = ADMIN_Y + nodeHeight(ADMIN_LINES) / 2;

const TO_COGNITO = `M${LEFT_X + NODE_W} ${FIRST_MIDDLE} L${
  RIGHT_X - ARROW_GAP
} ${FIRST_MIDDLE}`;
const TO_TOKEN = `M${RIGHT_CENTRE} ${
  FIRST_Y + FIRST_H
} L${RIGHT_CENTRE} ${TOKEN_MIDDLE} L${
  LEFT_X + NODE_W + ARROW_GAP
} ${TOKEN_MIDDLE}`;
const TO_ADMIN =
  `M${LEFT_CENTRE} ${TOKEN_BOTTOM} L${LEFT_CENTRE} ${ADMIN_MIDDLE} L${
    RIGHT_X - ARROW_GAP
  } ${ADMIN_MIDDLE}`;

export default function DonationSignIn() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Signing in to the console"
      height={HEIGHT}
      title="How the admin console signs you in, and where the access token is checked"
    >
      <Wire d={TO_COGNITO} />
      <Wire d={TO_TOKEN} />
      <Wire d={TO_ADMIN} />

      <Label
        kind="caption"
        text="In the browser"
        x={LEFT_X}
        y={COLUMN_CAPTION_Y}
      />
      <Label
        kind="caption"
        text="On AWS"
        x={RIGHT_X}
        y={COLUMN_CAPTION_Y}
      />
      <Node
        lines={CONSOLE_LINES}
        title="Admin console"
        w={NODE_W}
        x={LEFT_X}
        y={FIRST_Y}
      />
      <Node
        lines={COGNITO_LINES}
        title="Cognito"
        w={NODE_W}
        x={RIGHT_X}
        y={FIRST_Y}
      />
      <Node
        lines={TOKEN_LINES}
        title="Access token"
        w={NODE_W}
        x={LEFT_X}
        y={TOKEN_Y}
      />
      <Node
        lines={ADMIN_LINES}
        title="Draw function"
        tone="focal"
        w={NODE_W}
        x={RIGHT_X}
        y={ADMIN_Y}
      />

      <Boundary
        bottom={ADMIN_BOTTOM}
        label="The check is in the function, not the page"
        labelY={CAPTION_Y}
        top={FIRST_Y}
        x={BOUNDARY_X}
      />
    </Panel>
  );
}
