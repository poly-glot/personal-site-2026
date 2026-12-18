import {
  Bubble,
  bubbleHeight,
  bubbleWidth,
  Label,
  Line,
  Pair,
  Panel,
  PANEL_W,
  Person,
  personHeight,
  S2,
  S3,
  S4,
  type Tone,
} from "./parts.tsx";

interface Seat {
  name: string;
  present: boolean;
}

interface Telling {
  description: string;
  heading: string;
  lines: readonly string[];
  seats: readonly [Seat, Seat];
  step: number;
  tone?: Tone;
}

const TELLINGS: readonly Telling[] = [
  {
    description:
      "The candidate tells the strength story alone: I fixed the release process. The seats either side of them are empty outlines, nobody else is mentioned.",
    heading: "One person in the story",
    lines: ["I fixed the release process."],
    seats: [
      { name: "Not mentioned", present: false },
      { name: "Not mentioned", present: false },
    ],
    step: 1,
  },
  {
    description:
      "The candidate tells the same story with the people who were there: Sam and I fixed the release process, and QA tested it. Sam and the QA lead sit either side of them.",
    heading: "Everyone who was in the room",
    lines: ["Sam and I fixed the release", "process, and QA tested it."],
    seats: [
      { name: "Sam", present: true },
      { name: "QA lead", present: true },
    ],
    step: 2,
    tone: "focal",
  },
];

const HEAD_R = S3 - 4;
const CENTRE = PANEL_W / 2;
const SIDE = 150;
const BUBBLE_TOP = 68;
const BUBBLE_BOTTOM = BUBBLE_TOP + bubbleHeight(["one", "two"]);
const HEAD_Y = BUBBLE_BOTTOM + S2 + S2 + HEAD_R;
const TABLE_Y = HEAD_Y - HEAD_R + personHeight();
const NAME_Y = TABLE_Y + S3;
const HEIGHT = NAME_Y + S4;

function Story({ telling }: { telling: Telling }) {
  const { description, heading, lines, seats, step, tone } = telling;
  const [left, right] = seats;

  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      step={step}
      title={heading}
    >
      <Bubble
        lines={lines}
        tailX={CENTRE}
        tone={tone}
        x={CENTRE - bubbleWidth(lines) / 2}
        y={BUBBLE_BOTTOM - bubbleHeight(lines)}
      />
      <Person
        tone={left.present ? undefined : "ghost"}
        x={CENTRE - SIDE}
        y={HEAD_Y}
      />
      <Person x={CENTRE} y={HEAD_Y} />
      <Person
        tone={right.present ? undefined : "ghost"}
        x={CENTRE + SIDE}
        y={HEAD_Y}
      />
      <Line d={`M${S3} ${TABLE_Y} H${PANEL_W - S3}`} />
      <Label
        anchor="middle"
        kind="caption"
        text={left.name}
        x={CENTRE - SIDE}
        y={NAME_Y}
      />
      <Label
        anchor="middle"
        kind="caption"
        text="Candidate"
        x={CENTRE}
        y={NAME_Y}
      />
      <Label
        anchor="middle"
        kind="caption"
        text={right.name}
        x={CENTRE + SIDE}
        y={NAME_Y}
      />
    </Panel>
  );
}

export default function StrengthStory() {
  return (
    <Pair>
      {TELLINGS.map((telling) => (
        <Story key={telling.heading} telling={telling} />
      ))}
    </Pair>
  );
}
