import type { PageStack, PageStacksProps } from "@/src/types.ts";
import { Chip, Label, Panel, PANEL_W, S1, S2, S3, S4, S5 } from "./parts.tsx";

const COLUMN_W = (PANEL_W - 2 * S3 - S4) / 2;
const LEFT_X = S3;
const RIGHT_X = LEFT_X + COLUMN_W + S4;
const CAPTION_Y = S5 + S2;
const CHIPS_Y = CAPTION_Y + S2;
const CHIP_STEP = S4 + S1;

function stackBottom(page: PageStack): number {
  return CHIPS_Y + page.components.length * CHIP_STEP - S1;
}

export default function PageStacks(
  { description, focal, heading, pages, title }: PageStacksProps,
) {
  const height = Math.max(...pages.map(stackBottom)) + S3;
  const columns = [LEFT_X, RIGHT_X];

  return (
    <Panel
      description={description}
      heading={heading}
      height={height}
      title={title}
    >
      {pages.map((page, column) => (
        <g key={page.name}>
          <Label
            kind="caption"
            text={page.name}
            x={columns[column]}
            y={CAPTION_Y}
          />
          {page.components.map((component, row) => (
            <Chip
              key={component}
              text={component}
              tone={component === focal ? "focal" : undefined}
              w={COLUMN_W}
              x={columns[column]}
              y={CHIPS_Y + row * CHIP_STEP}
            />
          ))}
        </g>
      ))}
    </Panel>
  );
}
