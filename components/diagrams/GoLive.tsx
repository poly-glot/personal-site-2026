import type { GoLiveProps, GoLiveStep } from "@/src/types.ts";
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

const ARROW_GAP = 2;
const COLUMN_W = (PANEL_W - 2 * S3 - S4) / 2;
const LEFT_X = S3;
const RIGHT_X = LEFT_X + COLUMN_W + S4;
const CAPTION_Y = S5 + S2;
const STEPS_Y = CAPTION_Y + S2;

function rowHeight(steps: readonly (GoLiveStep | undefined)[]): number {
  return Math.max(
    ...steps.map((step) => (step ? nodeHeight(step.lines) : 0)),
  );
}

function down(x: number, from: number, to: number): string {
  return `M${x} ${from} L${x} ${to - ARROW_GAP}`;
}

export default function GoLive(
  { columns, description, heading, title }: GoLiveProps,
) {
  const rowCount = Math.max(...columns.map((column) => column.steps.length));
  const rows = Array.from(
    { length: rowCount },
    (_, row) => columns.map((column) => column.steps[row]),
  );
  const heights = rows.map(rowHeight);
  const tops = heights.map((_, row) =>
    heights
      .slice(0, row)
      .reduce((top, height) => top + height + S4, STEPS_Y)
  );
  const height = tops[rowCount - 1] + heights[rowCount - 1] + S3;
  const xs = [LEFT_X, RIGHT_X];

  return (
    <Panel
      description={description}
      heading={heading}
      height={height}
      title={title}
    >
      {columns.map((column, columnIndex) => (
        <g key={column.caption}>
          <Label
            kind="caption"
            text={column.caption}
            x={xs[columnIndex]}
            y={CAPTION_Y}
          />
          {column.steps.map((step, row) => (
            <g key={step.title}>
              {row > 0 && (
                <Wire
                  d={down(
                    xs[columnIndex] + COLUMN_W / 2,
                    tops[row - 1] + heights[row - 1],
                    tops[row],
                  )}
                />
              )}
              <Node
                h={heights[row]}
                lines={step.lines}
                title={step.title}
                tone={step.focal ? "focal" : undefined}
                w={COLUMN_W}
                x={xs[columnIndex]}
                y={tops[row]}
              />
            </g>
          ))}
        </g>
      ))}
    </Panel>
  );
}
