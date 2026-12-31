import {
  Cell,
  Label,
  Node,
  nodeHeight,
  Pair,
  Panel,
  S2,
  S3,
  S4,
  S5,
  Sketch,
  Wire,
} from "./parts.tsx";

const CHOOSE_TEXT =
  "Step one, choose 200 links. The 256 clusters are drawn as squares, ordered from nearest to the query to furthest. The first row of 32, drawn as the subject, is read, and the other 224 are not. Each link in those 32 clusters is scored from a compressed copy of its embedding, 96 bytes long and held in memory. The 200 links with the best approximate scores are kept.";

const ORDER_TEXT =
  "Step two, put those 200 links in order. dmozdb reads the full embedding of each one from the store, 384 bytes a link, and compares it with the query. The result is the semantic list, drawn as the subject: the same 200 links in exact order. No link is added in this step.";

const ARROW_GAP = 2;
const INNER = 478;
const CENTRE = S3 + INNER / 2;

const CLUSTERS_READ = 32;
const CLUSTER_ROWS = 8;
const SQUARE = 12;
const SQUARE_PITCH = 15;
const CLUSTERS = Array.from(
  { length: CLUSTERS_READ * CLUSTER_ROWS },
  (_, index) => ({
    isRead: index < CLUSTERS_READ,
    x: S3 + (index % CLUSTERS_READ) * SQUARE_PITCH,
    y: Math.floor(index / CLUSTERS_READ) * SQUARE_PITCH,
  }),
);

const COPY_LINES = ["96 bytes a link, held in memory."];
const KEPT_LINES = ["The best approximate scores in those 32 clusters."];

const CAPTION_Y = 68;
const GRID_Y = CAPTION_Y + S2;
const GRID_BOTTOM = GRID_Y + (CLUSTER_ROWS - 1) * SQUARE_PITCH + SQUARE;
const COPY_Y = GRID_BOTTOM + S4;
const COPY_BOTTOM = COPY_Y + nodeHeight(COPY_LINES);
const KEPT_Y = COPY_BOTTOM + S4;
const HEIGHT = KEPT_Y + nodeHeight(KEPT_LINES) + S3;

const ORDER_STEPS = [
  {
    lines: [
      "In the order of their approximate scores.",
      "No link is added now.",
    ],
    title: "The same 200 links",
  },
  {
    lines: ["384 bytes a link, read from the store", "and compared exactly."],
    title: "Full embeddings",
  },
  {
    focal: true,
    lines: ["The 200 links in exact order,", "ready for the merge."],
    title: "The semantic list",
  },
];
const ORDER_H = nodeHeight(ORDER_STEPS[0].lines);
const ORDER_PITCH = (HEIGHT - S3 - S5 - ORDER_H) / (ORDER_STEPS.length - 1);

function drop(from: number, to: number): string {
  return `M${CENTRE} ${from} L${CENTRE} ${to - ARROW_GAP}`;
}

function orderY(index: number): number {
  return S5 + index * ORDER_PITCH;
}

function Choosing() {
  return (
    <Panel
      description={CHOOSE_TEXT}
      heading="Choose 200 links"
      height={HEIGHT}
      step={1}
      title="How the semantic search chooses 200 links from 32 of 256 clusters"
    >
      <Label
        kind="caption"
        text="256 clusters, nearest first: only the first row of 32 is read"
        x={S3}
        y={CAPTION_Y}
      />
      {CLUSTERS.map(({ isRead, x, y }) =>
        isRead
          ? <Cell key={`${x}-${y}`} size={SQUARE} x={x} y={GRID_Y + y} />
          : (
            <Sketch
              h={SQUARE}
              key={`${x}-${y}`}
              w={SQUARE}
              x={x}
              y={GRID_Y + y}
            />
          )
      )}
      <Wire d={drop(GRID_BOTTOM, COPY_Y)} />
      <Node
        lines={COPY_LINES}
        title="Compressed embeddings"
        w={INNER}
        x={S3}
        y={COPY_Y}
      />
      <Wire d={drop(COPY_BOTTOM, KEPT_Y)} />
      <Node
        lines={KEPT_LINES}
        title="200 links kept"
        w={INNER}
        x={S3}
        y={KEPT_Y}
      />
    </Panel>
  );
}

function Ordering() {
  return (
    <Panel
      description={ORDER_TEXT}
      heading="Put them in order"
      height={HEIGHT}
      step={2}
      title="How the semantic search puts its 200 links in exact order"
    >
      {ORDER_STEPS.map((step, index) => (
        <g key={step.title}>
          {index > 0 && (
            <Wire d={drop(orderY(index - 1) + ORDER_H, orderY(index))} />
          )}
          <Node
            lines={step.lines}
            title={step.title}
            tone={step.focal ? "focal" : undefined}
            w={INNER}
            x={S3}
            y={orderY(index)}
          />
        </g>
      ))}
    </Panel>
  );
}

export default function ApproximateThenExact() {
  return (
    <Pair>
      <Choosing />
      <Ordering />
    </Pair>
  );
}
