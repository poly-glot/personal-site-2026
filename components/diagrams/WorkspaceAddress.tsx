import type { ChangeStep } from "@/src/types.ts";
import {
  Label,
  Line,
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
  "How a request finds its shop. A request for /cabinet/blog goes into the middleware, which reads the first part of the path. One of three things follows. If there is no such shop, the request ends with a 404. If the person is signed in but is not a member of the shop, admin pages answer with a 403. Otherwise the workspace is set, and every query in the request uses it.";

const ARROW_GAP = 2;
const X = S3;
const BUS_X = X + S3;
const OUTCOME_X = BUS_X + S4;
const OUTCOME_W = PANEL_W - S3 - OUTCOME_X;
const MIDDLEWARE_W = 300;

const REQUEST_Y = S5 + S2;
const REQUEST_PATH_X = X + S5 + S4 + S1;
const MIDDLEWARE_Y = REQUEST_Y + S4;

const MIDDLEWARE_LINES = ["Reads the first part of the path"];
const MIDDLEWARE_BOTTOM = MIDDLEWARE_Y + nodeHeight(MIDDLEWARE_LINES);

const OUTCOMES: readonly ChangeStep[] = [
  { lines: ["404"], title: "No such shop" },
  { lines: ["403 on admin pages"], title: "Signed in, not a member" },
  {
    lines: ["Every query on the 19 tables uses it"],
    title: "Workspace set",
    tone: "focal",
  },
];

const OUTCOME_H = nodeHeight(OUTCOMES[0].lines);
const OUTCOMES_Y = MIDDLEWARE_BOTTOM + S4;
const OUTCOME_TOPS = OUTCOMES.map((_, index) =>
  OUTCOMES_Y + index * (OUTCOME_H + S2)
);
const OUTCOME_MIDDLES = OUTCOME_TOPS.map((top) => top + OUTCOME_H / 2);
const LAST_MIDDLE = OUTCOME_MIDDLES[OUTCOMES.length - 1];
const HEIGHT = OUTCOME_TOPS[OUTCOMES.length - 1] + OUTCOME_H + S3;

const TO_MIDDLEWARE = `M${BUS_X} ${REQUEST_Y + S1} L${BUS_X} ${
  MIDDLEWARE_Y - ARROW_GAP
}`;
const BUS = `M${BUS_X} ${MIDDLEWARE_BOTTOM} L${BUS_X} ${LAST_MIDDLE}`;

function stub(middle: number): string {
  return `M${BUS_X} ${middle} L${OUTCOME_X - ARROW_GAP} ${middle}`;
}

export default function WorkspaceAddress() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="The path picks the shop"
      height={HEIGHT}
      title="How a Cabinet request finds its workspace"
    >
      <Label kind="caption" text="A request for" x={X} y={REQUEST_Y} />
      <Label
        kind="data"
        text="/cabinet/blog"
        x={REQUEST_PATH_X}
        y={REQUEST_Y}
      />

      <Wire d={TO_MIDDLEWARE} />
      <Line d={BUS} />
      {OUTCOME_MIDDLES.map((middle) => <Wire d={stub(middle)} key={middle} />)}

      <Node
        lines={MIDDLEWARE_LINES}
        title="Middleware"
        w={MIDDLEWARE_W}
        x={X}
        y={MIDDLEWARE_Y}
      />
      {OUTCOMES.map((outcome, index) => (
        <Node
          key={outcome.title}
          lines={outcome.lines}
          title={outcome.title}
          tone={outcome.tone}
          w={OUTCOME_W}
          x={OUTCOME_X}
          y={OUTCOME_TOPS[index]}
        />
      ))}
    </Panel>
  );
}
