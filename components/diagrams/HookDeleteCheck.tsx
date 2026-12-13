import {
  Dot,
  Guide,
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
  "A request from me to delete record R under endpoint A, on the route /api/endpoints/:id/requests/:requestId. The server first asks whether endpoint A is mine, a check made before and after 6 April. If yes, it asks whether R belongs to A and to me, the check added on 6 April in commit a948746, drawn as the subject. If yes, it deletes R. If no, it answers 404 with the error Execution not found. A dashed line shows the path before the fix, straight from the endpoint check to the delete.";

const ARROW_GAP = 2;
const X = S3;
const RIGHT = PANEL_W - S3;

const MISSING_W = 176;
const MISSING_X = RIGHT - MISSING_W;
const MISSING_CENTRE = MISSING_X + MISSING_W / 2;
const CHECK_W = 336;
const CENTRE = MISSING_CENTRE - S3 - CHECK_W / 2;
const CHECK_X = CENTRE - CHECK_W / 2;
const CHECK_RIGHT = CHECK_X + CHECK_W;
const DELETE_W = 120;
const DELETE_X = CENTRE - DELETE_W / 2;
const GHOST_X = X + S2;

const REQUEST_LINES = ["From me", "Endpoint A, record R"];
const OWNER_LINES = ["Checked before and after 6 April"];
const RECORD_LINES = ["Added on 6 April"];
const MISSING_LINES = ["Execution not found"];

const REQUEST_Y = S5;
const REQUEST_BOTTOM = REQUEST_Y + nodeHeight(REQUEST_LINES);
const OWNER_Y = REQUEST_BOTTOM + S4;
const OWNER_BOTTOM = OWNER_Y + nodeHeight(OWNER_LINES);
const OWNER_MIDDLE = OWNER_Y + nodeHeight(OWNER_LINES) / 2;
const RECORD_Y = OWNER_BOTTOM + S4;
const RECORD_BOTTOM = RECORD_Y + nodeHeight(RECORD_LINES);
const RECORD_MIDDLE = RECORD_Y + nodeHeight(RECORD_LINES) / 2;
const OUTCOME_Y = RECORD_BOTTOM + S4;
const OUTCOME_H = nodeHeight(MISSING_LINES);
const OUTCOME_BOTTOM = OUTCOME_Y + OUTCOME_H;
const GHOST_Y = OUTCOME_BOTTOM + S4;
const GHOST_LABEL_Y = GHOST_Y + S3;
const HEIGHT = GHOST_LABEL_Y + S3;

const ANSWER_DROP = S3;
const GHOST_LABEL_X = GHOST_X + S1;

function drop(x: number, from: number, to: number): string {
  return `M${x} ${from} L${x} ${to - ARROW_GAP}`;
}

export default function HookDeleteCheck() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Deleting record R under endpoint A"
      height={HEIGHT}
      title="How the server decides whether to delete a stored record, before and after 6 April"
    >
      <Guide
        d={`M${CHECK_X} ${OWNER_MIDDLE} L${GHOST_X} ${OWNER_MIDDLE} L${GHOST_X} ${GHOST_Y} L${CENTRE} ${GHOST_Y} L${CENTRE} ${OUTCOME_BOTTOM}`}
      />
      <Wire d={drop(CENTRE, REQUEST_BOTTOM, OWNER_Y)} />
      <Wire d={drop(CENTRE, OWNER_BOTTOM, RECORD_Y)} />
      <Wire d={drop(CENTRE, RECORD_BOTTOM, OUTCOME_Y)} />
      <Wire
        d={`M${CHECK_RIGHT} ${RECORD_MIDDLE} L${MISSING_CENTRE} ${RECORD_MIDDLE} L${MISSING_CENTRE} ${
          OUTCOME_Y - ARROW_GAP
        }`}
      />

      <Node
        lines={REQUEST_LINES}
        title="Delete request"
        w={CHECK_W}
        x={CHECK_X}
        y={REQUEST_Y}
      />
      <Node
        lines={OWNER_LINES}
        title="Is endpoint A mine?"
        w={CHECK_W}
        x={CHECK_X}
        y={OWNER_Y}
      />
      <Node
        lines={RECORD_LINES}
        title="Does R belong to A, and to me?"
        tone="focal"
        w={CHECK_W}
        x={CHECK_X}
        y={RECORD_Y}
      />
      <Node
        lines={[]}
        h={OUTCOME_H}
        title="Delete R"
        w={DELETE_W}
        x={DELETE_X}
        y={OUTCOME_Y}
      />
      <Node
        lines={MISSING_LINES}
        title="404"
        w={MISSING_W}
        x={MISSING_X}
        y={OUTCOME_Y}
      />

      <Dot r={S1 / 2} x={CENTRE} y={OUTCOME_BOTTOM} />
      <Label text="Yes" x={CENTRE + S1} y={OWNER_BOTTOM + ANSWER_DROP} />
      <Label text="Yes" x={CENTRE + S1} y={RECORD_BOTTOM + ANSWER_DROP} />
      <Label
        text="No"
        x={MISSING_CENTRE + S1}
        y={RECORD_BOTTOM + ANSWER_DROP}
      />
      <Label
        faint
        text="Before: straight to delete"
        x={GHOST_LABEL_X}
        y={GHOST_LABEL_Y}
      />
    </Panel>
  );
}
