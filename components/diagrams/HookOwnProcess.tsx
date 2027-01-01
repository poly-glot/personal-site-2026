import {
  Node,
  nodeHeight,
  Pair,
  Panel,
  PANEL_W,
  S3,
  S4,
  S5,
  Wire,
  Zone,
} from "./parts.tsx";

interface Part {
  note: string;
  title: string;
}

interface Arrangement {
  description: string;
  heading: string;
  script: Part;
  scriptZone: string;
  server: Part;
  title: string;
}

const WORKER: Arrangement = {
  description:
    "Before, step one: the server and a script in a Worker are inside one process and share its memory. The script, drawn as the subject, fills the memory. The process exits, so the server and every other request stop as well.",
  heading: "Before: a Worker",
  script: { note: "Fills the memory they share", title: "Script in a Worker" },
  scriptZone: "",
  server: { note: "Stops, with every other request", title: "Server" },
  title: "Before: a script in a Worker shares the server's process",
};

const PROCESS: Arrangement = {
  description:
    "After, step two: the server is in one process and the script is in another, with a heap of 64 MiB. The script, drawn as the subject, fills its heap. Only the script's process ends, and the server keeps answering.",
  heading: "After: a process for each script",
  script: { note: "Fills its 64 MiB heap, and ends", title: "Script" },
  scriptZone: "The script's process",
  server: { note: "Keeps answering", title: "Server" },
  title: "After: a script has a process of its own",
};

const ARROW_GAP = 2;
const ZONE_X = S3;
const ZONE_W = PANEL_W - 2 * S3;
const NODE_X = ZONE_X + S3;
const NODE_W = ZONE_W - 2 * S3;
const CENTRE = PANEL_W / 2;
const NODE_H = nodeHeight([WORKER.server.note]);
const SERVER_ZONE_Y = S5;
const SERVER_Y = SERVER_ZONE_Y + S5;
const SERVER_BOTTOM = SERVER_Y + NODE_H;
const SERVER_ZONE_BOTTOM = SERVER_BOTTOM + S3;
const SCRIPT_ZONE_Y = SERVER_ZONE_BOTTOM + S4;
const SCRIPT_Y = SCRIPT_ZONE_Y + S5;
const SCRIPT_ZONE_BOTTOM = SCRIPT_Y + NODE_H + S3;
const HEIGHT = SCRIPT_ZONE_BOTTOM + S3;

function ScriptRun(
  { arrangement, step }: { arrangement: Arrangement; step: number },
) {
  const { script, scriptZone, server } = arrangement;
  const isSeparate = scriptZone !== "";
  const serverZoneBottom = isSeparate ? SERVER_ZONE_BOTTOM : SCRIPT_ZONE_BOTTOM;
  const wireStart = isSeparate ? SERVER_ZONE_BOTTOM : SERVER_BOTTOM;
  const wireEnd = isSeparate ? SCRIPT_ZONE_Y : SCRIPT_Y;

  return (
    <Panel
      description={arrangement.description}
      heading={arrangement.heading}
      height={HEIGHT}
      step={step}
      title={arrangement.title}
    >
      <Zone
        h={serverZoneBottom - SERVER_ZONE_Y}
        label="The server's process"
        w={ZONE_W}
        x={ZONE_X}
        y={SERVER_ZONE_Y}
      />
      {isSeparate && (
        <Zone
          h={SCRIPT_ZONE_BOTTOM - SCRIPT_ZONE_Y}
          label={scriptZone}
          w={ZONE_W}
          x={ZONE_X}
          y={SCRIPT_ZONE_Y}
        />
      )}
      <Wire
        d={`M${CENTRE} ${wireStart} L${CENTRE} ${wireEnd - ARROW_GAP}`}
      />
      <Node
        lines={[server.note]}
        title={server.title}
        w={NODE_W}
        x={NODE_X}
        y={SERVER_Y}
      />
      <Node
        lines={[script.note]}
        title={script.title}
        tone="focal"
        w={NODE_W}
        x={NODE_X}
        y={SCRIPT_Y}
      />
    </Panel>
  );
}

export default function HookOwnProcess() {
  return (
    <Pair>
      <ScriptRun arrangement={WORKER} step={1} />
      <ScriptRun arrangement={PROCESS} step={2} />
    </Pair>
  );
}
