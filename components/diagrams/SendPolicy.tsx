import {
  Chip,
  Label,
  Line,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "Seven checks, in order, run before a quick send or an API send reaches the gateway. Country: one txtlocal sends to. Opt-out: the number has not opted out. Trial: not ended, or topped up. Balance: it covers the price. Daily cap: 500 by default. Sender: ready for that country. Verified: sandbox mode only. The gateway is only reached when all seven pass.";

const ARROW_GAP = 2;
const X = S3;
const BUS_X = X + S3;
const CHECK_X = BUS_X + S4;
const CHECK_W = 120;
const NOTE_X = CHECK_X + CHECK_W + S2;
const CHECK_H = S4;
const GATEWAY_W = PANEL_W - 2 * S3;
const GATEWAY_MIDDLE_X = X + GATEWAY_W / 2;
const GATEWAY_LINES = ["Only reached when all seven pass"];

const CHECKS = [
  { name: "Country", note: "One txtlocal sends to" },
  { name: "Opt-out", note: "The number hasn't opted out" },
  { name: "Trial", note: "Not ended, or topped up" },
  { name: "Balance", note: "It covers the price" },
  { name: "Daily cap", note: "500 by default" },
  { name: "Sender", note: "Ready for that country" },
  { name: "Verified", note: "Sandbox mode only" },
];

const CHECK_TOPS = CHECKS.map((_, index) => S5 + index * (CHECK_H + S2));
const CHECK_MIDDLES = CHECK_TOPS.map((top) => top + CHECK_H / 2);
const CHECKS_BOTTOM = CHECK_TOPS[CHECKS.length - 1] + CHECK_H;
const GATEWAY_Y = CHECKS_BOTTOM + S4;
const HEIGHT = GATEWAY_Y + nodeHeight(GATEWAY_LINES) + S3;

const STUBS = CHECK_MIDDLES.map(
  (middle) => `M${BUS_X} ${middle} L${CHECK_X} ${middle}`,
).join(" ");
const RAIL_Y = CHECKS_BOTTOM + S2;
const BUS = `M${BUS_X} ${
  CHECK_MIDDLES[0]
} L${BUS_X} ${RAIL_Y} L${GATEWAY_MIDDLE_X} ${RAIL_Y} L${GATEWAY_MIDDLE_X} ${
  GATEWAY_Y - ARROW_GAP
}`;

export default function SendPolicy() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Seven checks, in order"
      height={HEIGHT}
      title="The seven checks a quick send or an API send passes before the gateway"
    >
      <Wire d={BUS} />
      <Line d={STUBS} />

      {CHECKS.map((check, index) => (
        <g key={check.name}>
          <Chip
            h={CHECK_H}
            plain
            text={check.name}
            w={CHECK_W}
            x={CHECK_X}
            y={CHECK_TOPS[index]}
          />
          <Label
            kind="note"
            text={check.note}
            x={NOTE_X}
            y={CHECK_TOPS[index] + S3}
          />
        </g>
      ))}

      <Node
        lines={GATEWAY_LINES}
        title="Gateway"
        tone="focal"
        w={GATEWAY_W}
        x={X}
        y={GATEWAY_Y}
      />
    </Panel>
  );
}
