import {
  Boundary,
  Canvas,
  Label,
  Node,
  S1,
  S2,
  S3,
  S4,
  S5,
  sheetNodeHeight,
  Wire,
  Zone,
} from "./parts.tsx";

const DESCRIPTION =
  "Stripe, GitHub, Slack and any other service send webhooks to Firebase Hosting, which passes /w/** and /api/** across the trust boundary to a Deno server on Cloud Run. The server takes any method on /w/{id} from anyone and needs a token on /api/**. It runs each script in a sandbox Worker, drawn as the subject: one Worker per request, seven permissions switched off, stopped at 10 seconds at the latest, and a failure returns status 500. The server writes the record to Firestore. The developer loads the React app from Hosting, signs in with Firebase Auth by Google, email or as a guest with six demo endpoints, and reads only their own data in Firestore, whose rules deny by default.";

const SHEET_W = 1600;
const MARGIN = 40;
const ZONE_INSET = 30;
const LABEL_GAP = 120;
const ARROW_GAP = 2;

const OUTSIDE_NODE_W = 280;
const FIREBASE_NODE_W = 380;
const CLOUD_NODE_W = 420;
const OUTSIDE_W = OUTSIDE_NODE_W + 2 * ZONE_INSET;
const FIREBASE_W = FIREBASE_NODE_W + 2 * ZONE_INSET;
const CLOUD_W = CLOUD_NODE_W + 2 * ZONE_INSET;

const OUTSIDE_X = MARGIN;
const OUTSIDE_RIGHT = OUTSIDE_X + OUTSIDE_W;
const FIREBASE_X = OUTSIDE_RIGHT + LABEL_GAP;
const FIREBASE_RIGHT = FIREBASE_X + FIREBASE_W;
const CLOUD_X = SHEET_W - MARGIN - CLOUD_W;
const BOUNDARY_X = (FIREBASE_RIGHT + CLOUD_X) / 2;
const RETURN_X = (BOUNDARY_X + CLOUD_X) / 2;

const OUTSIDE_NODE_X = OUTSIDE_X + ZONE_INSET;
const OUTSIDE_NODE_RIGHT = OUTSIDE_NODE_X + OUTSIDE_NODE_W;
const OUTSIDE_CENTRE = OUTSIDE_NODE_X + OUTSIDE_NODE_W / 2;
const FIREBASE_NODE_X = FIREBASE_X + ZONE_INSET;
const FIREBASE_NODE_RIGHT = FIREBASE_NODE_X + FIREBASE_NODE_W;
const FIREBASE_CENTRE = FIREBASE_NODE_X + FIREBASE_NODE_W / 2;
const CLOUD_NODE_X = CLOUD_X + ZONE_INSET;
const CLOUD_CENTRE = CLOUD_NODE_X + CLOUD_NODE_W / 2;

const SENDERS_LINES = [
  "Stripe, GitHub, Slack, or any",
  "service that sends one.",
];
const DEVELOPER_LINES = ["The React app in a browser."];
const HOSTING_LINES = [
  "Serves the app. Passes /w/** and",
  "/api/** to Cloud Run.",
];
const AUTH_LINES = ["Google, email, or a guest with", "six demo endpoints."];
const FIRESTORE_LINES = [
  "Users, endpoints and records. Rules",
  "deny by default, owner only.",
];
const SERVER_LINES = [
  "Deno and Hono. /w/{id} takes any",
  "method from anyone. /api/** needs",
  "a token.",
];
const SANDBOX_LINES = [
  "One Worker per request. Seven",
  "permissions switched off. Stopped",
  "at 10 seconds at the latest.",
  "A failure returns status 500.",
];

const ZONE_Y = MARGIN;
const SENDERS_Y = ZONE_Y + S5 + S3;
const SENDERS_MIDDLE = SENDERS_Y + sheetNodeHeight(SENDERS_LINES) / 2;
const HOSTING_Y = SENDERS_MIDDLE + S5 + S3;
const HOSTING_MIDDLE = HOSTING_Y + sheetNodeHeight(HOSTING_LINES) / 2;
const HOSTING_BOTTOM = HOSTING_Y + sheetNodeHeight(HOSTING_LINES);
const AUTH_Y = HOSTING_BOTTOM + S5;
const AUTH_MIDDLE = AUTH_Y + sheetNodeHeight(AUTH_LINES) / 2;
const AUTH_BOTTOM = AUTH_Y + sheetNodeHeight(AUTH_LINES);
const FIRESTORE_Y = AUTH_BOTTOM + S5;
const FIRESTORE_MIDDLE = FIRESTORE_Y + sheetNodeHeight(FIRESTORE_LINES) / 2;
const FIRESTORE_BOTTOM = FIRESTORE_Y + sheetNodeHeight(FIRESTORE_LINES);
const DEVELOPER_Y = AUTH_MIDDLE - sheetNodeHeight(DEVELOPER_LINES) / 2;
const DEVELOPER_BOTTOM = DEVELOPER_Y + sheetNodeHeight(DEVELOPER_LINES);
const SERVER_Y = HOSTING_MIDDLE + S5 + S3;
const SERVER_MIDDLE = SERVER_Y + sheetNodeHeight(SERVER_LINES) / 2;
const SERVER_BOTTOM = SERVER_Y + sheetNodeHeight(SERVER_LINES);
const SANDBOX_Y = SERVER_BOTTOM + S5 + S3;
const SANDBOX_BOTTOM = SANDBOX_Y + sheetNodeHeight(SANDBOX_LINES);
const RECORD_Y = FIRESTORE_BOTTOM + S4;
const RECORD_LABEL_Y = RECORD_Y + S3 + S1;
const ZONE_BOTTOM = Math.max(SANDBOX_BOTTOM, RECORD_LABEL_Y) + S4;
const ZONE_H = ZONE_BOTTOM - ZONE_Y;
const BOUNDARY_LABEL_Y = ZONE_BOTTOM - S3;
const HEIGHT = ZONE_BOTTOM + ZONE_Y;

const GAP_LABEL_X = OUTSIDE_RIGHT + S1;
const BESIDE_DROP = S1;

function across(y: number, fromX: number, toX: number): string {
  return `M${fromX} ${y} L${toX - ARROW_GAP} ${y}`;
}

function besideY(top: number, bottom: number): number {
  return (top + bottom) / 2 + BESIDE_DROP;
}

export default function TrustBoundary() {
  return (
    <Canvas
      description={DESCRIPTION}
      title="HookLab's trust boundary"
      viewBox={`0 0 ${SHEET_W} ${HEIGHT}`}
    >
      <Zone
        h={ZONE_H}
        label="Outside"
        w={OUTSIDE_W}
        x={OUTSIDE_X}
        y={ZONE_Y}
      />
      <Zone
        h={ZONE_H}
        label="Firebase · ordinary parts"
        w={FIREBASE_W}
        x={FIREBASE_X}
        y={ZONE_Y}
      />
      <Zone
        h={ZONE_H}
        label="Cloud Run · the dangerous job"
        w={CLOUD_W}
        x={CLOUD_X}
        y={ZONE_Y}
      />
      <Boundary
        bottom={ZONE_BOTTOM}
        label="Trust boundary"
        labelY={BOUNDARY_LABEL_Y}
        top={ZONE_Y}
        x={BOUNDARY_X}
      />

      <Wire
        d={`M${OUTSIDE_NODE_RIGHT} ${SENDERS_MIDDLE} L${FIREBASE_CENTRE} ${SENDERS_MIDDLE} L${FIREBASE_CENTRE} ${
          HOSTING_Y - ARROW_GAP
        }`}
      />
      <Wire
        d={`M${OUTSIDE_CENTRE} ${DEVELOPER_Y} L${OUTSIDE_CENTRE} ${HOSTING_MIDDLE} L${
          FIREBASE_NODE_X - ARROW_GAP
        } ${HOSTING_MIDDLE}`}
      />
      <Wire d={across(AUTH_MIDDLE, OUTSIDE_NODE_RIGHT, FIREBASE_NODE_X)} />
      <Wire
        d={`M${OUTSIDE_CENTRE} ${DEVELOPER_BOTTOM} L${OUTSIDE_CENTRE} ${FIRESTORE_MIDDLE} L${
          FIREBASE_NODE_X - ARROW_GAP
        } ${FIRESTORE_MIDDLE}`}
      />
      <Wire
        d={`M${FIREBASE_NODE_RIGHT} ${HOSTING_MIDDLE} L${CLOUD_CENTRE} ${HOSTING_MIDDLE} L${CLOUD_CENTRE} ${
          SERVER_Y - ARROW_GAP
        }`}
      />
      <Wire
        d={`M${CLOUD_CENTRE} ${SERVER_BOTTOM} L${CLOUD_CENTRE} ${
          SANDBOX_Y - ARROW_GAP
        }`}
      />
      <Wire
        d={`M${CLOUD_NODE_X} ${SERVER_MIDDLE} L${RETURN_X} ${SERVER_MIDDLE} L${RETURN_X} ${RECORD_Y} L${FIREBASE_CENTRE} ${RECORD_Y} L${FIREBASE_CENTRE} ${
          FIRESTORE_BOTTOM + ARROW_GAP
        }`}
      />

      <Node
        lines={SENDERS_LINES}
        title="Webhook senders"
        w={OUTSIDE_NODE_W}
        x={OUTSIDE_NODE_X}
        y={SENDERS_Y}
      />
      <Node
        lines={DEVELOPER_LINES}
        title="Developer"
        w={OUTSIDE_NODE_W}
        x={OUTSIDE_NODE_X}
        y={DEVELOPER_Y}
      />
      <Node
        lines={HOSTING_LINES}
        title="Hosting"
        w={FIREBASE_NODE_W}
        x={FIREBASE_NODE_X}
        y={HOSTING_Y}
      />
      <Node
        lines={AUTH_LINES}
        title="Auth"
        w={FIREBASE_NODE_W}
        x={FIREBASE_NODE_X}
        y={AUTH_Y}
      />
      <Node
        lines={FIRESTORE_LINES}
        title="Firestore"
        w={FIREBASE_NODE_W}
        x={FIREBASE_NODE_X}
        y={FIRESTORE_Y}
      />
      <Node
        lines={SERVER_LINES}
        title="Server"
        w={CLOUD_NODE_W}
        x={CLOUD_NODE_X}
        y={SERVER_Y}
      />
      <Node
        lines={SANDBOX_LINES}
        title="Sandbox Worker"
        tone="focal"
        w={CLOUD_NODE_W}
        x={CLOUD_NODE_X}
        y={SANDBOX_Y}
      />

      <Label
        text="Webhook"
        x={FIREBASE_CENTRE + S2}
        y={besideY(SENDERS_MIDDLE, HOSTING_Y)}
      />
      <Label text="App" x={GAP_LABEL_X} y={HOSTING_MIDDLE - S2} />
      <Label text="Sign in" x={GAP_LABEL_X} y={AUTH_MIDDLE - S2} />
      <Label text="Own data only" x={GAP_LABEL_X} y={FIRESTORE_MIDDLE - S2} />
      <Label
        kind="data"
        text="/w/** · /api/**"
        x={CLOUD_CENTRE + S2}
        y={besideY(HOSTING_MIDDLE, SERVER_Y)}
      />
      <Label
        text="Run the script"
        x={CLOUD_CENTRE + S2}
        y={besideY(SERVER_BOTTOM, SANDBOX_Y)}
      />
      <Label
        text="Write the record"
        x={FIREBASE_CENTRE + S2}
        y={RECORD_LABEL_Y}
      />
    </Canvas>
  );
}
