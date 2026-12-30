import {
  Chip,
  IconName,
  Label,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S1,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const EDGE_H = S4 + S1;
const EDGE_BASELINE = 28;
const EDGE_MIDDLE = S5 + EDGE_H / 2;

const MEMORY_W = 152;
const PLAN_W = 115;
const PLAN_X = S3 + MEMORY_W + S2;
const PLAN_MIDDLE = PLAN_X + PLAN_W / 2;
const MODEL_W = PLAN_X + PLAN_W - S3;
const MODEL_RIGHT = S3 + MODEL_W;
const TOOLS_X = MODEL_RIGHT + S4;
const TOOLS_W = PANEL_W - S3 - TOOLS_X;
const TOOLS_MIDDLE = TOOLS_X + TOOLS_W / 2;

const MODEL_LINES = ["The model.", "Chooses the next step."];
const TOOLS_LINES = ["Run the step", "the model chose."];
const MODEL_Y = S5 + EDGE_H + S4;
const MODEL_H = nodeHeight(MODEL_LINES);
const MODEL_BOTTOM = MODEL_Y + MODEL_H;

const LOWER_LINES = ["Updated."];
const LOWER_Y = MODEL_BOTTOM + S5;
const LOWER_H = nodeHeight(LOWER_LINES);
const LOWER_MIDDLE = LOWER_Y + LOWER_H / 2;
const HEIGHT = LOWER_Y + LOWER_H + S3;

const WRITE_X = S3 * 2;
const READ_X = WRITE_X + S2;
const BETWEEN_ROWS = (MODEL_BOTTOM + LOWER_Y) / 2;

export default function AgentLoop() {
  return (
    <Panel
      description="A query goes to the orchestrator, which is the model. It chooses the next step and calls a tool, the result comes back as feedback, the plan is updated, and the orchestrator chooses again. It reads and writes memory as it goes. The loop repeats until the job is done, and then the orchestrator returns the output."
      heading="The model chooses each step"
      height={HEIGHT}
      title="The loop that makes a system agentic"
    >
      <Chip h={EDGE_H} w={MEMORY_W} x={S3} y={S5} />
      <IconName
        glyph="person"
        text="Query"
        x={S3 * 2}
        y={S5 + EDGE_BASELINE}
      />
      <Wire d={`M${S3 + MEMORY_W / 2} ${S5 + EDGE_H} V${MODEL_Y - 2}`} />
      <Chip h={EDGE_H} w={TOOLS_W} x={TOOLS_X} y={S5} />
      <IconName
        glyph="exit"
        text="Output"
        x={TOOLS_X + S3}
        y={S5 + EDGE_BASELINE}
      />
      <Wire d={`M${PLAN_MIDDLE} ${MODEL_Y} V${EDGE_MIDDLE} H${TOOLS_X - 2}`} />
      <Label
        anchor="middle"
        text="Done"
        x={(PLAN_MIDDLE + TOOLS_X) / 2}
        y={EDGE_MIDDLE - S1}
      />

      <Node
        glyph="processor"
        lines={MODEL_LINES}
        title="Orchestrator"
        tone="focal"
        w={MODEL_W}
        x={S3}
        y={MODEL_Y}
      />
      <Wire d={`M${MODEL_RIGHT} ${MODEL_Y + MODEL_H / 2} H${TOOLS_X - 2}`} />
      <Node
        glyph="spanner"
        lines={TOOLS_LINES}
        title="Tools"
        tone="focal"
        w={TOOLS_W}
        x={TOOLS_X}
        y={MODEL_Y}
      />
      <Wire d={`M${TOOLS_MIDDLE} ${MODEL_BOTTOM} V${LOWER_Y - 2}`} />
      <Node
        glyph="returned"
        lines={["The result."]}
        title="Feedback"
        tone="focal"
        w={TOOLS_W}
        x={TOOLS_X}
        y={LOWER_Y}
      />
      <Wire d={`M${TOOLS_X} ${LOWER_MIDDLE} H${MODEL_RIGHT + 2}`} />
      <Node
        glyph="checklist"
        lines={LOWER_LINES}
        title="Plan"
        tone="focal"
        w={PLAN_W}
        x={PLAN_X}
        y={LOWER_Y}
      />
      <Wire d={`M${PLAN_MIDDLE} ${LOWER_Y} V${MODEL_BOTTOM + 2}`} />
      <Label
        anchor="middle"
        kind="aside"
        text="Repeats until done"
        x={(PLAN_MIDDLE + TOOLS_MIDDLE) / 2}
        y={BETWEEN_ROWS + 5}
      />

      <Node
        glyph="bookmark"
        lines={["Kept for later."]}
        title="Memory"
        w={MEMORY_W}
        x={S3}
        y={LOWER_Y}
      />
      <Wire d={`M${WRITE_X} ${MODEL_BOTTOM} V${LOWER_Y - 2}`} />
      <Wire d={`M${READ_X} ${LOWER_Y} V${MODEL_BOTTOM + 2}`} />
      <Label
        text="Reads and writes"
        x={READ_X + S2}
        y={BETWEEN_ROWS + 4}
      />
    </Panel>
  );
}
