import type { SketchPage } from "../../src/types.ts";
import {
  Canvas,
  Chip,
  Label,
  Line,
  Measure,
  Node,
  S1,
  S2,
  S3,
  S4,
  S5,
  Sketch,
  Sticker,
  Wire,
  Zone,
} from "./parts.tsx";
import { ARROW_GAP, PAGE_H, PAGE_W, Screen, TOKEN } from "./SiteMapParts.tsx";

interface HomeSection {
  cards?: { columns: number; count: number };
  gap: number;
  height: number;
  name: string;
}

interface MenuItem {
  name: string;
  y: number;
}

interface PageSticker {
  lines: readonly string[];
  x: number;
  y: number;
}

const SHEET_W = 1600;
const SHEET_LEADING = 24;

const HOME: SketchPage = { layout: "hero", name: "Home" };
const LOW_PAGES: readonly SketchPage[] = [
  { layout: "grid", name: "Shop all packaging" },
  { layout: "list", name: "Price list" },
  { layout: "form", name: "Basket" },
  { layout: "grid", name: "Journal" },
];
const PRICE_LIST = 1;
const BASKET = 2;
const JOURNAL = 3;

const COLLECTION_NAMES = ["New arrivals", "Best sellers"];
const COLLECTION_SIZE = 8;
const CATEGORY_NAMES = [
  "Boxes & cartons",
  "Mailing bags & envelopes",
  "Paper bags",
  "Carrier bags",
  "Food packaging",
  "Gift & presentation boxes",
  "Labels & tags",
  "Tape, wrap & void fill",
];
const MADE_TO_ORDER_NAMES = ["Custom printing", "Bespoke boxes"];
const PRODUCTS_PER_CATEGORY = 4;
const PRODUCT_COUNT = CATEGORY_NAMES.length * PRODUCTS_PER_CATEGORY;
const FOCAL_PRODUCT = 3;
const ARTICLE_COUNT = 4;
const SUSTAINABILITY = "Sustainability";
const MORE_PAGES = [
  "About",
  "Delivery & returns",
  "Contact",
  "Trade accounts",
  "Search",
  "Privacy",
  "Terms of sale",
  "Accessibility",
];
const NOT_FOUND = "Page not found";

const MENU_NAMES = [
  "Home",
  "Shop all packaging",
  "Price list",
  "Basket",
  "Journal",
  "Other links",
];

const PAGE_COUNT = 1 + LOW_PAGES.length + COLLECTION_NAMES.length +
  CATEGORY_NAMES.length + MADE_TO_ORDER_NAMES.length + 1 + PRODUCT_COUNT +
  ARTICLE_COUNT + MORE_PAGES.length + 1;

const PROMO = 1;
const SHOP_CATEGORIES = 2;
const SUSTAINABILITY_SECTION = 5;
const FIRST_CATEGORY = 0;

const DESCRIPTION =
  `Boxes' ${PAGE_COUNT} pages, with a dot where each link starts and an arrow where it arrives. The menu on every page links to the home page, Shop all packaging, Price list, Basket and Journal, and its Shop categories dropdown lists the ${CATEGORY_NAMES.length} categories. ${
    MORE_PAGES.slice(0, -1).join(", ")
  } and ${
    MORE_PAGES[MORE_PAGES.length - 1]
  } are linked from the header or the footer. The home page is drawn largest because it is one long page, with seven sections in order: hero slides, promo tiles, shop categories, a benefits strip, best sellers, a sustainability teaser and the journal. The promo tiles link to ${COLLECTION_NAMES.length} collections, ${
    COLLECTION_NAMES.join(" and ")
  }, of ${COLLECTION_SIZE} products each. The shop categories section links to the ${CATEGORY_NAMES.length} categories, ${
    CATEGORY_NAMES.join(", ")
  }, and to the ${MADE_TO_ORDER_NAMES.length} made-to-order pages, ${
    MADE_TO_ORDER_NAMES.join(" and ")
  }. The categories hold ${PRODUCT_COUNT} products between them, ${PRODUCTS_PER_CATEGORY} in each, and every product has its own page. The sustainability teaser links to ${SUSTAINABILITY}. The Journal page links to ${ARTICLE_COUNT} articles. ${NOT_FOUND} sits apart, as 1 more page. Orange stickers name what a buyer came to do: pick a pack on a product page, check the price on the Price list and send the order from the Basket. One path is marked in blue, the way a buyer would go: from the home page to Boxes & cartons, and from there to the products, such as product ${FOCAL_PRODUCT}, the crash-lock mailer box.`;

const HOME_Y = S3;
const HOME_X = 335;
const HOME_W = 340;
const HOME_R = HOME_X + HOME_W;
const BAND_INSET = 22;
const BAND_X = HOME_X + BAND_INSET;
const BAND_W = HOME_W - 2 * BAND_INSET;
const BAND_R = BAND_X + BAND_W;
const BANDS_TOP = 66;
const BAND_LABEL = 27;
const SECTION_H = S4 + S1;
const CARDS_TOP = SECTION_H;
const ZONE_PAD = S2;
const STRIP_H = 110;

const SECTIONS: readonly HomeSection[] = [
  { gap: S1, height: SECTION_H, name: "Hero slides" },
  {
    cards: { columns: 2, count: COLLECTION_NAMES.length },
    gap: S4,
    height: listHeight(COLLECTION_NAMES.length),
    name: "Promo tiles",
  },
  {
    cards: {
      columns: 2,
      count: CATEGORY_NAMES.length + MADE_TO_ORDER_NAMES.length,
    },
    gap: S4,
    height: listHeight(CATEGORY_NAMES.length + MADE_TO_ORDER_NAMES.length),
    name: "Shop categories",
  },
  { gap: S1, height: SECTION_H, name: "Benefits strip" },
  {
    cards: { columns: 4, count: 4 },
    gap: S4,
    height: STRIP_H,
    name: "Best sellers",
  },
  { gap: S1, height: SECTION_H, name: "Sustainability teaser" },
  {
    cards: { columns: 3, count: 3 },
    gap: 0,
    height: STRIP_H,
    name: "From the journal",
  },
];
const LAST_SECTION = SECTIONS.length - 1;
const HOME_BOTTOM = sectionY(LAST_SECTION) + SECTIONS[LAST_SECTION].height +
  BAND_INSET;
const HOME_H = HOME_BOTTOM - HOME_Y;

const GROUP_X = HOME_R + S3;
const BUS_X = GROUP_X + S2;
const CHIP_X = GROUP_X + S4;
const CHIP_W = 360;
const CHIP_R = CHIP_X + CHIP_W;
const CAPTION_DROP = S3;

const PRODUCTS_BUS_X = CHIP_R + S4;
const PRODUCTS_X = PRODUCTS_BUS_X + S4;
const NUMBERS_PER_ROW = 6;
const NUMBER_W = S4;
const PRODUCTS_W = 2 * ZONE_PAD + NUMBERS_PER_ROW * NUMBER_W +
  (NUMBERS_PER_ROW - 1) * S1;
const PRODUCTS_R = PRODUCTS_X + PRODUCTS_W;
const PRODUCTS_TOP = sectionY(SHOP_CATEGORIES);
const PRODUCTS_H = numbersHeight(PRODUCT_COUNT, NUMBERS_PER_ROW);
const PRODUCTS_MIDDLE = PRODUCTS_TOP + PRODUCTS_H / 2;
const PRODUCTS_STICKER_X = PRODUCTS_R + S4 + S3 + S2;
const PRODUCTS_STICKER_Y = PRODUCTS_TOP + S4 + S2;

const MENU_X = 72;
const TRUNK_X = 28;
const JUMP_X = 226;
const MENU_STUB = S2;
const MENU_NOTE = [
  "Other links are the pages the",
  "header and the footer add:",
  "About, Delivery & returns,",
  "Contact, Trade accounts,",
  "Search, Privacy, Terms of sale",
  "and Accessibility.",
];

const LOW_LEFT = 80;
const LOW_GAP = 120;
const BUS_INSET = S2;
const LIST_INDENT = S4;
const LOW_CHIP_W = PAGE_W - S4;
const OTHER_W = (PAGE_W - S1) / 2;
const LOW_NUMBERS_PER_ROW = 3;
const LOW_NUMBER_W =
  (LOW_CHIP_W - 2 * ZONE_PAD - (LOW_NUMBERS_PER_ROW - 1) * S1) /
  LOW_NUMBERS_PER_ROW;
const MORE_COLUMNS = 4;
const MORE_ZONE_W = 2 * PAGE_W + LOW_GAP;
const MORE_CHIP_W = (MORE_ZONE_W - 2 * ZONE_PAD - (MORE_COLUMNS - 1) * S1) /
  MORE_COLUMNS;

const LOW_BUS = HOME_BOTTOM + S3;
const LOW_TOP = LOW_BUS + S5;
const LOW_BOTTOM = LOW_TOP + PAGE_H;
const LOW_LISTS = LOW_BOTTOM + S3;
const ARTICLES_H = numbersHeight(ARTICLE_COUNT, LOW_NUMBERS_PER_ROW);
const MORE_CAPTION = LOW_BOTTOM + S4;
const MORE_Y = MORE_CAPTION + S2;
const MORE_H = numbersHeight(MORE_PAGES.length, MORE_COLUMNS);
const HEIGHT = Math.max(LOW_LISTS + ARTICLES_H + S4, MORE_Y + MORE_H) + S4;

const STICKER_INSET = S2;
const STICKER_SHIFT = S4;

const LEGEND_X = CHIP_X;
const LEGEND_Y = HOME_Y + S4 + S2;

const HEAD_LENGTH = 10;
const HEAD_FLANK = 7;

const MENU: readonly MenuItem[] = MENU_NAMES.map((name, index) => ({
  name,
  y: HOME_Y + S4 + S2 + index * S4,
}));
const TRUNK_FROM = [1, 2, 3, 4, 5];
const FIRST_TRUNK_Y = MENU[TRUNK_FROM[0]].y;
const NOTE_Y = MENU[MENU.length - 1].y + S4;
const MORE_TRUNK_Y = MORE_Y + MORE_H / 2;

const STICKERS: readonly PageSticker[] = [
  {
    lines: ["Pick a", "pack"],
    x: PRODUCTS_STICKER_X,
    y: PRODUCTS_STICKER_Y,
  },
  {
    lines: ["Check the", "price"],
    x: lowX(PRICE_LIST) + PAGE_W - STICKER_SHIFT,
    y: LOW_TOP + STICKER_INSET,
  },
  {
    lines: ["Send the", "order"],
    x: lowX(BASKET) + PAGE_W - STICKER_SHIFT,
    y: LOW_TOP + STICKER_INSET,
  },
];

function listHeight(count: number): number {
  return count * TOKEN + (count - 1) * S1;
}

function numbersHeight(count: number, perRow: number): number {
  const rows = Math.ceil(count / perRow);

  return 2 * ZONE_PAD + listHeight(rows);
}

function sectionY(index: number): number {
  const above = SECTIONS.slice(0, index).reduce(
    (total, section) => total + section.height + section.gap,
    0,
  );

  return HOME_Y + BANDS_TOP + above;
}

function bandBaseline(index: number): number {
  return sectionY(index) + BAND_LABEL;
}

function lowX(index: number): number {
  return LOW_LEFT + index * (PAGE_W + LOW_GAP);
}

function lowCentre(index: number): number {
  return lowX(index) + PAGE_W / 2;
}

function rowY(top: number, index: number): number {
  return top + index * (TOKEN + S1);
}

function rowMiddle(top: number, index: number): number {
  return rowY(top, index) + TOKEN / 2;
}

function rowBottom(top: number, count: number): number {
  return rowY(top, count - 1) + TOKEN;
}

function chevron(x: number, y: number): string {
  const back = x - HEAD_LENGTH;

  return `M${back} ${y - HEAD_FLANK} L${x} ${y} L${back} ${y + HEAD_FLANK}`;
}

function stub(fromX: number, y: number, toX: number): string {
  return `M${fromX} ${y} L${toX - ARROW_GAP} ${y}`;
}

function SketchGrid(
  { columns, count, height, top }: {
    columns: number;
    count: number;
    height: number;
    top: number;
  },
) {
  const rows = Math.ceil(count / columns);
  const width = (BAND_W - 2 * S2 - (columns - 1) * S1) / columns;
  const cardH = (height - CARDS_TOP - S2 - (rows - 1) * S1) / rows;

  return (
    <g>
      {Array.from({ length: count }, (_, index) => (
        <Sketch
          h={cardH}
          key={index}
          w={width}
          x={BAND_X + S2 + (index % columns) * (width + S1)}
          y={top + CARDS_TOP + Math.floor(index / columns) * (cardH + S1)}
        />
      ))}
    </g>
  );
}

function HomePage() {
  return (
    <g>
      <Node
        h={HOME_H}
        lines={[]}
        title={HOME.name}
        tone="focal"
        w={HOME_W}
        x={HOME_X}
        y={HOME_Y}
      />
      {SECTIONS.map((section, index) => (
        <g key={section.name}>
          <Zone
            h={section.height}
            w={BAND_W}
            x={BAND_X}
            y={sectionY(index)}
          />
          <Label
            text={section.name}
            x={BAND_X + S2}
            y={bandBaseline(index)}
          />
          {section.cards && (
            <SketchGrid
              columns={section.cards.columns}
              count={section.cards.count}
              height={section.height}
              top={sectionY(index)}
            />
          )}
        </g>
      ))}
    </g>
  );
}

function Menu() {
  return (
    <g>
      <Label
        kind="caption"
        text="The menu on every page"
        x={MENU_X}
        y={HOME_Y + S3}
      />
      {MENU.map((item) => (
        <Label
          key={item.name}
          kind="aside"
          text={item.name}
          x={MENU_X}
          y={item.y}
        />
      ))}
      {MENU_NOTE.map((line, index) => (
        <Label
          key={line}
          kind="note"
          text={line}
          x={MENU_X}
          y={NOTE_Y + index * SHEET_LEADING}
        />
      ))}
    </g>
  );
}

function MenuWires() {
  const homeY = MENU[0].y - 5;

  return (
    <g>
      <Wire d={stub(JUMP_X, homeY, HOME_X)} from="dot" />
      {TRUNK_FROM.map((index) => (
        <Line
          d={`M${MENU_X - MENU_STUB} ${MENU[index].y - 5} L${TRUNK_X} ${
            MENU[index].y - 5
          }`}
          from="dot"
          key={index}
        />
      ))}
      <Line
        d={`M${TRUNK_X} ${FIRST_TRUNK_Y - 5} L${TRUNK_X} ${LOW_BUS} L${
          lowCentre(JOURNAL)
        } ${LOW_BUS}`}
      />
      {LOW_PAGES.map((page, index) => (
        <Wire
          d={`M${lowCentre(index)} ${LOW_BUS} L${lowCentre(index)} ${
            LOW_TOP - ARROW_GAP
          }`}
          key={page.name}
        />
      ))}
      <Line d={`M${TRUNK_X} ${LOW_BUS} L${TRUNK_X} ${MORE_TRUNK_Y}`} />
      <Wire d={stub(TRUNK_X, MORE_TRUNK_Y, LOW_LEFT)} />
    </g>
  );
}

function ChipGroup(
  { caption, focal, names, section }: {
    caption: string;
    focal?: number;
    names: readonly string[];
    section: number;
  },
) {
  const top = sectionY(section);
  const first = rowMiddle(top, 0);
  const last = rowMiddle(top, names.length - 1);

  return (
    <g>
      <Line
        d={`M${BAND_R} ${first} L${BUS_X} ${first} L${BUS_X} ${last}`}
        from="dot"
      />
      {names.map((name, index) => (
        <g key={name}>
          <Wire d={stub(BUS_X, rowMiddle(top, index), CHIP_X)} />
          <Chip
            h={TOKEN}
            plain
            text={name}
            tone={index === focal ? "focal" : undefined}
            w={CHIP_W}
            x={CHIP_X}
            y={rowY(top, index)}
          />
        </g>
      ))}
      <Label
        kind="caption"
        text={caption}
        x={CHIP_X}
        y={rowBottom(top, names.length) + CAPTION_DROP}
      />
    </g>
  );
}

function Products() {
  const top = sectionY(SHOP_CATEGORIES);
  const first = rowMiddle(top, 0);
  const last = rowMiddle(top, CATEGORY_NAMES.length - 1);

  return (
    <g>
      {CATEGORY_NAMES.map((name, index) => (
        <Line
          d={`M${CHIP_R} ${rowMiddle(top, index)} L${PRODUCTS_BUS_X} ${
            rowMiddle(top, index)
          }`}
          from="dot"
          key={name}
        />
      ))}
      <Line d={`M${PRODUCTS_BUS_X} ${first} L${PRODUCTS_BUS_X} ${last}`} />
      <Wire d={stub(PRODUCTS_BUS_X, PRODUCTS_MIDDLE, PRODUCTS_X)} />
      <Zone h={PRODUCTS_H} w={PRODUCTS_W} x={PRODUCTS_X} y={PRODUCTS_TOP} />
      {Array.from({ length: PRODUCT_COUNT }, (_, index) => (
        <Chip
          h={TOKEN}
          key={index}
          text={String(index + 1)}
          tone={index + 1 === FOCAL_PRODUCT ? "focal" : undefined}
          w={NUMBER_W}
          x={PRODUCTS_X + ZONE_PAD +
            (index % NUMBERS_PER_ROW) * (NUMBER_W + S1)}
          y={PRODUCTS_TOP + ZONE_PAD +
            Math.floor(index / NUMBERS_PER_ROW) * (TOKEN + S1)}
        />
      ))}
      <Label
        kind="caption"
        text={`${PRODUCT_COUNT} products, ${PRODUCTS_PER_CATEGORY} in each category`}
        x={PRODUCTS_X}
        y={PRODUCTS_TOP + PRODUCTS_H + CAPTION_DROP}
      />
    </g>
  );
}

function NumberedList(
  { count, left, noun }: { count: number; left: number; noun: string },
) {
  const chipX = left + LIST_INDENT;
  const height = numbersHeight(count, LOW_NUMBERS_PER_ROW);

  return (
    <g>
      <Wire d={stub(left + BUS_INSET, LOW_LISTS + height / 2, chipX)} />
      <Zone h={height} w={LOW_CHIP_W} x={chipX} y={LOW_LISTS} />
      {Array.from({ length: count }, (_, index) => (
        <Chip
          h={TOKEN}
          key={index}
          text={String(index + 1)}
          w={LOW_NUMBER_W}
          x={chipX + ZONE_PAD +
            (index % LOW_NUMBERS_PER_ROW) * (LOW_NUMBER_W + S1)}
          y={LOW_LISTS + ZONE_PAD +
            Math.floor(index / LOW_NUMBERS_PER_ROW) * (TOKEN + S1)}
        />
      ))}
      <Label
        kind="caption"
        text={`${count} ${noun}`}
        x={chipX}
        y={LOW_LISTS + height + S4}
      />
    </g>
  );
}

function JournalColumn() {
  const left = lowX(JOURNAL);
  const busX = left + BUS_INSET;

  return (
    <g>
      <Line
        d={`M${busX} ${LOW_BOTTOM} L${busX} ${LOW_LISTS + ARTICLES_H / 2}`}
        from="dot"
      />
      <NumberedList count={ARTICLE_COUNT} left={left} noun="articles" />
    </g>
  );
}

function MorePages() {
  return (
    <g>
      <Label
        kind="caption"
        text={`${MORE_PAGES.length} more pages, from the header and the footer`}
        x={LOW_LEFT}
        y={MORE_CAPTION}
      />
      <Zone h={MORE_H} w={MORE_ZONE_W} x={LOW_LEFT} y={MORE_Y} />
      {MORE_PAGES.map((name, index) => (
        <Chip
          h={TOKEN}
          key={name}
          plain
          text={name}
          w={MORE_CHIP_W}
          x={LOW_LEFT + ZONE_PAD + (index % MORE_COLUMNS) * (MORE_CHIP_W + S1)}
          y={MORE_Y + ZONE_PAD +
            Math.floor(index / MORE_COLUMNS) * (TOKEN + S1)}
        />
      ))}
    </g>
  );
}

function NotFound() {
  return (
    <g>
      <Label
        kind="caption"
        text="1 more page"
        x={lowX(BASKET)}
        y={MORE_CAPTION}
      />
      <Chip
        h={TOKEN}
        plain
        text={NOT_FOUND}
        w={OTHER_W}
        x={lowX(BASKET)}
        y={MORE_Y}
      />
    </g>
  );
}

function ShopPath() {
  const top = sectionY(SHOP_CATEGORIES);
  const start = rowMiddle(top, FIRST_CATEGORY);
  const categoryTip = CHIP_X - ARROW_GAP;
  const productsTip = PRODUCTS_X - ARROW_GAP;

  return (
    <Measure
      d={[
        `M${HOME_R} ${start} L${categoryTip} ${start}`,
        chevron(categoryTip, start),
        `M${CHIP_R} ${start} L${PRODUCTS_BUS_X} ${start} L${PRODUCTS_BUS_X} ${PRODUCTS_MIDDLE} L${productsTip} ${PRODUCTS_MIDDLE}`,
        chevron(productsTip, PRODUCTS_MIDDLE),
      ].join(" ")}
    />
  );
}

export default function BoxesSiteMap() {
  return (
    <Canvas
      description={DESCRIPTION}
      quiet
      title={`Boxes' ${PAGE_COUNT} pages and how a buyer moves between them`}
      viewBox={`0 0 ${SHEET_W} ${HEIGHT}`}
    >
      <Label
        kind="aside"
        text={`Each box is one of the ${PAGE_COUNT} pages.`}
        x={LEGEND_X}
        y={LEGEND_Y}
      />
      <Label
        kind="aside"
        text="In blue, one path a buyer takes: the home page, a category, a product."
        x={LEGEND_X}
        y={LEGEND_Y + SHEET_LEADING + S1}
      />

      <Menu />
      <HomePage />
      <MenuWires />

      <ChipGroup
        caption={`${COLLECTION_NAMES.length} collections, ${COLLECTION_SIZE} products each`}
        names={COLLECTION_NAMES}
        section={PROMO}
      />
      <ChipGroup
        caption={`${CATEGORY_NAMES.length} categories and ${MADE_TO_ORDER_NAMES.length} made-to-order pages`}
        focal={FIRST_CATEGORY}
        names={[...CATEGORY_NAMES, ...MADE_TO_ORDER_NAMES]}
        section={SHOP_CATEGORIES}
      />
      <ChipGroup
        caption="1 page"
        names={[SUSTAINABILITY]}
        section={SUSTAINABILITY_SECTION}
      />
      <Products />

      {LOW_PAGES.map((page, index) => (
        <Screen key={page.name} page={page} x={lowX(index)} y={LOW_TOP} />
      ))}
      <JournalColumn />
      <MorePages />
      <NotFound />

      <ShopPath />

      {STICKERS.map((sticker) => (
        <Sticker
          key={sticker.lines.join(" ")}
          lines={sticker.lines}
          x={sticker.x}
          y={sticker.y}
        />
      ))}
    </Canvas>
  );
}
