import {
  Label,
  Line,
  Node,
  nodeHeight,
  Pair,
  Panel,
  PANEL_W,
  S1,
  S2,
  S3,
  S4,
  S5,
  type Tone,
  Wire,
} from "./parts.tsx";

const BEFORE_TEXT =
  "Before the fix: a visitor opens /{code} with no query string, or one of their own such as ?foo=bar. The edge function rewrites it to s=IN|MH|android|mobile, but CloudFront's access log keeps what the visitor sent, so the log row's query is a dash. The nightly run keeps only rows with a valid segment, and every row fails that. Every row is discarded, drawn as the subject, and nothing is counted, drawn as absent. The night reports 0 links and 0 clicks, with no alarm.";

const AFTER_TEXT =
  "After the fix of 18 September: the same request and the same log row, with a dash for a query. The nightly run now discards a row only when its path is not a code. A click without a segment is counted under XX|XX|other|other, the unknown segment, drawn as the subject. Discarded rows are reported separately.";

const ARROW_GAP = 2;
const GAP = S4;
const X = S3;
const W = PANEL_W - 2 * S3;
const CHAIN_X = X + W / 2;
const SIDE_X = CHAIN_X + S2;
const RESULT_W = (W - S2) / 2;
const LEFT_X = X;
const RIGHT_X = X + RESULT_W + S2;
const LEFT_MIDDLE = LEFT_X + RESULT_W / 2;
const RIGHT_MIDDLE = RIGHT_X + RESULT_W / 2;

const REQUEST_LINES = ["/{code} with no query string, or their own ?foo=bar."];
const LOG_LINES = ["Logged before the edge function adds s."];
const RUN_H = nodeHeight([]) + 2 * S3;
const RESULT_H = nodeHeight([]) + 3 * S3;

const REQUEST_Y = S5;
const LOG_Y = REQUEST_Y + nodeHeight(REQUEST_LINES) + GAP;
const RUN_Y = LOG_Y + nodeHeight(LOG_LINES) + GAP;
const RESULT_Y = RUN_Y + RUN_H + GAP;
const HEIGHT = RESULT_Y + RESULT_H + S3;

const LOG_TO_RUN_MIDDLE = RUN_Y - GAP / 2;
const RUN_BOTTOM = RUN_Y + RUN_H;
const RAIL_Y = RUN_BOTTOM + GAP / 2;

const RAIL =
  `M${CHAIN_X} ${RUN_BOTTOM} L${CHAIN_X} ${RAIL_Y} M${LEFT_MIDDLE} ${RAIL_Y} L${RIGHT_MIDDLE} ${RAIL_Y}`;
const TO_COUNTED = `M${LEFT_MIDDLE} ${RAIL_Y} L${LEFT_MIDDLE} ${
  RESULT_Y - ARROW_GAP
}`;
const TO_DISCARDED = `M${RIGHT_MIDDLE} ${RAIL_Y} L${RIGHT_MIDDLE} ${
  RESULT_Y - ARROW_GAP
}`;

interface Outcome {
  lines: readonly string[];
  tone?: Tone;
}

function down(from: number, to: number): string {
  return `M${CHAIN_X} ${from} L${CHAIN_X} ${to - ARROW_GAP}`;
}

function Night(
  { counted, description, discarded, heading, runLines, title, unknown }: {
    counted: Outcome;
    description: string;
    discarded: Outcome;
    heading: string;
    runLines: readonly string[];
    title: string;
    unknown?: string;
  },
) {
  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      title={title}
    >
      <Wire d={down(REQUEST_Y + nodeHeight(REQUEST_LINES), LOG_Y)} />
      <Wire d={down(LOG_Y + nodeHeight(LOG_LINES), RUN_Y)} />
      <Line d={RAIL} />
      <Wire d={TO_COUNTED} />
      <Wire d={TO_DISCARDED} />

      <Label
        kind="data"
        text="query: -"
        x={SIDE_X}
        y={LOG_TO_RUN_MIDDLE + S1 / 2}
      />

      <Node
        lines={REQUEST_LINES}
        title="Visitor's request"
        w={W}
        x={X}
        y={REQUEST_Y}
      />
      <Node
        lines={LOG_LINES}
        title="Access log row"
        w={W}
        x={X}
        y={LOG_Y}
      />
      <Node
        h={RUN_H}
        lines={runLines}
        title="Nightly run"
        w={W}
        x={X}
        y={RUN_Y}
      />
      <Node
        h={RESULT_H}
        lines={counted.lines}
        title="Counted"
        tone={counted.tone}
        w={RESULT_W}
        x={LEFT_X}
        y={RESULT_Y}
      />
      <Node
        h={RESULT_H}
        lines={discarded.lines}
        title="Discarded"
        tone={discarded.tone}
        w={RESULT_W}
        x={RIGHT_X}
        y={RESULT_Y}
      />
      {unknown && (
        <Label
          kind="data"
          text={unknown}
          x={LEFT_X + S3}
          y={RESULT_Y + S5 + 2 * S3}
        />
      )}
    </Panel>
  );
}

export default function ShortenLogSegment() {
  return (
    <Pair abreast>
      <Night
        counted={{
          lines: ["No row has a valid", "segment, so none is", "counted."],
          tone: "ghost",
        }}
        description={BEFORE_TEXT}
        discarded={{
          lines: [
            "Every row. The night",
            "reports 0 links, 0",
            "clicks. No alarm.",
          ],
          tone: "focal",
        }}
        heading="Before the fix"
        runLines={["Keeps only rows with a valid", "segment."]}
        title="Before the fix: every log row fails the segment check and the night counts nothing"
      />
      <Night
        counted={{
          lines: ["A click with no segment", "counts under:"],
          tone: "focal",
        }}
        description={AFTER_TEXT}
        discarded={{
          lines: [
            "Only a row whose path",
            "isn't a code. Reported",
            "separately.",
          ],
        }}
        heading="After the fix, 18 September"
        runLines={["Discards a row only when the", "path isn't a code."]}
        title="After the fix: a click with no segment is counted under the unknown segment"
        unknown="XX|XX|other|other"
      />
    </Pair>
  );
}
