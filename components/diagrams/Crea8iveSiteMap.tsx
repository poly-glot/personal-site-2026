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

interface PageSticker {
  lines: readonly string[];
  x: number;
  y: number;
}

const SHEET_W = 1600;
const SHEET_LEADING = 24;

const HOME: SketchPage = { layout: "hero", name: "Home" };
const LOW_PAGES: readonly SketchPage[] = [
  { layout: "list", name: "About Us" },
  { layout: "hero", name: "Logo design" },
  { layout: "list", name: "Case studies" },
  { layout: "form", name: "Contact us" },
];
const ABOUT = 0;
const SERVICES = 1;
const CASE_STUDIES = 2;
const CONTACT = 3;

const PRICE_NAMES = [
  "Logo design prices",
  "Web design prices",
  "Stationery prices",
  "Brochure prices",
  "Illustration prices",
];
const PORTFOLIO_NAMES = [
  "Logo portfolio",
  "Web design portfolio",
  "Stationery portfolio",
  "Brochure portfolio",
  "Banner portfolio",
  "Illustration portfolio",
];
const ABOUT_NAMES = [
  "Work process",
  "Quick turnaround",
  "Why choose us",
  "Our designers",
  "Testimonials",
  "Guarantee",
  "Terms and conditions",
];
const SERVICE_NAMES = ["Web design", "Stationery design", "Brochure design"];
const CASE_STUDY_COUNT = 23;
const CONTACT_NAMES = ["Request a quote", "Resources", "Sitemap"];

const MENU_NAMES = [
  "Home",
  "About Us",
  "How it works",
  "Portfolio",
  "Order Now",
  "Pricing",
  "Testimonials",
  "Services",
  "Case studies",
  "Contact us",
];

const PAGE_COUNT = 1 + PRICE_NAMES.length + PORTFOLIO_NAMES.length +
  LOW_PAGES.length + ABOUT_NAMES.length + SERVICE_NAMES.length +
  CASE_STUDY_COUNT + CONTACT_NAMES.length;

const PRICES = 1;
const PORTFOLIO = 3;
const FIRST_PRICE = 0;
const FIRST_PORTFOLIO = 0;

const DESCRIPTION =
  `Crea8ive Design's ${PAGE_COUNT} pages, with a dot where each link starts and an arrow where it arrives. The menu on every page has ${MENU_NAMES.length} items: ${
    MENU_NAMES.slice(0, -1).join(", ")
  } and ${
    MENU_NAMES[MENU_NAMES.length - 1]
  }. Services sit in the top bar, Case studies in the footer and Contact us beside My Account. The home page is drawn largest because it is one long page, with seven sections in order: the greeting and slideshow, three logo packages, the start buttons, three services, quality, an offer and a testimonial, and the guarantee. The Pricing dropdown leads to ${PRICE_NAMES.length} price pages: ${
    PRICE_NAMES.join(", ")
  }. The Portfolio dropdown and the services section lead to ${PORTFOLIO_NAMES.length} portfolio pages: ${
    PORTFOLIO_NAMES.join(", ")
  }. The menu also leads to About Us, with ${ABOUT_NAMES.length} more pages: ${
    ABOUT_NAMES.join(", ")
  }; to Logo design, with ${SERVICE_NAMES.length} more service pages: ${
    SERVICE_NAMES.join(", ")
  }; to Case studies, with ${CASE_STUDY_COUNT} case studies; and to Contact us, with ${CONTACT_NAMES.length} more pages: ${
    CONTACT_NAMES.join(", ")
  }. Orange stickers name what a customer came to do: find the price, see the work and talk to the studio. One path is marked in blue, the way a customer would go: from the home page to the logo portfolio, and from there to the logo design prices.`;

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

const SECTIONS: readonly HomeSection[] = [
  { gap: S1, height: SECTION_H, name: "Greeting and slideshow" },
  {
    cards: { columns: 3, count: 3 },
    gap: S4,
    height: listHeight(PRICE_NAMES.length),
    name: "Logo packages",
  },
  { gap: S1, height: SECTION_H, name: "Start buttons" },
  {
    cards: { columns: 3, count: 3 },
    gap: S4,
    height: listHeight(PORTFOLIO_NAMES.length),
    name: "Services",
  },
  { gap: S1, height: SECTION_H, name: "Quality" },
  { gap: S1, height: SECTION_H, name: "Offer and testimonial" },
  { gap: 0, height: SECTION_H, name: "Guarantee" },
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
const PATH_X = CHIP_R + 2 * S5;
const STICKER_X = CHIP_R + S4;
const CAPTION_DROP = S3;

const MENU_X = 72;
const TRUNK_X = 28;
const JUMP_X = 226;
const MENU_STUB = S2;
const MENU_NOTE = [
  "Services are in the top bar,",
  "Case studies in the footer",
  "and Contact us beside",
  "My Account. Portfolio and",
  "Pricing open the two lists",
  "drawn beside the home page.",
];

const LOW_LEFT = 80;
const LOW_GAP = 120;
const BUS_INSET = S2;
const LIST_INDENT = S4;
const LOW_CHIP_W = PAGE_W - S4;
const NUMBERS_PER_ROW = 3;
const NUMBER_W = (LOW_CHIP_W - 2 * ZONE_PAD - (NUMBERS_PER_ROW - 1) * S1) /
  NUMBERS_PER_ROW;

const LOW_BUS = HOME_BOTTOM + S3;
const LOW_TOP = LOW_BUS + S5;
const LOW_BOTTOM = LOW_TOP + PAGE_H;
const LOW_LISTS = LOW_BOTTOM + S3;
const CASES_H = numberedHeight(CASE_STUDY_COUNT);
const CAPTIONS_BOTTOM = Math.max(
  rowBottom(LOW_LISTS, ABOUT_NAMES.length),
  LOW_LISTS + CASES_H,
) + S4;
const HEIGHT = CAPTIONS_BOTTOM + S3;

const STICKER_INSET = S2;
const STICKER_SHIFT = S4;

const LEGEND_X = CHIP_X;
const LEGEND_Y = HOME_Y + S4 + S2;

const HEAD_LENGTH = 10;
const HEAD_FLANK = 7;

const MENU_FIRST_Y = HOME_Y + S4 + S2;
const TRUNK_FROM = [1, 2, 4, 6, 7, 8, 9];
const FIRST_TRUNK_Y = menuY(TRUNK_FROM[0]);
const NOTE_Y = menuY(MENU_NAMES.length - 1) + S4;

const STICKERS: readonly PageSticker[] = [
  { lines: ["Find the", "price"], x: STICKER_X, y: groupMiddle(PRICES) },
  { lines: ["See the", "work"], x: STICKER_X, y: groupMiddle(PORTFOLIO) },
  {
    lines: ["Talk to", "the studio"],
    x: lowX(CONTACT) + PAGE_W - STICKER_SHIFT,
    y: LOW_TOP + STICKER_INSET,
  },
];

function listHeight(count: number): number {
  return count * TOKEN + (count - 1) * S1;
}

function numberedHeight(count: number): number {
  const rows = Math.ceil(count / NUMBERS_PER_ROW);

  return 2 * ZONE_PAD + listHeight(rows);
}

function menuY(index: number): number {
  return MENU_FIRST_Y + index * S4;
}

function sectionY(index: number): number {
  const above = SECTIONS.slice(0, index).reduce(
    (total, section) => total + section.height + section.gap,
    0,
  );

  return HOME_Y + BANDS_TOP + above;
}

function groupMiddle(index: number): number {
  return sectionY(index) + SECTIONS[index].height / 2;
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

function chevron(x: number, y: number, direction: 1 | -1): string {
  const back = x - direction * HEAD_LENGTH;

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
            y={sectionY(index) + BAND_LABEL}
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
      {MENU_NAMES.map((name, index) => (
        <Label
          key={name}
          kind="aside"
          text={name}
          x={MENU_X}
          y={menuY(index)}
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
  const homeY = menuY(0) - 5;

  return (
    <g>
      <Wire d={stub(JUMP_X, homeY, HOME_X)} from="dot" />
      {TRUNK_FROM.map((index) => (
        <Line
          d={`M${MENU_X - MENU_STUB} ${menuY(index) - 5} L${TRUNK_X} ${
            menuY(index) - 5
          }`}
          from="dot"
          key={index}
        />
      ))}
      <Line
        d={`M${TRUNK_X} ${FIRST_TRUNK_Y - 5} L${TRUNK_X} ${LOW_BUS} L${
          lowCentre(CONTACT)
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
    </g>
  );
}

function ChipGroup(
  { caption, names, section, tone }: {
    caption: string;
    names: readonly string[];
    section: number;
    tone?: number;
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
            tone={index === tone ? "focal" : undefined}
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

function NamedColumn(
  { caption, index, names }: {
    caption: string;
    index: number;
    names: readonly string[];
  },
) {
  const left = lowX(index);
  const busX = left + BUS_INSET;
  const chipX = left + LIST_INDENT;

  return (
    <g>
      <Line
        d={`M${busX} ${LOW_BOTTOM} L${busX} ${
          rowMiddle(LOW_LISTS, names.length - 1)
        }`}
        from="dot"
      />
      {names.map((name, row) => (
        <g key={name}>
          <Wire d={stub(busX, rowMiddle(LOW_LISTS, row), chipX)} />
          <Chip
            h={TOKEN}
            plain
            text={name}
            w={LOW_CHIP_W}
            x={chipX}
            y={rowY(LOW_LISTS, row)}
          />
        </g>
      ))}
      <Label
        kind="caption"
        text={caption}
        x={chipX}
        y={rowBottom(LOW_LISTS, names.length) + CAPTION_DROP}
      />
    </g>
  );
}

function NumberedColumn(
  { count, index, noun }: { count: number; index: number; noun: string },
) {
  const left = lowX(index);
  const busX = left + BUS_INSET;
  const chipX = left + LIST_INDENT;
  const height = numberedHeight(count);

  return (
    <g>
      <Line
        d={`M${busX} ${LOW_BOTTOM} L${busX} ${LOW_LISTS + height / 2}`}
        from="dot"
      />
      <Wire d={stub(busX, LOW_LISTS + height / 2, chipX)} />
      <Zone h={height} w={LOW_CHIP_W} x={chipX} y={LOW_LISTS} />
      {Array.from({ length: count }, (_, position) => (
        <Chip
          h={TOKEN}
          key={position}
          text={String(position + 1)}
          w={NUMBER_W}
          x={chipX + ZONE_PAD +
            (position % NUMBERS_PER_ROW) * (NUMBER_W + S1)}
          y={LOW_LISTS + ZONE_PAD +
            Math.floor(position / NUMBERS_PER_ROW) * (TOKEN + S1)}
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

function CustomerPath() {
  const start = rowMiddle(sectionY(PORTFOLIO), FIRST_PORTFOLIO);
  const end = rowMiddle(sectionY(PRICES), FIRST_PRICE);
  const portfolioTip = CHIP_X - ARROW_GAP;
  const priceTip = CHIP_R + ARROW_GAP;

  return (
    <Measure
      d={[
        `M${HOME_R} ${start} L${portfolioTip} ${start}`,
        chevron(portfolioTip, start, 1),
        `M${CHIP_R} ${start} L${PATH_X} ${start} L${PATH_X} ${end} L${priceTip} ${end}`,
        chevron(priceTip, end, -1),
      ].join(" ")}
    />
  );
}

export default function Crea8iveSiteMap() {
  return (
    <Canvas
      description={DESCRIPTION}
      quiet
      title={`Crea8ive Design's ${PAGE_COUNT} pages and how a visitor moves between them`}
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
        text="In blue, one path a customer takes: the home page, the logo portfolio, the logo prices."
        x={LEGEND_X}
        y={LEGEND_Y + SHEET_LEADING + S1}
      />

      <Menu />
      <HomePage />
      <MenuWires />

      <ChipGroup
        caption={`${PRICE_NAMES.length} price pages`}
        names={PRICE_NAMES}
        section={PRICES}
        tone={FIRST_PRICE}
      />
      <ChipGroup
        caption={`${PORTFOLIO_NAMES.length} portfolio pages`}
        names={PORTFOLIO_NAMES}
        section={PORTFOLIO}
        tone={FIRST_PORTFOLIO}
      />

      {LOW_PAGES.map((page, index) => (
        <Screen key={page.name} page={page} x={lowX(index)} y={LOW_TOP} />
      ))}
      <NamedColumn
        caption={`${ABOUT_NAMES.length} more pages`}
        index={ABOUT}
        names={ABOUT_NAMES}
      />
      <NamedColumn
        caption={`${SERVICE_NAMES.length} more services`}
        index={SERVICES}
        names={SERVICE_NAMES}
      />
      <NumberedColumn
        count={CASE_STUDY_COUNT}
        index={CASE_STUDIES}
        noun="case studies"
      />
      <NamedColumn
        caption={`${CONTACT_NAMES.length} more pages`}
        index={CONTACT}
        names={CONTACT_NAMES}
      />

      <CustomerPath />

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
