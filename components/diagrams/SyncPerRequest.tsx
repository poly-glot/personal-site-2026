import {
  Chip,
  Label,
  Line,
  Pair,
  Panel,
  S1,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

interface Step {
  kind: "link" | "sync";
  text: string;
}

interface Locked {
  from: number;
  to: number;
}

const BEFORE: readonly Step[] = [
  { kind: "link", text: "Link 1" },
  { kind: "sync", text: "Sync" },
  { kind: "link", text: "Link 2" },
  { kind: "sync", text: "Sync" },
  { kind: "link", text: "Link 3" },
  { kind: "sync", text: "Sync" },
];

const AFTER: readonly Step[] = [
  { kind: "link", text: "Link 1" },
  { kind: "link", text: "Link 2" },
  { kind: "link", text: "Link 3" },
  { kind: "sync", text: "Sync" },
];

const LOCKED_BEFORE: readonly Locked[] = [
  { from: 0, to: 1 },
  { from: 2, to: 3 },
  { from: 4, to: 5 },
];

const LOCKED_AFTER: readonly Locked[] = [
  { from: 0, to: 0 },
  { from: 1, to: 1 },
  { from: 2, to: 2 },
];

const ARROW_GAP = 2;
const CAPTION_Y = 68;
const LOCK_CAPTION_Y = CAPTION_Y + S2 + S4 + S3 + S3;
const LOCK_Y = LOCK_CAPTION_Y + S2;
const STEP_W = S5;
const STEP_Y = CAPTION_Y + S2;
const MIDDLE = STEP_Y + S4 / 2;
const HEIGHT = LOCK_Y + S3;

function stepX(index: number): number {
  return S3 + index * (STEP_W + S1);
}

function lockPath(locked: readonly Locked[]): string {
  return locked
    .map(({ from, to }) => `M${stepX(from)} ${LOCK_Y} H${stepX(to) + STEP_W}`)
    .join(" ");
}

function Timeline(
  { description, heading, locked, steps }: {
    description: string;
    heading: string;
    locked: readonly Locked[];
    steps: readonly Step[];
  },
) {
  const end = stepX(steps.length - 1) + STEP_W;
  const answerX = end + S4;

  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      title={heading}
    >
      <Label
        kind="caption"
        text="One request with three links, in time order"
        x={S3}
        y={CAPTION_Y}
      />
      {steps.map((step, index) => (
        <Chip
          key={`${step.text}-${index}`}
          plain
          text={step.text}
          tone={step.kind === "sync" ? "focal" : undefined}
          w={STEP_W}
          x={stepX(index)}
          y={STEP_Y}
        />
      ))}
      <Wire d={`M${end} ${MIDDLE} L${answerX - ARROW_GAP} ${MIDDLE}`} />
      <Label text="Answer" x={answerX + S1} y={MIDDLE + S1 / 2} />
      <Label
        kind="caption"
        text="Write lock held"
        x={S3}
        y={LOCK_CAPTION_Y}
      />
      <Line d={lockPath(locked)} />
    </Panel>
  );
}

export default function SyncPerRequest() {
  return (
    <Pair>
      <Timeline
        description="A request with three links before the change. Each link is written and then synced to disk before the next one starts, so there are three syncs. The write lock is held through each link and its sync. The answer is sent after the third sync."
        heading="Before: a sync for every link"
        locked={LOCKED_BEFORE}
        steps={BEFORE}
      />
      <Timeline
        description="The same request after the change. The three links are written one after another, each under the write lock. The lock is then free, one sync puts all three on disk, and the answer is sent."
        heading="After: one wait for the request"
        locked={LOCKED_AFTER}
        steps={AFTER}
      />
    </Pair>
  );
}
