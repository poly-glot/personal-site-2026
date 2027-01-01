import {
  Line,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "Everything happens in the browser. On the left, five answers go to the rule, which gives Guardian, Coalition or Solo, checked in that order. On the right, the visitor can pick one of the three in the bar below the questions. Both set the same value, the way in being shown, drawn as the subject and kept in the page's memory. Three parts of the page read it: the photographs, the at-a-glance rows and the cards in three sections.";

const ANSWER_LINES = ["Each answer opens", "the next question"];
const RULE_LINES = ["Guardian, Coalition", "or Solo, in that order"];
const CHOICE_LINES = ["Any of the three, from", "the bar below"];
const VALUE_LINES = ["Kept in the page's memory"];
const READERS = [
  { line: "Beside the questions and the facts", title: "Photographs" },
  { line: "Distance, time, entry, target, cause", title: "At a glance" },
  { line: "Coalition sees 5 of the 6 in On the day", title: "Cards" },
] as const;

const ARROW_GAP = 2;
const X = S3;
const INNER = PANEL_W - 2 * S3;
const COLUMN_W = (INNER - S4) / 2;
const RIGHT_X = X + COLUMN_W + S4;
const LEFT_CENTRE = X + COLUMN_W / 2;
const RIGHT_CENTRE = RIGHT_X + COLUMN_W / 2;

const ANSWERS_Y = S5;
const ANSWERS_BOTTOM = ANSWERS_Y + nodeHeight(ANSWER_LINES);
const RULE_Y = ANSWERS_BOTTOM + S4;
const RULE_BOTTOM = RULE_Y + nodeHeight(RULE_LINES);
const VALUE_Y = RULE_BOTTOM + S4;
const VALUE_BOTTOM = VALUE_Y + nodeHeight(VALUE_LINES);

const BUS_X = X + S3;
const READER_X = BUS_X + S4;
const READER_W = X + INNER - READER_X;
const READER_H = nodeHeight([READERS[0].line]);
const READER_TOPS = READERS.map((_, index) =>
  VALUE_BOTTOM + S4 + index * (READER_H + S2)
);
const READER_MIDDLES = READER_TOPS.map((top) => top + READER_H / 2);
const HEIGHT = READER_TOPS[2] + READER_H + S3;

function down(x: number, from: number, to: number): string {
  return `M${x} ${from} L${x} ${to - ARROW_GAP}`;
}

export default function VisitorPath() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="How the page changes for a visitor"
      height={HEIGHT}
      title="How five answers, or the visitor's own choice, change the Outrun page"
    >
      <Wire d={down(LEFT_CENTRE, ANSWERS_BOTTOM, RULE_Y)} />
      <Wire d={down(LEFT_CENTRE, RULE_BOTTOM, VALUE_Y)} />
      <Wire d={down(RIGHT_CENTRE, ANSWERS_BOTTOM, VALUE_Y)} />
      <Line d={`M${BUS_X} ${VALUE_BOTTOM} L${BUS_X} ${READER_MIDDLES[2]}`} />
      {READER_MIDDLES.map((y) => (
        <Wire d={`M${BUS_X} ${y} L${READER_X - ARROW_GAP} ${y}`} key={y} />
      ))}

      <Node
        lines={ANSWER_LINES}
        title="Five answers"
        w={COLUMN_W}
        x={X}
        y={ANSWERS_Y}
      />
      <Node
        lines={RULE_LINES}
        title="The rule"
        w={COLUMN_W}
        x={X}
        y={RULE_Y}
      />
      <Node
        lines={CHOICE_LINES}
        title="Their own choice"
        w={COLUMN_W}
        x={RIGHT_X}
        y={ANSWERS_Y}
      />
      <Node
        lines={VALUE_LINES}
        title="The way in being shown"
        tone="focal"
        w={INNER}
        x={X}
        y={VALUE_Y}
      />
      {READERS.map((reader, index) => (
        <Node
          key={reader.title}
          lines={[reader.line]}
          title={reader.title}
          w={READER_W}
          x={READER_X}
          y={READER_TOPS[index]}
        />
      ))}
    </Panel>
  );
}
