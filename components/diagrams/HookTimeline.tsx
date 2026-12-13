import {
  type Anchor,
  Canvas,
  Chip,
  Dot,
  Label,
  Line,
  Measure,
  S1,
  S2,
  S3,
  S4,
  S5,
} from "./parts.tsx";

const DESCRIPTION =
  "HookLab's commits from March to October 2026 on a time axis. 29 March: first commit. 6 April: twelve fixes committed, drawn as the subject. 26 April: the model stops writing the SQL. 3 October, UK time: the scheduled-job fix merged. A dashed span from 26 April to 2 October marks no commits for 159 days. A blue bar from 7 April to 3 October marks the scheduled jobs refused with 401. Commits: 23 in March, 37 in April and 2 in October.";

const YEAR = 2026;
const DAY_MS = 86_400_000;
const FIRST_MONTH = 2;
const LAST_MONTH = 10;
const MONTHS = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];

const SHEET_W = 1600;
const AXIS_LEFT = 3 * S5;
const AXIS_RIGHT = SHEET_W - S5;
const BOX_W = 240;
const DATE_STEP = S4 - S1;

const HEADING_Y = S4;
const BOX_Y = HEADING_Y + S5;
const FIRST_NAME_Y = BOX_Y + S4;
const BOX_H = S4 + DATE_STEP + S3;
const BOX_BOTTOM = BOX_Y + BOX_H;
const SECOND_NAME_Y = BOX_BOTTOM + S4;
const AXIS_Y = SECOND_NAME_Y + DATE_STEP + S4;
const MONTH_Y = AXIS_Y + S4;
const GAP_Y = MONTH_Y + S3;
const GAP_BOTTOM = GAP_Y + S4;
const MEASURE_LABEL_Y = GAP_BOTTOM + S4;
const MEASURE_Y = MEASURE_LABEL_Y + S2;
const CAPTION_Y = MEASURE_Y + S5;
const HEIGHT = CAPTION_Y + S4;

interface Milestone {
  date: number;
  month: number;
  name: string;
  nameY: number;
  side: Anchor;
}

function dayOf(month: number, date: number): number {
  return (Date.UTC(YEAR, month, date) - Date.UTC(YEAR, FIRST_MONTH, 1)) /
    DAY_MS;
}

const AXIS_DAYS = dayOf(LAST_MONTH, 1);
const DAY_W = (AXIS_RIGHT - AXIS_LEFT) / AXIS_DAYS;

function at(day: number): number {
  return AXIS_LEFT + day * DAY_W;
}

const MILESTONES: readonly Milestone[] = [
  {
    date: 29,
    month: 2,
    name: "First commit",
    nameY: SECOND_NAME_Y,
    side: "end",
  },
  {
    date: 6,
    month: 3,
    name: "Twelve fixes committed",
    nameY: FIRST_NAME_Y,
    side: "middle",
  },
  {
    date: 26,
    month: 3,
    name: "Model stops writing the SQL",
    nameY: SECOND_NAME_Y,
    side: "start",
  },
  {
    date: 3,
    month: 9,
    name: "Scheduled-job fix merged",
    nameY: SECOND_NAME_Y,
    side: "end",
  },
];

const FOCAL = MILESTONES[1];
const GAP_FROM = at(dayOf(3, 26));
const GAP_TO = at(dayOf(9, 2));
const REFUSED_FROM = at(dayOf(3, 7));
const REFUSED_TO = at(dayOf(9, 3));

const OFFSETS: Record<Anchor, number> = { end: -S1, middle: 0, start: S1 };

function leaderTop(point: Milestone): number {
  return point === FOCAL ? BOX_BOTTOM : point.nameY - S3;
}

function dateLabel(point: Milestone): string {
  return `${point.date} ${MONTHS[point.month - FIRST_MONTH]}`;
}

function MilestoneMark({ point }: { point: Milestone }) {
  const x = at(dayOf(point.month, point.date));
  const textX = x + OFFSETS[point.side];

  return (
    <g>
      <Line d={`M${x} ${AXIS_Y} L${x} ${leaderTop(point)}`} />
      <Dot x={x} y={AXIS_Y} />
      <Label
        anchor={point.side}
        kind="aside"
        text={point.name}
        x={textX}
        y={point.nameY}
      />
      <Label
        anchor={point.side}
        kind="data"
        text={dateLabel(point)}
        x={textX}
        y={point.nameY + DATE_STEP}
      />
    </g>
  );
}

function Axis() {
  const starts = Array.from(
    { length: LAST_MONTH - FIRST_MONTH + 1 },
    (_, index) => dayOf(FIRST_MONTH + index, 1),
  );

  return (
    <g>
      <Line d={`M${AXIS_LEFT} ${AXIS_Y} L${AXIS_RIGHT} ${AXIS_Y}`} />
      {starts.map((day) => (
        <Line
          d={`M${at(day)} ${AXIS_Y} L${at(day)} ${AXIS_Y + S1}`}
          key={day}
        />
      ))}
      {MONTHS.map((month, index) => (
        <Label
          anchor="middle"
          key={month}
          kind="data"
          text={month}
          x={at((starts[index] + starts[index + 1]) / 2)}
          y={MONTH_Y}
        />
      ))}
    </g>
  );
}

export default function HookTimeline() {
  return (
    <Canvas
      description={DESCRIPTION}
      title="HookLab's commits from March to October 2026"
      viewBox={`0 0 ${SHEET_W} ${HEIGHT}`}
    >
      <Label
        kind="heading"
        text="HookLab's commits, March to October"
        x={AXIS_LEFT}
        y={HEADING_Y}
      />
      <Chip
        h={BOX_H}
        tone="focal"
        w={BOX_W}
        x={at(dayOf(FOCAL.month, FOCAL.date)) - BOX_W / 2}
        y={BOX_Y}
      />
      <Axis />
      {MILESTONES.map((point) => (
        <MilestoneMark key={point.name} point={point} />
      ))}

      <Chip
        h={GAP_BOTTOM - GAP_Y}
        plain
        text="No commits for 159 days"
        tone="ghost"
        w={GAP_TO - GAP_FROM}
        x={GAP_FROM}
        y={GAP_Y}
      />
      <Label
        text="Scheduled jobs refused with 401"
        x={REFUSED_FROM}
        y={MEASURE_LABEL_Y}
      />
      <Measure
        d={`M${REFUSED_FROM} ${MEASURE_Y} L${REFUSED_TO} ${MEASURE_Y}`}
      />
      <Label
        kind="caption"
        text="Commits: 23 in March, 37 in April, 2 in October"
        x={AXIS_LEFT}
        y={CAPTION_Y}
      />
    </Canvas>
  );
}
