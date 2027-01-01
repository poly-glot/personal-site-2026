import {
  Chip,
  Label,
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
  Wire,
} from "./parts.tsx";

const BEFORE_TEXT =
  "Before, step one: a question went to Gemini, which wrote the whole SQL query. The server checked the query for user_id = @userId and sent it on to BigQuery. The check found the filter present, but not whether it limited the rows. A query with an OR after the filter, drawn as the subject, passes the check and can match every row.";

const AFTER_TEXT =
  "After, step two: Gemini returns five fragments: the columns, a condition, the grouping, the order and a row limit. The server refuses a fragment with anything that is not on its list, then assembles the query, one line at a time: SELECT Gemini's columns, FROM the requests table, WHERE user_id = @userId, AND the time window, AND Gemini's condition in brackets, GROUP BY and ORDER BY Gemini's choice, LIMIT 1 to 1,000. The line WHERE user_id = @userId, drawn as the subject, is always written by the server. BigQuery then runs the assembled query.";

const ARROW_GAP = 2;
const X = S3;
const INNER = PANEL_W - 2 * S3;
const CENTRE = X + INNER / 2;
const CODE_X = X + S3;
const CHIP_H = S4;

const QUERY_W = 276;
const ASIDE_LINES = ["Passes the check and", "can match every row"];

const SQL_LINES = [
  "SELECT Gemini's columns",
  "FROM the requests table",
  "WHERE user_id = @userId",
  "AND the time window",
  "AND (Gemini's condition)",
  "GROUP BY, ORDER BY Gemini's choice",
  "LIMIT 1 to 1,000",
];
const FILTER_LINE = 2;
const FILTER_CHIP_W = 200;
const FILTER_CHIP_RISE = 15;

const FRAGMENTS_LINES = ["Columns, condition, grouping, order, limit"];
const FRAGMENT_CHECK_LINES = ["Refuses anything that isn't on the list"];

const AFTER_QUESTION_Y = S5;
const AFTER_QUESTION_BOTTOM = AFTER_QUESTION_Y + nodeHeight([]);
const FRAGMENTS_Y = AFTER_QUESTION_BOTTOM + S4;
const FRAGMENTS_BOTTOM = FRAGMENTS_Y + nodeHeight(FRAGMENTS_LINES);
const FRAGMENT_CHECK_Y = FRAGMENTS_BOTTOM + S4;
const FRAGMENT_CHECK_BOTTOM = FRAGMENT_CHECK_Y +
  nodeHeight(FRAGMENT_CHECK_LINES);
const SERVER_Y = FRAGMENT_CHECK_BOTTOM + S4;
const SERVER_H = nodeHeight(SQL_LINES);
const SERVER_BOTTOM = SERVER_Y + SERVER_H;
const AFTER_BIGQUERY_Y = SERVER_BOTTOM + S4;
const HEIGHT = AFTER_BIGQUERY_Y + nodeHeight([]) + S3;

const CHECK_LINES = ["Only looks for the text"];
const BARE_H = nodeHeight([]);
const ASIDE_ROOM = S5 + S3 - S4;
const BEFORE_SPAN = HEIGHT - S3 - S5;
const BEFORE_BOXES = 3 * BARE_H + nodeHeight(CHECK_LINES) + CHIP_H;
const BEFORE_GAP = (BEFORE_SPAN - BEFORE_BOXES - ASIDE_ROOM) / 4;

const BEFORE_QUESTION_Y = S5;
const BEFORE_QUESTION_BOTTOM = BEFORE_QUESTION_Y + BARE_H;
const WRITES_Y = BEFORE_QUESTION_BOTTOM + BEFORE_GAP;
const WRITES_BOTTOM = WRITES_Y + BARE_H;
const CHECK_Y = WRITES_BOTTOM + BEFORE_GAP;
const CHECK_BOTTOM = CHECK_Y + nodeHeight(CHECK_LINES);
const QUERY_Y = CHECK_BOTTOM + BEFORE_GAP;
const QUERY_BOTTOM = QUERY_Y + CHIP_H;
const BEFORE_BIGQUERY_Y = QUERY_BOTTOM + BEFORE_GAP + ASIDE_ROOM;
const ASIDE_Y = QUERY_BOTTOM + (BEFORE_BIGQUERY_Y - QUERY_BOTTOM - S3) / 2 + S1;

function drop(from: number, to: number): string {
  return `M${CENTRE} ${from} L${CENTRE} ${to - ARROW_GAP}`;
}

function sqlBaseline(index: number): number {
  return SERVER_Y + S5 + index * S3;
}

function Before() {
  return (
    <Panel
      description={BEFORE_TEXT}
      heading="Before: Gemini wrote the SQL"
      height={HEIGHT}
      step={1}
      title="Before: Gemini wrote the SQL and a check looked for the user filter"
    >
      <Wire d={drop(BEFORE_QUESTION_BOTTOM, WRITES_Y)} />
      <Wire d={drop(WRITES_BOTTOM, CHECK_Y)} />
      <Wire d={drop(CHECK_BOTTOM, QUERY_Y)} />
      <Wire d={drop(QUERY_BOTTOM, BEFORE_BIGQUERY_Y)} />

      <Node
        lines={[]}
        title="Question"
        w={INNER}
        x={X}
        y={BEFORE_QUESTION_Y}
      />
      <Node
        lines={[]}
        title="Gemini writes the SQL"
        w={INNER}
        x={X}
        y={WRITES_Y}
      />
      <Node
        lines={CHECK_LINES}
        title="Check for the user filter"
        w={INNER}
        x={X}
        y={CHECK_Y}
      />
      <Chip
        h={CHIP_H}
        text="WHERE user_id = @userId OR …"
        tone="focal"
        w={QUERY_W}
        x={CENTRE - QUERY_W / 2}
        y={QUERY_Y}
      />
      {ASIDE_LINES.map((line, index) => (
        <Label
          key={line}
          kind="aside"
          text={line}
          x={CENTRE + S2}
          y={ASIDE_Y + index * S3}
        />
      ))}
      <Node
        lines={[]}
        title="BigQuery"
        w={INNER}
        x={X}
        y={BEFORE_BIGQUERY_Y}
      />
    </Panel>
  );
}

function After() {
  const filterBaseline = sqlBaseline(FILTER_LINE);

  return (
    <Panel
      description={AFTER_TEXT}
      heading="After: the server writes the filter"
      height={HEIGHT}
      step={2}
      title="After: the server checks Gemini's fragments and writes the user filter"
    >
      <Wire d={drop(AFTER_QUESTION_BOTTOM, FRAGMENTS_Y)} />
      <Wire d={drop(FRAGMENTS_BOTTOM, FRAGMENT_CHECK_Y)} />
      <Wire d={drop(FRAGMENT_CHECK_BOTTOM, SERVER_Y)} />
      <Wire d={drop(SERVER_BOTTOM, AFTER_BIGQUERY_Y)} />

      <Node
        lines={[]}
        title="Question"
        w={INNER}
        x={X}
        y={AFTER_QUESTION_Y}
      />
      <Node
        lines={FRAGMENTS_LINES}
        title="Gemini returns fragments"
        w={INNER}
        x={X}
        y={FRAGMENTS_Y}
      />
      <Node
        lines={FRAGMENT_CHECK_LINES}
        title="Server checks each fragment"
        w={INNER}
        x={X}
        y={FRAGMENT_CHECK_Y}
      />
      <Node
        h={SERVER_H}
        lines={[]}
        title="Server assembles the query"
        w={INNER}
        x={X}
        y={SERVER_Y}
      />
      <Chip
        h={S3}
        tone="focal"
        w={FILTER_CHIP_W}
        x={X + S2}
        y={filterBaseline - FILTER_CHIP_RISE}
      />
      {SQL_LINES.map((line, index) => (
        <Label
          key={line}
          kind="data"
          text={line}
          x={CODE_X}
          y={sqlBaseline(index)}
        />
      ))}
      <Label
        kind="note"
        text="Written by the server"
        x={X + S2 + FILTER_CHIP_W + S2}
        y={filterBaseline}
      />
      <Node
        lines={[]}
        title="BigQuery"
        w={INNER}
        x={X}
        y={AFTER_BIGQUERY_Y}
      />
    </Panel>
  );
}

export default function HookSqlAssembly() {
  return (
    <Pair abreast>
      <Before />
      <After />
    </Pair>
  );
}
