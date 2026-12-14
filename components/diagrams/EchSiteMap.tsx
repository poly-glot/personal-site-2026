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
  { layout: "grid", name: "Philosophy" },
  { layout: "list", name: "Services" },
];
const PHILOSOPHY = 0;
const SERVICES_PAGE = 1;

const SERVICE_NAMES = [
  "Respite Care",
  "Principles Of Care",
  "Activities",
  "Learning Disabilities",
];
const HOME_PAGE_NAMES = ["Homes", "Future Plans"];
const ABOUT = ["About"];
const ETHOS = ["Our Ethos"];
const COOKIES = ["Cookie Policy"];
const OTHER_PAGES = ["Page not found"];

const MENU_NAMES = [
  "Home",
  "About",
  "Our Ethos",
  "Philosophy",
  "Services",
  "Homes",
  "Future Plans",
];

const PAGE_COUNT = 1 + ABOUT.length + ETHOS.length + LOW_PAGES.length +
  SERVICE_NAMES.length + HOME_PAGE_NAMES.length + COOKIES.length +
  OTHER_PAGES.length;

const HERO = 0;
const SERVICES = 1;
const OUR_ETHOS = 2;
const OUR_HOMES = 3;
const FOOTER = 5;
const FIRST_HOME_PAGE = 0;

const DESCRIPTION =
  `Elite Care Homes' ${PAGE_COUNT} pages, with a dot where each link starts and an arrow where it arrives. The header menu on every page has ${MENU_NAMES.length} items, and each one is a page: ${
    MENU_NAMES.slice(0, -1).join(", ")
  } and ${
    MENU_NAMES[MENU_NAMES.length - 1]
  }. The home page is drawn largest because it is one long page, with six sections in order: the introduction, Services, Our Ethos, Our Homes, Our Philosophy and the footer. The introduction links to ${
    ABOUT.join("")
  }. Services links to ${SERVICE_NAMES.length} service pages: ${
    SERVICE_NAMES.join(", ")
  }. Our Ethos links to the ${ETHOS.join("")} page. Our Homes links to ${
    HOME_PAGE_NAMES.join(" and ")
  }. Our Philosophy is a section with no link of its own, so the Philosophy page and the Services page are reached from the menu. The Services page links to the same ${SERVICE_NAMES.length} service pages. The footer links to the ${
    COOKIES.join("")
  } page, and Page not found sits apart, as ${OTHER_PAGES.length} more page. Orange stickers name what a family came to do: find the care and see the home. One path is marked in blue, the way a family would go: from the home page to the Homes page.`;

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

const SECTIONS: readonly HomeSection[] = [
  { gap: S1, height: SECTION_H, name: "Introduction" },
  {
    cards: { columns: 2, count: SERVICE_NAMES.length },
    gap: S4,
    height: listHeight(SERVICE_NAMES.length),
    name: "Services",
  },
  { gap: S1, height: SECTION_H, name: "Our Ethos" },
  {
    cards: { columns: 2, count: HOME_PAGE_NAMES.length },
    gap: S1,
    height: listHeight(HOME_PAGE_NAMES.length),
    name: "Our Homes",
  },
  {
    cards: { columns: 3, count: 3 },
    gap: S1,
    height: listHeight(HOME_PAGE_NAMES.length),
    name: "Our Philosophy",
  },
  { gap: 0, height: SECTION_H, name: "Footer" },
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
const STICKER_X = CHIP_R + S4;
const CAPTION_DROP = S3;

const MENU_X = 72;
const TRUNK_X = 28;
const JUMP_X = 226;
const MENU_STUB = S2;
const MENU_NOTE = [
  "Every item is a page of its own.",
  "The home page links to About,",
  "Our Ethos, Homes and Future",
  "Plans as well, so only",
  "Philosophy and Services",
  "need a line from here.",
];
const TRUNK_FROM = ["Philosophy", "Services"].map((name) =>
  MENU_NAMES.indexOf(name)
);

const LOW_LEFT = 80;
const LOW_GAP = 120;
const OTHER_W = PAGE_W;
const LOW_BUS = HOME_BOTTOM + S3;
const LOW_TOP = LOW_BUS + S5;
const LOW_BOTTOM = LOW_TOP + PAGE_H;
const SERVICES_NOTE = [
  `The same ${SERVICE_NAMES.length} service pages`,
  "are linked from here.",
];
const NOTE_DROP = S4;
const OTHER_CAPTION = LOW_BOTTOM + S4;
const OTHER_Y = OTHER_CAPTION + S2;
const HEIGHT = OTHER_Y + TOKEN + S3;

const LEGEND_X = CHIP_X;
const LEGEND_Y = HOME_Y + S3;

const HEAD_LENGTH = 10;
const HEAD_FLANK = 7;

const MENU: readonly MenuItem[] = MENU_NAMES.map((name, index) => ({
  name,
  y: HOME_Y + S4 + S2 + index * S4,
}));
const FIRST_TRUNK_Y = MENU[TRUNK_FROM[0]].y;
const NOTE_Y = MENU[MENU.length - 1].y + S4;

const STICKERS: readonly PageSticker[] = [
  { lines: ["Find the", "care"], x: STICKER_X, y: groupMiddle(SERVICES) },
  { lines: ["See the", "home"], x: STICKER_X, y: groupMiddle(OUR_HOMES) },
];

function listHeight(count: number): number {
  return count * TOKEN + (count - 1) * S1;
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
  const lastDrop = lowCentre(SERVICES_PAGE);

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
        d={`M${TRUNK_X} ${
          FIRST_TRUNK_Y - 5
        } L${TRUNK_X} ${LOW_BUS} L${lastDrop} ${LOW_BUS}`}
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
    caption?: string;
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
      {caption && (
        <Label
          kind="caption"
          text={caption}
          x={CHIP_X}
          y={rowBottom(top, names.length) + CAPTION_DROP}
        />
      )}
    </g>
  );
}

function ServicesNote() {
  const left = lowX(SERVICES_PAGE);

  return (
    <g>
      {SERVICES_NOTE.map((line, index) => (
        <Label
          key={line}
          kind="note"
          text={line}
          x={left}
          y={LOW_BOTTOM + NOTE_DROP + index * SHEET_LEADING}
        />
      ))}
    </g>
  );
}

function OtherPages() {
  return (
    <g>
      <Label
        kind="caption"
        text={`${OTHER_PAGES.length} more page`}
        x={lowX(PHILOSOPHY)}
        y={OTHER_CAPTION}
      />
      {OTHER_PAGES.map((name) => (
        <Chip
          h={TOKEN}
          key={name}
          plain
          text={name}
          w={OTHER_W}
          x={lowX(PHILOSOPHY)}
          y={OTHER_Y}
        />
      ))}
    </g>
  );
}

function FamilyPath() {
  const top = sectionY(OUR_HOMES);
  const start = rowMiddle(top, FIRST_HOME_PAGE);
  const tip = CHIP_X - ARROW_GAP;

  return (
    <Measure
      d={[`M${HOME_R} ${start} L${tip} ${start}`, chevron(tip, start, 1)].join(
        " ",
      )}
    />
  );
}

export default function EchSiteMap() {
  return (
    <Canvas
      description={DESCRIPTION}
      quiet
      title={`Elite Care Homes' ${PAGE_COUNT} pages and how a visitor moves between them`}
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
        text="In blue, one path a family takes: the home page, then Homes."
        x={LEGEND_X}
        y={LEGEND_Y + SHEET_LEADING + S1}
      />

      <Menu />
      <HomePage />
      <MenuWires />

      <ChipGroup names={ABOUT} section={HERO} />
      <ChipGroup
        caption={`${SERVICE_NAMES.length} service pages`}
        names={SERVICE_NAMES}
        section={SERVICES}
      />
      <ChipGroup names={ETHOS} section={OUR_ETHOS} />
      <ChipGroup
        names={HOME_PAGE_NAMES}
        section={OUR_HOMES}
        tone={FIRST_HOME_PAGE}
      />
      <ChipGroup names={COOKIES} section={FOOTER} />

      {LOW_PAGES.map((page, index) => (
        <Screen key={page.name} page={page} x={lowX(index)} y={LOW_TOP} />
      ))}
      <ServicesNote />
      <OtherPages />

      <FamilyPath />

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
