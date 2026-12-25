import { Chip, Guide, Label, Panel, S1, S2, S3, S4, Wire } from "./parts.tsx";

const BOX = 76;
const PART = S4;
const COLUMN_W = 160;
const CENTRES = [0, 1, 2].map((index) => S3 + COLUMN_W / 2 + index * COLUMN_W);
const BOX_Y = 102;
const RETURN_Y = BOX_Y - S2;
const RETURN_LABEL_Y = RETURN_Y - S1;
const MIDDLE = BOX_Y + BOX / 2;
const CAPTION_Y = BOX_Y + BOX + S3 + 4;
const HEIGHT = CAPTION_Y + S4;
const CAPTIONS = ["Day one", "Boundaries inside", "When there's a reason"];
const PULLED_LEFT = CENTRES[2] - BOX / 2 - S2;
const PART_X = PULLED_LEFT + BOX + S2;

function boxLeft(index: number): number {
  return index === 2 ? PULLED_LEFT : CENTRES[index] - BOX / 2;
}

function modules(left: number): string {
  const centre = left + BOX / 2;

  return `M${centre} ${BOX_Y} V${BOX_Y + BOX} M${left} ${MIDDLE} H${
    left + BOX
  }`;
}

const ARROWS = [0, 1].map((index) =>
  `M${boxLeft(index) + BOX} ${MIDDLE} L${boxLeft(index + 1) - 2} ${MIDDLE}`
);

const RETURN = `M${PART_X + PART / 2} ${MIDDLE - PART / 2} V${RETURN_Y} H${
  CENTRES[1]
} V${BOX_Y - 2}`;

export default function ShapeOverTime() {
  return (
    <Panel
      description="Three stages of one app. On day one it's a single box. As it grows, boundaries divide it into modules. When there's a reason, one part is pulled out next to it as its own service. An arrow runs back from that service to the app with boundaries, because a service can be merged back in."
      heading="How the shape changes over time"
      height={HEIGHT}
      title="How the shape changes over time"
    >
      {[0, 1, 2].map((index) => (
        <Chip h={BOX} key={index} w={BOX} x={boxLeft(index)} y={BOX_Y} />
      ))}
      <Guide d={modules(boxLeft(1))} />
      <Guide d={modules(boxLeft(2))} />
      <Wire d={`M${boxLeft(2) + BOX} ${MIDDLE} H${PART_X - 2}`} />
      <Chip
        h={PART}
        tone="focal"
        w={PART}
        x={PART_X}
        y={MIDDLE - PART / 2}
      />
      <Wire d={RETURN} />
      <Label
        anchor="middle"
        text="Can be merged back"
        x={(CENTRES[1] + PART_X + PART / 2) / 2}
        y={RETURN_LABEL_Y}
      />
      {ARROWS.map((d) => <Wire d={d} key={d} />)}
      {CAPTIONS.map((caption, index) => (
        <Label
          anchor="middle"
          key={caption}
          kind="caption"
          text={caption}
          x={CENTRES[index]}
          y={CAPTION_Y}
        />
      ))}
    </Panel>
  );
}
