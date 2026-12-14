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
  S5,
  Sticker,
  Wire,
  Zone,
} from "./parts.tsx";
import { ARROW_GAP } from "./SiteMapParts.tsx";

interface HomePage {
  address: string;
  sections: readonly string[];
  title: string;
  x: number;
}

const SHEET_W = 1600;
const SHEET_LEADING = 24;

const OUTRUN_SECTIONS = [
  "Hero",
  "Run with them",
  "Strength in numbers",
  "The run 2027",
  "Where your miles go",
  "Which works best for you?",
  "Three ways in",
  "On the day",
  "In your kit bag",
  "Know your cheetah",
  "Spread the word",
  "Footer",
] as const;
const PACE_SECTIONS = [
  "Hero",
  "Lace up",
  "Why we run",
  "The monthly 5K",
  "Where the money goes",
  "Find your fit",
  "Three fits",
  "On the morning",
  "Spread the word",
  "Footer",
] as const;

const CITIES = "Cities and dates";
const ACCESSIBILITY = "Accessibility statement";
const OUTRUN_PAGES = ["Home", CITIES, ACCESSIBILITY];
const PACE_PAGES = ["Home", ACCESSIBILITY];
const GERMAN_PAGES = OUTRUN_PAGES;

const OUTRUN_RUN = OUTRUN_SECTIONS.indexOf("The run 2027");
const OUTRUN_QUIZ = OUTRUN_SECTIONS.indexOf("Which works best for you?");
const OUTRUN_WAYS = OUTRUN_SECTIONS.indexOf("Three ways in");
const OUTRUN_DAY = OUTRUN_SECTIONS.indexOf("On the day");
const OUTRUN_FOOTER = OUTRUN_SECTIONS.indexOf("Footer");
const PACE_RUN = PACE_SECTIONS.indexOf("The monthly 5K");
const PACE_QUIZ = PACE_SECTIONS.indexOf("Find your fit");
const PACE_FOOTER = PACE_SECTIONS.indexOf("Footer");

const PAGE_COUNT = OUTRUN_PAGES.length + GERMAN_PAGES.length +
  PACE_PAGES.length;

const DESCRIPTION =
  `The Outrun Extinction site's ${PAGE_COUNT} pages, with a dot where each link starts and an arrow where it arrives. Outrun Extinction at /outrun/en has ${OUTRUN_PAGES.length} pages: a long home page and two pages it links to, ${CITIES} and the ${ACCESSIBILITY}. The home page is one long page with ${
    OUTRUN_SECTIONS.length - 1
  } sections and a footer, in order: ${
    OUTRUN_SECTIONS.slice(0, -1).join(", ")
  } and the footer. The run 2027 section opens ${CITIES}, and the footer links to the ${ACCESSIBILITY}. Every page has a German twin at /outrun/de, reached from the DE and EN switch in the header: ${
    GERMAN_PAGES.join(", ")
  }. Paws and Pace at /pace/en is the second campaign, with ${PACE_PAGES.length} pages: a home page with ${
    PACE_SECTIONS.length - 1
  } sections and a footer, and an ${ACCESSIBILITY}. It has one language and no ${CITIES} page, so it has no Register button. Orange stickers name what a visitor does: answer five questions on Outrun Extinction and three on Paws and Pace. One path is marked in blue, the way a visitor goes: the five questions, the three ways in, then the On the day cards for that way in.`;

const HOME_Y = S5;
const HOME_W = 300;
const BAND_INSET = 22;
const BAND_W = HOME_W - 2 * BAND_INSET;
const BANDS_TOP = 66;
const BAND_H = 30;
const BAND_GAP = S1;
const BAND_LABEL = 20;
const BAND_STEP = BAND_H + BAND_GAP;
const LONGEST = Math.max(OUTRUN_SECTIONS.length, PACE_SECTIONS.length);
const HOME_BOTTOM = HOME_Y + BANDS_TOP + LONGEST * BAND_STEP - BAND_GAP +
  BAND_INSET;
const HOME_H = HOME_BOTTOM - HOME_Y;

const OUTRUN_X = 32;
const OUTRUN_R = OUTRUN_X + HOME_W;
const OUTRUN_BAND_R = OUTRUN_R - BAND_INSET;
const PATH_X = OUTRUN_R + S2;

const CHIP_W = 200;
const OUTRUN_CHIP_X = OUTRUN_R + S5 + S4;
const OUTRUN_CHIP_R = OUTRUN_CHIP_X + CHIP_W;

const GERMAN_GAP = 80;
const GERMAN_CHIP_X = OUTRUN_CHIP_R + GERMAN_GAP;
const GERMAN_PAD = S3;
const GERMAN_X = GERMAN_CHIP_X - GERMAN_PAD;
const GERMAN_W = CHIP_W + 2 * GERMAN_PAD;
const GERMAN_R = GERMAN_X + GERMAN_W;

const PACE_X = GERMAN_R + S4 + S3;
const PACE_R = PACE_X + HOME_W;
const PACE_BAND_R = PACE_R - BAND_INSET;
const PACE_CHIP_X = PACE_R + S5 + S4;

const OUTRUN_STICKER_X = OUTRUN_CHIP_X + S3;
const PACE_STICKER_X = PACE_CHIP_X + S3;

const LEGEND_X = OUTRUN_X;
const LEGEND_Y = HOME_BOTTOM + S4;
const HEIGHT = LEGEND_Y + 2 * SHEET_LEADING + S4;

const HEAD_LENGTH = 10;
const HEAD_FLANK = 7;

const OUTRUN_HOME: HomePage = {
  address: "/outrun/en",
  sections: OUTRUN_SECTIONS,
  title: "Outrun Extinction",
  x: OUTRUN_X,
};
const PACE_HOME: HomePage = {
  address: "/pace/en",
  sections: PACE_SECTIONS,
  title: "Paws & Pace",
  x: PACE_X,
};

function bandY(index: number): number {
  return HOME_Y + BANDS_TOP + index * BAND_STEP;
}

function bandMiddle(index: number): number {
  return bandY(index) + BAND_H / 2;
}

function chevron(x: number, y: number): string {
  const back = x + HEAD_LENGTH;

  return `M${back} ${y - HEAD_FLANK} L${x} ${y} L${back} ${y + HEAD_FLANK}`;
}

function stub(fromX: number, y: number, toX: number): string {
  return `M${fromX} ${y} L${toX - ARROW_GAP} ${y}`;
}

function Home({ page, tone }: { page: HomePage; tone?: "focal" }) {
  const bandX = page.x + BAND_INSET;

  return (
    <g>
      <Label
        kind="aside"
        text={page.address}
        x={page.x}
        y={HOME_Y - S2}
      />
      <Node
        h={HOME_H}
        lines={[]}
        title={page.title}
        tone={tone}
        w={HOME_W}
        x={page.x}
        y={HOME_Y}
      />
      {page.sections.map((name, index) => (
        <g key={name}>
          <Zone h={BAND_H} w={BAND_W} x={bandX} y={bandY(index)} />
          <Label
            text={name}
            x={bandX + S2}
            y={bandY(index) + BAND_LABEL}
          />
        </g>
      ))}
    </g>
  );
}

function Pages(
  { fromX, labels, middles, toX, x }: {
    fromX: number;
    labels: readonly string[];
    middles: readonly number[];
    toX: number;
    x: number;
  },
) {
  return (
    <g>
      {labels.map((label, index) => (
        <g key={label}>
          <Chip
            h={S4}
            plain
            text={label}
            w={CHIP_W}
            x={x}
            y={middles[index] - S4 / 2}
          />
          <Wire d={stub(fromX, middles[index], toX)} from="dot" />
        </g>
      ))}
    </g>
  );
}

function OutrunPages() {
  const middles = [
    bandMiddle(OUTRUN_RUN),
    bandMiddle(OUTRUN_FOOTER),
  ];
  const chips = [CITIES, ACCESSIBILITY];

  return (
    <g>
      <Pages
        fromX={OUTRUN_BAND_R}
        labels={chips}
        middles={middles}
        toX={OUTRUN_CHIP_X}
        x={OUTRUN_CHIP_X}
      />
      <Label
        anchor="middle"
        text="Register"
        x={(OUTRUN_R + OUTRUN_CHIP_X) / 2}
        y={middles[0] - S1}
      />
      <Label
        anchor="middle"
        text="footer link"
        x={(OUTRUN_R + OUTRUN_CHIP_X) / 2}
        y={middles[1] - S1}
      />
    </g>
  );
}

function German() {
  const middles = [
    bandMiddle(0),
    bandMiddle(OUTRUN_RUN),
    bandMiddle(OUTRUN_FOOTER),
  ];
  const switchX = (OUTRUN_CHIP_R + GERMAN_CHIP_X) / 2;

  return (
    <g>
      <Zone
        h={HOME_H}
        label="In German, /outrun/de"
        w={GERMAN_W}
        x={GERMAN_X}
        y={HOME_Y}
      />
      {GERMAN_PAGES.map((page, index) => (
        <Chip
          h={S4}
          key={page}
          plain
          text={page}
          w={CHIP_W}
          x={GERMAN_CHIP_X}
          y={middles[index] - S4 / 2}
        />
      ))}
      <Wire
        d={stub(OUTRUN_BAND_R, middles[0], GERMAN_CHIP_X)}
        from="dot"
      />
      <Label
        anchor="middle"
        text="DE | EN switch in the header"
        x={(OUTRUN_BAND_R + GERMAN_CHIP_X) / 2}
        y={middles[0] - S1}
      />
      {middles.slice(1).map((y) => (
        <g key={y}>
          <Wire d={stub(OUTRUN_CHIP_R, y, GERMAN_CHIP_X)} from="dot" />
          <Label anchor="middle" text="DE | EN" x={switchX} y={y - S1} />
        </g>
      ))}
    </g>
  );
}

function PacePages() {
  const footer = bandMiddle(PACE_FOOTER);
  const run = bandMiddle(PACE_RUN);
  const noCities = ["No cities page,", "so no Register button."];

  return (
    <g>
      <Chip
        h={S4}
        plain
        text={ACCESSIBILITY}
        w={CHIP_W}
        x={PACE_CHIP_X}
        y={footer - S4 / 2}
      />
      <Wire d={stub(PACE_BAND_R, footer, PACE_CHIP_X)} from="dot" />
      <Label
        anchor="middle"
        text="footer link"
        x={(PACE_R + PACE_CHIP_X) / 2}
        y={footer - S1}
      />
      {noCities.map((line, index) => (
        <Label
          key={line}
          kind="note"
          text={line}
          x={PACE_CHIP_X}
          y={run - S1 + index * SHEET_LEADING}
        />
      ))}
    </g>
  );
}

function VisitorPath() {
  const stops = [OUTRUN_QUIZ, OUTRUN_WAYS, OUTRUN_DAY].map(bandMiddle);
  const tip = OUTRUN_BAND_R + ARROW_GAP;

  return (
    <Measure
      d={[
        `M${PATH_X} ${stops[0]} L${PATH_X} ${stops[stops.length - 1]}`,
        ...stops.flatMap((
          y,
        ) => [`M${PATH_X} ${y} L${tip} ${y}`, chevron(tip, y)]),
      ].join(" ")}
    />
  );
}

export default function OutrunSiteMap() {
  return (
    <Canvas
      description={DESCRIPTION}
      quiet
      title={`The Outrun Extinction site's ${PAGE_COUNT} pages and how a visitor moves between them`}
      viewBox={`0 0 ${SHEET_W} ${HEIGHT}`}
    >
      <Home page={OUTRUN_HOME} tone="focal" />
      <Home page={PACE_HOME} />
      <OutrunPages />
      <German />
      <PacePages />
      <VisitorPath />

      <Sticker
        lines={["Five", "questions"]}
        x={OUTRUN_STICKER_X}
        y={(bandMiddle(OUTRUN_QUIZ) + bandMiddle(OUTRUN_WAYS)) / 2}
      />
      <Sticker
        lines={["Three", "questions"]}
        x={PACE_STICKER_X}
        y={bandMiddle(PACE_QUIZ)}
      />

      <Label
        kind="aside"
        text={`Each box is one of the ${PAGE_COUNT} pages. The home pages are long, so each band is one section of the page.`}
        x={LEGEND_X}
        y={LEGEND_Y}
      />
      <Label
        kind="aside"
        text="In blue, one path a visitor takes: the quiz, the three ways in, then the cards for that way in."
        x={LEGEND_X}
        y={LEGEND_Y + SHEET_LEADING}
      />
    </Canvas>
  );
}
