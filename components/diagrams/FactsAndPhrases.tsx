import {
  Chip,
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

interface Match {
  fact: string;
  found: string;
  where: string;
}

interface Side {
  description: string;
  heading: string;
  matches: readonly Match[];
  source: { lines: readonly string[]; title: string };
  step: number;
  title: string;
}

const SAVED: Side = {
  description:
    "Step one, when a link is saved. The link is the Nezu Institute of Fine Arts, at www.nezu-muse.or.jp, filed under Asia, Japan. Its description ends: Buddhist art. Located in Tokyo. Three facts come out of it. The .jp ending, the word Tokyo and the category Japan give the country JP. The word Buddhist in the description gives the religion buddhism. The word art is in the description and stays a word.",
  heading: "When a link is saved",
  matches: [
    {
      fact: "country JP",
      found: ".jp, Tokyo, Japan",
      where: "address, text, category",
    },
    {
      fact: "religion buddhism",
      found: "Buddhist",
      where: "in the description",
    },
    { fact: "word art", found: "art", where: "in the description" },
  ],
  source: {
    lines: [
      "www.nezu-muse.or.jp, filed under Asia › Japan",
      "“… and Buddhist art. Located in Tokyo.”",
    ],
    title: "Nezu Institute of Fine Arts",
  },
  step: 1,
  title: "The facts stored about one link when it is saved",
};

const SEARCHED: Side = {
  description:
    "Step two, when somebody searches for art in japan about buddhism. The words in and about are dropped. The word japan is in the table of country names and gives the country JP. The word buddhism is in the list of religion names and gives the religion buddhism. The word art matches no name and stays a word. These are the same three facts that the link has.",
  heading: "When somebody searches",
  matches: [
    { fact: "country JP", found: "japan", where: "in the country names" },
    {
      fact: "religion buddhism",
      found: "buddhism",
      where: "in the religion names",
    },
    { fact: "word art", found: "art", where: "not a name, so a word" },
  ],
  source: {
    lines: [
      "The words in and about are dropped.",
      "Each of the others is looked up.",
    ],
    title: "art in japan about buddhism",
  },
  step: 2,
  title: "The filters found in one sentence when somebody searches",
};

const ARROW_GAP = 2;
const INNER = PANEL_W - 2 * S3;
const SOURCE_BOTTOM = S5 + nodeHeight(SAVED.source.lines);

const BUS_X = S3 + S2;
const FOUND_X = BUS_X + S4;
const FOUND_W = 251;
const FOUND_H = nodeHeight([SAVED.matches[0].where]);
const FACT_X = FOUND_X + FOUND_W + S4;
const FACT_W = S3 + INNER - FACT_X;

const FIRST_ROW_Y = SOURCE_BOTTOM + S4;
const ROW_PITCH = FOUND_H + S3;
const LAST_ROW_Y = FIRST_ROW_Y + (SAVED.matches.length - 1) * ROW_PITCH;
const HEIGHT = LAST_ROW_Y + FOUND_H + S3;

function across(from: number, to: number, y: number): string {
  return `M${from} ${y} L${to - ARROW_GAP} ${y}`;
}

function MatchRow({ match, y }: { match: Match; y: number }) {
  const middle = y + FOUND_H / 2;

  return (
    <g>
      <Wire d={across(BUS_X, FOUND_X, middle)} />
      <Node
        lines={[match.where]}
        title={match.found}
        w={FOUND_W}
        x={FOUND_X}
        y={y}
      />
      <Wire d={across(FOUND_X + FOUND_W, FACT_X, middle)} />
      <Chip
        text={match.fact}
        tone="focal"
        w={FACT_W}
        x={FACT_X}
        y={middle - S4 / 2}
      />
    </g>
  );
}

function SidePanel({ side }: { side: Side }) {
  const { description, heading, matches, source, step, title } = side;

  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      step={step}
      title={title}
    >
      <Line
        d={`M${BUS_X} ${SOURCE_BOTTOM} L${BUS_X} ${LAST_ROW_Y + FOUND_H / 2}`}
      />
      <Node
        lines={source.lines}
        title={source.title}
        w={INNER}
        x={S3}
        y={S5}
      />
      {matches.map((match, index) => (
        <MatchRow
          key={match.fact}
          match={match}
          y={FIRST_ROW_Y + index * ROW_PITCH}
        />
      ))}
    </Panel>
  );
}

export default function FactsAndPhrases() {
  return (
    <Pair>
      <SidePanel side={SAVED} />
      <SidePanel side={SEARCHED} />
    </Pair>
  );
}
