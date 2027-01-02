import {
  Boundary,
  Chip,
  Label,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S1,
  S2,
  S3,
  S4,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "How the draw picks from the tickets sold. A dashed blue line marks the moment the draw starts. Tickets 1 to 70, sold before the draw and shown as the subject, are in the draw. Any ticket above 70, shown as a dashed empty outline, is not. Then, for each prize, the draw picks a random ticket number from 1 to 70. If that ticket has already won or its order was refunded, an arrow leads back from the check to the pick, and it picks again. Otherwise it records the winning ticket, its order and its prize.";

const ARROW_GAP = 2;
const X = S3;
const INNER = PANEL_W - 2 * S3;
const CENTRE = PANEL_W / 2;
const NODE_W = INNER - S4;
const NODE_CENTRE = X + NODE_W / 2;
const NODE_RIGHT = X + NODE_W;
const LANE_X = NODE_RIGHT + S3;
const CHIP_H = S4;
const SOLD_W = 280;
const LATE_X = CENTRE + S4 + S3;
const LATE_W = PANEL_W - S3 - LATE_X;

const CAPTION_Y = 68;
const CHIP_Y = CAPTION_Y + S2;
const BOUNDARY_LABEL_Y = CHIP_Y + CHIP_H + S4;

const PICK_LINES = ["A random ticket number from 1 to 70"];
const CHECK_LINES = ["Already won, or order refunded? Pick again."];
const RECORD_LINES = ["The winning ticket, its order and its prize"];

const EACH_PRIZE_Y = BOUNDARY_LABEL_Y + S4;
const PICK_Y = EACH_PRIZE_Y + S2;
const CHECK_Y = PICK_Y + nodeHeight(PICK_LINES) + S4;
const RECORD_Y = CHECK_Y + nodeHeight(CHECK_LINES) + S4;
const HEIGHT = RECORD_Y + nodeHeight(RECORD_LINES) + S3;

const PICK_MIDDLE = PICK_Y + nodeHeight(PICK_LINES) / 2;
const CHECK_MIDDLE = CHECK_Y + nodeHeight(CHECK_LINES) / 2;
const PICK_AGAIN =
  `M${NODE_RIGHT} ${CHECK_MIDDLE} H${LANE_X} V${PICK_MIDDLE} H${
    NODE_RIGHT + ARROW_GAP
  }`;

function drop(from: number, to: number): string {
  return `M${NODE_CENTRE} ${from} L${NODE_CENTRE} ${to - ARROW_GAP}`;
}

export default function DonationDraw() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="How the draw picks a winner"
      height={HEIGHT}
      title="The draw picks only from tickets sold before it starts"
    >
      <Wire d={drop(PICK_Y + nodeHeight(PICK_LINES), CHECK_Y)} />
      <Wire d={drop(CHECK_Y + nodeHeight(CHECK_LINES), RECORD_Y)} />
      <Wire d={PICK_AGAIN} />

      <Label kind="caption" text="Sold before the draw" x={X} y={CAPTION_Y} />
      <Label kind="caption" text="Not in the draw" x={LATE_X} y={CAPTION_Y} />
      <Chip
        h={CHIP_H}
        plain
        text="Tickets 1 to 70"
        tone="focal"
        w={SOLD_W}
        x={X}
        y={CHIP_Y}
      />
      <Chip
        h={CHIP_H}
        plain
        text="Above 70"
        tone="ghost"
        w={LATE_W}
        x={LATE_X}
        y={CHIP_Y}
      />
      <Boundary
        bottom={CHIP_Y + CHIP_H}
        label="The draw starts here"
        labelY={BOUNDARY_LABEL_Y}
        top={CHIP_Y - S1}
        x={(X + SOLD_W + LATE_X) / 2}
      />

      <Label kind="caption" text="For each prize" x={X} y={EACH_PRIZE_Y} />
      <Node lines={PICK_LINES} title="Pick" w={NODE_W} x={X} y={PICK_Y} />
      <Node lines={CHECK_LINES} title="Check" w={NODE_W} x={X} y={CHECK_Y} />
      <Node lines={RECORD_LINES} title="Record" w={NODE_W} x={X} y={RECORD_Y} />
    </Panel>
  );
}
