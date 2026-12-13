import {
  Chip,
  Label,
  Line,
  Node,
  nodeHeight,
  Pair,
  Panel,
  PANEL_W,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const BEFORE_TEXT =
  "Before: a player saw their own result as soon as their guess came back, while others were still guessing.";

const AFTER_TEXT =
  "After: a player who has guessed is locked in and waits. The round is revealed for everyone when every player has a guess or 60 seconds have passed.";

const ARROW_GAP = 2;
const X = S3;
const CHIP_H = S5;
const CAPTION_Y = S5 + S2;

const FIRST_ROW = CAPTION_Y + S2;
const SECOND_CAPTION_Y = FIRST_ROW + CHIP_H + S4;
const SECOND_ROW = SECOND_CAPTION_Y + S2;
const ROWS_BOTTOM = SECOND_ROW + CHIP_H;

const FIRST_MIDDLE = FIRST_ROW + CHIP_H / 2;
const SECOND_MIDDLE = SECOND_ROW + CHIP_H / 2;
const MIDDLE = (FIRST_MIDDLE + SECOND_MIDDLE) / 2;

const ASIDE_Y = ROWS_BOTTOM + S4;
const BEFORE_ASIDE = [
  "The first to guess saw the result while the",
  "other was still guessing.",
];
const AFTER_ASIDE = "Both players see the result together.";
const HEIGHT = ASIDE_Y + S3 + S3;

const WAITING_W = 156;
const RESULT_W = 87;
const RESULT_X = X + WAITING_W + S4;

const GUESS_W = 80;
const LOCKED_W = 117;
const LOCKED_X = X + GUESS_W + S4;
const CHIPS_RIGHT = LOCKED_X + LOCKED_W;
const BUS_X = CHIPS_RIGHT + S2;
const REVEAL_X = BUS_X + S4;
const REVEAL_W = PANEL_W - S3 - REVEAL_X;
const REVEAL_LINES = [
  "Every player has a",
  "guess, or 60 seconds",
  "have passed.",
];
const REVEAL_Y = MIDDLE - nodeHeight(REVEAL_LINES) / 2;

const BUS = [
  `M${CHIPS_RIGHT} ${FIRST_MIDDLE} L${BUS_X} ${FIRST_MIDDLE}`,
  `M${X + GUESS_W} ${SECOND_MIDDLE} L${BUS_X} ${SECOND_MIDDLE}`,
  `M${BUS_X} ${FIRST_MIDDLE} L${BUS_X} ${SECOND_MIDDLE}`,
].join(" ");

function arrow(fromX: number, toX: number, y: number): string {
  return `M${fromX} ${y} L${toX - ARROW_GAP} ${y}`;
}

function PlayerCaptions() {
  return (
    <>
      <Label kind="caption" text="Player 1" x={X} y={CAPTION_Y} />
      <Label kind="caption" text="Player 2" x={X} y={SECOND_CAPTION_Y} />
    </>
  );
}

function Before() {
  return (
    <Panel
      description={BEFORE_TEXT}
      heading="Before"
      height={HEIGHT}
      title="Before: each player saw their own result as soon as they guessed"
    >
      <PlayerCaptions />

      <Wire d={arrow(X + WAITING_W, RESULT_X, FIRST_MIDDLE)} />
      <Chip
        h={CHIP_H}
        strong
        text="Guess"
        w={WAITING_W}
        x={X}
        y={FIRST_ROW}
      />
      <Chip
        h={CHIP_H}
        strong
        text="Result"
        w={RESULT_W}
        x={RESULT_X}
        y={FIRST_ROW}
      />

      <Chip
        h={CHIP_H}
        strong
        text="Still guessing"
        w={WAITING_W}
        x={X}
        y={SECOND_ROW}
      />
      <Chip
        h={CHIP_H}
        tone="ghost"
        w={RESULT_W}
        x={RESULT_X}
        y={SECOND_ROW}
      />

      {BEFORE_ASIDE.map((line, index) => (
        <Label
          key={line}
          kind="aside"
          text={line}
          x={X}
          y={ASIDE_Y + index * S3}
        />
      ))}
    </Panel>
  );
}

function After() {
  return (
    <Panel
      description={AFTER_TEXT}
      heading="After"
      height={HEIGHT}
      title="After: the round is revealed for everyone together"
    >
      <PlayerCaptions />

      <Wire d={arrow(X + GUESS_W, LOCKED_X, FIRST_MIDDLE)} />
      <Line d={BUS} />
      <Wire d={arrow(BUS_X, REVEAL_X, MIDDLE)} />

      <Chip
        h={CHIP_H}
        strong
        text="Guess"
        w={GUESS_W}
        x={X}
        y={FIRST_ROW}
      />
      <Chip
        h={CHIP_H}
        strong
        text="Locked in"
        w={LOCKED_W}
        x={LOCKED_X}
        y={FIRST_ROW}
      />
      <Chip
        h={CHIP_H}
        strong
        text="Guess"
        w={GUESS_W}
        x={X}
        y={SECOND_ROW}
      />
      <Node
        lines={REVEAL_LINES}
        title="Reveal"
        tone="focal"
        w={REVEAL_W}
        x={REVEAL_X}
        y={REVEAL_Y}
      />

      <Label kind="aside" text={AFTER_ASIDE} x={X} y={ASIDE_Y} />
    </Panel>
  );
}

export default function RevealTogether() {
  return (
    <Pair abreast>
      <Before />
      <After />
    </Pair>
  );
}
