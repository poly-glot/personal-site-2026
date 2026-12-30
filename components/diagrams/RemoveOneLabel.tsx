import {
  Chip,
  Label,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S2,
  S3,
  S4,
  type Tone,
  Wire,
} from "./parts.tsx";

interface Removal {
  answer: string;
  label: string;
  left: string;
  tone?: Tone;
}

const REMOVALS: readonly Removal[] = [
  {
    answer: "52 links",
    label: "Tied to Japan ×",
    left: "2,880 about Buddhism, art checked",
  },
  {
    answer: "Too broad to answer",
    label: "About Buddhism ×",
    left: "107,100 tied to Japan to check",
    tone: "focal",
  },
  {
    answer: "122 links",
    label: "Mentioning art ×",
    left: "Tied to Japan and about Buddhism",
  },
];

const DESCRIPTION =
  "The search art in japan about buddhism finds 8 links with all three labels in place. Removing Tied to Japan gives 52 links: 2,880 links are about Buddhism, and each is checked for the word art. Removing About Buddhism, drawn as the subject, gives no answer: 107,100 links are tied to Japan, which is too many to check for the word art. Removing Mentioning art gives 122 links that are tied to Japan and about Buddhism.";

const ARROW_GAP = 2;
const LABEL_W = 165;
const ANSWER_X = S3 + LABEL_W + S4;
const ANSWER_W = PANEL_W - S3 - ANSWER_X;
const ANSWER_H = nodeHeight([REMOVALS[0].left]);
const CAPTION_Y = 68;
const FIRST_ROW_Y = CAPTION_Y + S2;
const ROW_PITCH = ANSWER_H + S3;
const HEIGHT = FIRST_ROW_Y + REMOVALS.length * ROW_PITCH;

function RemovalRow({ removal, y }: { removal: Removal; y: number }) {
  const middle = y + ANSWER_H / 2;

  return (
    <g>
      <Chip
        plain
        text={removal.label}
        w={LABEL_W}
        x={S3}
        y={middle - S4 / 2}
      />
      <Wire
        d={`M${S3 + LABEL_W} ${middle} L${ANSWER_X - ARROW_GAP} ${middle}`}
      />
      <Node
        lines={[removal.left]}
        title={removal.answer}
        tone={removal.tone}
        w={ANSWER_W}
        x={ANSWER_X}
        y={y}
      />
    </g>
  );
}

export default function RemoveOneLabel() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="8 links match all three labels"
      height={HEIGHT}
      title="What the search answers when one label is removed"
    >
      <Label kind="caption" text="Remove this label" x={S3} y={CAPTION_Y} />
      <Label
        kind="caption"
        text="What the search answers"
        x={ANSWER_X}
        y={CAPTION_Y}
      />
      {REMOVALS.map((removal, index) => (
        <RemovalRow
          key={removal.label}
          removal={removal}
          y={FIRST_ROW_Y + index * ROW_PITCH}
        />
      ))}
    </Panel>
  );
}
