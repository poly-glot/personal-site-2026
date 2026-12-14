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
  Sticker,
  Wire,
  Zone,
} from "./parts.tsx";
import { ARROW_GAP, PAGE_W, Screen, TOKEN } from "./SiteMapParts.tsx";

interface GateSection {
  name: string;
}

interface StaffColumn {
  name?: string;
  pages: readonly string[];
}

interface StaffGroup {
  columns: readonly StaffColumn[];
  name: string;
}

interface MemberSticker {
  lines: readonly string[];
  page: number;
}

const SHEET_W = 1600;
const SHEET_LEADING = 24;

const GATE: SketchPage = { layout: "hero", name: "Gate" };
const SIGN_IN: SketchPage = { layout: "form", name: "Sign in" };
const NOT_FOUND = "Page not found";

const GATE_SECTIONS: readonly GateSection[] = [
  { name: "Pitch" },
  { name: "Member sign in" },
];
const SIGN_IN_SECTION = 1;

const MEMBER_PAGES = [
  "Overview",
  "Reservations",
  "Book a flight",
  "Points",
  "Profile",
  "Password",
];
const BOOK_A_FLIGHT = 2;

const LIST_FORM_DETAIL = ["List", "Form", "Detail"];
const LIST_FORM = ["List", "Form"];

const STAFF_GROUPS: readonly StaffGroup[] = [
  { columns: [{ pages: ["Dashboard"] }], name: "Overview" },
  {
    columns: [
      { name: "Members", pages: LIST_FORM_DETAIL },
      { name: "Payments", pages: LIST_FORM_DETAIL },
      { name: "Points", pages: ["History", "Adjust", "Transfer"] },
      { name: "Reservations", pages: LIST_FORM_DETAIL },
    ],
    name: "Club",
  },
  {
    columns: [
      { name: "Aircraft", pages: LIST_FORM },
      { name: "Types", pages: LIST_FORM },
      { name: "Maintenance", pages: LIST_FORM },
      { name: "Airports", pages: LIST_FORM },
      { name: "Routes", pages: LIST_FORM },
    ],
    name: "Fleet",
  },
  {
    columns: [
      { name: "Pilots", pages: LIST_FORM },
      { name: "Documents", pages: LIST_FORM },
      { name: "Certifications", pages: LIST_FORM },
      { name: "Schedule", pages: LIST_FORM },
    ],
    name: "Crew",
  },
];
const STAFF_FIRST_ROW = STAFF_GROUPS.slice(0, 2);
const STAFF_SECOND_ROW = STAFF_GROUPS.slice(2);

const STICKERS: readonly MemberSticker[] = [
  { lines: ["Book a", "seat"], page: BOOK_A_FLIGHT },
];

function pageCount(groups: readonly StaffGroup[]): number {
  return groups.reduce(
    (total, group) =>
      total +
      group.columns.reduce((sum, column) => sum + column.pages.length, 0),
    0,
  );
}

const STAFF_PAGES = pageCount(STAFF_GROUPS);
const PUBLIC_PAGES = 3;
const PAGE_COUNT = PUBLIC_PAGES + MEMBER_PAGES.length + STAFF_PAGES;

const DESCRIPTION =
  `FlyVIP's ${PAGE_COUNT} pages, with a dot where each link starts and an arrow where it arrives. Three pages are open to anyone: the gate, the sign-in page and Page not found. The gate has two sections, the pitch and Member sign in, and Member sign in leads to the sign-in page. Signing in leads a member to ${MEMBER_PAGES.length} pages: ${
    MEMBER_PAGES.slice(0, -1).join(", ")
  } and ${
    MEMBER_PAGES[MEMBER_PAGES.length - 1]
  }. Password is the one page that staff share. Signing in leads staff to the back office, which holds ${STAFF_PAGES} pages in four menu groups. Overview has the Dashboard. Club has Members, Payments, Points and Reservations, with a list, a form and a detail page each, except Points, which has History, Adjust and Transfer. Fleet has Aircraft, Types, Maintenance, Airports and Routes, and Crew has Pilots, Documents, Certifications and Schedule, and each of those nine has a list and a form. A form that creates and edits something counts as one page. An orange sticker marks what a member came to do: book a seat. One path is marked in blue: from the gate to sign in, and from sign in to Book a flight.`;

const LEFT = 72;
const LEGEND_Y = S4 + S2;
const ROW_Y = 130;

const GATE_W = 300;
const GATE_R = LEFT + GATE_W;
const BAND_INSET = 22;
const BAND_X = LEFT + BAND_INSET;
const BAND_W = GATE_W - 2 * BAND_INSET;
const BAND_R = BAND_X + BAND_W;
const BANDS_TOP = 66;
const BAND_LABEL = 27;
const SECTION_H = S4 + S1;
const GATE_H = BANDS_TOP + 2 * SECTION_H + S2 + BAND_INSET;
const GATE_BOTTOM = ROW_Y + GATE_H;

const SIGN_X = 470;
const SIGN_R = SIGN_X + PAGE_W;
const BUS_X = SIGN_R + 60;

const ROW = TOKEN + S1;
const MEMBER_X = BUS_X + 60;
const MEMBER_W = 330;
const MEMBER_R = MEMBER_X + MEMBER_W;
const STICKER_X = MEMBER_R + 56;
const MEMBER_BOTTOM = ROW_Y + (MEMBER_PAGES.length - 1) * ROW + TOKEN;
const CAPTION_DROP = S3;

const OTHER_CAPTION = GATE_BOTTOM + S4;
const OTHER_Y = OTHER_CAPTION + S2;
const OTHER_W = (PAGE_W - S1) / 2;

const STAFF_X = LEFT;
const STAFF_Y = 440;
const STAFF_INSET = 22;
const STAFF_TOP = 66;
const ZONE_PAD = S3;
const COLUMN_W = 136;
const ZONE_GAP = S2;
const CAPTION_OFFSET = 68;
const CHIPS_OFFSET = 82;

const SIGN_PATH_Y = ROW_Y + BOOK_A_FLIGHT * ROW + TOKEN / 2;
const GATE_PATH_Y = sectionY(SIGN_IN_SECTION) + SECTION_H / 2;

const HEAD_LENGTH = 10;
const HEAD_FLANK = 7;

function sectionY(index: number): number {
  return ROW_Y + BANDS_TOP + index * (SECTION_H + S2);
}

function memberY(index: number): number {
  return ROW_Y + index * ROW;
}

function memberMiddle(index: number): number {
  return memberY(index) + TOKEN / 2;
}

function groupWidth(group: StaffGroup): number {
  const columns = group.columns.length;

  return 2 * ZONE_PAD + columns * COLUMN_W + (columns - 1) * S1;
}

function groupHeight(group: StaffGroup): number {
  const rows = Math.max(...group.columns.map((column) => column.pages.length));

  return CHIPS_OFFSET + rows * ROW - S1 + ZONE_PAD;
}

function rowHeight(groups: readonly StaffGroup[]): number {
  return Math.max(...groups.map(groupHeight));
}

function rowWidth(groups: readonly StaffGroup[]): number {
  const widths = groups.reduce((total, group) => total + groupWidth(group), 0);

  return widths + (groups.length - 1) * ZONE_GAP;
}

const STAFF_W =
  Math.max(rowWidth(STAFF_FIRST_ROW), rowWidth(STAFF_SECOND_ROW)) +
  2 * STAFF_INSET;
const FIRST_ROW_Y = STAFF_Y + STAFF_TOP;
const SECOND_ROW_Y = FIRST_ROW_Y + rowHeight(STAFF_FIRST_ROW) + ZONE_GAP;
const STAFF_H = SECOND_ROW_Y + rowHeight(STAFF_SECOND_ROW) + STAFF_INSET -
  STAFF_Y;
const HEIGHT = STAFF_Y + STAFF_H + S4;

function chevron(x: number, y: number): string {
  const back = x - HEAD_LENGTH;

  return `M${back} ${y - HEAD_FLANK} L${x} ${y} L${back} ${y + HEAD_FLANK}`;
}

function stub(fromX: number, y: number, toX: number): string {
  return `M${fromX} ${y} L${toX - ARROW_GAP} ${y}`;
}

function Gate() {
  return (
    <g>
      <Node
        h={GATE_H}
        lines={[]}
        title={GATE.name}
        tone="focal"
        w={GATE_W}
        x={LEFT}
        y={ROW_Y}
      />
      {GATE_SECTIONS.map((section, index) => (
        <g key={section.name}>
          <Zone h={SECTION_H} w={BAND_W} x={BAND_X} y={sectionY(index)} />
          <Label
            text={section.name}
            x={BAND_X + S2}
            y={sectionY(index) + BAND_LABEL}
          />
        </g>
      ))}
    </g>
  );
}

function MemberPages() {
  const first = memberMiddle(0);
  const last = memberMiddle(MEMBER_PAGES.length - 1);

  return (
    <g>
      <Line d={`M${BUS_X} ${first} L${BUS_X} ${SIGN_PATH_Y}`} />
      <Wire d={`M${BUS_X} ${SIGN_PATH_Y} L${BUS_X} ${STAFF_Y - ARROW_GAP}`} />
      <Line d={`M${BUS_X} ${last} L${BUS_X} ${SIGN_PATH_Y}`} />
      {MEMBER_PAGES.map((name, index) => (
        <g key={name}>
          <Wire d={stub(BUS_X, memberMiddle(index), MEMBER_X)} />
          <Chip
            h={TOKEN}
            plain
            text={name}
            tone={index === BOOK_A_FLIGHT ? "focal" : undefined}
            w={MEMBER_W}
            x={MEMBER_X}
            y={memberY(index)}
          />
        </g>
      ))}
      <Label
        kind="caption"
        text={`${MEMBER_PAGES.length} pages for members`}
        x={MEMBER_X}
        y={MEMBER_BOTTOM + CAPTION_DROP}
      />
    </g>
  );
}

function StaffZone(
  { group, x, y }: { group: StaffGroup; x: number; y: number },
) {
  return (
    <g>
      <Zone
        h={groupHeight(group)}
        label={group.name}
        w={groupWidth(group)}
        x={x}
        y={y}
      />
      {group.columns.map((column, index) => {
        const columnX = x + ZONE_PAD + index * (COLUMN_W + S1);

        return (
          <g key={column.name ?? group.name}>
            {column.name && (
              <Label
                kind="caption"
                text={column.name}
                x={columnX}
                y={y + CAPTION_OFFSET}
              />
            )}
            {column.pages.map((page, row) => (
              <Chip
                h={TOKEN}
                key={page}
                plain
                text={page}
                w={COLUMN_W}
                x={columnX}
                y={y + CHIPS_OFFSET + row * ROW}
              />
            ))}
          </g>
        );
      })}
    </g>
  );
}

function StaffRow(
  { groups, y }: { groups: readonly StaffGroup[]; y: number },
) {
  const offsets = groups.map((_, index) =>
    groups
      .slice(0, index)
      .reduce((total, group) => total + groupWidth(group) + ZONE_GAP, 0)
  );

  return (
    <g>
      {groups.map((group, index) => (
        <StaffZone
          group={group}
          key={group.name}
          x={STAFF_X + STAFF_INSET + offsets[index]}
          y={y}
        />
      ))}
    </g>
  );
}

function BackOffice() {
  return (
    <g>
      <Node
        h={STAFF_H}
        lines={[]}
        title="Back office"
        w={STAFF_W}
        x={STAFF_X}
        y={STAFF_Y}
      />
      <Label
        kind="caption"
        text={`${STAFF_PAGES} pages for staff`}
        x={STAFF_X + 200}
        y={STAFF_Y + 46}
      />
      <StaffRow groups={STAFF_FIRST_ROW} y={FIRST_ROW_Y} />
      <StaffRow groups={STAFF_SECOND_ROW} y={SECOND_ROW_Y} />
    </g>
  );
}

function PublicPages() {
  return (
    <g>
      <Gate />
      <Screen page={SIGN_IN} x={SIGN_X} y={ROW_Y} />
      <Wire
        d={stub(BAND_R, GATE_PATH_Y, SIGN_X)}
        from="dot"
      />
      <Line
        d={`M${SIGN_R} ${SIGN_PATH_Y} L${BUS_X} ${SIGN_PATH_Y}`}
        from="dot"
      />
      <Label
        kind="caption"
        text="1 more page"
        x={LEFT}
        y={OTHER_CAPTION}
      />
      <Chip
        h={TOKEN}
        plain
        text={NOT_FOUND}
        w={OTHER_W}
        x={LEFT}
        y={OTHER_Y}
      />
    </g>
  );
}

function MemberPath() {
  const gateTip = SIGN_X - ARROW_GAP;
  const bookTip = MEMBER_X - ARROW_GAP;

  return (
    <Measure
      d={[
        `M${GATE_R} ${GATE_PATH_Y} L${gateTip} ${GATE_PATH_Y}`,
        chevron(gateTip, GATE_PATH_Y),
        `M${SIGN_R} ${SIGN_PATH_Y} L${bookTip} ${SIGN_PATH_Y}`,
        chevron(bookTip, SIGN_PATH_Y),
      ].join(" ")}
    />
  );
}

export default function FlyVipSiteMap() {
  return (
    <Canvas
      description={DESCRIPTION}
      quiet
      title={`FlyVIP's ${PAGE_COUNT} pages and how a member or a member of staff moves between them`}
      viewBox={`0 0 ${SHEET_W} ${HEIGHT}`}
    >
      <Label
        kind="aside"
        text={`Each box is one of the ${PAGE_COUNT} pages.`}
        x={LEFT}
        y={LEGEND_Y}
      />
      <Label
        kind="aside"
        text="In blue, one path a member takes: the gate, sign in, then Book a flight."
        x={LEFT}
        y={LEGEND_Y + SHEET_LEADING + S1}
      />

      <PublicPages />
      <MemberPages />
      <BackOffice />

      <MemberPath />

      {STICKERS.map((sticker) => (
        <Sticker
          key={sticker.lines.join(" ")}
          lines={sticker.lines}
          x={STICKER_X}
          y={memberMiddle(sticker.page)}
        />
      ))}
    </Canvas>
  );
}
