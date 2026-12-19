import type { ComponentChildren } from "preact";
import {
  Chip,
  Label,
  Line,
  Pair,
  Panel,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const CELL_W = 44;
const PARENT_W = 88;
const PARENT_Y = 81;
const PARENT_BOTTOM = PARENT_Y + S4;
const LEAF_Y = PARENT_BOTTOM + S5;
const LEAF_MIDDLE = LEAF_Y + S4 / 2;
const LEAF_CAPTION_Y = LEAF_Y - S2;
const BEND_Y = (PARENT_BOTTOM + LEAF_Y) / 2;
const ASIDE_Y = LEAF_Y + S4 + S4;
const HEIGHT = ASIDE_Y + S3;

const FULL_LEAF = ["1", "2", "3", "4", "5", "6", "7", "8"];
const LEFT_LEAF = FULL_LEAF.slice(0, 4);
const RIGHT_LEAF = [...FULL_LEAF.slice(4), "9"];

const FULL_RIGHT = S3 + FULL_LEAF.length * CELL_W;
const NEW_X = FULL_RIGHT + S5;
const LEFT_RIGHT = S3 + LEFT_LEAF.length * CELL_W;
const RIGHT_X = LEFT_RIGHT + S5;
const RIGHT_END = RIGHT_X + RIGHT_LEAF.length * CELL_W;

const FULL_CENTRE = (S3 + FULL_RIGHT) / 2;
const LEFT_CENTRE = (S3 + LEFT_RIGHT) / 2;
const RIGHT_CENTRE = (RIGHT_X + RIGHT_END) / 2;
const PARENT_CENTRE = (LEFT_CENTRE + RIGHT_CENTRE) / 2;

const BEFORE_TEXT =
  "Before the split: a parent page with no keys yet points down to one leaf that holds links 1 to 8 and is full. Link 9 arrives and does not fit.";

const AFTER_TEXT =
  "After the split: the left leaf holds links 1 to 4 and the new right leaf holds links 5 to 9. The left leaf links to the right one, and key 5 is copied up into the parent, which now points to both leaves.";

function Leaf({ keys, x }: { keys: readonly string[]; x: number }) {
  return (
    <>
      {keys.map((key, index) => (
        <Chip
          key={key}
          text={key}
          w={CELL_W}
          x={x + index * CELL_W}
          y={LEAF_Y}
        />
      ))}
    </>
  );
}

function Stage(
  { aside, children, description, heading, parent, title }: {
    aside: string;
    children: ComponentChildren;
    description: string;
    heading: string;
    parent: string;
    title: string;
  },
) {
  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      title={title}
    >
      <Label kind="caption" text={parent} x={S3} y={PARENT_Y - S2} />
      {children}
      <Label kind="aside" text={aside} x={S3} y={ASIDE_Y} />
    </Panel>
  );
}

function down(toX: number): string {
  return `M${PARENT_CENTRE} ${PARENT_BOTTOM} L${PARENT_CENTRE} ${BEND_Y} L${toX} ${BEND_Y} L${toX} ${LEAF_Y}`;
}

export default function LeafSplit() {
  return (
    <Pair>
      <Stage
        aside="Link 9 doesn't fit on the leaf."
        description={BEFORE_TEXT}
        heading="Before"
        parent="Parent page, no keys yet"
        title="Before the split: a full leaf"
      >
        <Chip
          w={PARENT_W}
          x={FULL_CENTRE - PARENT_W / 2}
          y={PARENT_Y}
        />
        <Line
          d={`M${FULL_CENTRE} ${PARENT_BOTTOM} L${FULL_CENTRE} ${LEAF_Y}`}
        />
        <Label kind="caption" text="Full leaf" x={S3} y={LEAF_CAPTION_Y} />
        <Leaf keys={FULL_LEAF} x={S3} />
        <Label
          anchor="middle"
          kind="caption"
          text="New link"
          x={NEW_X + CELL_W / 2}
          y={LEAF_CAPTION_Y}
        />
        <Chip text="9" tone="focal" w={CELL_W} x={NEW_X} y={LEAF_Y} />
        <Wire
          d={`M${NEW_X} ${LEAF_MIDDLE} L${FULL_RIGHT + 2} ${LEAF_MIDDLE}`}
        />
      </Stage>
      <Stage
        aside="Key 5 is copied up into the parent."
        description={AFTER_TEXT}
        heading="After"
        parent="Parent page"
        title="After the split: two leaves and a new key in the parent"
      >
        <Chip
          text="5"
          tone="focal"
          w={PARENT_W}
          x={PARENT_CENTRE - PARENT_W / 2}
          y={PARENT_Y}
        />
        <Line d={down(LEFT_CENTRE)} />
        <Line d={down(RIGHT_CENTRE)} />
        <Label kind="caption" text="Left leaf" x={S3} y={LEAF_CAPTION_Y} />
        <Leaf keys={LEFT_LEAF} x={S3} />
        <Label
          anchor="end"
          kind="caption"
          text="Right leaf"
          x={RIGHT_END}
          y={LEAF_CAPTION_Y}
        />
        <Leaf keys={RIGHT_LEAF} x={RIGHT_X} />
        <Wire
          d={`M${LEFT_RIGHT} ${LEAF_MIDDLE} L${RIGHT_X - 2} ${LEAF_MIDDLE}`}
        />
      </Stage>
    </Pair>
  );
}
