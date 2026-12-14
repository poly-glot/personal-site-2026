import {
  Canvas,
  Chip,
  Label,
  Measure,
  Node,
  S1,
  S2,
  S3,
  S4,
  Sticker,
  Wire,
  Zone,
} from "./parts.tsx";
import { ARROW_GAP, TOKEN } from "./SiteMapParts.tsx";

interface HomeSection {
  gap: number;
  link?: string;
  name: string;
}

interface PageSticker {
  lines: readonly string[];
  page: string;
}

const SHEET_W = 1600;
const SHEET_LEADING = 24;

const CONTACT = "Contact us";
const SERVICES = "Services";
const ABOUT = "About";

const HOME_NOTE = "A quote form and what's on offer";
const PAGE_COUNT = 4;

const HOME_X = 100;
const HOME_Y = 63;
const HOME_W = 400;
const BAND_INSET = 22;
const BAND_X = HOME_X + BAND_INSET;
const BAND_W = HOME_W - 2 * BAND_INSET;
const BAND_R = BAND_X + BAND_W;
const BANDS_TOP = 90;
const BAND_LABEL = 27;
const SECTION_H = S4 + S1;

const SECTIONS: readonly HomeSection[] = [
  { gap: S2, link: CONTACT, name: "Call now to book your minibus" },
  { gap: S2, name: "Enquiry" },
  { gap: S2, name: "A photo and an introduction" },
  { gap: S2, link: SERVICES, name: "Our services" },
  { gap: S2, name: "Customer reviews" },
  { gap: 0, name: "Clients we worked with" },
];

const STICKERS: readonly PageSticker[] = [
  { lines: ["Ask for", "a quote"], page: CONTACT },
  { lines: ["See what's", "on offer"], page: SERVICES },
  { lines: ["Check the", "fleet"], page: ABOUT },
];

const MENU_IN_ORDER = ["Home", "About", "Services", "Contact"];

const CHIP_X = 680;
const CHIP_W = 300;
const CHIP_R = CHIP_X + CHIP_W;
const CHIP_MIDDLE_X = CHIP_X + CHIP_W / 2;

const MENU_X = 1330;
const MENU_STUB = S2;
const MENU_CAPTION_Y = S3;
const HOME_ROUTE_Y = 42;

const STICKER_X = CHIP_R - 46;
const STICKER_RISE = 4;

const HEAD_LENGTH = 10;
const HEAD_FLANK = 7;

const SECTION_TOPS = SECTIONS.map((_, index) =>
  SECTIONS.slice(0, index).reduce(
    (top, section) => top + SECTION_H + section.gap,
    HOME_Y + BANDS_TOP,
  )
);
const LAST = SECTIONS.length - 1;
const HOME_BOTTOM = SECTION_TOPS[LAST] + SECTION_H + BAND_INSET;
const HOME_H = HOME_BOTTOM - HOME_Y;

const BOTTOM_TOP = HOME_BOTTOM + S4;
const LEGEND_STEP = SHEET_LEADING + S1;
const HEIGHT = BOTTOM_TOP + 2 * LEGEND_STEP + S3 + S3;

const PAGE_Y: Record<string, number> = {
  [ABOUT]: BOTTOM_TOP,
  ...Object.fromEntries(
    SECTIONS.flatMap((section, index) =>
      section.link ? [[section.link, SECTION_TOPS[index]]] : []
    ),
  ),
};
const MENU_PAGES = [CONTACT, SERVICES, ABOUT];
const MENU_NAMES: Record<string, string> = {
  [ABOUT]: "About",
  [CONTACT]: "Contact",
  [SERVICES]: "Services",
};

const DESCRIPTION =
  `BHX Travel's ${PAGE_COUNT} pages, with a dot where each link starts and an arrow where it arrives. The menu on every page has ${MENU_IN_ORDER.length} links: ${
    MENU_IN_ORDER.join(", ")
  }. The home page is drawn largest because it is one long page, with ${SECTIONS.length} sections in order: ${
    SECTIONS.map((section) => section.name).join(", ")
  }. The first section links to Contact us, and the Our services section links to Services, one link for each of its eight cards. The other four sections hold no links. About sits apart because nothing on the home page links to it. Orange stickers name what a visitor came to do: ask for a quote on Contact us, see what is on offer on Services, and check the fleet on About. One path is marked in blue: from the Our services section of the home page to Services, and from there to Contact us.`;

function pageMiddle(name: string): number {
  return PAGE_Y[name] + TOKEN / 2;
}

function textMiddle(y: number): number {
  return y + 5;
}

function menuStub(y: number): string {
  return `M${MENU_X - MENU_STUB} ${y} L${CHIP_R + ARROW_GAP} ${y}`;
}

function chevronRight(x: number, y: number): string {
  const back = x - HEAD_LENGTH;

  return `M${back} ${y - HEAD_FLANK} L${x} ${y} L${back} ${y + HEAD_FLANK}`;
}

function chevronUp(x: number, y: number): string {
  const back = y + HEAD_LENGTH;

  return `M${x - HEAD_FLANK} ${back} L${x} ${y} L${x + HEAD_FLANK} ${back}`;
}

function HomePage() {
  return (
    <g>
      <Node
        h={HOME_H}
        lines={[]}
        title="Home"
        tone="focal"
        w={HOME_W}
        x={HOME_X}
        y={HOME_Y}
      />
      <Label
        kind="note"
        text={HOME_NOTE}
        x={HOME_X + BAND_INSET}
        y={HOME_Y + 72}
      />
      {SECTIONS.map((section, index) => (
        <g key={section.name}>
          <Zone h={SECTION_H} w={BAND_W} x={BAND_X} y={SECTION_TOPS[index]} />
          <Label
            text={section.name}
            x={BAND_X + S2}
            y={SECTION_TOPS[index] + BAND_LABEL}
          />
        </g>
      ))}
    </g>
  );
}

function SectionWires() {
  return (
    <g>
      {SECTIONS.filter((section) => section.link).map((section) => (
        <Wire
          d={`M${BAND_R} ${pageMiddle(section.link!)} L${CHIP_X - ARROW_GAP} ${
            pageMiddle(section.link!)
          }`}
          from="dot"
          key={section.name}
        />
      ))}
    </g>
  );
}

function Pages() {
  return (
    <g>
      {MENU_PAGES.map((name) => (
        <Chip
          h={TOKEN}
          key={name}
          plain
          text={name}
          tone={name === ABOUT ? undefined : "focal"}
          w={CHIP_W}
          x={CHIP_X}
          y={PAGE_Y[name]}
        />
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
        y={MENU_CAPTION_Y}
      />
      <Label
        kind="aside"
        text="Home"
        x={MENU_X}
        y={textMiddle(HOME_ROUTE_Y)}
      />
      <Wire
        d={`M${MENU_X - MENU_STUB} ${HOME_ROUTE_Y} L${
          HOME_X + HOME_W / 2
        } ${HOME_ROUTE_Y} L${HOME_X + HOME_W / 2} ${HOME_Y - ARROW_GAP}`}
        from="dot"
      />
      {MENU_PAGES.map((name) => (
        <g key={name}>
          <Label
            kind="aside"
            text={MENU_NAMES[name]}
            x={MENU_X}
            y={textMiddle(pageMiddle(name))}
          />
          <Wire d={menuStub(pageMiddle(name))} from="dot" />
        </g>
      ))}
    </g>
  );
}

function Legend() {
  return (
    <g>
      <Label
        kind="aside"
        text={`Each box is one of the ${PAGE_COUNT} pages.`}
        x={HOME_X}
        y={BOTTOM_TOP + S3}
      />
      <Label
        kind="aside"
        text="In blue, one path a visitor takes: Our services,"
        x={HOME_X}
        y={BOTTOM_TOP + S3 + LEGEND_STEP}
      />
      <Label
        kind="aside"
        text="then Services, then Contact us."
        x={HOME_X}
        y={BOTTOM_TOP + S3 + 2 * LEGEND_STEP}
      />
    </g>
  );
}

function VisitorPath() {
  const services = pageMiddle(SERVICES);
  const servicesTip = CHIP_X - ARROW_GAP;
  const upFrom = PAGE_Y[SERVICES];
  const upTip = PAGE_Y[CONTACT] + TOKEN + ARROW_GAP;

  return (
    <Measure
      d={[
        `M${BAND_R} ${services} L${servicesTip} ${services}`,
        chevronRight(servicesTip, services),
        `M${CHIP_MIDDLE_X} ${upFrom} L${CHIP_MIDDLE_X} ${upTip}`,
        chevronUp(CHIP_MIDDLE_X, upTip),
      ].join(" ")}
    />
  );
}

export default function BhxSiteMap() {
  return (
    <Canvas
      description={DESCRIPTION}
      quiet
      title={`BHX Travel's ${PAGE_COUNT} pages and how a visitor moves between them`}
      viewBox={`0 0 ${SHEET_W} ${HEIGHT}`}
    >
      <HomePage />
      <SectionWires />
      <Pages />
      <Menu />
      <Legend />
      <VisitorPath />

      {STICKERS.map((sticker) => (
        <Sticker
          key={sticker.page}
          lines={sticker.lines}
          x={STICKER_X}
          y={PAGE_Y[sticker.page] - STICKER_RISE}
        />
      ))}
    </Canvas>
  );
}
