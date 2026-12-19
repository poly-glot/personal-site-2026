import {
  Label,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S1,
  S3,
  Wire,
  Zone,
} from "./parts.tsx";

const ZONE_X = S3;
const ZONE_Y = 81;
const ZONE_W = PANEL_W - S3 * 2;
const NODE_W = 150;
const NODE_Y = ZONE_Y + S3;
const SHIPPING = ["Calls tax"];
const TAX = ["Shouldn't call back"];
const NODE_H = nodeHeight(SHIPPING);
const LEFT_X = ZONE_X + S3 + 4;
const RIGHT_X = ZONE_X + ZONE_W - S3 - 4 - NODE_W;
const GAP_LEFT = LEFT_X + NODE_W;
const GAP_MIDDLE = (GAP_LEFT + RIGHT_X) / 2;
const DECLARED_Y = NODE_Y + NODE_H / 3;
const FLAGGED_Y = NODE_Y + (NODE_H * 2) / 3;
const ZONE_H = NODE_H + S3 * 2;
const HEIGHT = ZONE_Y + ZONE_H + S3;

export default function ModularMonolith() {
  return (
    <Panel
      description="One Rails app with two packages, shipping and tax. Shipping is declared as depending on tax, so its calls into tax are allowed. A call from tax back into shipping isn't declared, so Packwerk flags it."
      heading="A dependency inside one app"
      height={HEIGHT}
      title="A dependency inside one app"
    >
      <Label
        kind="caption"
        text="One Rails app, checked by Packwerk"
        x={ZONE_X}
        y={68}
      />
      <Zone h={ZONE_H} w={ZONE_W} x={ZONE_X} y={ZONE_Y} />
      <Node
        lines={SHIPPING}
        title="Shipping"
        w={NODE_W}
        x={LEFT_X}
        y={NODE_Y}
      />
      <Node
        lines={TAX}
        title="Tax"
        tone="focal"
        w={NODE_W}
        x={RIGHT_X}
        y={NODE_Y}
      />
      <Wire d={`M${GAP_LEFT} ${DECLARED_Y} L${RIGHT_X - 2} ${DECLARED_Y}`} />
      <Label
        anchor="middle"
        text="Declared"
        x={GAP_MIDDLE}
        y={DECLARED_Y - S1}
      />
      <Wire d={`M${RIGHT_X} ${FLAGGED_Y} L${GAP_LEFT + 2} ${FLAGGED_Y}`} />
      <Label
        anchor="middle"
        text="Undeclared, flagged"
        x={GAP_MIDDLE}
        y={FLAGGED_Y + S3 - 4}
      />
    </Panel>
  );
}
