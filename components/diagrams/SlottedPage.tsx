import { Chip, Label, Pair, Panel, S1, S2, S3, S4 } from "./parts.tsx";

const CAPTION_Y = 68;
const BAR_Y = CAPTION_Y + S2;
const BAR_H = 55;
const BAR_BOTTOM = BAR_Y + BAR_H;
const OFFSET_Y = BAR_BOTTOM + S3;
const ASIDE_Y = BAR_BOTTOM + S4 + S3;
const ASIDE_LEADING = S3;
const HEIGHT = ASIDE_Y + ASIDE_LEADING + S4;

const LEFT = S3;
const RIGHT = 520 - S3;
const HEADER_W = 44;
const CELL_W = 48;
const SLOTS_X = LEFT + HEADER_W;

const OFFSETS: Record<string, number> = {
  "12": 12568,
  "28": 8776,
  "33": 10672,
  "47": 14464,
};

type Layout = {
  slots: readonly string[];
  bytes: readonly string[];
  focal?: string;
};

const BEFORE: Layout = {
  slots: ["12", "33", "47"],
  bytes: ["33", "12", "47"],
};

const AFTER: Layout = {
  slots: ["12", "28", "33", "47"],
  bytes: ["28", "33", "12", "47"],
  focal: "28",
};

function toneFor(key: string, layout: Layout) {
  return key === layout.focal ? "focal" : undefined;
}

function Strip({ layout }: { layout: Layout }) {
  const free = SLOTS_X + layout.slots.length * CELL_W;
  const bytes = RIGHT - layout.bytes.length * CELL_W;

  return (
    <g>
      <Label kind="caption" text="Header" x={LEFT} y={CAPTION_Y} />
      <Label kind="caption" text="Slots" x={SLOTS_X + S1} y={CAPTION_Y} />
      <Label kind="caption" text="Free" x={free + S2} y={CAPTION_Y} />
      <Label
        anchor="end"
        kind="caption"
        text="Keys and values"
        x={RIGHT}
        y={CAPTION_Y}
      />

      <Chip h={BAR_H} text="24 B" w={HEADER_W} x={LEFT} y={BAR_Y} />
      {layout.slots.map((key, index) => (
        <Chip
          h={BAR_H}
          key={key}
          text={String(OFFSETS[key])}
          tone={toneFor(key, layout)}
          w={CELL_W}
          x={SLOTS_X + index * CELL_W}
          y={BAR_Y}
        />
      ))}
      <Chip h={BAR_H} tone="ghost" w={bytes - free} x={free} y={BAR_Y} />
      {layout.bytes.map((key, index) => (
        <g key={key}>
          <Chip
            h={BAR_H}
            strong
            text={key}
            tone={toneFor(key, layout)}
            w={CELL_W}
            x={bytes + index * CELL_W}
            y={BAR_Y}
          />
          <Label
            anchor="middle"
            kind="data"
            text={String(OFFSETS[key])}
            x={bytes + index * CELL_W + CELL_W / 2}
            y={OFFSET_Y}
          />
        </g>
      ))}
    </g>
  );
}

function Aside({ lines }: { lines: readonly string[] }) {
  return (
    <g>
      {lines.map((line, index) => (
        <Label
          key={line}
          kind="aside"
          text={line}
          x={LEFT}
          y={ASIDE_Y + index * ASIDE_LEADING}
        />
      ))}
    </g>
  );
}

function BeforePanel() {
  return (
    <Panel
      description="A page after links 47, 12 and 33 were added in that order, each taking 1,896 bytes with its key. From the left: the 24-byte header, then three slots holding the offsets 12568, 10672 and 14464, then free space, then the keys and values for link 33 at 10672, link 12 at 12568 and link 47 at 14464. The slots are in key order, so slot 0 holds 12568, where link 12 starts. The bytes are in the order they came in, so link 47, the first, is at the very end."
      heading="Add link 47, then 12, then 33"
      height={HEIGHT}
      step={1}
      title="A slotted page with three entries"
    >
      <Strip layout={BEFORE} />
      <Aside
        lines={[
          "Each slot holds the offset where its key starts.",
          "Slot 0 holds 12568, which is link 12.",
        ]}
      />
    </Panel>
  );
}

function AfterPanel() {
  return (
    <Panel
      description="The same page after link 28 is added. Its key and value are written at 8776, next to the free space. Its slot, holding 8776, goes second, between the slots for links 12 and 33, and the slots for 33 and 47 each move along one. The bytes already on the page do not move."
      heading="Then add link 28"
      height={HEIGHT}
      step={2}
      title="The same page after link 28 is added"
    >
      <Strip layout={AFTER} />
      <Aside
        lines={[
          "Link 28's slot goes second and holds 8776.",
          "The slots for 33 and 47 move along one.",
        ]}
      />
    </Panel>
  );
}

export default function SlottedPage() {
  return (
    <Pair>
      <BeforePanel />
      <AfterPanel />
    </Pair>
  );
}
