import {
  Label,
  Node,
  nodeHeight,
  Panel,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const DESCRIPTION =
  "CI imports the same YAML files twice. On the first import the hash of each file is new, so pages are created or updated. On the second import the files are the same and every hash matches, so every file is skipped. The result must read 0 created, 0 updated, N skipped, 0 failed, and the job fails on anything else.";

const ARROW_GAP = 2;
const X = S3;
const FIRST_W = 131;
const SECOND_W = 169;
const THIRD_W = 112;
const SECOND_X = X + FIRST_W + S4;
const THIRD_X = SECOND_X + SECOND_W + S4;

const CREATED_LINES = ["or updated"];
const ROW_H = nodeHeight(CREATED_LINES);

const FIRST_CAPTION_Y = S5 + S2;
const FIRST_ROW = FIRST_CAPTION_Y + S2;
const SECOND_CAPTION_Y = FIRST_ROW + ROW_H + S4;
const SECOND_ROW = SECOND_CAPTION_Y + S2;
const RESULT_Y = SECOND_ROW + ROW_H + S4;
const ASIDE_Y = RESULT_Y + S3;
const HEIGHT = ASIDE_Y + S3;

const RESULT = "0 created, 0 updated, N skipped, 0 failed";

function arrow(fromX: number, toX: number, y: number): string {
  return `M${fromX} ${y} L${toX - ARROW_GAP} ${y}`;
}

function wires(rowTop: number): string {
  const middle = rowTop + ROW_H / 2;

  return [
    arrow(X + FIRST_W, SECOND_X, middle),
    arrow(SECOND_X + SECOND_W, THIRD_X, middle),
  ].join(" ");
}

export default function ImportTwice() {
  return (
    <Panel
      description={DESCRIPTION}
      heading="CI imports the files twice"
      height={HEIGHT}
      title="How CI checks that a second import changes nothing"
    >
      <Label kind="caption" text="First import" x={X} y={FIRST_CAPTION_Y} />
      <Label kind="caption" text="Second import" x={X} y={SECOND_CAPTION_Y} />

      <Wire d={wires(FIRST_ROW)} />
      <Wire d={wires(SECOND_ROW)} />

      <Node
        h={ROW_H}
        lines={[]}
        title="YAML files"
        w={FIRST_W}
        x={X}
        y={FIRST_ROW}
      />
      <Node
        h={ROW_H}
        lines={[]}
        title="Hash is new"
        w={SECOND_W}
        x={SECOND_X}
        y={FIRST_ROW}
      />
      <Node
        h={ROW_H}
        lines={CREATED_LINES}
        title="Created"
        w={THIRD_W}
        x={THIRD_X}
        y={FIRST_ROW}
      />

      <Node
        h={ROW_H}
        lines={[]}
        title="Same files"
        w={FIRST_W}
        x={X}
        y={SECOND_ROW}
      />
      <Node
        h={ROW_H}
        lines={[]}
        title="Hash matches"
        w={SECOND_W}
        x={SECOND_X}
        y={SECOND_ROW}
      />
      <Node
        h={ROW_H}
        lines={[]}
        title="Skipped"
        tone="focal"
        w={THIRD_W}
        x={THIRD_X}
        y={SECOND_ROW}
      />

      <Label kind="data" text={RESULT} x={X} y={RESULT_Y} />
      <Label
        kind="aside"
        text="The job fails on anything else"
        x={X}
        y={ASIDE_Y}
      />
    </Panel>
  );
}
