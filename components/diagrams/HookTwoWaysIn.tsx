import {
  Label,
  Node,
  nodeHeight,
  Pair,
  Panel,
  PANEL_W,
  S1,
  S2,
  S3,
  S5,
  Wire,
} from "./parts.tsx";

interface Stop {
  note: string;
  title: string;
}

interface Way {
  arrows: readonly [string, string];
  description: string;
  heading: string;
  stops: readonly [Stop, Stop, Stop];
  title: string;
}

const WEB_APP: Way = {
  arrows: ["Straight to Firestore", "If the rules allow it"],
  description:
    "The browser, signed in with Firebase Auth, writes a change to an endpoint straight to Firestore. The security rules, drawn as the subject, run inside Firestore and check who the user is and which fields are written. If they allow it, Firestore stores the change.",
  heading: "The web app edits an endpoint",
  stops: [
    { note: "Signed in with Firebase Auth", title: "Browser" },
    { note: "Check the user and the fields", title: "Security rules" },
    { note: "Stores the change", title: "Firestore" },
  ],
  title: "A change made in the web app is checked by the security rules",
};

const WEBHOOK: Way = {
  arrows: ["Through Firebase Hosting", "Skips the security rules"],
  description:
    "A service with no sign-in sends a webhook, which Firebase Hosting passes to the Deno server on Cloud Run. The server, drawn as the subject, makes four checks and runs the script. It writes the request record to Firestore, and that write skips the security rules.",
  heading: "A service sends a webhook",
  stops: [
    { note: "Has no sign-in", title: "Sender" },
    {
      note: "Makes four checks, then runs the script",
      title: "Deno server on Cloud Run",
    },
    { note: "Stores the request record", title: "Firestore" },
  ],
  title: "A webhook is checked by the Deno server",
};

const CHECKING_STOP = 1;
const ARROW_GAP = 2;
const X = S3;
const NODE_W = PANEL_W - 2 * S3;
const CENTRE = X + NODE_W / 2;
const NODE_H = nodeHeight([WEB_APP.stops[0].note]);
const PITCH = NODE_H + S5;
const FIRST_Y = S5;
const HEIGHT = FIRST_Y + WEB_APP.stops.length * PITCH - S5 + S3;

function stopY(index: number): number {
  return FIRST_Y + index * PITCH;
}

function WayIn({ way }: { way: Way }) {
  return (
    <Panel
      description={way.description}
      heading={way.heading}
      height={HEIGHT}
      title={way.title}
    >
      {way.arrows.map((label, index) => {
        const from = stopY(index) + NODE_H;
        const to = stopY(index + 1);

        return (
          <g key={label}>
            <Wire d={`M${CENTRE} ${from} L${CENTRE} ${to - ARROW_GAP}`} />
            <Label
              text={label}
              x={CENTRE + S2}
              y={(from + to) / 2 + S1 / 2}
            />
          </g>
        );
      })}
      {way.stops.map((stop, index) => (
        <Node
          key={stop.title}
          lines={[stop.note]}
          title={stop.title}
          tone={index === CHECKING_STOP ? "focal" : undefined}
          w={NODE_W}
          x={X}
          y={stopY(index)}
        />
      ))}
    </Panel>
  );
}

export default function HookTwoWaysIn() {
  return (
    <Pair>
      <WayIn way={WEB_APP} />
      <WayIn way={WEBHOOK} />
    </Pair>
  );
}
