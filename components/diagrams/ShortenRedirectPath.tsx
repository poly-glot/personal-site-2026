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
  "How one segment finds a stored answer or chooses a new one. A visitor opens a short link. The edge function turns CloudFront's headers into the segment, such as s=IN|MH|android|mobile. CloudFront looks for an answer stored under the path plus s, drawn as the subject. On a hit, CloudFront sends the stored 302 and nothing else runs. On a miss, the redirect function reads the same s to choose the rule.";

const ARROW_GAP = 2;
const GAP = S4;
const X = S3;
const MAIN_W = 260;
const MAIN_RIGHT = X + MAIN_W;
const CHAIN_X = X + MAIN_W / 2;
const SIDE_W = 184;
const SIDE_X = PANEL_W - S3 - SIDE_W;
const LABEL_X = CHAIN_X + S2;

const VISITOR_LINES = ["Opens a short link."];
const EDGE_LINES = ["Turns CloudFront's headers", "into the segment."];
const CACHE_LINES = ["Looks for an answer under", "the path plus s."];
const HIT_LINES = ["The stored 302 goes", "straight back."];
const REDIRECT_LINES = ["Reads the same s to choose", "the rule."];

const VISITOR_Y = S5;
const EDGE_Y = VISITOR_Y + nodeHeight(VISITOR_LINES) + GAP;
const CACHE_Y = EDGE_Y + nodeHeight(EDGE_LINES) + GAP;
const REDIRECT_Y = CACHE_Y + nodeHeight(CACHE_LINES) + GAP;
const HEIGHT = REDIRECT_Y + nodeHeight(REDIRECT_LINES) + S3;

const EDGE_TO_CACHE_MIDDLE = CACHE_Y - GAP / 2;
const CACHE_TO_REDIRECT_MIDDLE = REDIRECT_Y - GAP / 2;
const CACHE_MIDDLE = CACHE_Y + nodeHeight(CACHE_LINES) / 2;

function down(from: number, to: number): string {
  return `M${CHAIN_X} ${from} L${CHAIN_X} ${to - ARROW_GAP}`;
}

export default function ShortenRedirectPath() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="One segment for the cache and the rules"
      height={HEIGHT}
      title="How the segment travels from the edge function to the cache, and on a miss to the redirect function"
    >
      <Wire d={down(VISITOR_Y + nodeHeight(VISITOR_LINES), EDGE_Y)} />
      <Wire d={down(EDGE_Y + nodeHeight(EDGE_LINES), CACHE_Y)} />
      <Wire d={down(CACHE_Y + nodeHeight(CACHE_LINES), REDIRECT_Y)} />
      <Wire
        d={`M${MAIN_RIGHT} ${CACHE_MIDDLE} L${
          SIDE_X - ARROW_GAP
        } ${CACHE_MIDDLE}`}
      />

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
        title="Visitor"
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
        lines={HIT_LINES}
        title="On a hit"
        w={SIDE_W}
        x={SIDE_X}
        y={CACHE_Y}
      />
      <Node
        lines={REDIRECT_LINES}
        title="Redirect function"
        w={MAIN_W}
        x={X}
        y={REDIRECT_Y}
      />
    </Panel>
  );
}
