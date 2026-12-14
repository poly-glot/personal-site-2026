import {
  Label,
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
  "CI imports the same YAML files twice. On the first import the hash of each file is new, so pages are created or updated. On the second import the files are the same and every hash matches, so every file is skipped. The result must read 0 created, 0 updated, N skipped, 0 failed, and the job fails on anything else.";

const ARROW_GAP = 2;
const X = S3;
const AVAILABLE_W = PANEL_W - S3 - X;
const TEXT_WIDTHS = [100, 138, 79];
const SLACK = (AVAILABLE_W - 2 * S4 - TEXT_WIDTHS.reduce((a, b) => a + b) -
  TEXT_WIDTHS.length * S3) / TEXT_WIDTHS.length;
const [FIRST_W, SECOND_W, THIRD_W] = TEXT_WIDTHS.map((text) =>
  text + S3 + SLACK
);
const SECOND_X = X + FIRST_W + S4;
const THIRD_X = SECOND_X + SECOND_W + S4;

const CREATED_LINES = ["or updated"];
const NODE_H = nodeHeight([]);
const CREATED_H = nodeHeight(CREATED_LINES);

const FIRST_CAPTION_Y = S5 + S2;
const FIRST_ROW = FIRST_CAPTION_Y + S2;
const SECOND_CAPTION_Y = FIRST_ROW + CREATED_H + S4;
const SECOND_ROW = SECOND_CAPTION_Y + S2;
const RESULT_Y = SECOND_ROW + NODE_H + S4;
const ASIDE_Y = RESULT_Y + S3;
const HEIGHT = ASIDE_Y + S3;

const RESULT = "0 created, 0 updated, N skipped, 0 failed";

function arrow(fromX: number, toX: number, y: number): string {
  return `M${fromX} ${y} L${toX - ARROW_GAP} ${y}`;
}

function arrows(rowTop: number): string[] {
  const middle = rowTop + NODE_H / 2;

  return [
    arrow(X + FIRST_W, SECOND_X, middle),
    arrow(SECOND_X + SECOND_W, THIRD_X, middle),
  ];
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

      {[FIRST_ROW, SECOND_ROW].flatMap(arrows).map((d) => (
        <Wire
          d={d}
          key={d}
        />
      ))}

      <Node
        h={NODE_H}
        lines={[]}
        title="YAML files"
        w={FIRST_W}
        x={X}
        y={FIRST_ROW}
      />
      <Node
        h={NODE_H}
        lines={[]}
        title="Hash is new"
        w={SECOND_W}
        x={SECOND_X}
        y={FIRST_ROW}
      />
      <Node
        h={CREATED_H}
        lines={CREATED_LINES}
        title="Created"
        w={THIRD_W}
        x={THIRD_X}
        y={FIRST_ROW}
      />

      <Node
        h={NODE_H}
        lines={[]}
        title="Same files"
        w={FIRST_W}
        x={X}
        y={SECOND_ROW}
      />
      <Node
        h={NODE_H}
        lines={[]}
        title="Hash matches"
        w={SECOND_W}
        x={SECOND_X}
        y={SECOND_ROW}
      />
      <Node
        h={NODE_H}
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
