import {
  Line,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "Three events can end a round. The last guess arrives, and the function that scores it sees that every player has one. A browser's countdown reaches zero, and a function compares the start time with the server's clock. The host presses Next Round. Each of them marks the round as revealed in the game record, and the database sends that change to every browser.";

const ENDINGS = [
  {
    lines: ["The function that scores", "it finds none missing."],
    title: "The last guess",
  },
  {
    lines: ["A browser asks, and the", "server checks its clock."],
    title: "Time runs out",
  },
  {
    lines: ["The host moves the", "game on."],
    title: "Next Round",
  },
];
const REVEALED = ["Marked in the game", "record and sent to", "every browser."];

const TOP = S5;
const ENDING_W = 222;
const ENDING_H = nodeHeight(ENDINGS[0].lines);
const ENDING_RIGHT = S3 + ENDING_W;
const BUS_X = ENDING_RIGHT + S2;
const REVEALED_X = BUS_X + S4;
const REVEALED_W = PANEL_W - S3 - REVEALED_X;
const REVEALED_H = nodeHeight(REVEALED);

const topOf = (index: number) => TOP + index * (ENDING_H + S2);
const middleOf = (index: number) => topOf(index) + ENDING_H / 2;

const MIDDLE = middleOf(1);
const HEIGHT = topOf(ENDINGS.length - 1) + ENDING_H + S3;

const BUS = [
  ...ENDINGS.map((_, index) =>
    `M${ENDING_RIGHT} ${middleOf(index)} L${BUS_X} ${middleOf(index)}`
  ),
  `M${BUS_X} ${middleOf(0)} L${BUS_X} ${middleOf(ENDINGS.length - 1)}`,
].join(" ");

export default function GuessrRoundEnds() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Three ways a round ends"
      height={HEIGHT}
      title="Three ways an OpenGuessr round ends"
    >
      <Line d={BUS} />
      <Wire d={`M${BUS_X} ${MIDDLE} L${REVEALED_X - 2} ${MIDDLE}`} />

      {ENDINGS.map(({ lines, title }, index) => (
        <Node
          key={title}
          lines={lines}
          title={title}
          w={ENDING_W}
          x={S3}
          y={topOf(index)}
        />
      ))}
      <Node
        lines={REVEALED}
        title="Revealed"
        tone="focal"
        w={REVEALED_W}
        x={REVEALED_X}
        y={MIDDLE - REVEALED_H / 2}
      />
    </Panel>
  );
}
