import {
  Label,
  Node,
  nodeHeight,
  Panel,
  S1,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "A block lives in one place. A page holds a placeholder for block 1, not a copy. When the page is saved, Cabinet reads the block numbers out of it and writes one row per block into the page_blocks table, which points at block 1, the opening hours. Deleting block 1 is refused while a page uses it, by a rule in the code and a foreign key in the database.";

const ARROW_GAP = 2;
const X = S3;
const TOP = S5 + S2;

const PAGE_W = 118;
const ON_SAVE_GAP = S5;
const INDEX_W = 160;
const BLOCK_W = 110;

const PAGE_LINES = ["Holds a", "placeholder", "for block 1"];
const INDEX_LINES = ["One row per block", "the page uses"];
const BLOCK_LINES = ["Opening", "hours"];
const ROW_H = nodeHeight(PAGE_LINES);

const INDEX_X = X + PAGE_W + ON_SAVE_GAP;
const BLOCK_X = INDEX_X + INDEX_W + S4;
const ROW_MIDDLE = TOP + ROW_H / 2;
const ON_SAVE_X = X + PAGE_W + ON_SAVE_GAP / 2;

const REFUSAL_LINES = ["while a page uses it"];
const REFUSAL_H = nodeHeight(REFUSAL_LINES);
const OUTCOME_W = 173;
const REFUSAL_X = BLOCK_X + BLOCK_W - OUTCOME_W;
const RULE_X = (X + OUTCOME_W + REFUSAL_X) / 2;

const REFUSAL_TOP = TOP + ROW_H + S4;
const REFUSAL_MIDDLE = REFUSAL_TOP + REFUSAL_H / 2;
const HEIGHT = REFUSAL_TOP + REFUSAL_H + S3;

function arrow(fromX: number, toX: number, y: number): string {
  return `M${fromX} ${y} L${toX - ARROW_GAP} ${y}`;
}

export default function BlockUsage() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="A block lives in one place"
      height={HEIGHT}
      title="How Cabinet tracks which pages use a block"
    >
      <Wire d={arrow(X + PAGE_W, INDEX_X, ROW_MIDDLE)} />
      <Wire d={arrow(INDEX_X + INDEX_W, BLOCK_X, ROW_MIDDLE)} />
      <Wire d={arrow(X + OUTCOME_W, REFUSAL_X, REFUSAL_MIDDLE)} />

      <Node
        h={ROW_H}
        lines={PAGE_LINES}
        title="Page"
        w={PAGE_W}
        x={X}
        y={TOP}
      />
      <Node
        h={ROW_H}
        lines={INDEX_LINES}
        title="page_blocks"
        tone="focal"
        w={INDEX_W}
        x={INDEX_X}
        y={TOP}
      />
      <Node
        h={ROW_H}
        lines={BLOCK_LINES}
        title="Block 1"
        w={BLOCK_W}
        x={BLOCK_X}
        y={TOP}
      />

      <Label
        anchor="middle"
        text="on save"
        x={ON_SAVE_X}
        y={ROW_MIDDLE - S1}
      />

      <Label
        anchor="middle"
        text="Rule and foreign key"
        x={RULE_X}
        y={REFUSAL_MIDDLE - S1}
      />

      <Node
        h={REFUSAL_H}
        lines={[]}
        title="Delete block 1"
        w={OUTCOME_W}
        x={X}
        y={REFUSAL_TOP}
      />
      <Node
        h={REFUSAL_H}
        lines={REFUSAL_LINES}
        title="Refused"
        tone="ghost"
        w={OUTCOME_W}
        x={REFUSAL_X}
        y={REFUSAL_TOP}
      />
    </Panel>
  );
}
