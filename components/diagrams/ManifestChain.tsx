import {
  Label,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S1,
  S2,
  S3,
  S4,
  S5,
  Wire,
  Zone,
} from "./parts.tsx";

const EDITED = [
  "Edited with AI",
  "FLUX.1 Kontext",
  "Hash of this image",
  "Signature",
];
const ORIGINAL = [
  "Created by AI",
  "FLUX.1 schnell",
  "Hash of this image",
  "Signature",
];

const ZONE_W = PANEL_W - S3 * 2;
const ZONE_Y = S5;
const NODE_W = 185;
const NODE_Y = ZONE_Y + S4 + S2;
const NODE_H = nodeHeight(EDITED);
const EDITED_X = S3 * 2;
const ORIGINAL_X = PANEL_W - S3 * 2 - NODE_W;
const MIDDLE = NODE_Y + NODE_H / 2;
const ZONE_H = NODE_Y + NODE_H + S3 - ZONE_Y;
const HEIGHT = ZONE_Y + ZONE_H + S3;

export default function ManifestChain() {
  return (
    <Panel
      description="An image edited with AI holds two manifests. The edited image's manifest says that it was edited with AI, names the FLUX.1 Kontext model, and holds a hash of the image and a signature. It points to its parent, the original image's manifest, which says that the image was created by AI, names the FLUX.1 schnell model, and has its own hash and signature."
      heading="An AI edit keeps the original's manifest"
      height={HEIGHT}
      title="An AI edit keeps the original's manifest"
    >
      <Zone
        h={ZONE_H}
        label="Manifests in the edited file"
        w={ZONE_W}
        x={S3}
        y={ZONE_Y}
      />
      <Node
        lines={EDITED}
        title="Edited image"
        w={NODE_W}
        x={EDITED_X}
        y={NODE_Y}
      />
      <Node
        lines={ORIGINAL}
        title="Original image"
        tone="focal"
        w={NODE_W}
        x={ORIGINAL_X}
        y={NODE_Y}
      />
      <Wire
        d={`M${EDITED_X + NODE_W} ${MIDDLE} L${ORIGINAL_X - 2} ${MIDDLE}`}
      />
      <Label
        anchor="middle"
        text="Parent"
        x={PANEL_W / 2}
        y={MIDDLE - S1}
      />
    </Panel>
  );
}
