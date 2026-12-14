import {
  Label,
  Line,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S1,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "What the redirect function does for a click CloudFront has not cached. It checks the code: ten characters of the right alphabet, and anything else stops there with the not-found page, before any database read. It reads one row from DynamoDB, the link and its rules, drawn as the subject. A missing or expired link also ends at the not-found page. It picks the first rule that fits, from country, region, platform and device, and falls back to the default URL. It answers 302, a temporary redirect marked to be kept for 5 minutes. The two exits go to one not-found page that is never stored.";

const ARROW_GAP = 2;
const GAP = S4;
const X = S3;
const MAIN_W = 236;
const MAIN_RIGHT = X + MAIN_W;
const CHAIN_X = X + MAIN_W / 2;
const SIDE_W = 196;
const SIDE_X = PANEL_W - S3 - SIDE_W;
const BUS_X = SIDE_X + SIDE_W / 2;
const LABEL_X = MAIN_RIGHT + S1;

const CHECK_LINES = ["Ten characters, right", "alphabet, or stop here."];
const READ_LINES = ["In DynamoDB: the link", "and its rules."];
const RULE_LINES = [
  "Country, region, platform,",
  "device. Else default URL.",
];
const ANSWER_LINES = ["A temporary redirect."];
const NOT_FOUND_LINES = ["Same page, never stored."];

const CHECK_Y = S5;
const READ_Y = CHECK_Y + nodeHeight(CHECK_LINES) + GAP;
const RULE_Y = READ_Y + nodeHeight(READ_LINES) + GAP;
const ANSWER_Y = RULE_Y + nodeHeight(RULE_LINES) + GAP;
const HEIGHT = ANSWER_Y + nodeHeight(ANSWER_LINES) + S3;

const CHECK_MIDDLE = CHECK_Y + nodeHeight(CHECK_LINES) / 2;
const READ_MIDDLE = READ_Y + nodeHeight(READ_LINES) / 2;

const EXITS_BUS =
  `M${MAIN_RIGHT} ${CHECK_MIDDLE} L${BUS_X} ${CHECK_MIDDLE} L${BUS_X} ${
    ANSWER_Y - ARROW_GAP
  }`;
const READ_EXIT = `M${MAIN_RIGHT} ${READ_MIDDLE} L${BUS_X} ${READ_MIDDLE}`;

function down(from: number, to: number): string {
  return `M${CHAIN_X} ${from} L${CHAIN_X} ${to - ARROW_GAP}`;
}

export default function ShortenRedirectRead() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="What one uncached click costs"
      height={HEIGHT}
      title="What the redirect function does for one click CloudFront has not cached"
    >
      <Wire d={down(CHECK_Y + nodeHeight(CHECK_LINES), READ_Y)} />
      <Wire d={down(READ_Y + nodeHeight(READ_LINES), RULE_Y)} />
      <Wire d={down(RULE_Y + nodeHeight(RULE_LINES), ANSWER_Y)} />
      <Wire d={EXITS_BUS} />
      <Line d={READ_EXIT} />

      <Label text="Bad code" x={LABEL_X} y={CHECK_MIDDLE - S1} />
      <Label text="Missing or expired" x={LABEL_X} y={READ_MIDDLE - S1} />

      <Node
        lines={CHECK_LINES}
        title="Check the code"
        w={MAIN_W}
        x={X}
        y={CHECK_Y}
      />
      <Node
        lines={READ_LINES}
        title="Read one row"
        tone="focal"
        w={MAIN_W}
        x={X}
        y={READ_Y}
      />
      <Node
        lines={RULE_LINES}
        title="First rule that fits"
        w={MAIN_W}
        x={X}
        y={RULE_Y}
      />
      <Node
        lines={ANSWER_LINES}
        title="302, kept 5 minutes"
        w={MAIN_W}
        x={X}
        y={ANSWER_Y}
      />
      <Node
        lines={NOT_FOUND_LINES}
        title="Not found"
        w={SIDE_W}
        x={SIDE_X}
        y={ANSWER_Y}
      />
    </Panel>
  );
}
