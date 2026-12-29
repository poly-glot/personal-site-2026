import { Chip, Label, Panel, S1, S2, S3, S4, Wire } from "./parts.tsx";

const STATES = [
  { caption: "Calls go through", text: "Closed" },
  { caption: "No calls are made", text: "Open", tone: "focal" as const },
  { caption: "One call is tried", text: "Half-open" },
];

const CHIP_W = 110;
const CHIP_GAP = 74;
const LEFTS = STATES.map((_, index) => S3 + 1 + index * (CHIP_W + CHIP_GAP));
const CENTRES = LEFTS.map((left) => left + CHIP_W / 2);

const CAPTION_Y = 68;
const CHIP_Y = CAPTION_Y + S2;
const MIDDLE = CHIP_Y + S4 / 2;
const BOTTOM = CHIP_Y + S4;
const FAILED_Y = BOTTOM + S4;
const WORKED_Y = FAILED_Y + S4;
const HEIGHT = WORKED_Y + S4;

function returnPath(fromX: number, toX: number, y: number): string {
  return `M${fromX} ${BOTTOM} L${fromX} ${y} L${toX} ${y} L${toX} ${
    BOTTOM + 2
  }`;
}

const FORWARD = ["5 failures", "1 minute"];

const RETURNS = [
  {
    d: returnPath(CENTRES[2] - S2, CENTRES[1], FAILED_Y),
    label: "It fails",
    x: (CENTRES[1] + CENTRES[2]) / 2,
    y: FAILED_Y - S1,
  },
  {
    d: returnPath(CENTRES[2] + S2, CENTRES[0], WORKED_Y),
    label: "It works",
    x: (CENTRES[0] + CENTRES[1]) / 2,
    y: WORKED_Y - S1,
  },
];

export default function CircuitBreaker() {
  return (
    <Panel
      description="A circuit breaker has three states. Closed lets calls go through. After 5 failures it moves to open, where no calls are made. After 1 minute it moves to half-open and tries one call. If that call fails it goes back to open, and if it works it goes back to closed."
      heading="A breaker in front of the payments service"
      height={HEIGHT}
      title="The three states of a circuit breaker"
    >
      {STATES.map((state, index) => (
        <g key={state.text}>
          <Label
            anchor="middle"
            kind="caption"
            text={state.caption}
            x={CENTRES[index]}
            y={CAPTION_Y}
          />
          <Chip
            plain
            text={state.text}
            tone={state.tone}
            w={CHIP_W}
            x={LEFTS[index]}
            y={CHIP_Y}
          />
        </g>
      ))}
      {FORWARD.map((label, index) => (
        <g key={label}>
          <Wire
            d={`M${LEFTS[index] + CHIP_W} ${MIDDLE} L${
              LEFTS[index + 1] - 2
            } ${MIDDLE}`}
          />
          <Label
            anchor="middle"
            text={label}
            x={LEFTS[index] + CHIP_W + CHIP_GAP / 2}
            y={MIDDLE - S1}
          />
        </g>
      ))}
      {RETURNS.map((way) => (
        <g key={way.label}>
          <Wire d={way.d} />
          <Label
            anchor="middle"
            text={way.label}
            x={way.x}
            y={way.y}
          />
        </g>
      ))}
    </Panel>
  );
}
