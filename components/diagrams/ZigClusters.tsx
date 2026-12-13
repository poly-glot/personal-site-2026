import { Chip, Label, Panel, S3, Sketch } from "./parts.tsx";
import styles from "./ZigClusters.module.css";

const CLUSTERS_TEXT =
  "The search query “buddhist art in japan” is compared with 256 clusters of links. The 32 nearest are searched and shown from nearest to furthest, starting with Paintings and artists, Buddhism and meditation, Galleries and artists, Anime and manga, Travel in Japan and Japan. Five have too few or no sample links to name. Sixteen further clusters are named either side of them, and the other 224 are squares, not searched.";

const SEARCHED_NAMES: readonly string[] = [
  "Paintings and artists",
  "Buddhism and meditation",
  "Galleries and artists",
  "Anime and manga",
  "Travel in Japan",
  "Japan",
  "Too few links",
  "No sample links",
  "Japanese universities",
  "Comics",
  "Archaeology",
  "Too few links",
  "Bible and Christianity",
  "Martial arts and dance",
  "Ancient bishoprics",
  "Berlin and Germany",
  "No sample links",
  "Crafts",
  "Swiss and Austrian churches",
  "Chinese texts",
  "Japanese food",
  "Museums",
  "Spanish and flamenco",
  "French artists",
  "Authors and poetry",
  "Italian painters",
  "Philosophy",
  "Photography",
  "Coins and antiques",
  "Rock bands",
  "Saints and bishops",
  "Too few links",
];

const NEAR_NAMES: readonly string[] = [
  "Woodwork",
  "Art songs",
  "Film festivals",
  "German history",
  "Furniture",
  "Film reviews",
  "Composers",
  "Guitars and audio",
  "Digital graphics",
  "Architects",
  "Mixed",
  "Catholic parishes",
  "Netherlands",
  "German literature",
  "Languages",
  "Gifts and cards",
];

const FAR_NAMES: readonly string[] = [
  "War and terror",
  "Humour and blogs",
  "German folk music",
  "Scandinavia",
  "Too few links",
  "Publishers",
  "Gardening",
  "Personal pages",
  "Mixed",
  "Too few links",
  "Jewellery",
  "Music festivals",
  "Native Americans",
  "Healing and therapy",
  "Methodist churches",
  "Too few links",
];

const PLACEHOLDER_NAMES: ReadonlySet<string> = new Set([
  "Too few links",
  "No sample links",
  "Mixed",
]);

const COLS = 4;
const X = S3;
const INNER = 477;
const TILE_GAP_X = 4;
const TILE_GAP_Y = 3;
const TILE_W = (INNER - (COLS - 1) * TILE_GAP_X) / COLS;
const TILE_H = 16;
const TILE_PITCH = TILE_H + TILE_GAP_Y;
const CHIP_H = 28;
const RANK_DX = 5;
const NAME_DX = 15;
const NAME_SHIFT = 2.6;
const SQUARE = 12;
const SQUARE_PITCH = 15;
const SQUARE_COLS = 32;
const SQUARE_ROWS = 3;
const SQUARES_H = (SQUARE_ROWS - 1) * SQUARE_PITCH + SQUARE;
const CHIP_Y = 44;
const CAPTION_GAP = 13;
const BLOCK_GAP = 8;

function gridHeight(rows: number): number {
  return rows * TILE_H + (rows - 1) * TILE_GAP_Y;
}

const NOT_SEARCHED_Y = CHIP_Y + CHIP_H + CAPTION_GAP;
const SQUARES_TOP_Y = NOT_SEARCHED_Y + BLOCK_GAP;
const NEAR_TOP_Y = SQUARES_TOP_Y + SQUARES_H + BLOCK_GAP;
const SEARCHED_CAPTION_Y = NEAR_TOP_Y + gridHeight(4) + CAPTION_GAP;
const SEARCHED_TOP_Y = SEARCHED_CAPTION_Y + BLOCK_GAP;
const FAR_TOP_Y = SEARCHED_TOP_Y + gridHeight(8) + BLOCK_GAP;
const REST_SQUARES_Y = FAR_TOP_Y + gridHeight(4) + BLOCK_GAP;
const REST_CAPTION_Y = REST_SQUARES_Y + SQUARES_H + CAPTION_GAP;
const HEIGHT = Math.ceil(REST_CAPTION_Y + BLOCK_GAP);

function tileX(index: number): number {
  return X + (index % COLS) * (TILE_W + TILE_GAP_X);
}

function tileY(top: number, index: number): number {
  return top + Math.floor(index / COLS) * TILE_PITCH;
}

function NameTile(
  { focal, name, rank, x, y }: {
    focal: boolean;
    name: string;
    rank: number;
    x: number;
    y: number;
  },
) {
  const baseline = y + TILE_H / 2 + NAME_SHIFT;

  return (
    <g data-cue={focal ? "" : undefined}>
      {focal
        ? <Chip h={TILE_H} tone="focal" w={TILE_W} x={x} y={y} />
        : <Sketch h={TILE_H} w={TILE_W} x={x} y={y} />}
      <Label
        faint={!focal}
        kind="micro"
        text={String(rank)}
        x={x + RANK_DX}
        y={baseline}
      />
      <Label
        faint={!focal || PLACEHOLDER_NAMES.has(name)}
        kind="micro"
        text={name}
        x={x + NAME_DX}
        y={baseline}
      />
    </g>
  );
}

function NameGrid(
  { firstRank, focal, names, top }: {
    firstRank: number;
    focal: boolean;
    names: readonly string[];
    top: number;
  },
) {
  return (
    <g>
      {names.map((name, index) => (
        <NameTile
          focal={focal}
          key={firstRank + index}
          name={name}
          rank={firstRank + index}
          x={tileX(index)}
          y={tileY(top, index)}
        />
      ))}
    </g>
  );
}

function SquareGrid({ top }: { top: number }) {
  return (
    <g>
      {Array.from({ length: SQUARE_COLS * SQUARE_ROWS }, (_, index) => (
        <Sketch
          h={SQUARE}
          key={index}
          w={SQUARE}
          x={X + (index % SQUARE_COLS) * SQUARE_PITCH}
          y={top + Math.floor(index / SQUARE_COLS) * SQUARE_PITCH}
        />
      ))}
    </g>
  );
}

export default function ZigClusters() {
  return (
    <Panel
      description={CLUSTERS_TEXT}
      heading="The 32 clusters searched for one query"
      height={HEIGHT}
      title="The 32 clusters searched for “buddhist art in japan”, nearest first"
    >
      <Chip
        h={CHIP_H}
        strong
        text="“buddhist art in japan”"
        w={INNER}
        x={X}
        y={CHIP_Y}
      />
      <Label
        faint
        kind="micro"
        text="Not searched"
        x={X}
        y={NOT_SEARCHED_Y}
      />
      <g class={styles.unsearched}>
        <SquareGrid top={SQUARES_TOP_Y} />
        <NameGrid
          firstRank={33}
          focal={false}
          names={NEAR_NAMES}
          top={NEAR_TOP_Y}
        />
      </g>
      <Label
        faint
        kind="micro"
        text="32 clusters searched, nearest first"
        x={X}
        y={SEARCHED_CAPTION_Y}
      />
      <g class={styles.searched}>
        <NameGrid
          firstRank={1}
          focal
          names={SEARCHED_NAMES}
          top={SEARCHED_TOP_Y}
        />
      </g>
      <g class={styles.unsearched}>
        <NameGrid
          firstRank={49}
          focal={false}
          names={FAR_NAMES}
          top={FAR_TOP_Y}
        />
        <SquareGrid top={REST_SQUARES_Y} />
      </g>
      <Label
        faint
        kind="micro"
        text="224 clusters not searched: the 32 nearest are named, the rest are squares."
        x={X}
        y={REST_CAPTION_Y}
      />
    </Panel>
  );
}
