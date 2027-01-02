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
  S5,
} from "./parts.tsx";

interface Lane {
  listeningAt: number;
  name: string;
  pageAt: number;
}

const FIRST_CHECK = 5;
const LAST_SECOND = 6;

const LANES: readonly Lane[] = [
  { listeningAt: 0.5, name: "Go", pageAt: 5.2 },
  { listeningAt: 2.8, name: "Spring Boot", pageAt: 5.4 },
];

const TICKS = Array.from({ length: LAST_SECOND + 1 }, (_, second) => second);

const ORIGIN_X = S3 + S2;
const SECOND_W = 62;
const BAR_H = S4;
const FIRST_CAPTION_Y = 68;
const LANE_PITCH = S2 + BAR_H + S4;
const AXIS_Y = FIRST_CAPTION_Y + (LANES.length - 1) * LANE_PITCH + S2 +
  BAR_H + S3;
const TICK_LABEL_Y = AXIS_Y + S1 + S3;
const BOUNDARY_LABEL_Y = TICK_LABEL_Y + S4;
const ASIDE_Y = BOUNDARY_LABEL_Y + S4;
const ASIDES: readonly string[] = [
  "Each server starts, waits as shown in blue,",
  "and answers once the check has passed.",
];
const HEIGHT = ASIDE_Y + ASIDES.length * S3;
const BOUNDARY_TOP = FIRST_CAPTION_Y - S2;
const NARROWEST_LABELLED = S5;

const DESCRIPTION =
  "A timeline of a first visit to the Go and Spring Boot builds, from 0 to 6 seconds, with one lane for each. A dashed blue line marks the first startup check, at 5 seconds. The Go server is listening at 0.5 seconds and waits 4.5 seconds for the check, and its page arrives at 5.2 seconds. Spring Boot is listening at 2.8 seconds, waits 2.2, and its page arrives at 5.4 seconds. The waits are drawn as the subject. Start times are medians from the service logs on 13 December 2026, and page times are medians of first visits on 2 January 2027.";

function at(seconds: number): number {
  return ORIGIN_X + seconds * SECOND_W;
}

function span(from: number, to: number) {
  return { w: (to - from) * SECOND_W, x: at(from) };
}

function Stage(
  { from, text, to, y }: { from: number; text: string; to: number; y: number },
) {
  const { w, x } = span(from, to);

  return (
    <Chip
      h={BAR_H}
      plain
      text={w > NARROWEST_LABELLED ? text : undefined}
      w={w}
      x={x}
      y={y}
    />
  );
}

function LaneRow({ index, lane }: { index: number; lane: Lane }) {
  const captionY = FIRST_CAPTION_Y + index * LANE_PITCH;
  const y = captionY + S2;
  const wait = FIRST_CHECK - lane.listeningAt;

  return (
    <g>
      <Label
        kind="caption"
        text={`${lane.name}, first page after ${lane.pageAt} s`}
        x={ORIGIN_X}
        y={captionY}
      />
      <Stage from={0} text="starts" to={lane.listeningAt} y={y} />
      <Chip
        h={BAR_H}
        plain
        text={`waits ${wait.toFixed(1)} s`}
        tone="focal"
        y={y}
        {...span(lane.listeningAt, FIRST_CHECK)}
      />
      <Stage from={FIRST_CHECK} text="answers" to={lane.pageAt} y={y} />
    </g>
  );
}

export default function AzadiColdStart() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="A first visit to Go and Spring Boot, in seconds"
      height={HEIGHT}
      title="How long a first visit takes on Go and on Spring Boot, and how much of it is waiting for the startup check"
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
        label="First startup check"
        labelY={BOUNDARY_LABEL_Y}
        top={BOUNDARY_TOP}
        x={at(FIRST_CHECK)}
      />

      {ASIDES.map((line, index) => (
        <Label
          key={line}
          kind="aside"
          text={line}
          x={ORIGIN_X}
          y={ASIDE_Y + index * S3}
        />
      ))}
    </Panel>
  );
}
