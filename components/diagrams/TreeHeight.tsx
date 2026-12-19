import { Chip, Label, Measure, Pair, Panel, S1, S3, S4, S5 } from "./parts.tsx";

const ROW_H = S1;
const ROW_PITCH = S1 + S1;
const ROW_X = S5;
const BASE_W = 444;
const MEASURE_X = S4;
const CENTRE_X = ROW_X + BASE_W / 2;

const CAPTION_Y = S4 + S4;
const TOP = CAPTION_Y + S3;
const BINARY_LEVELS = 22;
const BOTTOM = TOP + (BINARY_LEVELS - 1) * ROW_PITCH + ROW_H;
const ASIDE_Y = BOTTOM + S3 + S4;
const HEIGHT = ASIDE_Y + S3;

interface TreeShape {
  aside: string;
  caption: string;
  levels: number;
  nodeW: number;
  path: string;
}

const BINARY: TreeShape = {
  aside: "Finding a link reads 22 nodes.",
  caption: "One key on each node",
  levels: BINARY_LEVELS,
  nodeW: S3,
  path: "The nodes a search reads",
};

const B_PLUS: TreeShape = {
  aside: "Finding a link reads 4 pages.",
  caption: "Up to 584 keys on each page above the leaves",
  levels: 4,
  nodeW: S5,
  path: "The pages a search reads",
};

const BINARY_TEXT =
  "A binary tree holding 3 million links, drawn as 22 rows, one for each level, with a line down the side marking its 22 levels. The top row is a single node with one key, and each row below is wider than the one above. A search reads one node on every row, straight down the middle, so finding a link reads 22 nodes.";

const B_PLUS_TEXT =
  "zigstore's B+ tree holding the same 3 million links, drawn the same way, as 4 rows, with a line down the side marking its 4 levels. The top row is the root page, the pages between the root and the leaves hold hundreds of keys each, and the bottom row of leaves is as wide as the binary tree's bottom row. A search reads one page on every row, so finding a link reads 4 pages.";

function rowY(level: number): number {
  return TOP + level * ROW_PITCH;
}

function rowWidth(level: number, shape: TreeShape): number {
  const growth = (BASE_W - shape.nodeW) * level / (shape.levels - 1);

  return shape.nodeW + growth;
}

function Levels({ shape }: { shape: TreeShape }) {
  const levels = Array.from({ length: shape.levels }, (_, level) => level);
  const lastBottom = rowY(shape.levels - 1) + ROW_H;
  const pathX = CENTRE_X + shape.nodeW / 2 + S1;

  return (
    <>
      <Label kind="caption" text={shape.caption} x={S3} y={CAPTION_Y} />

      <Measure d={`M${MEASURE_X} ${TOP} L${MEASURE_X} ${lastBottom}`} />
      <Label text={`${shape.levels} levels`} x={S3} y={lastBottom + S3} />

      {levels.map((level) => (
        <Chip
          h={ROW_H}
          key={level}
          w={rowWidth(level, shape)}
          x={CENTRE_X - rowWidth(level, shape) / 2}
          y={rowY(level)}
        />
      ))}
      {levels.map((level) => (
        <Chip
          h={ROW_H}
          key={level}
          tone="focal"
          w={shape.nodeW}
          x={CENTRE_X - shape.nodeW / 2}
          y={rowY(level)}
        />
      ))}
      <Label text={shape.path} x={pathX} y={rowY(0) + ROW_H} />

      <Label kind="aside" text={shape.aside} x={S3} y={ASIDE_Y} />
    </>
  );
}

export default function TreeHeight() {
  return (
    <Pair>
      <Panel
        description={BINARY_TEXT}
        heading="A binary tree"
        height={HEIGHT}
        step={1}
        title="A binary tree of 3 million links is 22 levels deep"
      >
        <Levels shape={BINARY} />
      </Panel>
      <Panel
        description={B_PLUS_TEXT}
        heading="zigstore's B+ tree"
        height={HEIGHT}
        step={2}
        title="zigstore's B+ tree of 3 million links is 4 pages deep"
      >
        <Levels shape={B_PLUS} />
      </Panel>
    </Pair>
  );
}
