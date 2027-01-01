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
  title: string;
  tone?: Tone;
}

const TITLE_FIRST: readonly Step[] = [
  {
    lines: ["Only the default title is set"],
    title: "Print the title",
    tone: "focal",
  },
  {
    lines: ["The template works out the page's name"],
    title: "Run the page",
  },
  { lines: ["Too late to change the title"], title: "Print the page" },
];

const PAGE_FIRST: readonly Step[] = [
  {
    lines: ["The template sets a title from the name"],
    title: "Run the page, hold its HTML",
  },
  {
    lines: ["The title of this page"],
    title: "Print the title",
    tone: "focal",
  },
  { lines: ["The HTML that was held"], title: "Print the page" },
];

const TITLE_FIRST_TEXT =
  "As the site runs, in three steps. The layout prints the title, drawn as the subject, when only the default title is set. Then it runs the page, where the template works out the page's name. Then the page is printed, too late to change the title.";
const PAGE_FIRST_TEXT =
  "With the page run first, in three steps. The layout runs the page and holds its HTML, and the template sets a title from the page's name. Then the layout prints the title of this page, drawn as the subject. Then it prints the HTML that was held.";

const ARROW_GAP = 2;
const X = S3;
const INNER = PANEL_W - 2 * S3;
const CENTRE = X + INNER / 2;
const NODE_H = nodeHeight([""]);
const PITCH = NODE_H + S4;
const HEIGHT = S5 + 3 * PITCH - S4 + S3;

function rowY(row: number): number {
  return S5 + row * PITCH;
}

function Order({ steps }: { steps: readonly Step[] }) {
  return (
    <>
      {steps.slice(1).map((step, index) => (
        <Wire
          d={`M${CENTRE} ${rowY(index) + NODE_H} L${CENTRE} ${
            rowY(index + 1) - ARROW_GAP
          }`}
          key={step.title}
        />
      ))}
      {steps.map(({ lines, title, tone }, index) => (
        <Node
          key={title}
          lines={lines}
          title={title}
          tone={tone}
          w={INNER}
          x={X}
          y={rowY(index)}
        />
      ))}
    </>
  );
}

export default function Crea8iveTitle() {
  return (
    <Pair>
      <Panel
        description={TITLE_FIRST_TEXT}
        heading="As the site runs"
        height={HEIGHT}
        title="The title is printed before the page runs"
      >
        <Order steps={TITLE_FIRST} />
      </Panel>
      <Panel
        description={PAGE_FIRST_TEXT}
        heading="With the page run first"
        height={HEIGHT}
        title="The page runs before the title is printed"
      >
        <Order steps={PAGE_FIRST} />
      </Panel>
    </Pair>
  );
}
