import {
  Node,
  nodeHeight,
  Pair,
  Panel,
  S3,
  S4,
  type Tone,
  Wire,
} from "./parts.tsx";

interface Ending {
  description: string;
  heading: string;
  lines: readonly string[];
  step: number;
  title: string;
  tone: Tone;
}

const ENDINGS: readonly Ending[] = [
  {
    description:
      "A failure, then the lesson, then a check: something that changed and that I can go and look at.",
    heading: "It changed something",
    lines: ["Something I can", "go and look at"],
    step: 1,
    title: "A check",
    tone: "focal",
  },
  {
    description:
      "A failure, then the lesson, then nothing. Nothing has changed since, so it's just a story.",
    heading: "It changed nothing",
    lines: ["Nothing has", "changed since"],
    step: 2,
    title: "A story",
    tone: "ghost",
  },
];

const NODE_W = 136;
const NODE_Y = 68;
const NODE_H = nodeHeight(["one", "two"]);
const MIDDLE = NODE_Y + NODE_H / 2;
const LEFTS = [0, 1, 2].map((index) => S3 + 1 + index * (NODE_W + S4));
const HEIGHT = NODE_Y + NODE_H + S4;

const ARROWS = [0, 1].map((index) =>
  `M${LEFTS[index] + NODE_W} ${MIDDLE} L${LEFTS[index + 1] - 2} ${MIDDLE}`
);

function Outcome({ ending }: { ending: Ending }) {
  const { description, heading, lines, step, title, tone } = ending;

  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      step={step}
      title={heading}
    >
      <Node
        lines={["What it cost", "and who it hit"]}
        title="Failure"
        w={NODE_W}
        x={LEFTS[0]}
        y={NODE_Y}
      />
      <Node
        lines={["What they", "took from it"]}
        title="Lesson"
        w={NODE_W}
        x={LEFTS[1]}
        y={NODE_Y}
      />
      <Node
        lines={lines}
        title={title}
        tone={tone}
        w={NODE_W}
        x={LEFTS[2]}
        y={NODE_Y}
      />
      {ARROWS.map((d) => <Wire d={d} key={d} />)}
    </Panel>
  );
}

export default function LessonToCheck() {
  return (
    <Pair>
      {ENDINGS.map((ending) => (
        <Outcome
          ending={ending}
          key={ending.heading}
        />
      ))}
    </Pair>
  );
}
