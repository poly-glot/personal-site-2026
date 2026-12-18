import {
  Bubble,
  bubbleHeight,
  bubbleWidth,
  Dot,
  Label,
  Line,
  Measure,
  Panel,
  PANEL_W,
  Person,
  personHeight,
  S2,
  S3,
  S4,
  S5,
} from "./parts.tsx";

const MOMENTS = [
  { lines: ["Start"], x: S5 - 14 },
  { lines: ["Knew it was", "at risk"], x: 160 },
  { lines: ["Told", "someone"], x: 360 },
  { lines: ["Deadline"], x: PANEL_W - S5 + 14 },
];

const WARNING = ["We might miss the date."];
const KNEW_X = MOMENTS[1].x;
const TOLD_X = MOMENTS[2].x;
const HEAD_R = S3 - 4;
const TELLER_X = TOLD_X + S4 + S2;
const BUBBLE_TOP = 68;
const HEAD_Y = BUBBLE_TOP + bubbleHeight(WARNING) + S2 + S2 + HEAD_R;
const AXIS_Y = HEAD_Y - HEAD_R + personHeight();
const GAP_LABEL_Y = AXIS_Y - S2 - 4;
const FIRST_CAPTION_Y = AXIS_Y + S3 + 4;
const HEIGHT = FIRST_CAPTION_Y + S3 + S4;

export default function DeadlineGap() {
  return (
    <Panel
      description="A project timeline from start to deadline. The candidate knew the date was at risk at one point and told someone, saying we might miss the date, much later. The stretch between those two moments is marked in blue as the gap I ask about."
      heading="The gap I ask about"
      height={HEIGHT}
      title="The gap I ask about"
    >
      <Bubble
        lines={WARNING}
        tailX={TELLER_X}
        x={TELLER_X - bubbleWidth(WARNING) / 2}
        y={BUBBLE_TOP}
      />
      <Person x={TELLER_X} y={HEAD_Y} />
      <Line d={`M${S3} ${AXIS_Y} H${PANEL_W - S3}`} />
      <Measure d={`M${KNEW_X} ${AXIS_Y} L${TOLD_X} ${AXIS_Y}`} />
      <Label
        anchor="middle"
        kind="aside"
        text="Only they knew"
        x={(KNEW_X + TOLD_X) / 2}
        y={GAP_LABEL_Y}
      />
      {MOMENTS.map((moment) => (
        <g key={moment.lines[0]}>
          <Dot x={moment.x} y={AXIS_Y} />
          {moment.lines.map((line, index) => (
            <Label
              anchor="middle"
              kind="caption"
              key={line}
              text={line}
              x={moment.x}
              y={FIRST_CAPTION_Y + index * S3}
            />
          ))}
        </g>
      ))}
    </Panel>
  );
}
