import type { GridScreen } from "@/src/types.ts";

export function balanceColumns(
  screens: GridScreen[],
  count: number,
): GridScreen[][] {
  const columns: GridScreen[][] = Array.from({ length: count }, () => []);
  const heights = new Array<number>(count).fill(0);
  const [first, ...rest] = screens;
  if (!first) return columns;

  const centre = Math.floor((count - 1) / 2);
  columns[centre].push(first);
  heights[centre] = first.h / first.w;

  rest.forEach((screen) => {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push(screen);
    heights[shortest] += screen.h / screen.w;
  });

  return columns;
}
