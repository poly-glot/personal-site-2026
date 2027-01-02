import {
  Chip,
  Guide,
  Label,
  Panel,
  PANEL_W,
  Rule,
  S1,
  S2,
  S3,
  S4,
  S5,
} from "./parts.tsx";

const ROWS_DESCRIPTION =
  "Four rows of random values, each with a bar showing the tickets it lands on, on an axis from ticket 1 to ticket 70. Values 0 to 69, 70 to 139 and 140 to 209 each have a full bar, from ticket 1 to ticket 70.";

const KEEP = {
  aside: "Tickets 1 to 46 win more often.",
  description:
    `${ROWS_DESCRIPTION} Values 210 to 255, shown as the subject, have a short bar from ticket 1 to ticket 46, and a dashed empty outline marks tickets 47 to 70, which they never reach. A dashed vertical line marks ticket 46. In all: tickets 1 to 46 win on 4 values each and tickets 47 to 70 on 3.`,
  heading: "Keeping every value",
  step: 1,
  title: "Keeping every random value gives tickets 1 to 46 an extra chance",
};

const DISCARD = {
  aside: "Every ticket wins on the same number of values.",
  description:
    `${ROWS_DESCRIPTION} Values 210 to 255 have only a dashed empty outline from ticket 1 to ticket 46, labelled "Discarded, drawn again", because the draw discards them and asks for another number. In all, every ticket from 1 to 70 wins on 3 values.`,
  heading: "Discarding the last row",
  step: 2,
  title: "Discarding the last row gives all 70 tickets the same chance",
};

const FULL_ROWS = ["0 to 69", "70 to 139", "140 to 209"];
const SHORT_ROW = "210 to 255";

const LABEL_X = S3;
const BAR_X = S3 + S5 + S5;
const BAR_W = PANEL_W - S3 - BAR_X;
const BAR_H = S3;
const SHORT_W = (BAR_W * 46) / 70;
const MISSING_W = BAR_W - SHORT_W;
const SHORT_END = BAR_X + SHORT_W;
const TEXT_DROP = S1 * 2;

const CAPTION_Y = 68;
const FIRST_ROW_Y = CAPTION_Y + S2;
const SHORT_ROW_Y = rowY(FULL_ROWS.length);
const RULE_Y = SHORT_ROW_Y + BAR_H + S2;
const TALLY_Y = RULE_Y + S3;
const ASIDE_Y = TALLY_Y + S4;
const HEIGHT = ASIDE_Y + S3;

function rowY(index: number): number {
  return FIRST_ROW_Y + index * (BAR_H + S2);
}

function RowLabel({ text, y }: { text: string; y: number }) {
  return <Label kind="data" text={text} x={LABEL_X} y={y + TEXT_DROP} />;
}

function Tally({ text, w, x }: { text: string; w: number; x: number }) {
  return <Label anchor="middle" text={text} x={x + w / 2} y={TALLY_Y} />;
}

function KeptRow() {
  return (
    <g>
      <Chip
        h={BAR_H}
        tone="ghost"
        w={MISSING_W}
        x={SHORT_END}
        y={SHORT_ROW_Y}
      />
      <Chip h={BAR_H} tone="focal" w={SHORT_W} x={BAR_X} y={SHORT_ROW_Y} />
      <Tally text="4 values for each ticket" w={SHORT_W} x={BAR_X} />
      <Tally text="3 for each" w={MISSING_W} x={SHORT_END} />
    </g>
  );
}

function DiscardedRow() {
  return (
    <g>
      <Chip
        h={BAR_H}
        plain
        text="Discarded, drawn again"
        tone="ghost"
        w={SHORT_W}
        x={BAR_X}
        y={SHORT_ROW_Y}
      />
      <Tally text="3 values for each ticket" w={BAR_W} x={BAR_X} />
    </g>
  );
}

export default function DrawRemainder(
  { discard = false }: { discard?: boolean },
) {
  const { aside, description, heading, step, title } = discard ? DISCARD : KEEP;

  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      step={step}
      title={title}
    >
      <Label kind="caption" text="Random values" x={LABEL_X} y={CAPTION_Y} />
      <Label kind="caption" text="Ticket 1" x={BAR_X} y={CAPTION_Y} />
      {!discard && (
        <Label
          anchor="middle"
          kind="caption"
          text="46"
          x={SHORT_END}
          y={CAPTION_Y}
        />
      )}
      <Label
        anchor="end"
        kind="caption"
        text="Ticket 70"
        x={BAR_X + BAR_W}
        y={CAPTION_Y}
      />

      {FULL_ROWS.map((values, index) => (
        <g key={values}>
          <RowLabel text={values} y={rowY(index)} />
          <Chip h={BAR_H} w={BAR_W} x={BAR_X} y={rowY(index)} />
        </g>
      ))}

      {!discard && (
        <Guide d={`M${SHORT_END} ${CAPTION_Y + S1} V${TALLY_Y + S1}`} />
      )}

      <RowLabel text={SHORT_ROW} y={SHORT_ROW_Y} />
      {discard ? <DiscardedRow /> : <KeptRow />}

      <Rule d={`M${BAR_X} ${RULE_Y} H${BAR_X + BAR_W}`} />
      <Label kind="caption" text="In all" x={LABEL_X} y={TALLY_Y} />

      <Label kind="aside" text={aside} x={LABEL_X} y={ASIDE_Y} />
    </Panel>
  );
}
