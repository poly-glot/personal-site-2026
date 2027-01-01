import {
  Guide,
  Label,
  Pair,
  Panel,
  PANEL_W,
  S1,
  S2,
  S3,
  S4,
  S5,
  Slab,
} from "./parts.tsx";

const PARTS_TEXT =
  "The three images of a rounded box, one above the other. The top image has the two upper corners. The middle image, drawn as the subject, is a strip that repeats down the box. The bottom image has the two lower corners.";
const BOXES_TEXT =
  "Two boxes made from the same three images. A box with a little text repeats the strip twice, and a box with more text repeats it five times. The corners are the same in both.";

const SLAB_W = 208;
const LABEL_X = S3 + SLAB_W + S3;
const CAP_H = S4;
const TILE_H = S4;

const BOX_Y = S5 + S3;

const TOP_Y = BOX_Y;
const PART_GAP = S5 + S2;
const STRIP_Y = TOP_Y + CAP_H + PART_GAP;
const BOTTOM_Y = STRIP_Y + TILE_H + PART_GAP;

const LESS_X = S3;
const MORE_X = PANEL_W - S3 - SLAB_W;
const LESS = 2;
const MORE = 5;
const HEIGHT = boxBottom(MORE) + S4 + S3;

const PARTS = [
  { name: "Top image", note: "Both upper corners", y: TOP_Y },
  { name: "Middle image", note: "A strip that repeats", y: STRIP_Y },
  { name: "Bottom image", note: "Both lower corners", y: BOTTOM_Y },
] as const;

function boxBottom(tiles: number): number {
  return BOX_Y + 2 * CAP_H + tiles * TILE_H;
}

function Box({ caption, tiles, x }: {
  caption: string;
  tiles: number;
  x: number;
}) {
  const stripY = BOX_Y + CAP_H;
  const stripH = tiles * TILE_H;

  return (
    <g>
      <Slab h={CAP_H} round="top" w={SLAB_W} x={x} y={BOX_Y} />
      <Slab
        h={CAP_H}
        round="bottom"
        w={SLAB_W}
        x={x}
        y={stripY + stripH}
      />
      <Slab
        h={stripH}
        radius={0}
        round="top"
        tone="focal"
        w={SLAB_W}
        x={x}
        y={stripY}
      />
      {Array.from({ length: tiles - 1 }, (_, index) => (
        <Guide
          d={`M${x} ${stripY + (index + 1) * TILE_H} L${x + SLAB_W} ${
            stripY + (index + 1) * TILE_H
          }`}
          key={index}
        />
      ))}
      <Label
        kind="caption"
        text={caption}
        x={x}
        y={boxBottom(tiles) + S3}
      />
    </g>
  );
}

export default function Crea8iveCorners() {
  return (
    <Pair>
      <Panel
        description={PARTS_TEXT}
        heading="Three images"
        height={HEIGHT}
        step={1}
        title="The three images of a rounded box"
      >
        <Slab h={CAP_H} round="top" w={SLAB_W} x={S3} y={TOP_Y} />
        <Slab
          h={TILE_H}
          radius={0}
          round="top"
          tone="focal"
          w={SLAB_W}
          x={S3}
          y={STRIP_Y}
        />
        <Slab h={CAP_H} round="bottom" w={SLAB_W} x={S3} y={BOTTOM_Y} />
        {PARTS.map(({ name, note, y }) => (
          <g key={name}>
            <Label kind="name" text={name} x={LABEL_X} y={y + S2} />
            <Label kind="note" text={note} x={LABEL_X} y={y + S4 + S1 / 2} />
          </g>
        ))}
      </Panel>
      <Panel
        description={BOXES_TEXT}
        heading="Two boxes from the same images"
        height={HEIGHT}
        step={2}
        title="Two boxes made from the same three images"
      >
        <Box caption="A little text" tiles={LESS} x={LESS_X} />
        <Box caption="More text" tiles={MORE} x={MORE_X} />
      </Panel>
    </Pair>
  );
}
