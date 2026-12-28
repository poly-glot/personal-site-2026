import { Chip, Line, Panel, S2, S3, S4, Wire } from "./parts.tsx";

const REASONS = [
  "Needs its own deploys",
  "Needs very different memory",
  "Written in another language",
  "Runs code from strangers",
];

const REASON_X = S3 + 1;
const REASON_W = 220;
const TOPS = REASONS.map((_, index) => 68 + index * (S4 + S2));
const MIDDLES = TOPS.map((top) => top + S4 / 2);
const REASON_RIGHT = REASON_X + REASON_W;
const BUS_X = REASON_RIGHT + S2;
const TARGET_X = BUS_X + S4;
const TARGET_W = 190;
const LAST = REASONS.length - 1;
const BUS_MIDDLE = (MIDDLES[0] + MIDDLES[LAST]) / 2;
const TARGET_Y = BUS_MIDDLE - S4 / 2;
const HEIGHT = TOPS[LAST] + S4 + S3;

const BUS = [
  ...MIDDLES.map((y) => `M${REASON_RIGHT} ${y} L${BUS_X} ${y}`),
  `M${BUS_X} ${MIDDLES[0]} L${BUS_X} ${MIDDLES[LAST]}`,
].join(" ");

export default function SplitReasons() {
  return (
    <Panel
      description="Any one of four reasons is enough to give a part its own service: its team needs to deploy it on its own schedule, it needs very different memory, it's written in another language, or it runs code from strangers."
      heading="Any one of these is a reason to split"
      height={HEIGHT}
      title="Any one of these is a reason to split"
    >
      {REASONS.map((reason, index) => (
        <Chip
          key={reason}
          plain
          text={reason}
          w={REASON_W}
          x={REASON_X}
          y={TOPS[index]}
        />
      ))}
      <Line d={BUS} />
      <Wire d={`M${BUS_X} ${BUS_MIDDLE} L${TARGET_X - 2} ${BUS_MIDDLE}`} />
      <Chip
        plain
        text="Its own service"
        tone="focal"
        w={TARGET_W}
        x={TARGET_X}
        y={TARGET_Y}
      />
    </Panel>
  );
}
