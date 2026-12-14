import {
  Label,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S1,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "One value, the segment, does three jobs. A visitor opens a short link. The edge function reads CloudFront's country, region, platform and device headers and writes them as the whole query string, such as s=IN|MH|android|mobile. CloudFront is set up to file each stored answer under the path plus s, drawn as the subject, so a hit should return the stored 302 without going further. On a miss, the redirect function reads the same s to pick the rule. The access log, drawn as absent, was meant to carry s for counting, but it records the request as the visitor sent it, before the edge function rewrites it, so the segment never reaches it.";

const ARROW_GAP = 2;
const GAP = S4;
const X = S3;
const MAIN_W = 260;
const MAIN_RIGHT = X + MAIN_W;
const CHAIN_X = X + MAIN_W / 2;
const SIDE_W = 186;
const SIDE_X = PANEL_W - S3 - SIDE_W;
const BUS_X = SIDE_X + SIDE_W / 2;
const LABEL_X = CHAIN_X + S2;

const VISITOR_LINES: readonly string[] = [];
const EDGE_LINES = ["Turns CloudFront's headers", "into s."];
const CACHE_LINES = [
  "Set up to key by path plus s.",
  "A hit should return the stored 302.",
];
const REDIRECT_LINES = ["Reads the same s to pick", "the rule."];
const LOG_LINES = [
  "Logs what the visitor",
  "sent, so s never",
  "reaches it.",
];

const VISITOR_Y = S5;
const EDGE_Y = VISITOR_Y + nodeHeight(VISITOR_LINES) + GAP;
const CACHE_Y = EDGE_Y + nodeHeight(EDGE_LINES) + GAP;
const REDIRECT_Y = CACHE_Y + nodeHeight(CACHE_LINES) + GAP;
const HEIGHT = REDIRECT_Y + nodeHeight(LOG_LINES) + S3;

const VISITOR_MIDDLE = VISITOR_Y + nodeHeight(VISITOR_LINES) / 2;
const EDGE_TO_CACHE_MIDDLE = CACHE_Y - GAP / 2;
const CACHE_TO_REDIRECT_MIDDLE = REDIRECT_Y - GAP / 2;

const TO_LOG =
  `M${MAIN_RIGHT} ${VISITOR_MIDDLE} L${BUS_X} ${VISITOR_MIDDLE} L${BUS_X} ${
    REDIRECT_Y - ARROW_GAP
  }`;

function down(from: number, to: number): string {
  return `M${CHAIN_X} ${from} L${CHAIN_X} ${to - ARROW_GAP}`;
}

export default function ShortenRedirectPath() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="One value, three jobs"
      height={HEIGHT}
      title="How the segment travels from the edge function to the cache and the redirect function, and why the access log never sees it"
    >
      <Wire d={down(VISITOR_Y + nodeHeight(VISITOR_LINES), EDGE_Y)} />
      <Wire d={down(EDGE_Y + nodeHeight(EDGE_LINES), CACHE_Y)} />
      <Wire d={down(CACHE_Y + nodeHeight(CACHE_LINES), REDIRECT_Y)} />
      <Wire d={TO_LOG} />

      <Label
        kind="data"
        text="s=IN|MH|android|mobile"
        x={LABEL_X}
        y={EDGE_TO_CACHE_MIDDLE + S1 / 2}
      />
      <Label
        text="On a miss"
        x={LABEL_X}
        y={CACHE_TO_REDIRECT_MIDDLE + S1 / 2}
      />

      <Node
        lines={VISITOR_LINES}
        title="Visitor click"
        w={MAIN_W}
        x={X}
        y={VISITOR_Y}
      />
      <Node
        lines={EDGE_LINES}
        title="Edge function"
        w={MAIN_W}
        x={X}
        y={EDGE_Y}
      />
      <Node
        lines={CACHE_LINES}
        title="CloudFront cache"
        tone="focal"
        w={MAIN_W}
        x={X}
        y={CACHE_Y}
      />
      <Node
        lines={REDIRECT_LINES}
        title="Redirect function"
        w={MAIN_W}
        x={X}
        y={REDIRECT_Y}
      />
      <Node
        lines={LOG_LINES}
        title="Access log"
        tone="ghost"
        w={SIDE_W}
        x={SIDE_X}
        y={REDIRECT_Y}
      />
    </Panel>
  );
}
