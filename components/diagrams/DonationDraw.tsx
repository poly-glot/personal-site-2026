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
  "How the draw picks from the tickets sold. A dashed blue line marks the moment the draw is claimed. Tickets 1 to 70, sold before the claim and drawn as the subject, are in the draw. A late payment for tickets 71 to 75, drawn as a dashed empty outline, is not. The draw then picks a random number from 1 to 70 using the operating system's random source, draws again if the ticket has already won or its order was refunded, and records the winner, the method and who ran the draw.";

const ARROW_GAP = 2;
const X = S3;
const INNER = PANEL_W - 2 * S3;
const CENTRE = PANEL_W / 2;
const CHIP_H = S4;
const SOLD_W = 280;
const LATE_X = CENTRE + S4 + S3;
const LATE_W = PANEL_W - S3 - LATE_X;

const CAPTION_Y = 68;
const CHIP_Y = CAPTION_Y + S2;
const BOUNDARY_LABEL_Y = CHIP_Y + CHIP_H + S4;

const PICK_LINES = ["A number from 1 to 70 from the operating system"];
const CHECK_LINES = ["Already won, or order refunded? Draw again."];
const RECORD_LINES = ["The winner, the method and who ran the draw"];

const PICK_Y = BOUNDARY_LABEL_Y + S4;
const CHECK_Y = PICK_Y + nodeHeight(PICK_LINES) + S4;
const RECORD_Y = CHECK_Y + nodeHeight(CHECK_LINES) + S4;
const HEIGHT = RECORD_Y + nodeHeight(RECORD_LINES) + S3;

function drop(from: number, to: number): string {
  return `M${CENTRE} ${from} L${CENTRE} ${to - ARROW_GAP}`;
}

export default function DonationDraw() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="What the draw picks from"
      height={HEIGHT}
      title="The draw picks only from tickets sold before it is claimed"
    >
      <Wire d={drop(PICK_Y + nodeHeight(PICK_LINES), CHECK_Y)} />
      <Wire d={drop(CHECK_Y + nodeHeight(CHECK_LINES), RECORD_Y)} />

      <Label kind="caption" text="Sold before the claim" x={X} y={CAPTION_Y} />
      <Label kind="caption" text="Paid too late" x={LATE_X} y={CAPTION_Y} />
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
        text="Tickets 71 to 75"
        tone="ghost"
        w={LATE_W}
        x={LATE_X}
        y={CHIP_Y}
      />
      <Boundary
        bottom={CHIP_Y + CHIP_H}
        label="Draw claimed"
        labelY={BOUNDARY_LABEL_Y}
        top={CHIP_Y - S1}
        x={(X + SOLD_W + LATE_X) / 2}
      />

      <Node lines={PICK_LINES} title="Pick" w={INNER} x={X} y={PICK_Y} />
      <Node lines={CHECK_LINES} title="Check" w={INNER} x={X} y={CHECK_Y} />
      <Node lines={RECORD_LINES} title="Record" w={INNER} x={X} y={RECORD_Y} />
    </Panel>
  );
}
