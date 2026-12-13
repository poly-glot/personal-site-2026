import {
  Boundary,
  Chip,
  Label,
  Line,
  Panel,
  S1,
  S2,
  S3,
  S4,
} from "./parts.tsx";

interface Lane {
  name: string;
  readyAt: number;
  readyText: string;
  focal?: boolean;
  waitText?: string;
}

const FIRST_CHECK = 5;
const LAST_SECOND = 5.5;

const LANES: readonly Lane[] = [
  { name: "Spring Boot", readyAt: 2.8, readyText: "2.8 s" },
  {
    focal: true,
    name: "Go",
    readyAt: 0.5,
    readyText: "0.5 s",
    waitText: `waits ${FIRST_CHECK - 0.5} s`,
  },
  { name: "Helidon", readyAt: 3.0, readyText: "3.0 s" },
];

const TICKS = [0, 1, 2, 3, 4, 5];

const ORIGIN_X = S3 + S2;
const SECOND_W = 80;
const BAR_H = S4;
const FIRST_CAPTION_Y = 68;
const LANE_PITCH = S2 + BAR_H + S4;
const AXIS_Y = FIRST_CAPTION_Y + S2 + 2 * LANE_PITCH + BAR_H + S3;
const TICK_LABEL_Y = AXIS_Y + S1 + S3;
const BOUNDARY_LABEL_Y = TICK_LABEL_Y + S4;
const ASIDE_Y = BOUNDARY_LABEL_Y + S4;
const LEGEND_Y = ASIDE_Y + S3;
const HEIGHT = LEGEND_Y + S3;
const BOUNDARY_TOP = FIRST_CAPTION_Y - S2;

const DESCRIPTION =
  "A timeline from 0 to about 5.5 seconds after Cloud Run starts an instance, with one lane for each runtime. Spring Boot is ready at 2.8 seconds, Go at 0.5 seconds and Helidon at 3.0 seconds. Each lane then shows a dashed wait up to 5.0 seconds, where a dashed blue line marks the first health check. Cloud Run sends no traffic before it passes, so the first page is served at about 5 seconds on all three. Go waits 4.5 seconds after it is ready. Medians from the service logs, 13 December 2026.";

function at(seconds: number): number {
  return ORIGIN_X + seconds * SECOND_W;
}

function captionY(index: number): number {
  return FIRST_CAPTION_Y + index * LANE_PITCH;
}

function LaneRow({ index, lane }: { index: number; lane: Lane }) {
  const y = captionY(index) + S2;

  return (
    <g>
      <Label
        kind="caption"
        text={`${lane.name}, ready at ${lane.readyText}`}
        x={ORIGIN_X}
        y={captionY(index)}
      />
      <Chip
        h={BAR_H}
        tone={lane.focal ? "focal" : undefined}
        w={lane.readyAt * SECOND_W}
        x={at(0)}
        y={y}
      />
      <Chip
        h={BAR_H}
        plain
        text={lane.waitText}
        tone="ghost"
        w={(FIRST_CHECK - lane.readyAt) * SECOND_W}
        x={at(lane.readyAt)}
        y={y}
      />
    </g>
  );
}

export default function AzadiColdStart() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Seconds after Cloud Run starts an instance"
      height={HEIGHT}
      title="What a customer waits for after a quiet spell, on each runtime"
    >
      {LANES.map((lane, index) => (
        <LaneRow index={index} key={lane.name} lane={lane} />
      ))}

      <Line d={`M${at(0)} ${AXIS_Y} L${at(LAST_SECOND)} ${AXIS_Y}`} />
      {TICKS.map((seconds) => (
        <g key={seconds}>
          <Line
            d={`M${at(seconds)} ${AXIS_Y} L${at(seconds)} ${AXIS_Y + S1}`}
          />
          <Label
            anchor="middle"
            kind="data"
            text={`${seconds} s`}
            x={at(seconds)}
            y={TICK_LABEL_Y}
          />
        </g>
      ))}

      <Boundary
        bottom={AXIS_Y}
        label="First health check"
        labelY={BOUNDARY_LABEL_Y}
        top={BOUNDARY_TOP}
        x={at(FIRST_CHECK)}
      />

      <Label
        kind="aside"
        text="First page served at about 5 s on all three."
        x={ORIGIN_X}
        y={ASIDE_Y}
      />
      <Label
        kind="caption"
        text="Solid: the server starting. Dashed: waiting for the check."
        x={ORIGIN_X}
        y={LEGEND_Y}
      />
    </Panel>
  );
}
