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
  "How the nightly count reaches the table. CloudFront's access log holds every request, including the ones it answered from its own stored copy. At 02:15 UTC an Athena query runs SQL over the previous day's log files and groups the clicks by path and query string. The rollup function, drawn as the subject, saves one row for each link and each day in DynamoDB, and adds the day to the link's total. Running a night again doesn't count the day twice.";

const ARROW_GAP = 2;
const GAP = S4;
const X = S3;
const W = PANEL_W - 2 * S3;
const CHAIN_X = X + W / 2;

const LOG_LINES = ["Every request, including those served from cache."];
const QUERY_LINES = [
  "Nightly at 02:15 UTC: SQL over yesterday's log",
  "files, grouping clicks by path and query string.",
];
const ROLLUP_LINES = [
  "Saves one row for each link and each day.",
  "A second run doesn't count the day twice.",
];
const TABLE_LINES = [
  "In DynamoDB: a row for each link and day,",
  "and a total for each link.",
];

const LOG_Y = S5;
const QUERY_Y = LOG_Y + nodeHeight(LOG_LINES) + GAP;
const ROLLUP_Y = QUERY_Y + nodeHeight(QUERY_LINES) + GAP;
const TABLE_Y = ROLLUP_Y + nodeHeight(ROLLUP_LINES) + GAP;
const HEIGHT = TABLE_Y + nodeHeight(TABLE_LINES) + S3;

function down(from: number, to: number): string {
  return `M${CHAIN_X} ${from} L${CHAIN_X} ${to - ARROW_GAP}`;
}

export default function ShortenNightlyCount() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Counting from the log"
      height={HEIGHT}
      title="How the nightly run counts clicks from the access log into the table"
    >
      <Wire d={down(LOG_Y + nodeHeight(LOG_LINES), QUERY_Y)} />
      <Wire d={down(QUERY_Y + nodeHeight(QUERY_LINES), ROLLUP_Y)} />
      <Wire d={down(ROLLUP_Y + nodeHeight(ROLLUP_LINES), TABLE_Y)} />

      <Node
        lines={LOG_LINES}
        title="CloudFront access log"
        w={W}
        x={X}
        y={LOG_Y}
      />
      <Node
        lines={QUERY_LINES}
        title="Athena query"
        w={W}
        x={X}
        y={QUERY_Y}
      />
      <Node
        lines={ROLLUP_LINES}
        title="Rollup function"
        tone="focal"
        w={W}
        x={X}
        y={ROLLUP_Y}
      />
      <Node
        lines={TABLE_LINES}
        title="The table"
        w={W}
        x={X}
        y={TABLE_Y}
      />
    </Panel>
  );
}
