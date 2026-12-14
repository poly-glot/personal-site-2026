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

interface QuizScreen {
  cards: number;
  height: number;
  name: string;
}

interface AdminSection {
  name: string;
  pages: readonly string[];
}

interface PageSticker {
  lines: readonly string[];
  x: number;
  y: number;
}

const SHEET_W = 1600;
const SHEET_LEADING = 24;

const SIGN_IN: SketchPage = { layout: "form", name: "Sign in" };
const DASHBOARD: SketchPage = { layout: "grid", name: "Dashboard" };
const CHANGE_PASSWORD = "Change password";
const VOUCHER_EMAIL = "Voucher email";

const QUIZ_SCREENS: readonly QuizScreen[] = [
  { cards: 0, height: S4 + S1, name: "Landing" },
  { cards: 3, height: 110, name: "Questions" },
  { cards: 2, height: 110, name: "Results" },
  { cards: 1, height: 110, name: "Voucher" },
];
const LANDING = 0;
const QUESTIONS = 1;
const RESULTS = 2;
const VOUCHER = 3;

const ADMIN_SECTIONS: readonly AdminSection[] = [
  { name: "Stores", pages: ["Stores", "Add or edit a store"] },
  { name: "Promotions", pages: ["Promotions", "Add or edit a promotion"] },
  {
    name: "Products",
    pages: ["Products", "Add or edit a product", "Import products"],
  },
  {
    name: "Questions",
    pages: [
      "Questions",
      "Add an age group",
      "Edit an age group",
      "Import questions",
    ],
  },
  {
    name: "Submissions",
    pages: ["Submissions", "One submission"],
  },
  { name: "Users", pages: ["Users", "Add a user"] },
];

const MENU_NAMES = ["/", "/login", "/admin"];
const MENU_NOTE = [
  "/ opens the quiz for a desktop.",
  "/admin asks staff to sign in",
  "when they have not.",
];

const QUIZ_PAGE_COUNT = QUIZ_SCREENS.length + 1;
const SIGN_IN_PAGE_COUNT = 3;
const ADMIN_PAGE_COUNT = ADMIN_SECTIONS.reduce(
  (total, section) => total + section.pages.length,
  0,
);
const PAGE_COUNT = QUIZ_PAGE_COUNT + SIGN_IN_PAGE_COUNT + ADMIN_PAGE_COUNT;

const DESCRIPTION =
  `Amazing Landing's ${PAGE_COUNT} pages, with a dot where each link starts and an arrow where it arrives. The quiz is built four times, for a desktop and a phone, in 2026 and in 2015, and the 2026 desktop quiz is drawn once. It is one page of four screens in order: Landing, Questions, Results and Voucher. Questions asks three questions, Results shows the product and a form, and Voucher shows the boutique. The Voucher screen links to the voucher email, a page of its own. The address / opens the quiz for a desktop. The addresses /login and /admin lead to the admin, which asks staff to sign in. After Sign in staff reach the Dashboard, which has a link to Change password in the top bar. The Dashboard leads to the ${ADMIN_SECTIONS.length} sections of the admin menu, with ${ADMIN_PAGE_COUNT} pages between them: ${
    ADMIN_SECTIONS.map((section) =>
      `${section.name} (${section.pages.join(", ")})`
    ).join("; ")
  }. Orange stickers name what a visitor does: answer three questions, type her town and take the voucher to a boutique. One path is marked in blue, the way a visitor goes: Landing, Questions, Results and Voucher.`;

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
const CARDS_TOP = S4 + S1;
const SCREEN_GAP = S1;
const HOME_BOTTOM = screenY(QUIZ_SCREENS.length - 1) +
  QUIZ_SCREENS[QUIZ_SCREENS.length - 1].height + BAND_INSET;
const HOME_H = HOME_BOTTOM - HOME_Y;

const PATH_X = HOME_R + S2;
const LEGEND_X = HOME_R + S4 + S2;
const LEGEND_Y = HOME_Y + S4 + S2;
const EMAIL_X = LEGEND_X;
const EMAIL_W = 250;
const EMAIL_R = EMAIL_X + EMAIL_W;
const EMAIL_BUS_X = BAND_R + S2 + S3;
const EMAIL_Y = screenMiddle(VOUCHER) + S3;
const STICKER_X = HOME_R + S5 + S4;
const VOUCHER_STICKER_X = EMAIL_R + S4 + S2;

const MENU_X = 72;
const TRUNK_X = 28;
const JUMP_X = 226;
const MENU_STUB = S2;
const MENU_Y = HOME_Y + S4 + S2;
const MENU_STEP = S4;
const NOTE_Y = MENU_Y + (MENU_NAMES.length - 1) * MENU_STEP + S4;

const SECTION_W = 236;
const SECTION_GAP = 24;
const SECTION_LEFT = 32;
const SECTION_PAD = S2;
const CHIP_STEP = TOKEN + S1;
const CHIPS_TOP = S5;
const MOST_PAGES = Math.max(
  ...ADMIN_SECTIONS.map((section) => section.pages.length),
);
const SECTION_H = CHIPS_TOP + MOST_PAGES * CHIP_STEP - S1 + SECTION_PAD;
const SECTIONS_SPAN = ADMIN_SECTIONS.length * SECTION_W +
  (ADMIN_SECTIONS.length - 1) * SECTION_GAP;
const SECTIONS_MIDDLE = SECTION_LEFT + SECTIONS_SPAN / 2;

const LOW_BUS = HOME_BOTTOM + S3;
const LOW_TOP = LOW_BUS + S5;
const LOW_MIDDLE = LOW_TOP + PAGE_H / 2;
const LOW_BOTTOM = LOW_TOP + PAGE_H;
const SIGN_IN_X = SECTIONS_MIDDLE - PAGE_W / 2 - PAGE_W - 120;
const DASHBOARD_X = SECTIONS_MIDDLE - PAGE_W / 2;
const PASSWORD_X = DASHBOARD_X + PAGE_W + 120;
const SIGN_IN_MIDDLE = SIGN_IN_X + PAGE_W / 2;
const GAP_LEFT = SIGN_IN_X + PAGE_W;
const GAP_RIGHT = DASHBOARD_X + PAGE_W;

const ADMIN_BUS = LOW_BOTTOM + S3;
const SECTIONS_TOP = ADMIN_BUS + S4;
const HEIGHT = SECTIONS_TOP + SECTION_H + S3 + S3;

const HEAD_LENGTH = 10;
const HEAD_FLANK = 7;
const SKETCH_ROW = S2;

const STICKERS: readonly PageSticker[] = [
  {
    lines: ["Three", "questions"],
    x: STICKER_X,
    y: screenMiddle(QUESTIONS),
  },
  { lines: ["Type her", "town"], x: STICKER_X, y: screenMiddle(RESULTS) },
  {
    lines: ["Take it to", "a boutique"],
    x: VOUCHER_STICKER_X,
    y: EMAIL_Y + TOKEN / 2,
  },
];

function screenY(index: number): number {
  const above = QUIZ_SCREENS.slice(0, index).reduce(
    (total, screen) => total + screen.height + SCREEN_GAP,
    0,
  );

  return HOME_Y + BANDS_TOP + above;
}

function screenMiddle(index: number): number {
  return screenY(index) + QUIZ_SCREENS[index].height / 2;
}

function bandBaseline(index: number): number {
  return screenY(index) + BAND_LABEL;
}

function sectionX(index: number): number {
  return SECTION_LEFT + index * (SECTION_W + SECTION_GAP);
}

function sectionMiddle(index: number): number {
  return sectionX(index) + SECTION_W / 2;
}

function chevron(x: number, y: number): string {
  const back = x + HEAD_LENGTH;

  return `M${back} ${y - HEAD_FLANK} L${x} ${y} L${back} ${y + HEAD_FLANK}`;
}

function stub(fromX: number, y: number, toX: number): string {
  return `M${fromX} ${y} L${toX - ARROW_GAP} ${y}`;
}

function Cards({ count, top }: { count: number; top: number }) {
  const width = (BAND_W - 2 * S2 - (count - 1) * S1) / count;

  return (
    <g>
      {Array.from({ length: count }, (_, index) => (
        <Sketch
          h={QUIZ_SCREENS[QUESTIONS].height - CARDS_TOP - SKETCH_ROW}
          key={index}
          w={width}
          x={BAND_X + S2 + index * (width + S1)}
          y={top + CARDS_TOP}
        />
      ))}
    </g>
  );
}

function Quiz() {
  return (
    <g>
      <Node
        h={HOME_H}
        lines={[]}
        title="Desktop quiz, 2026"
        tone="focal"
        w={HOME_W}
        x={HOME_X}
        y={HOME_Y}
      />
      {QUIZ_SCREENS.map((screen, index) => (
        <g key={screen.name}>
          <Zone
            h={screen.height}
            w={BAND_W}
            x={BAND_X}
            y={screenY(index)}
          />
          <Label
            text={screen.name}
            x={BAND_X + S2}
            y={bandBaseline(index)}
          />
          {screen.cards > 0 && (
            <Cards count={screen.cards} top={screenY(index)} />
          )}
        </g>
      ))}
    </g>
  );
}

function Addresses() {
  return (
    <g>
      <Label
        kind="caption"
        text="The addresses"
        x={MENU_X}
        y={HOME_Y + S3}
      />
      {MENU_NAMES.map((name, index) => (
        <Label
          key={name}
          kind="aside"
          text={name}
          x={MENU_X}
          y={MENU_Y + index * MENU_STEP}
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

function AddressWires() {
  const homeY = MENU_Y - 5;
  const loginY = MENU_Y + MENU_STEP - 5;
  const adminY = MENU_Y + 2 * MENU_STEP - 5;

  return (
    <g>
      <Wire d={stub(JUMP_X, homeY, HOME_X)} from="dot" />
      {[loginY, adminY].map((y) => (
        <Line
          d={`M${MENU_X - MENU_STUB} ${y} L${TRUNK_X} ${y}`}
          from="dot"
          key={y}
        />
      ))}
      <Line
        d={`M${TRUNK_X} ${loginY} L${TRUNK_X} ${LOW_BUS} L${SECTIONS_MIDDLE} ${LOW_BUS}`}
      />
      {[SIGN_IN_MIDDLE, SECTIONS_MIDDLE].map((x) => (
        <Wire d={`M${x} ${LOW_BUS} L${x} ${LOW_TOP - ARROW_GAP}`} key={x} />
      ))}
    </g>
  );
}

function VoucherEmail() {
  const middle = EMAIL_Y + TOKEN / 2;
  const from = screenMiddle(VOUCHER) + S3;

  return (
    <g>
      <Line
        d={`M${BAND_R} ${from} L${EMAIL_BUS_X} ${from} L${EMAIL_BUS_X} ${middle}`}
        from="dot"
      />
      <Wire d={stub(EMAIL_BUS_X, middle, EMAIL_X)} />
      <Chip
        h={TOKEN}
        plain
        text={VOUCHER_EMAIL}
        w={EMAIL_W}
        x={EMAIL_X}
        y={EMAIL_Y}
      />
    </g>
  );
}

function AdminRow() {
  return (
    <g>
      <Screen page={SIGN_IN} x={SIGN_IN_X} y={LOW_TOP} />
      <Screen page={DASHBOARD} x={DASHBOARD_X} y={LOW_TOP} />
      <Chip
        h={TOKEN}
        plain
        text={CHANGE_PASSWORD}
        w={PAGE_W}
        x={PASSWORD_X}
        y={LOW_MIDDLE - TOKEN / 2}
      />
      <Wire d={stub(GAP_LEFT, LOW_MIDDLE, DASHBOARD_X)} />
      <Wire
        d={stub(GAP_RIGHT, LOW_MIDDLE, PASSWORD_X)}
        from="dot"
      />
      <Label
        anchor="middle"
        text="signs in"
        x={(GAP_LEFT + DASHBOARD_X) / 2}
        y={LOW_MIDDLE - S2}
      />
      <Label
        anchor="middle"
        text="top bar"
        x={(GAP_RIGHT + PASSWORD_X) / 2}
        y={LOW_MIDDLE - S2}
      />
    </g>
  );
}

function AdminSections() {
  const first = sectionMiddle(0);
  const last = sectionMiddle(ADMIN_SECTIONS.length - 1);

  return (
    <g>
      <Line
        d={`M${SECTIONS_MIDDLE} ${LOW_BOTTOM} L${SECTIONS_MIDDLE} ${ADMIN_BUS}`}
        from="dot"
      />
      <Line d={`M${first} ${ADMIN_BUS} L${last} ${ADMIN_BUS}`} />
      {ADMIN_SECTIONS.map((section, index) => (
        <g key={section.name}>
          <Wire
            d={`M${sectionMiddle(index)} ${ADMIN_BUS} L${
              sectionMiddle(index)
            } ${SECTIONS_TOP - ARROW_GAP}`}
          />
          <Zone
            h={SECTION_H}
            label={section.name}
            w={SECTION_W}
            x={sectionX(index)}
            y={SECTIONS_TOP}
          />
          {section.pages.map((page, row) => (
            <Chip
              h={TOKEN}
              key={page}
              plain
              text={page}
              w={SECTION_W - 2 * SECTION_PAD}
              x={sectionX(index) + SECTION_PAD}
              y={SECTIONS_TOP + CHIPS_TOP + row * CHIP_STEP}
            />
          ))}
        </g>
      ))}
      <Label
        kind="caption"
        text={`${ADMIN_PAGE_COUNT} pages in the ${ADMIN_SECTIONS.length} sections of the admin menu`}
        x={SECTION_LEFT}
        y={SECTIONS_TOP + SECTION_H + S3}
      />
    </g>
  );
}

function VisitorPath() {
  const first = screenMiddle(LANDING);
  const last = screenMiddle(VOUCHER);
  const tip = BAND_R + ARROW_GAP;

  return (
    <Measure
      d={[
        `M${PATH_X} ${first} L${PATH_X} ${last}`,
        ...QUIZ_SCREENS.flatMap((_, index) => {
          const y = screenMiddle(index);

          return [`M${PATH_X} ${y} L${tip} ${y}`, chevron(tip, y)];
        }),
      ].join(" ")}
    />
  );
}

export default function AmazingSiteMap() {
  return (
    <Canvas
      description={DESCRIPTION}
      quiet
      title={`Amazing Landing's ${PAGE_COUNT} pages and how a visitor and a member of staff move between them`}
      viewBox={`0 0 ${SHEET_W} ${HEIGHT}`}
    >
      <Label
        kind="aside"
        text={`Each box is one of the ${PAGE_COUNT} pages. The quiz is built four times and drawn once.`}
        x={LEGEND_X}
        y={LEGEND_Y}
      />
      <Label
        kind="aside"
        text="In blue, one path a visitor takes: landing, questions, results, voucher."
        x={LEGEND_X}
        y={LEGEND_Y + SHEET_LEADING + S1}
      />

      <Addresses />
      <Quiz />
      <AddressWires />
      <VoucherEmail />
      <AdminRow />
      <AdminSections />
      <VisitorPath />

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
