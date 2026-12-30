import { Chip, Label, Panel, S1, S2, S3, S4 } from "./parts.tsx";

interface Score {
  method: string;
  percent: number;
}

interface Trial {
  measure: string;
  scores: readonly Score[];
}

const HYBRID = "Hybrid";

const TRIALS: readonly Trial[] = [
  {
    measure: "Lookups: found the link in the first 10",
    scores: [
      { method: HYBRID, percent: 89.3 },
      { method: "Graph, local", percent: 87 },
      { method: "Graph, global", percent: 40 },
    ],
  },
  {
    measure: "Broad questions: subcategories reached in the first 20",
    scores: [
      { method: HYBRID, percent: 17.8 },
      { method: "Graph, local", percent: 15.3 },
      { method: "Graph, global", percent: 14.6 },
    ],
  },
  {
    measure: "Two-link questions: found both in the first 10",
    scores: [
      { method: HYBRID, percent: 42 },
      { method: "Graph, local", percent: 44 },
    ],
  },
];

const BAR_X = 144;
const BAR_H = S2;
const FULL_W = 236;
const ROW_H = S3 + S1 / 2;
const FIRST_TRIAL_Y = 68;
const TEXT_DROP = 11;

function trialHeight(trial: Trial): number {
  return S2 + trial.scores.length * ROW_H + S4;
}

function trialTop(index: number): number {
  return TRIALS.slice(0, index).reduce(
    (top, trial) => top + trialHeight(trial),
    FIRST_TRIAL_Y,
  );
}

const HEIGHT = trialTop(TRIALS.length) - S3;

const DESCRIPTION =
  "Three groups of bars. On 300 lookups, hybrid search found the link in the first 10 results 89.3% of the time, local graph search 87% and global graph search 40%. On 120 broad questions, the first 20 results reached 17.8% of the subcategories with hybrid search, 15.3% with local graph search and 14.6% with global graph search. On 150 two-link questions, hybrid search found both links 42% of the time and local graph search 44%.";

function ScoreRow({ score, y }: { score: Score; y: number }) {
  const width = FULL_W * score.percent / 100;
  const tone = score.method === HYBRID ? "focal" : undefined;

  return (
    <g>
      <Label kind="note" text={score.method} x={S3} y={y + TEXT_DROP} />
      <Chip h={BAR_H} tone={tone} w={width} x={BAR_X} y={y} />
      <Label
        kind="data"
        text={`${score.percent.toFixed(1)}%`}
        x={BAR_X + width + S1}
        y={y + TEXT_DROP}
      />
    </g>
  );
}

export default function GraphTrial() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="Hybrid search against the graph"
      height={HEIGHT}
      title="Hybrid search against the graph on three kinds of question"
    >
      {TRIALS.map((trial, index) => {
        const top = trialTop(index);

        return (
          <g key={trial.measure}>
            <Label kind="caption" text={trial.measure} x={S3} y={top} />
            {trial.scores.map((score, row) => (
              <ScoreRow
                key={score.method}
                score={score}
                y={top + S2 + row * ROW_H}
              />
            ))}
          </g>
        );
      })}
    </Panel>
  );
}
