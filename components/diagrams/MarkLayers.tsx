import {
  Chip,
  Label,
  Pair,
  Panel,
  PANEL_W,
  S2,
  S3,
  S4,
  S5,
  type Tone,
  Zone,
} from "./parts.tsx";

interface Layer {
  caption: string;
  text: string;
  tone?: Tone;
}

interface Stage {
  description: string;
  heading: string;
  layers: readonly [Layer, Layer];
}

const STAGES: Stage[] = [
  {
    description:
      "The image file as published carries two marks: signed metadata, which says who signed it and how it was made, and a watermark in the pixels, which a detector can find.",
    heading: "The image you publish",
    layers: [
      { caption: "Who signed it, how it was made", text: "Signed metadata" },
      { caption: "A detector can find it", text: "Watermark in the pixels" },
    ],
  },
  {
    description:
      "After a tool saves the image again, the signed metadata is gone unless the tool keeps it. The watermark is still in the pixels, because it is designed to survive that.",
    heading: "After a tool saves it again",
    layers: [
      {
        caption: "Gone, unless the tool keeps it",
        text: "Signed metadata",
        tone: "ghost",
      },
      {
        caption: "Designed to survive",
        text: "Watermark in the pixels",
        tone: "focal",
      },
    ],
  },
];

const ZONE_W = PANEL_W - S3 * 2;
const ZONE_Y = S5;
const CHIP_W = (ZONE_W - S3 * 3) / 2;
const CHIP_Y = ZONE_Y + S4 + S2;
const CAPTION_Y = CHIP_Y + S4 + S3;
const ZONE_H = CAPTION_Y + S3 - ZONE_Y;
const HEIGHT = ZONE_Y + ZONE_H + S3;

const leftOf = (index: number) => S3 * 2 + index * (CHIP_W + S3);

export default function MarkLayers() {
  return (
    <Pair>
      {STAGES.map((stage, step) => (
        <Panel
          description={stage.description}
          heading={stage.heading}
          height={HEIGHT}
          key={stage.heading}
          step={step + 1}
          title={stage.heading}
        >
          <Zone h={ZONE_H} label="Image file" w={ZONE_W} x={S3} y={ZONE_Y} />
          {stage.layers.map((layer, index) => (
            <g key={layer.text}>
              <Chip
                plain
                text={layer.text}
                tone={layer.tone}
                w={CHIP_W}
                x={leftOf(index)}
                y={CHIP_Y}
              />
              <Label
                anchor="middle"
                kind="caption"
                text={layer.caption}
                x={leftOf(index) + CHIP_W / 2}
                y={CAPTION_Y}
              />
            </g>
          ))}
        </Panel>
      ))}
    </Pair>
  );
}
