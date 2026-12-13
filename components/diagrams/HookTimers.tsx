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

const DESCRIPTION =
  "A time axis from 0 to 10 seconds. A dashed blue line at 5 seconds marks the inner timer, inside the Worker, and a dashed blue line at 10 seconds marks the outer timer, on the server. A script waiting on a promise is stopped at 5 seconds. A loop that never waits, drawn as the subject, runs past 5 seconds and is stopped at 10 seconds by the outer timer. Either way the sender gets status 500.";

const INNER_TIMER = 5;
const OUTER_TIMER = 10;
const TICKS = [0, INNER_TIMER, OUTER_TIMER];
const SECOND_W = 37;
const ORIGIN_X = S3 + S2;
const BAR_H = S4;
const TEXT_DROP = 22;

const FIRST_CAPTION_Y = 68;
const FIRST_BAR_Y = FIRST_CAPTION_Y + S2;
const SECOND_CAPTION_Y = FIRST_BAR_Y + BAR_H + S4;
const SECOND_BAR_Y = SECOND_CAPTION_Y + S2;
const AXIS_Y = SECOND_BAR_Y + BAR_H + S3;
const TICK_LABEL_Y = AXIS_Y + S1 + S3;
const TIMER_LABEL_Y = TICK_LABEL_Y + S4;
const ASIDE_Y = TIMER_LABEL_Y + S4;
const HEIGHT = ASIDE_Y + S3;
const BOUNDARY_TOP = FIRST_BAR_Y - S2;

function at(seconds: number): number {
  return ORIGIN_X + seconds * SECOND_W;
}

function Row(
  { caption, captionY, focal, seconds, stopped }: {
    caption: string;
    captionY: number;
    focal?: boolean;
    seconds: number;
    stopped: string;
  },
) {
  const barY = captionY + S2;

  return (
    <g>
      <Label kind="caption" text={caption} x={ORIGIN_X} y={captionY} />
      <Chip
        h={BAR_H}
        tone={focal ? "focal" : undefined}
        w={seconds * SECOND_W}
        x={at(0)}
        y={barY}
      />
      <Label
        anchor="end"
        text={stopped}
        x={at(seconds) - S3}
        y={barY + TEXT_DROP}
      />
    </g>
  );
}

export default function HookTimers() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="When a script is stopped"
      height={HEIGHT}
      title="The two timers that stop a script, at 5 and 10 seconds"
    >
      <Row
        caption="Script waiting on a promise"
        captionY={FIRST_CAPTION_Y}
        seconds={INNER_TIMER}
        stopped="Stopped at 5 s"
      />
      <Row
        caption="Loop that never waits"
        captionY={SECOND_CAPTION_Y}
        focal
        seconds={OUTER_TIMER}
        stopped="Stopped at 10 s"
      />

      <Line d={`M${at(0)} ${AXIS_Y} L${at(OUTER_TIMER)} ${AXIS_Y}`} />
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
        label="Inner timer, inside the Worker"
        labelY={TIMER_LABEL_Y}
        top={BOUNDARY_TOP}
        x={at(INNER_TIMER)}
      />
      <Boundary
        bottom={AXIS_Y}
        label="Outer timer, on the server"
        labelY={TIMER_LABEL_Y}
        top={BOUNDARY_TOP}
        x={at(OUTER_TIMER)}
      />

      <Label
        kind="aside"
        text="Either way the sender gets status 500."
        x={ORIGIN_X}
        y={ASIDE_Y}
      />
    </Panel>
  );
}
