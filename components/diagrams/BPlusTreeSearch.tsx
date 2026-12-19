import { Chip, Label, Line, Panel, S3, S4, S5, Wire } from "./parts.tsx";

const CHIP_H = S4;
const LEAF_W = 52;
const LEAF_STEP = LEAF_W + 33;
const INNER_W = 120;

const ROOT_Y = S5;
const INNER_Y = ROOT_Y + CHIP_H + S5;
const LEAF_Y = INNER_Y + CHIP_H + S5;
const LEAF_MIDDLE = LEAF_Y + CHIP_H / 2;
const CAPTION_Y = LEAF_Y + CHIP_H + S3;
const ASIDE_Y = CAPTION_Y + S4;
const HEIGHT = ASIDE_Y + S3;

const LEAVES = ["3 7", "12 15", "21 28", "33 36", "42 47", "51 58"];
const FOUND = 4;

function leafX(index: number): number {
  return S3 + index * LEAF_STEP;
}

function leafCentre(index: number): number {
  return leafX(index) + LEAF_W / 2;
}

const LEFT_CENTRE = leafCentre(1);
const RIGHT_CENTRE = leafCentre(FOUND);
const ROOT_CENTRE = 260;

function down(fromX: number, fromY: number, toX: number, toY: number) {
  const bend = (fromY + toY) / 2;

  return `M${fromX} ${fromY} L${fromX} ${bend} L${toX} ${bend} L${toX} ${toY}`;
}

const ROOT_BOTTOM = ROOT_Y + CHIP_H;
const INNER_BOTTOM = INNER_Y + CHIP_H;

const DESCRIPTION =
  "A B+ tree with three levels. The root holds the key 33. Two internal pages hold the keys 12 and 21, and 42 and 51, and each of those keys is a copy of the first key on a leaf. Six leaves hold the keys in order, and each leaf links to the next leaf on its right. A search for 47 goes right at the root because 47 is not below 33, then to the middle child because 47 is below 51 but not below 42, and finds 47 in the leaf that holds 42 and 47.";

export default function BPlusTreeSearch() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Finding the key 47"
      height={HEIGHT}
      title="A search goes down one page on each level"
    >
      <Line d={down(ROOT_CENTRE, ROOT_BOTTOM, LEFT_CENTRE, INNER_Y)} />
      <Wire d={down(ROOT_CENTRE, ROOT_BOTTOM, RIGHT_CENTRE, INNER_Y - 2)} />

      {[0, 1, 2].map((index) => (
        <Line
          d={down(LEFT_CENTRE, INNER_BOTTOM, leafCentre(index), LEAF_Y)}
          key={index}
        />
      ))}
      <Line d={down(RIGHT_CENTRE, INNER_BOTTOM, leafCentre(3), LEAF_Y)} />
      <Line d={down(RIGHT_CENTRE, INNER_BOTTOM, leafCentre(5), LEAF_Y)} />
      <Wire
        d={`M${RIGHT_CENTRE} ${INNER_BOTTOM} L${RIGHT_CENTRE} ${LEAF_Y - 2}`}
      />

      <Chip
        text="33"
        w={INNER_W}
        x={ROOT_CENTRE - INNER_W / 2}
        y={ROOT_Y}
      />
      <Chip
        text="12 21"
        w={INNER_W}
        x={LEFT_CENTRE - INNER_W / 2}
        y={INNER_Y}
      />
      <Chip
        text="42 51"
        w={INNER_W}
        x={RIGHT_CENTRE - INNER_W / 2}
        y={INNER_Y}
      />

      {LEAVES.map((keys, index) => (
        <Chip
          key={keys}
          text={keys}
          tone={index === FOUND ? "focal" : undefined}
          w={LEAF_W}
          x={leafX(index)}
          y={LEAF_Y}
        />
      ))}
      {LEAVES.slice(1).map((keys, index) => (
        <Wire
          d={`M${leafX(index) + LEAF_W} ${LEAF_MIDDLE} L${
            leafX(index + 1) - 2
          } ${LEAF_MIDDLE}`}
          key={keys}
        />
      ))}

      <Label
        kind="caption"
        text="Each leaf links to the next one on its right"
        x={S3}
        y={CAPTION_Y}
      />
      <Label
        kind="aside"
        text="Finding 47 reads three pages, one on each level."
        x={S3}
        y={ASIDE_Y}
      />
    </Panel>
  );
}
