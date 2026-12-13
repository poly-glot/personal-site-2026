import {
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
  "A form sent from your account passes three checks, in this order, before it reaches a page. First, limits per caller: 5 logins every 15 minutes, 3 payments an hour and 60 requests a minute. Second, the form token, which proves a form came from the portal's own page. Third, the session check, drawn as the subject: the cookie holds only a session ID, and the session ends 15 minutes after login. Then the page, reached only when all three checks pass.";

const ARROW_GAP = 2;
const GAP = S4;
const NODE_X = S3;
const NODE_W = PANEL_W - 2 * S3;
const CHAIN_X = NODE_X + NODE_W / 2;

const LIMITS_LINES = [
  "5 logins every 15 minutes",
  "3 payments an hour",
  "60 requests a minute",
];
const TOKEN_LINES = ["Proves a form came from the portal's own page."];
const SESSION_LINES = [
  "The cookie holds only a session ID.",
  "The session ends 15 minutes after login.",
];
const PAGE_LINES = ["Reached only when all three checks pass."];

const LIMITS_Y = S5;
const TOKEN_Y = LIMITS_Y + nodeHeight(LIMITS_LINES) + GAP;
const SESSION_Y = TOKEN_Y + nodeHeight(TOKEN_LINES) + GAP;
const PAGE_Y = SESSION_Y + nodeHeight(SESSION_LINES) + GAP;
const HEIGHT = PAGE_Y + nodeHeight(PAGE_LINES) + S3;

function down(from: number, to: number): string {
  return `M${CHAIN_X} ${from} L${CHAIN_X} ${to - ARROW_GAP}`;
}

export default function AzadiRequestGuard() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="A form sent from your account passes three checks"
      height={HEIGHT}
      title="The three checks every request passes before it reaches a page"
    >
      <Wire d={down(TOKEN_Y - GAP, TOKEN_Y)} />
      <Wire d={down(SESSION_Y - GAP, SESSION_Y)} />
      <Wire d={down(PAGE_Y - GAP, PAGE_Y)} />

      <Node
        lines={LIMITS_LINES}
        title="Limits per caller"
        w={NODE_W}
        x={NODE_X}
        y={LIMITS_Y}
      />
      <Node
        lines={TOKEN_LINES}
        title="Form token"
        w={NODE_W}
        x={NODE_X}
        y={TOKEN_Y}
      />
      <Node
        lines={SESSION_LINES}
        title="Session check"
        tone="focal"
        w={NODE_W}
        x={NODE_X}
        y={SESSION_Y}
      />
      <Node
        lines={PAGE_LINES}
        title="The page"
        w={NODE_W}
        x={NODE_X}
        y={PAGE_Y}
      />
    </Panel>
  );
}
