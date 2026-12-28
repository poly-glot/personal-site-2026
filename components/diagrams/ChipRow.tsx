import { Chip, Label, Panel, S3, S4, type Tone, Wire } from "./parts.tsx";

export interface ChipStep {
  caption: string;
  text: string;
  tone?: Tone;
}

export interface ChipFlow {
  description: string;
  heading: string;
  steps: readonly [ChipStep, ChipStep, ChipStep];
}

const CHIP_W = 125;
const CHIP_GAP = 51;
const CHIP_Y = 68;
const MIDDLE = CHIP_Y + S4 / 2;
const CAPTION_Y = CHIP_Y + S4 + S3 + 4;
const HEIGHT = CAPTION_Y + S3;

const leftOf = (index: number) => S3 + 1 + index * (CHIP_W + CHIP_GAP);

export default function ChipRow({ flow }: { flow: ChipFlow }) {
  return (
    <Panel
      description={flow.description}
      heading={flow.heading}
      height={HEIGHT}
      title={flow.heading}
    >
      {flow.steps.map((step, index) => (
        <g key={step.text}>
          <Chip
            plain
            text={step.text}
            tone={step.tone}
            w={CHIP_W}
            x={leftOf(index)}
            y={CHIP_Y}
          />
          <Label
            anchor="middle"
            kind="caption"
            text={step.caption}
            x={leftOf(index) + CHIP_W / 2}
            y={CAPTION_Y}
          />
        </g>
      ))}
      {[1, 2].map((index) => (
        <Wire
          d={`M${leftOf(index) - CHIP_GAP} ${MIDDLE} L${
            leftOf(index) - 2
          } ${MIDDLE}`}
          key={index}
        />
      ))}
    </Panel>
  );
}
