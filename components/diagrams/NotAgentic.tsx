import type { ComponentChildren } from "preact";
import {
  Chip,
  type Glyph,
  Icon,
  IconName,
  Label,
  NARROW_W,
  Panel,
  S1,
  S2,
  S3,
  S4,
  S5,
  Trio,
  Wire,
} from "./parts.tsx";

const BAR_H = S4 + S1;
const BAR_W = NARROW_W - S3 * 2;
const NAME_BASELINE = 28;

const TEXT_X = S3 + S2;
const STEP_W = 126;
const SPINE_X = TEXT_X + STEP_W / 2;

const PROMPT_H = S5 + S3;
const PROMPT_W = 184;
const SOURCE_X = S3 + PROMPT_W + S3;
const SOURCE_W = S3 + BAR_W - SOURCE_X;
const SOURCE_MIDDLE = SOURCE_X + SOURCE_W / 2;
const QUERY_Y = S5;
const SECOND_Y = QUERY_Y + BAR_H + S4;
const THIRD_Y = SECOND_Y + BAR_H + S4;
const PROMPT_Y = THIRD_Y + BAR_H + S4;
const MODEL_Y = PROMPT_Y + PROMPT_H + S4;
const OUTPUT_Y = MODEL_Y + BAR_H + S4;
const HEIGHT = OUTPUT_Y + BAR_H + S3;

const EVEN_PITCH = (OUTPUT_Y - QUERY_Y) / 3;
const CHAT_PROMPT_Y = QUERY_Y + EVEN_PITCH;
const CHAT_MODEL_Y = CHAT_PROMPT_Y + EVEN_PITCH;

const SCRIPT_H = MODEL_Y + BAR_H - THIRD_Y;
const LAST_STEP_Y = MODEL_Y + BAR_H - S2 - S4;
const STEPS = [
  { text: "Step 1", y: LAST_STEP_Y - S4 * 4 },
  { text: "Step 2", y: LAST_STEP_Y - S4 * 2 },
  { text: "Step 3", y: LAST_STEP_Y },
];
const HELPED_Y = STEPS[1].y;
const HELPER_X = TEXT_X + STEP_W + S4;
const HELPER_BASELINE = S4 / 2 + 7;
const HELPER_W = S3 + BAR_W - S2 - HELPER_X;

function Down({ from, to }: { from: number; to: number }) {
  return <Wire d={`M${SPINE_X} ${from} V${to - 2}`} />;
}

function Bar(
  { glyph, h = BAR_H, name, y }: {
    glyph: Glyph;
    h?: number;
    name: string;
    y: number;
  },
) {
  return (
    <g>
      <Chip h={h} w={BAR_W} x={S3} y={y} />
      <IconName glyph={glyph} text={name} x={TEXT_X} y={y + NAME_BASELINE} />
    </g>
  );
}

function Path(
  { children, description, heading, modelY = MODEL_Y, secondY = SECOND_Y }: {
    children: ComponentChildren;
    description: string;
    heading: string;
    modelY?: number;
    secondY?: number;
  },
) {
  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      narrow
      title={heading}
    >
      <Bar glyph="person" name="Query" y={QUERY_Y} />
      <Down from={QUERY_Y + BAR_H} to={secondY} />
      {children}
      <Down from={modelY + BAR_H} to={OUTPUT_Y} />
      <Bar glyph="exit" name="Output" y={OUTPUT_Y} />
    </Panel>
  );
}

function Chatbot() {
  return (
    <Path
      description="A query is joined to a system prompt, the model answers once, and the answer is the output. The path is the same every time and never loops."
      heading="Chatbot"
      modelY={CHAT_MODEL_Y}
      secondY={CHAT_PROMPT_Y}
    >
      <Bar glyph="page" name="System prompt" y={CHAT_PROMPT_Y} />
      <Down from={CHAT_PROMPT_Y + BAR_H} to={CHAT_MODEL_Y} />
      <Bar glyph="processor" name="Model" y={CHAT_MODEL_Y} />
    </Path>
  );
}

function ScriptedAutomation() {
  return (
    <Path
      description="A query sets off a trigger, and a script runs its steps in a fixed order to the output. A model can fill in one of the steps, but it is optional and the script still decides what comes next."
      heading="Scripted automation"
    >
      <Bar glyph="bolt" name="Trigger" y={SECOND_Y} />
      <Down from={SECOND_Y + BAR_H} to={THIRD_Y} />
      <Bar glyph="sequence" h={SCRIPT_H} name="Script steps" y={THIRD_Y} />
      {STEPS.map((step) => (
        <Chip
          key={step.text}
          plain
          text={step.text}
          w={STEP_W}
          x={TEXT_X}
          y={step.y}
        />
      ))}
      {STEPS.slice(1).map((step) => (
        <Down from={step.y - S4} key={step.text} to={step.y} />
      ))}
      <Chip tone="ghost" w={HELPER_W} x={HELPER_X} y={HELPED_Y} />
      <IconName
        glyph="processor"
        text="Model"
        x={HELPER_X + S2}
        y={HELPED_Y + HELPER_BASELINE}
      />
      <Label
        anchor="middle"
        kind="caption"
        text="Optional"
        x={HELPER_X + HELPER_W / 2}
        y={HELPED_Y + S4 + S3}
      />
      <Wire
        d={`M${HELPER_X} ${HELPED_Y + S4 / 2} H${TEXT_X + STEP_W + 2}`}
      />
    </Path>
  );
}

function Retrieval() {
  return (
    <Path
      description="A query is turned into an embedding, which finds matching passages in a vector database filled from a knowledge base. The passages go into the prompt, the model answers once, and the answer is the output. The path is the same every time and never loops."
      heading="Retrieval-augmented generation (RAG)"
    >
      <Bar glyph="points" name="Embedding" y={SECOND_Y} />
      <Down from={SECOND_Y + BAR_H} to={THIRD_Y} />
      <Bar glyph="database" name="Vector database" y={THIRD_Y} />
      <Chip h={PROMPT_H} w={SOURCE_W} x={SOURCE_X} y={PROMPT_Y} />
      <Icon glyph="book" x={SOURCE_MIDDLE - S3 / 2} y={PROMPT_Y + S1} />
      <Label
        anchor="middle"
        text="Knowledge"
        x={SOURCE_MIDDLE}
        y={PROMPT_Y + S4 + S2}
      />
      <Label
        anchor="middle"
        text="base"
        x={SOURCE_MIDDLE}
        y={PROMPT_Y + S4 + S2 * 2 + 2}
      />
      <Wire
        d={`M${SOURCE_MIDDLE} ${PROMPT_Y} V${THIRD_Y + BAR_H + 2}`}
      />
      <Down from={THIRD_Y + BAR_H} to={PROMPT_Y} />
      <Chip h={PROMPT_H} w={PROMPT_W} x={S3} y={PROMPT_Y} />
      <IconName glyph="bubble" text="Prompt" x={TEXT_X} y={PROMPT_Y + S4} />
      <Label
        kind="note"
        text="with retrieved passages"
        x={TEXT_X}
        y={PROMPT_Y + S5}
      />
      <Down from={PROMPT_Y + PROMPT_H} to={MODEL_Y} />
      <Bar glyph="processor" name="Model" y={MODEL_Y} />
    </Path>
  );
}

export default function NotAgentic() {
  return (
    <Trio>
      <Chatbot />
      <ScriptedAutomation />
      <Retrieval />
    </Trio>
  );
}
