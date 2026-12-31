import {
  type Glyph,
  Node,
  nodeHeight,
  Pair,
  Panel,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

interface Aside {
  lines: string[];
  title: string;
}

interface Stop {
  aside?: Aside;
  focal?: boolean;
  glyph: Glyph;
  line: string;
  title: string;
}

const READ_STOPS: Stop[] = [
  { glyph: "bubble", line: "No account needed.", title: "AI assistant" },
  { glyph: "exchange", line: "Calls the website's API.", title: "MCP server" },
  {
    aside: { lines: ["Pending and", "rejected links."], title: "Left out" },
    focal: true,
    glyph: "page",
    line: "Returns approved links.",
    title: "Website",
  },
  { glyph: "database", line: "Finds the links.", title: "dmozdb" },
];

const REVIEW_STOPS: Stop[] = [
  { glyph: "bubble", line: "Sends the admin's token.", title: "AI assistant" },
  {
    aside: { lines: ["No token, or not", "an admin's."], title: "Refused" },
    glyph: "exchange",
    line: "Checks the role in the token.",
    title: "MCP server",
  },
  {
    aside: { lines: ["The person isn't", "an admin now."], title: "Refused" },
    focal: true,
    glyph: "page",
    line: "Checks the role on the account.",
    title: "Website",
  },
  { glyph: "database", line: "Saves the decision.", title: "dmozdb" },
];

const ARROW_GAP = 2;
const X = S3;
const STOP_W = 270;
const STOP_H = nodeHeight([""]);
const PITCH = STOP_H + S4;
const CENTRE = X + STOP_W / 2;
const ASIDE_X = X + STOP_W + S4;
const ASIDE_W = 174;
const ASIDE_H = nodeHeight(["", ""]);
const HEIGHT = S5 + READ_STOPS.length * PITCH - S4 + S3;

function stopY(index: number): number {
  return S5 + index * PITCH;
}

function Route({ stops }: { stops: Stop[] }) {
  return (
    <>
      {stops.slice(1).map((stop, index) => (
        <Wire
          d={`M${CENTRE} ${stopY(index) + STOP_H} L${CENTRE} ${
            stopY(index + 1) - ARROW_GAP
          }`}
          key={stop.title}
        />
      ))}
      {stops.map((stop, index) => (
        <Node
          glyph={stop.glyph}
          key={stop.title}
          lines={[stop.line]}
          title={stop.title}
          tone={stop.focal ? "focal" : undefined}
          w={STOP_W}
          x={X}
          y={stopY(index)}
        />
      ))}
      {stops.map((stop, index) => {
        if (!stop.aside) return null;

        const middle = stopY(index) + STOP_H / 2;

        return (
          <g key={stop.title}>
            <Wire
              d={`M${X + STOP_W} ${middle} L${ASIDE_X - ARROW_GAP} ${middle}`}
            />
            <Node
              lines={stop.aside.lines}
              title={stop.aside.title}
              tone="ghost"
              w={ASIDE_W}
              x={ASIDE_X}
              y={middle - ASIDE_H / 2}
            />
          </g>
        );
      })}
    </>
  );
}

export default function AssistantCalls() {
  return (
    <Pair>
      <Panel
        description="An AI assistant with no account calls the MCP server, which calls the website's API. The website asks dmozdb for the links and returns the approved ones. Pending and rejected links are left out, drawn as a dashed box."
        heading="An assistant reads"
        height={HEIGHT}
        title="How an assistant's read reaches the directory"
      >
        <Route stops={READ_STOPS} />
      </Panel>
      <Panel
        description="An AI assistant sends an admin's token to the MCP server, which checks the role in the token and refuses a call with no token or without the admin role. The website then checks the role on the account, drawn as the subject, and refuses somebody who is no longer an admin. If both checks pass, dmozdb saves the decision."
        heading="An assistant reviews a link"
        height={HEIGHT}
        title="How an assistant's review of a link is checked twice"
      >
        <Route stops={REVIEW_STOPS} />
      </Panel>
    </Pair>
  );
}
