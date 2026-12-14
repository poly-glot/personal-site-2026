import type { GridScreen } from "@/src/types.ts";

export function balanceColumns(
  screens: GridScreen[],
  count: number,
  minLength = 0,
): GridScreen[][] {
  const columns: GridScreen[][] = Array.from({ length: count }, () => []);
  const heights = new Array<number>(count).fill(0);
  const [first, ...rest] = screens;
  if (!first) return columns;

  const place = (screen: GridScreen, column: number) => {
    columns[column].push(screen);
    heights[column] += screen.h / screen.w;
  };

  const shortest = () => heights.indexOf(Math.min(...heights));

  place(first, Math.floor((count - 1) / 2));
  rest.forEach((screen) => place(screen, shortest()));

  for (let next = 0; Math.min(...heights) < minLength; next++) {
    place(screens[next % screens.length], shortest());
  }

  return columns;
}
