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
  cat: 16352,
  ant: 16344,
  bee: 16336,
  bat: 16328,
};

type Layout = {
  slots: readonly string[];
  bytes: readonly string[];
  focal?: string;
};

const BEFORE: Layout = {
  slots: ["ant", "bee", "cat"],
  bytes: ["bee", "ant", "cat"],
};

const AFTER: Layout = {
  slots: ["ant", "bat", "bee", "cat"],
  bytes: ["bat", "bee", "ant", "cat"],
  focal: "bat",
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
      description="A page after cat, ant and bee were added in that order, each an 8-byte key and value. From the left: the 24-byte header, then three slots holding the offsets 16344, 16336 and 16352, then free space, then the keys and values bee at 16336, ant at 16344 and cat at 16352. The slots are in key order, so slot 0 holds 16344, where ant starts. The bytes are in the order they came in, so cat, the first, is at the very end."
      heading="Add cat, then ant, then bee"
      height={HEIGHT}
      step={1}
      title="A slotted page with three entries"
    >
      <Strip layout={BEFORE} />
      <Aside
        lines={[
          "Each slot holds the offset where its key starts.",
          "Slot 0 holds 16344, which is ant.",
        ]}
      />
    </Panel>
  );
}

function AfterPanel() {
  return (
    <Panel
      description="The same page after bat is added. Bat's key and value are written at 16328, next to the free space. Its slot, holding 16328, goes second, between the slots for ant and bee, and the slots for bee and cat each move along one. The bytes already on the page do not move."
      heading="Then add bat"
      height={HEIGHT}
      step={2}
      title="The same page after bat is added"
    >
      <Strip layout={AFTER} />
      <Aside
        lines={[
          "Bat's slot goes second and holds 16328.",
          "The slots for bee and cat move along one.",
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
