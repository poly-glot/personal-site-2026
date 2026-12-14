import {
  Chip,
  Label,
  Line,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S1,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const EDITOR_LINES = ["Drag blocks", "and publish"];
const SHARED_BLOCKS = ["Navigation", "Header Contact", "Social"];
const PLACED_BLOCKS = ["Heading", "List", "Cta", "Icon", "QuoteForm"];
const BLOCKS = [...SHARED_BLOCKS, ...PLACED_BLOCKS];
const PAGES = ["Home", "About", "Services", "Contact"];

const ARROW_GAP = 2;
const LEFT_X = S3;
const BLOCK_W = 130;
const CAPTION_Y = S5 + S2;
const ROWS_Y = CAPTION_Y + S2;
const ROW_STEP = S4 + S1;

const BLOCKS_BOTTOM = ROWS_Y + BLOCKS.length * ROW_STEP - S1;
const MIDDLE_Y = ROWS_Y + (BLOCKS_BOTTOM - ROWS_Y) / 2;

const IN_BUS_X = LEFT_X + BLOCK_W + S2;
const EDITOR_X = IN_BUS_X + S4;
const EDITOR_W = 140;
const EDITOR_H = nodeHeight(EDITOR_LINES);
const OUT_BUS_X = EDITOR_X + EDITOR_W + S2;
const PAGES_X = OUT_BUS_X + S4;
const PAGE_W = PANEL_W - S3 - PAGES_X;

const PAGES_TOP = MIDDLE_Y - (PAGES.length * ROW_STEP - S1) / 2;
const LEGEND_Y = BLOCKS_BOTTOM + S4;
const HEIGHT = LEGEND_Y + S3;

const DESCRIPTION =
  "Eight blocks I registered in the Builder.io editor feed into the editor, and the owners build four pages from them. The blocks are Navigation, Header Contact, Social, Heading, List, Cta, Icon and QuoteForm. Navigation, Header Contact and Social are marked in blue because they sit in the header and footer of every page. The pages are Home, About, Services and Contact.";

function rowMiddle(top: number, index: number): number {
  return top + index * ROW_STEP + S4 / 2;
}

function across(from: number, to: number, y: number): string {
  return `M${from} ${y} L${to - ARROW_GAP} ${y}`;
}

export default function BhxEditorBlocks() {
  const blockMiddles = BLOCKS.map((_, index) => rowMiddle(ROWS_Y, index));
  const pageMiddles = PAGES.map((_, index) => rowMiddle(PAGES_TOP, index));

  return (
    <Panel
      description={DESCRIPTION}
      heading="Eight blocks, four pages"
      height={HEIGHT}
      title="The blocks registered in the BHX Travel editor and the pages built from them"
    >
      <Label kind="caption" text="Registered blocks" x={LEFT_X} y={CAPTION_Y} />
      <Label kind="caption" text="Pages" x={PAGES_X} y={CAPTION_Y} />

      {BLOCKS.map((block, index) => (
        <g key={block}>
          <Chip
            text={block}
            tone={SHARED_BLOCKS.includes(block) ? "focal" : undefined}
            w={BLOCK_W}
            x={LEFT_X}
            y={ROWS_Y + index * ROW_STEP}
          />
          <Line
            d={`M${LEFT_X + BLOCK_W} ${blockMiddles[index]} L${IN_BUS_X} ${
              blockMiddles[index]
            }`}
          />
        </g>
      ))}
      <Line
        d={`M${IN_BUS_X} ${blockMiddles[0]} L${IN_BUS_X} ${
          blockMiddles[BLOCKS.length - 1]
        }`}
      />
      <Wire d={across(IN_BUS_X, EDITOR_X, MIDDLE_Y)} />

      <Node
        h={EDITOR_H}
        lines={EDITOR_LINES}
        title="Builder.io"
        w={EDITOR_W}
        x={EDITOR_X}
        y={MIDDLE_Y - EDITOR_H / 2}
      />
      <Line
        d={`M${EDITOR_X + EDITOR_W} ${MIDDLE_Y} L${OUT_BUS_X} ${MIDDLE_Y}`}
      />
      <Line
        d={`M${OUT_BUS_X} ${pageMiddles[0]} L${OUT_BUS_X} ${
          pageMiddles[PAGES.length - 1]
        }`}
      />

      {PAGES.map((page, index) => (
        <g key={page}>
          <Wire d={across(OUT_BUS_X, PAGES_X, pageMiddles[index])} />
          <Chip
            h={S4}
            plain
            text={page}
            w={PAGE_W}
            x={PAGES_X}
            y={PAGES_TOP + index * ROW_STEP}
          />
        </g>
      ))}

      <Label
        text="In blue: the header and footer blocks, on every page."
        x={LEFT_X}
        y={LEGEND_Y}
      />
    </Panel>
  );
}
