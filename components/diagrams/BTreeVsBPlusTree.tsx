import { Chip, Label, Line, Pair, Panel, S3, S4, S5, Wire } from "./parts.tsx";

const CHIP_H = S4;
const VALUE_H = S3;
const KEY_ROW_H = CHIP_H + VALUE_H;
const PAGE_CELL_W = 44;
const LEAF_CELL_W = 26;
const LEAF_W = LEAF_CELL_W * 2;
const LEAF_STEP = LEAF_W + 33;

const ROOT_Y = S5;
const ROOT_BOTTOM = ROOT_Y + CHIP_H;
const INNER_Y = ROOT_BOTTOM + S5;
const INNER_BOTTOM = INNER_Y + CHIP_H;
const LEAF_Y = INNER_BOTTOM + S5;
const LEAF_MIDDLE = LEAF_Y + CHIP_H / 2;
const TREE_LEAF_BOTTOM = LEAF_Y + KEY_ROW_H;
const CAPTION_Y = TREE_LEAF_BOTTOM + S3;
const ASIDE_Y = CAPTION_Y + S4;
const HEIGHT = ASIDE_Y + S3;

const ROOT_CENTRE = 260;
const LEAVES = [
  ["3", "7"],
  ["12", "15"],
  ["21", "28"],
  ["33", "36"],
  ["42", "47"],
  ["51", "58"],
];
const B_TREE_LEAVES = [["3"], ["12"], ["21"], ["33"], ["42"], ["51", "58"]];

function leafX(index: number): number {
  return S3 + index * LEAF_STEP;
}

function leafCentre(index: number): number {
  return leafX(index) + LEAF_W / 2;
}

const LEFT_CENTRE = leafCentre(1);
const RIGHT_CENTRE = leafCentre(4);

function down(fromX: number, fromY: number, toX: number, toY: number) {
  const bend = (fromY + toY) / 2;

  return `M${fromX} ${fromY} L${fromX} ${bend} L${toX} ${bend} L${toX} ${toY}`;
}

function Keys(
  { cellW, keys, tone, values, x, y }: {
    cellW: number;
    keys: readonly string[];
    tone?: "focal";
    values?: boolean;
    x: number;
    y: number;
  },
) {
  return (
    <>
      {keys.map((key, index) => (
        <Chip
          key={key}
          text={key}
          tone={tone}
          w={cellW}
          x={x + index * cellW}
          y={y}
        />
      ))}
      {values && keys.map((key, index) => (
        <Chip
          h={VALUE_H}
          key={key}
          plain
          text="v"
          tone={tone}
          w={cellW}
          x={x + index * cellW}
          y={y + CHIP_H}
        />
      ))}
    </>
  );
}

function Page(
  { centre, keys, values, y }: {
    centre: number;
    keys: readonly string[];
    values?: boolean;
    y: number;
  },
) {
  return (
    <Keys
      cellW={PAGE_CELL_W}
      keys={keys}
      values={values}
      x={centre - (keys.length * PAGE_CELL_W) / 2}
      y={y}
    />
  );
}

const B_TREE_TEXT =
  "A B-tree with three levels. The root holds the key 28. Two internal nodes hold the keys 7 and 15, and 36 and 47. Six bottom nodes hold the keys 3, 12, 21, 33, 42, and 51 and 58. Each of the 12 keys is in the tree once with its value beside it, and the bottom nodes are not linked to each other.";

const B_PLUS_TEXT =
  "A B+ tree with three levels and the same 12 keys. The root holds the key 33 and the two internal pages hold the keys 12 and 21, and 42 and 51, with no values. Each of those keys is a copy of the first key on a leaf. Six leaves hold the keys 3 and 7, 12 and 15, 21 and 28, 33 and 36, 42 and 47, and 51 and 58, each key with its value. Each leaf links to the next leaf on its right.";

function Links(
  { innerBottom, rootBottom }: { innerBottom: number; rootBottom: number },
) {
  return (
    <>
      <Line d={down(ROOT_CENTRE, rootBottom, LEFT_CENTRE, INNER_Y)} />
      <Line d={down(ROOT_CENTRE, rootBottom, RIGHT_CENTRE, INNER_Y)} />

      {[0, 1, 2].map((index) => (
        <Line
          d={down(LEFT_CENTRE, innerBottom, leafCentre(index), LEAF_Y)}
          key={index}
        />
      ))}
      {[3, 4, 5].map((index) => (
        <Line
          d={down(RIGHT_CENTRE, innerBottom, leafCentre(index), LEAF_Y)}
          key={index}
        />
      ))}
    </>
  );
}

function BTreePanel() {
  return (
    <Panel
      description={B_TREE_TEXT}
      heading="B-tree"
      height={HEIGHT}
      step={1}
      title="A B-tree stores a value beside every key"
    >
      <Links
        innerBottom={INNER_Y + KEY_ROW_H}
        rootBottom={ROOT_Y + KEY_ROW_H}
      />

      <Page centre={ROOT_CENTRE} keys={["28"]} values y={ROOT_Y} />
      <Page centre={LEFT_CENTRE} keys={["7", "15"]} values y={INNER_Y} />
      <Page centre={RIGHT_CENTRE} keys={["36", "47"]} values y={INNER_Y} />

      {B_TREE_LEAVES.map((keys, index) => (
        <Keys
          cellW={LEAF_CELL_W}
          key={index}
          keys={keys}
          values
          x={leafCentre(index) - (keys.length * LEAF_CELL_W) / 2}
          y={LEAF_Y}
        />
      ))}

      <Label
        kind="caption"
        text="Every node holds keys and their values (v)"
        x={S3}
        y={CAPTION_Y}
      />
      <Label
        kind="aside"
        text="A search can stop on any level."
        x={S3}
        y={ASIDE_Y}
      />
    </Panel>
  );
}

function BPlusTreePanel() {
  return (
    <Panel
      description={B_PLUS_TEXT}
      heading="B+ tree"
      height={HEIGHT}
      step={2}
      title="A B+ tree keeps every value in the leaves"
    >
      <Links innerBottom={INNER_BOTTOM} rootBottom={ROOT_BOTTOM} />

      <Page centre={ROOT_CENTRE} keys={["33"]} y={ROOT_Y} />
      <Page centre={LEFT_CENTRE} keys={["12", "21"]} y={INNER_Y} />
      <Page centre={RIGHT_CENTRE} keys={["42", "51"]} y={INNER_Y} />

      {LEAVES.map((keys, index) => (
        <Keys
          cellW={LEAF_CELL_W}
          key={index}
          keys={keys}
          tone="focal"
          values
          x={leafX(index)}
          y={LEAF_Y}
        />
      ))}
      {LEAVES.slice(1).map((_, index) => (
        <Wire
          d={`M${leafX(index) + LEAF_W} ${LEAF_MIDDLE} L${
            leafX(index + 1) - 2
          } ${LEAF_MIDDLE}`}
          key={index}
        />
      ))}

      <Label
        kind="caption"
        text="Only the leaves hold values (v), and each links to the next"
        x={S3}
        y={CAPTION_Y}
      />
      <Label
        kind="aside"
        text="The pages above only point the way."
        x={S3}
        y={ASIDE_Y}
      />
    </Panel>
  );
}

export default function BTreeVsBPlusTree() {
  return (
    <Pair>
      <BTreePanel />
      <BPlusTreePanel />
    </Pair>
  );
}
