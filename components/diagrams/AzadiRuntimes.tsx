import {
  Label,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S2,
  S3,
  S4,
  S5,
  type Tone,
} from "./parts.tsx";

interface Runtime {
  image: string;
  memory: string;
  memorySet: string;
  name: string;
  notes: readonly string[];
  ready: string;
  tone?: Tone;
}

const RUNTIMES: readonly Runtime[] = [
  {
    image: "119 MiB",
    memory: "74 MiB",
    memorySet: "of 1 GiB set",
    name: "Spring Boot",
    notes: ["GraalVM native image", "up to 10 instances"],
    ready: "2.8 s",
  },
  {
    image: "17 MiB",
    memory: "8 MiB",
    memorySet: "of 512 MiB set",
    name: "Go",
    notes: ["Standard library", "up to 10 instances"],
    ready: "0.5 s",
    tone: "focal",
  },
  {
    image: "94 MiB",
    memory: "104 MiB",
    memorySet: "of 512 MiB set",
    name: "Helidon",
    notes: ["Cut-down Java runtime", "1 instance"],
    ready: "3.0 s",
  },
];

const X = S3;
const NODE_W = PANEL_W - 2 * S3;
const NODE_H = nodeHeight(RUNTIMES[0].notes);
const CAPTION_Y = 68;
const FIRST_NODE = CAPTION_Y + S2;
const NODE_PITCH = NODE_H + S2;
const NODES_BOTTOM = FIRST_NODE + 3 * NODE_PITCH - S2;
const SOURCE_Y = NODES_BOTTOM + S4;
const HEIGHT = SOURCE_Y + S3 + S3;

const COLUMN_STEP = S5 + S2;
const MEMORY_X = X + NODE_W - 2 * S5 - S3;
const READY_X = MEMORY_X - COLUMN_STEP;
const IMAGE_X = READY_X - COLUMN_STEP;

const DESCRIPTION =
  "The same portal on three runtimes, in build order. Spring Boot, as a GraalVM native image: an image of 119 MiB, ready 2.8 seconds after the instance starts, 74 MiB of memory in use out of 1 GiB set, up to 10 instances. Go, on its standard library, drawn as the subject: 17 MiB, ready in 0.5 seconds, 8 MiB in use out of 512 MiB set, up to 10 instances. Helidon, on a cut-down Java runtime built with jlink: 94 MiB, ready in 3.0 seconds, 104 MiB in use out of 512 MiB set, 1 instance. Medians from Cloud Run in London, 13 December 2026; memory is the 30-day median.";

function nodeY(index: number): number {
  return FIRST_NODE + index * NODE_PITCH;
}

function RuntimeRow({ index, runtime }: { index: number; runtime: Runtime }) {
  const y = nodeY(index);

  return (
    <g>
      <Node
        lines={runtime.notes}
        title={runtime.name}
        tone={runtime.tone}
        w={NODE_W}
        x={X}
        y={y}
      />
      <Label kind="data" text={runtime.image} x={IMAGE_X} y={y + S4} />
      <Label kind="data" text={runtime.ready} x={READY_X} y={y + S4} />
      <Label kind="data" text={runtime.memory} x={MEMORY_X} y={y + S4} />
      <Label
        kind="note"
        text={runtime.memorySet}
        x={MEMORY_X}
        y={y + S4 + S3}
      />
    </g>
  );
}

export default function AzadiRuntimes() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="The same portal on three runtimes"
      height={HEIGHT}
      title="The same portal on Spring Boot, Go and Helidon, measured on Cloud Run"
    >
      <Label kind="caption" text="Image" x={IMAGE_X} y={CAPTION_Y} />
      <Label kind="caption" text="Ready" x={READY_X} y={CAPTION_Y} />
      <Label kind="caption" text="Memory in use" x={MEMORY_X} y={CAPTION_Y} />

      {RUNTIMES.map((runtime, index) => (
        <RuntimeRow index={index} key={runtime.name} runtime={runtime} />
      ))}

      <Label
        kind="note"
        text="Ready counts from instance start. Memory is a 30-day median."
        x={X}
        y={SOURCE_Y}
      />
      <Label
        kind="note"
        text="Medians from Cloud Run in London, 13 December 2026."
        x={X}
        y={SOURCE_Y + S3}
      />
    </Panel>
  );
}
