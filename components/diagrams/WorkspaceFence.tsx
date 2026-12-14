import type { ChangeStep } from "@/src/types.ts";
import {
  Chip,
  Label,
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
  "Three things set the workspace: a web request, the GraphQL API, and the import and export commands. All three join one line into TenantBehavior, which adds the workspace to every find and stamps it on every new row. That reaches 19 tables that hold every shop's rows side by side. Two cases do not get through, drawn as dashed outlines. With no workspace picked, the query stops with an error. A row from another workspace is refused on save.";

const ARROW_GAP = 2;
const X = S3;
const BUS_X = X + S3;
const CHILD_X = BUS_X + S4;
const CHILD_W = PANEL_W - S3 - CHILD_X;
const FILTER_W = PANEL_W - 2 * S3;
const SOURCE_W = 240;
const SOURCE_H = S4;

const CAPTION_Y = S5 + S2;
const SOURCES = ["Web request", "GraphQL API", "Import and export"];
const SOURCE_TOPS = SOURCES.map((_, index) =>
  CAPTION_Y + S2 + index * (SOURCE_H + S2)
);
const SOURCE_MIDDLES = SOURCE_TOPS.map((top) => top + SOURCE_H / 2);
const SOURCES_BOTTOM = SOURCE_TOPS[SOURCES.length - 1] + SOURCE_H;

const FILTER_LINES = [
  "Adds the workspace to every find",
  "Stamps it on every new row",
];
const FILTER_Y = SOURCES_BOTTOM + S4;
const FILTER_BOTTOM = FILTER_Y + nodeHeight(FILTER_LINES);

const CHILDREN: readonly ChangeStep[] = [
  { lines: ["Every shop's rows, side by side"], title: "19 tables" },
  {
    lines: ["Stops with an error"],
    title: "No workspace picked",
    tone: "ghost",
  },
  {
    lines: ["Refused on save"],
    title: "Another workspace's row",
    tone: "ghost",
  },
];

const CHILD_H = nodeHeight(CHILDREN[0].lines);
const CHILDREN_Y = FILTER_BOTTOM + S4;
const CHILD_TOPS = CHILDREN.map((_, index) =>
  CHILDREN_Y + index * (CHILD_H + S2)
);
const CHILD_MIDDLES = CHILD_TOPS.map((top) => top + CHILD_H / 2);
const HEIGHT = CHILD_TOPS[CHILDREN.length - 1] + CHILD_H + S3;

const SOURCE_STUBS = SOURCE_MIDDLES.map(
  (middle) => `M${CHILD_X} ${middle} L${BUS_X} ${middle}`,
).join(" ");
const INTO_FILTER = `M${BUS_X} ${SOURCE_MIDDLES[0]} L${BUS_X} ${
  FILTER_Y - ARROW_GAP
}`;
const FROM_FILTER = `M${BUS_X} ${FILTER_BOTTOM} L${BUS_X} ${
  CHILD_MIDDLES[CHILDREN.length - 1]
}`;

function stub(middle: number): string {
  return `M${BUS_X} ${middle} L${CHILD_X - ARROW_GAP} ${middle}`;
}

export default function WorkspaceFence() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="One filter on 19 tables"
      height={HEIGHT}
      title="How Cabinet keeps each workspace's content to itself"
    >
      <Label kind="caption" text="Who sets the workspace" x={X} y={CAPTION_Y} />

      <Line d={SOURCE_STUBS} />
      <Wire d={INTO_FILTER} />
      <Line d={FROM_FILTER} />
      {CHILD_MIDDLES.map((middle) => <Wire d={stub(middle)} key={middle} />)}

      {SOURCES.map((source, index) => (
        <Chip
          h={SOURCE_H}
          key={source}
          strong
          text={source}
          w={SOURCE_W}
          x={CHILD_X}
          y={SOURCE_TOPS[index]}
        />
      ))}

      <Node
        lines={FILTER_LINES}
        title="TenantBehavior"
        tone="focal"
        w={FILTER_W}
        x={X}
        y={FILTER_Y}
      />
      {CHILDREN.map((child, index) => (
        <Node
          key={child.title}
          lines={child.lines}
          title={child.title}
          tone={child.tone}
          w={CHILD_W}
          x={CHILD_X}
          y={CHILD_TOPS[index]}
        />
      ))}
    </Panel>
  );
}
