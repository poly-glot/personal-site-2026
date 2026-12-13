import {
  Label,
  Line,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S1,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "Cloud Scheduler runs two jobs: the cleanup daily at 03:00 UTC (0 3 * * *) and the statistics every hour (0 * * * *). Each call carries an OIDC token signed by Google, for the audience https://hooklab.junaid.guru/api/internal. Before 2 October the server checked the token against the Firebase sign-in certificates, drawn dashed: no key matched, so every call got 401. From 2 October it checks the token against Google's OAuth2 certificates, drawn as the subject. Then the audience and the service account email must both match, which is required from 2 October, and the job runs.";

const ARROW_GAP = 2;
const X = S3;
const INNER = PANEL_W - 2 * S3;
const BEFORE_W = 200;
const AFTER_W = INNER - S4 - BEFORE_W;
const TOKEN_W = 222;
const LEFT_X = X;
const RIGHT_X = X + BEFORE_W + S4;
const LEFT_CENTRE = LEFT_X + BEFORE_W / 2;
const RIGHT_CENTRE = RIGHT_X + AFTER_W / 2;
const CENTRE = (LEFT_CENTRE + RIGHT_CENTRE) / 2;
const SCHEDULER_W = TOKEN_W + 2 * S5;
const TOKEN_X = CENTRE - TOKEN_W / 2;

const SCHEDULER_LINES = ["Cleanup daily, statistics hourly"];
const TOKEN_LINES = ["Signed by Google"];
const FIREBASE_LINES = ["Used until 2 October", "No match: 401"];
const OAUTH_LINES = ["Used from 2 October"];
const CLAIMS_LINES = ["Both must match", "Required from 2 October"];

const SCHEDULER_Y = S5;
const SCHEDULER_BOTTOM = SCHEDULER_Y + nodeHeight(SCHEDULER_LINES);
const TOKEN_Y = SCHEDULER_BOTTOM + S4;
const TOKEN_BOTTOM = TOKEN_Y + nodeHeight(TOKEN_LINES);
const BUS_Y = TOKEN_BOTTOM + S3;
const KEYS_Y = TOKEN_BOTTOM + S5 + S3;
const OAUTH_BOTTOM = KEYS_Y + nodeHeight(OAUTH_LINES);
const CLAIMS_Y = OAUTH_BOTTOM + S4;
const CLAIMS_BOTTOM = CLAIMS_Y + nodeHeight(CLAIMS_LINES);
const JOB_Y = CLAIMS_BOTTOM + S4;
const HEIGHT = JOB_Y + nodeHeight([]) + S3;
const BRANCH_LABEL_Y = BUS_Y + S4;

function drop(x: number, from: number, to: number): string {
  return `M${x} ${from} L${x} ${to - ARROW_GAP}`;
}

export default function HookSchedulerKeys() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Which certificates check a scheduled job's token"
      height={HEIGHT}
      title="How the server checks a scheduled job's token, before and after 2 October"
    >
      <Wire d={drop(CENTRE, SCHEDULER_BOTTOM, TOKEN_Y)} />
      <Line
        d={`M${CENTRE} ${TOKEN_BOTTOM} L${CENTRE} ${BUS_Y} M${LEFT_CENTRE} ${BUS_Y} L${RIGHT_CENTRE} ${BUS_Y}`}
      />
      <Wire d={drop(LEFT_CENTRE, BUS_Y, KEYS_Y)} />
      <Wire d={drop(RIGHT_CENTRE, BUS_Y, KEYS_Y)} />
      <Wire d={drop(RIGHT_CENTRE, OAUTH_BOTTOM, CLAIMS_Y)} />
      <Wire d={drop(RIGHT_CENTRE, CLAIMS_BOTTOM, JOB_Y)} />

      <Node
        lines={SCHEDULER_LINES}
        title="Cloud Scheduler"
        w={SCHEDULER_W}
        x={CENTRE - SCHEDULER_W / 2}
        y={SCHEDULER_Y}
      />
      <Node
        lines={TOKEN_LINES}
        title="OIDC token"
        w={TOKEN_W}
        x={TOKEN_X}
        y={TOKEN_Y}
      />
      <Node
        lines={FIREBASE_LINES}
        title="Firebase sign-in"
        tone="ghost"
        w={BEFORE_W}
        x={LEFT_X}
        y={KEYS_Y}
      />
      <Node
        lines={OAUTH_LINES}
        title="Google's OAuth2"
        tone="focal"
        w={AFTER_W}
        x={RIGHT_X}
        y={KEYS_Y}
      />
      <Node
        lines={CLAIMS_LINES}
        title="Audience and email"
        w={AFTER_W}
        x={RIGHT_X}
        y={CLAIMS_Y}
      />
      <Node
        lines={[]}
        title="Run the job"
        w={AFTER_W}
        x={RIGHT_X}
        y={JOB_Y}
      />

      <Label text="Before" x={LEFT_CENTRE + S1} y={BRANCH_LABEL_Y} />
      <Label text="After" x={RIGHT_CENTRE + S1} y={BRANCH_LABEL_Y} />
    </Panel>
  );
}
