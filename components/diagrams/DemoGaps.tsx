import {
  Chip,
  Label,
  Panel,
  PANEL_W,
  Picture,
  S1,
  S3,
  S4,
  S5,
  type Tone,
} from "./parts.tsx";

interface Gap {
  name: string;
  notes: string[];
  status: string;
  tone: Tone;
}

const GAPS: Gap[] = [
  {
    name: "Timestamp",
    notes: ["Needs an authority", "and a rebuild"],
    status: "Add this first",
    tone: "next",
  },
  {
    name: "Certificate",
    notes: ["Depends on the", "conformance", "programme"],
    status: "Test only",
    tone: "ghost",
  },
  {
    name: "Watermark",
    notes: ["Depends on one", "that works with", "the model"],
    status: "Missing",
    tone: "ghost",
  },
];

const PICTURE_W = PANEL_W - S3 * 2;
const PART_W = (PICTURE_W - S1 * GAPS.length) / (GAPS.length + 1);
const PART_H = S5 + S5 + S4;
const PART_Y = S5;
const NAME_Y = PART_Y + PART_H + S3;
const HEIGHT = NAME_Y + S3 * 4;

const leftOf = (part: number) => S3 + part * (PART_W + S1);

function PartText(
  { name, notes, x }: { name: string; notes: string[]; x: number },
) {
  return (
    <g>
      <Label text={name} x={x} y={NAME_Y} />
      {notes.map((note, line) => (
        <Label
          key={note}
          kind="caption"
          text={note}
          x={x}
          y={NAME_Y + S3 + line * S3}
        />
      ))}
    </g>
  );
}

export default function DemoGaps() {
  return (
    <Panel
      description="A picture cut into four parts, with only the first part drawn. c2pa-demo has signed metadata. It lacks a timestamp, which needs an authority and a rebuild and is the one to add first. Its certificate is only for testing, and a trusted one depends on the conformance programme. It has no watermark, which depends on finding one that works with the model."
      heading="What c2pa-demo has, and what it lacks"
      height={HEIGHT}
      title="What c2pa-demo has, and what it lacks"
    >
      <Picture h={PART_H} span={PICTURE_W} w={PART_W} x={S3} y={PART_Y} />
      <PartText
        name="Signed metadata"
        notes={["In every AI image", "it signs"]}
        x={S3}
      />
      {GAPS.map((gap, index) => (
        <g key={gap.name}>
          <Chip
            h={PART_H}
            plain
            text={gap.status}
            tone={gap.tone}
            w={PART_W}
            x={leftOf(index + 1)}
            y={PART_Y}
          />
          <PartText name={gap.name} notes={gap.notes} x={leftOf(index + 1)} />
        </g>
      ))}
    </Panel>
  );
}
