import {
  Chip,
  Label,
  Panel,
  S1,
  S2,
  S3,
  S4,
  type Tone,
  Wire,
} from "./parts.tsx";

interface Step {
  caption: string;
  text: string;
  tone?: Tone;
}

const STEPS: Step[] = [
  { caption: "Makes the image", text: "FLUX model" },
  { caption: "Runs the program", text: "Node server" },
  { caption: "Adds the manifest", text: "Rust program", tone: "focal" },
  { caption: "Goes to the user", text: "Signed image" },
];
const SIGNER = 2;

const CHIP_W = 97;
const CHIP_GAP = 30;
const CAPTION_Y = 68;
const CHIP_Y = CAPTION_Y + S2;
const MIDDLE = CHIP_Y + S4 / 2;
const KEY_Y = CHIP_Y + S4 + S4;
const HEIGHT = KEY_Y + S4 + S3;

const leftOf = (index: number) => S3 + index * (CHIP_W + CHIP_GAP);
const centreOf = (index: number) => leftOf(index) + CHIP_W / 2;

export default function SigningFlow() {
  return (
    <Panel
      description="The FLUX model makes the image and returns it to the Node server. The server runs the Rust program, which adds the manifest and signs it with a private key from Secret Manager. The signed image goes to the user."
      heading="How c2pa-demo signs a generated image"
      height={HEIGHT}
      title="How c2pa-demo signs a generated image"
    >
      {STEPS.map((step, index) => (
        <g key={step.text}>
          <Label
            anchor="middle"
            kind="caption"
            text={step.caption}
            x={centreOf(index)}
            y={CAPTION_Y}
          />
          <Chip
            plain
            text={step.text}
            tone={step.tone}
            w={CHIP_W}
            x={leftOf(index)}
            y={CHIP_Y}
          />
        </g>
      ))}
      {STEPS.slice(1).map((step, index) => (
        <Wire
          d={`M${leftOf(index) + CHIP_W} ${MIDDLE} L${
            leftOf(index + 1) - 2
          } ${MIDDLE}`}
          key={step.text}
        />
      ))}
      <Chip
        plain
        text="Private key"
        w={CHIP_W}
        x={leftOf(SIGNER)}
        y={KEY_Y}
      />
      <Label
        anchor="end"
        kind="caption"
        text="Kept in Secret Manager"
        x={leftOf(SIGNER) - S1}
        y={KEY_Y + S3}
      />
      <Wire
        d={`M${centreOf(SIGNER)} ${KEY_Y} L${centreOf(SIGNER)} ${
          CHIP_Y + S4 + 2
        }`}
      />
    </Panel>
  );
}
