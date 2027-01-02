import {
  Chip,
  Label,
  Node,
  nodeHeight,
  Pair,
  Panel,
  PANEL_W,
  S1,
  S2,
  S3,
  S4,
  S5,
  type Tone,
  Wire,
} from "./parts.tsx";

const RUNNING_TEXT =
  "A visit to the Spring Boot build when an instance is already running. The customer asks for the login page, Cloud Run passes the request straight on, and the server answers. A blue bar at the foot shows how long the customer waits: 0.2 seconds.";

const STOPPED_TEXT =
  "A visit to the Spring Boot build when no instance is running. The customer asks for the login page. Cloud Run, drawn as the subject, starts an instance and holds the request until it's ready. The server starts, and then answers. A blue bar at the foot, on the same scale, shows how long the customer waits: 5.4 seconds.";

interface Step {
  lines: readonly string[];
  title: string;
  tone?: Tone;
}

interface Visit {
  cloudRun: Step;
  description: string;
  heading: string;
  seconds: number;
  server: Step;
}

const CUSTOMER: Step = {
  lines: ["Asks for the login page."],
  title: "Customer",
};

const VISITS: readonly Visit[] = [
  {
    cloudRun: {
      lines: ["Passes the request straight on."],
      title: "Cloud Run",
    },
    description: RUNNING_TEXT,
    heading: "An instance is running",
    seconds: 0.2,
    server: { lines: ["Answers."], title: "Spring Boot" },
  },
  {
    cloudRun: {
      lines: ["Starts an instance, and holds the request until it's ready."],
      title: "Cloud Run",
      tone: "focal",
    },
    description: STOPPED_TEXT,
    heading: "No instance is running",
    seconds: 5.4,
    server: { lines: ["Starts, and then answers."], title: "Spring Boot" },
  },
];

const ARROW_GAP = 2;
const INNER = PANEL_W - 2 * S3;
const CENTRE = PANEL_W / 2;
const STEP_H = nodeHeight(CUSTOMER.lines);
const STEP_PITCH = STEP_H + S4;
const STEPS_BOTTOM = S5 + 3 * STEP_PITCH - S4;

const SCALE_SECONDS = 6;
const SECOND_W = INNER / SCALE_SECONDS;
const WAIT_CAPTION_Y = STEPS_BOTTOM + S4;
const WAIT_Y = WAIT_CAPTION_Y + S2;
const WAIT_H = S1;
const HEIGHT = WAIT_Y + WAIT_H + S3;

function stepY(index: number): number {
  return S5 + index * STEP_PITCH;
}

function VisitPanel({ visit }: { visit: Visit }) {
  const steps = [CUSTOMER, visit.cloudRun, visit.server];

  return (
    <Panel
      description={visit.description}
      heading={visit.heading}
      height={HEIGHT}
      title={`A visit to the login page: ${visit.heading.toLowerCase()}`}
    >
      {steps.map((step, index) => (
        <g key={step.title}>
          {index > 0 && (
            <Wire
              d={`M${CENTRE} ${stepY(index) - S4} V${stepY(index) - ARROW_GAP}`}
            />
          )}
          <Node {...step} w={INNER} x={S3} y={stepY(index)} />
        </g>
      ))}

      <Label
        kind="caption"
        text={`The customer waits ${visit.seconds} s`}
        x={S3}
        y={WAIT_CAPTION_Y}
      />
      <Chip
        h={WAIT_H}
        tone="focal"
        w={visit.seconds * SECOND_W}
        x={S3}
        y={WAIT_Y}
      />
    </Panel>
  );
}

export default function AzadiFirstVisit() {
  return (
    <Pair>
      {VISITS.map((visit) => <VisitPanel key={visit.heading} visit={visit} />)}
    </Pair>
  );
}
