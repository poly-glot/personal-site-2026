import { Chip, Label, Pair, Panel, S1, S2, S3, S4, S5 } from "./parts.tsx";
import type { Tone } from "./parts.tsx";

interface Entry {
  text: string;
  tone?: Tone;
  w: number;
}

const DAMAGED_W = S5 + S4;
const ENTRY_W = S5 + S2;
const ENTRY: Entry = { text: "Valid", w: ENTRY_W };
const DAMAGED: Entry = { text: "Damaged", tone: "focal", w: DAMAGED_W };

const TORN: readonly Entry[] = [
  ENTRY,
  ENTRY,
  ENTRY,
  DAMAGED,
  { text: "Empty", tone: "ghost", w: 153 },
];

const EARLIER: readonly Entry[] = [
  ENTRY,
  DAMAGED,
  { text: "More than 256 valid entries", w: 305 },
];

const CAPTION_Y = 68;
const ENTRY_Y = CAPTION_Y + S2;
const ASIDE_Y = ENTRY_Y + S4 + S4;
const HEIGHT = ASIDE_Y + S3;

function lefts(entries: readonly Entry[]): number[] {
  return entries.map((_, index) =>
    entries
      .slice(0, index)
      .reduce((left, entry) => left + entry.w + S1, S3)
  );
}

function Log(
  { description, entries, heading, outcome }: {
    description: string;
    entries: readonly Entry[];
    heading: string;
    outcome: string;
  },
) {
  const positions = lefts(entries);

  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      title={heading}
    >
      <Label
        kind="caption"
        text="The log, oldest entry first"
        x={S3}
        y={CAPTION_Y}
      />
      {entries.map((entry, index) => (
        <Chip
          key={positions[index]}
          plain
          text={entry.text}
          tone={entry.tone}
          w={entry.w}
          x={positions[index]}
          y={ENTRY_Y}
        />
      ))}
      <Label kind="aside" text={outcome} x={S3} y={ASIDE_Y} />
    </Panel>
  );
}

export default function LogRecovery() {
  return (
    <Pair>
      <Log
        description="A log with three valid entries, then a damaged one, then nothing. dmozdb applies the three valid entries and cuts the log at the damaged one."
        entries={TORN}
        heading="The last write was cut short"
        outcome="Applies the valid entries and cuts off the rest."
      />
      <Log
        description="A log with one valid entry, then a damaged one, then more than 256 valid entries. dmozdb refuses to start."
        entries={EARLIER}
        heading="An earlier entry is damaged"
        outcome="Refuses to start."
      />
    </Pair>
  );
}
