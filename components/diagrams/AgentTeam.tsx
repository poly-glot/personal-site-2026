import {
  Chip,
  type Glyph,
  IconName,
  Label,
  Line,
  Panel,
  PANEL_W,
  Rule,
  S1,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const FULL_W = PANEL_W - S3 * 2;
const CENTRE = PANEL_W / 2;
const TEXT_X = S3 + S2;

const FIRST_Y = S5;
const FIRST_H = S5 + S3;

const PROTOCOL_Y = FIRST_Y + FIRST_H + S4;
const STAGES_Y = PROTOCOL_Y + S5;
const STAGES_H = S5 + S1;
const PROTOCOL_BOTTOM = STAGES_Y + STAGES_H;

const BUS_Y = PROTOCOL_BOTTOM + S2;
const AGENT_Y = BUS_Y + S4;
const AGENT_H = S5 + S1;
const AGENT_W = (FULL_W - S2 * 2) / 3;
const HEIGHT = AGENT_Y + AGENT_H + S3;

const FIRST_LINE = 27;
const ICON_COLUMN = S3 + S1;

const columnLeft = (index: number) => S3 + index * (AGENT_W + S2);

const STAGES = [
  ["Discover", "capabilities"],
  ["Send a", "message"],
  ["Follow", "task status"],
].map((lines, index) => ({
  left: columnLeft(index),
  lines,
  numeral: String(index + 1),
}));

const AGENTS: { glyph: Glyph; left: number; middle: number; name: string }[] = [
  { glyph: "code" as const, name: "Coding" },
  { glyph: "magnifier" as const, name: "Retrieval" },
  { glyph: "quotes" as const, name: "Citation" },
].map((agent, index) => ({
  ...agent,
  left: columnLeft(index),
  middle: columnLeft(index) + AGENT_W / 2,
}));

export default function AgentTeam() {
  return (
    <Panel
      description="The orchestrator is the first agent. It works with three other agents through an agent-to-agent protocol, which lets it discover their capabilities, send a message that the other agent may open a task for, and follow that task's status, in that order. The three are a coding agent, a retrieval agent and a citation agent."
      heading="One agent hands work to others"
      height={HEIGHT}
      title="How an orchestrator works with other agents"
    >
      <Chip h={FIRST_H} w={FULL_W} x={S3} y={FIRST_Y} />
      <IconName
        glyph="processor"
        text="Orchestrator"
        x={TEXT_X}
        y={FIRST_Y + S4}
      />
      <Label
        kind="note"
        text="The first agent"
        x={TEXT_X}
        y={FIRST_Y + S5}
      />
      <Wire d={`M${CENTRE} ${FIRST_Y + FIRST_H} V${PROTOCOL_Y - 2}`} />

      <Chip
        h={PROTOCOL_BOTTOM - PROTOCOL_Y}
        tone="focal"
        w={FULL_W}
        x={S3}
        y={PROTOCOL_Y}
      />
      <IconName
        glyph="exchange"
        text="Agent-to-agent protocol"
        x={TEXT_X}
        y={PROTOCOL_Y + S4}
      />
      {STAGES.map((stage) => (
        <g key={stage.numeral}>
          <Label
            kind="data"
            text={stage.numeral}
            x={stage.left + S2}
            y={STAGES_Y + FIRST_LINE}
          />
          {stage.lines.map((line, index) => (
            <Label
              key={line}
              kind="aside"
              text={line}
              x={stage.left + S2 + ICON_COLUMN}
              y={STAGES_Y + FIRST_LINE + index * S3}
            />
          ))}
        </g>
      ))}
      {STAGES.slice(1).map((stage) => (
        <Rule
          d={`M${stage.left - S2 / 2} ${STAGES_Y + S2} V${
            PROTOCOL_BOTTOM - S2
          }`}
          key={stage.numeral}
        />
      ))}

      <Line
        d={`M${CENTRE} ${PROTOCOL_BOTTOM} V${BUS_Y} M${
          AGENTS[0].middle
        } ${BUS_Y} H${AGENTS[2].middle}`}
      />
      {AGENTS.map((agent) => (
        <g key={agent.name}>
          <Wire d={`M${agent.middle} ${BUS_Y} V${AGENT_Y - 2}`} />
          <Chip h={AGENT_H} w={AGENT_W} x={agent.left} y={AGENT_Y} />
          <IconName
            glyph={agent.glyph}
            text={agent.name}
            x={agent.left + S2}
            y={AGENT_Y + FIRST_LINE}
          />
          <Label
            kind="name"
            text="agent"
            x={agent.left + S2 + ICON_COLUMN}
            y={AGENT_Y + FIRST_LINE + S3}
          />
        </g>
      ))}
    </Panel>
  );
}
