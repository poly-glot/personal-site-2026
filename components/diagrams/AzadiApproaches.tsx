import {
  Label,
  NARROW_W,
  Node,
  nodeHeight,
  Panel,
  S3,
  S4,
  S5,
  type Tone,
  Trio,
  Wire,
} from "./parts.tsx";

interface Step {
  lines: readonly [string, string];
  title: string;
  tone?: Tone;
}

interface Approach {
  description: string;
  foot: string;
  heading: string;
  steps: readonly [Step, Step, Step];
}

const APPROACHES: readonly Approach[] = [
  {
    description:
      "A server that starts faster changes the first of three steps, drawn as the subject. Go is listening after 0.5 seconds and Spring Boot after 2.8. Cloud Run still doesn't ask until five seconds in, so the first page still takes over five seconds. I've built this one: it's the Go, Spring Boot and Helidon builds.",
    foot: "Built, in Go and twice in Java.",
    heading: "A server that starts faster",
    steps: [
      {
        lines: ["Go listens after 0.5 s and", "Spring Boot after 2.8 s."],
        title: "The server starts",
        tone: "focal",
      },
      {
        lines: ["Not until five seconds in,", "the same as before."],
        title: "Cloud Run asks",
      },
      {
        lines: ["It still takes more than", "five seconds."],
        title: "The first page",
      },
    ],
  },
  {
    description:
      "One instance that never stops takes the first step away. The server is already running, which is drawn as the subject. Cloud Run has nothing to ask, so that step is a dashed outline. The first page comes straight away, unless Google has restarted the instance. I haven't built this one. It costs about £10 a month or more.",
    foot: "Not built. About £10 a month or more.",
    heading: "One instance that never stops",
    steps: [
      {
        lines: ["It's already running, so", "nothing has to start."],
        title: "No start",
        tone: "focal",
      },
      {
        lines: ["The instance passed its", "check long ago."],
        title: "No check to wait for",
        tone: "ghost",
      },
      {
        lines: ["Straight away, unless Google", "has restarted the instance."],
        title: "The first page",
      },
    ],
  },
  {
    description:
      "A check that asks sooner changes the second step. The server takes as long to start as it did before. Cloud Run asks straight away and then every second, which is drawn as the subject. The first page comes after 1.2 seconds on Go and 3.6 on Spring Boot. I've built this one, for Azadi and for the website you're reading.",
    foot: "Built, for Azadi and this website.",
    heading: "A check that asks sooner",
    steps: [
      {
        lines: ["It takes as long as it", "did before."],
        title: "The server starts",
      },
      {
        lines: ["Straight away, and then", "every second."],
        title: "Cloud Run asks",
        tone: "focal",
      },
      {
        lines: ["After 1.2 s on Go and", "3.6 s on Spring Boot."],
        title: "The first page",
      },
    ],
  },
];

const ARROW_GAP = 2;
const INNER = NARROW_W - 2 * S3;
const CENTRE = NARROW_W / 2;
const STEP_H = nodeHeight(APPROACHES[0].steps[0].lines);
const STEP_PITCH = STEP_H + S4;
const FOOT_Y = S5 + 3 * STEP_PITCH;
const HEIGHT = FOOT_Y + S3;

function stepY(index: number): number {
  return S5 + index * STEP_PITCH;
}

function ApproachPanel({ approach }: { approach: Approach }) {
  return (
    <Panel
      description={approach.description}
      heading={approach.heading}
      height={HEIGHT}
      narrow
      title={approach.heading}
    >
      {approach.steps.map((step, index) => (
        <g key={step.title}>
          {index > 0 && (
            <Wire
              d={`M${CENTRE} ${stepY(index) - S4} V${stepY(index) - ARROW_GAP}`}
            />
          )}
          <Node {...step} w={INNER} x={S3} y={stepY(index)} />
        </g>
      ))}
      <Label kind="aside" text={approach.foot} x={S3} y={FOOT_Y} />
    </Panel>
  );
}

export default function AzadiApproaches() {
  return (
    <Trio>
      {APPROACHES.map((approach) => (
        <ApproachPanel approach={approach} key={approach.heading} />
      ))}
    </Trio>
  );
}
