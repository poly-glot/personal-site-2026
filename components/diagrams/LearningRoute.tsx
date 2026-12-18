import {
  Chip,
  Label,
  Line,
  Panel,
  Person,
  personHeight,
  S1,
  S3,
  S4,
  type Tone,
  Wire,
} from "./parts.tsx";

interface Step {
  text: string;
  tone?: Tone;
}

const OUT: readonly Step[] = [
  { text: "Read the docs" },
  { text: "Built a small test" },
  { text: "It didn't work", tone: "ghost" },
];

const BACK: readonly Step[] = [
  { text: "It worked" },
  { text: "Tried again" },
  { text: "Found out why", tone: "focal" },
];

const CHIP_W = 136;
const CHIP_GAP = S4;
const HEAD_R = S3 - 4;
const LEFTS = OUT.map((_, index) => S3 + 1 + index * (CHIP_W + CHIP_GAP));
const CENTRES = LEFTS.map((left) => left + CHIP_W / 2);
const OUT_Y = 68;
const BACK_Y = OUT_Y + S4 + S4;
const OUT_MIDDLE = OUT_Y + S4 / 2;
const BACK_MIDDLE = BACK_Y + S4 / 2;
const LAST = CENTRES[2];
const HELP_TOP = BACK_Y + S4;
const HEAD_Y = HELP_TOP + S4 + HEAD_R;
const NAME_Y = HEAD_Y - HEAD_R + personHeight() + S3;
const HEIGHT = NAME_Y + S4;

const FORWARD = [0, 1].map((index) =>
  `M${LEFTS[index] + CHIP_W} ${OUT_MIDDLE} L${
    LEFTS[index + 1] - 2
  } ${OUT_MIDDLE}`
);
const BACKWARD = [2, 1].map((index) =>
  `M${LEFTS[index]} ${BACK_MIDDLE} L${
    LEFTS[index - 1] + CHIP_W + 2
  } ${BACK_MIDDLE}`
);

function Row({ steps, y }: { steps: readonly Step[]; y: number }) {
  return (
    <g>
      {steps.map((step, index) => (
        <Chip
          key={step.text}
          plain
          text={step.text}
          tone={step.tone}
          w={CHIP_W}
          x={LEFTS[index]}
          y={y}
        />
      ))}
    </g>
  );
}

export default function LearningRoute() {
  return (
    <Panel
      description="The route someone takes with a new framework. They read the docs, built a small test and it didn't work. They found out why, asking someone who knew, then tried again and it worked."
      heading="The moment it didn't work"
      height={HEIGHT}
      title="The moment it didn't work"
    >
      <Row steps={OUT} y={OUT_Y} />
      <Row steps={BACK} y={BACK_Y} />
      {FORWARD.map((d) => <Wire d={d} key={d} />)}
      <Wire d={`M${LAST} ${OUT_Y + S4} L${LAST} ${BACK_Y - 2}`} />
      {BACKWARD.map((d) => <Wire d={d} key={d} />)}
      <Line d={`M${LAST} ${HELP_TOP} L${LAST} ${HEAD_Y - HEAD_R}`} />
      <Label
        anchor="end"
        text="Asked for help"
        x={LAST - S1}
        y={HELP_TOP + S4 / 2 + 4}
      />
      <Person x={LAST} y={HEAD_Y} />
      <Label
        anchor="middle"
        kind="caption"
        text="Someone who knew"
        x={LAST}
        y={NAME_Y}
      />
    </Panel>
  );
}
