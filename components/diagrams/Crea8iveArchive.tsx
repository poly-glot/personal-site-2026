import {
  Node,
  nodeHeight,
  Pair,
  Panel,
  PANEL_W,
  S3,
  S4,
  S5,
  type Tone,
  Wire,
} from "./parts.tsx";

interface Step {
  lines: readonly string[];
  row: number;
  title: string;
  tone?: Tone;
}

const SERVER_STEPS: readonly Step[] = [
  { lines: ["Every visit starts here"], row: 0, title: "A visitor asks" },
  {
    lines: ["Runs once for every visit"],
    row: 1,
    title: "PHP builds the page",
  },
  { lines: ["Built for this visit"], row: 3, title: "The visitor's page" },
];

const SAVED_STEPS: readonly Step[] = [
  { lines: ["Every deploy starts here"], row: 0, title: "I push to main" },
  {
    lines: ["Runs once for each page, on every deploy"],
    row: 1,
    title: "PHP builds all 52 pages",
    tone: "focal",
  },
  {
    lines: ["Stores the saved HTML"],
    row: 2,
    title: "Firebase Hosting",
  },
  { lines: ["The same file every time"], row: 3, title: "The visitor's page" },
];

const SERVER_TEXT =
  "On a PHP server: a visitor asks for a page, PHP runs and builds that page, and the visitor gets it. PHP runs once for every visit.";
const SAVED_TEXT =
  "Saved at deploy: a push to main starts a deploy, and PHP builds all 52 pages, drawn as the subject. It runs once for each page on every deploy. Firebase Hosting stores the saved HTML, and every visitor gets the same file.";

const ARROW_GAP = 2;
const X = S3;
const INNER = PANEL_W - 2 * S3;
const CENTRE = X + INNER / 2;
const NODE_H = nodeHeight([""]);
const PITCH = NODE_H + S4;
const HEIGHT = S5 + 4 * PITCH - S4 + S3;

function rowY(row: number): number {
  return S5 + row * PITCH;
}

function Flow({ steps }: { steps: readonly Step[] }) {
  return (
    <>
      {steps.slice(1).map((step, index) => (
        <Wire
          d={`M${CENTRE} ${rowY(steps[index].row) + NODE_H} L${CENTRE} ${
            rowY(step.row) - ARROW_GAP
          }`}
          key={step.title}
        />
      ))}
      {steps.map(({ lines, row, title, tone }) => (
        <Node
          key={title}
          lines={lines}
          title={title}
          tone={tone}
          w={INNER}
          x={X}
          y={rowY(row)}
        />
      ))}
    </>
  );
}

export default function Crea8iveArchive() {
  return (
    <Pair>
      <Panel
        description={SERVER_TEXT}
        heading="On a PHP server"
        height={HEIGHT}
        step={1}
        title="The site on a PHP server"
      >
        <Flow steps={SERVER_STEPS} />
      </Panel>
      <Panel
        description={SAVED_TEXT}
        heading="Saved at each deploy"
        height={HEIGHT}
        step={2}
        title="The site as saved pages"
      >
        <Flow steps={SAVED_STEPS} />
      </Panel>
    </Pair>
  );
}
