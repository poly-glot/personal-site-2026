import { balanceColumns } from "@/src/grid/columns.ts";
import type { GridScreen } from "@/src/types.ts";
import styles from "./ScreenGrid.module.css";

const COLUMNS = 4;
const COLUMN_WIDTHS_TALL = 12;

export default function ScreenGrid(
  { label, screens }: { label: string; screens: GridScreen[] },
) {
  const shown = new Set<string>();

  return (
    <div aria-label={label} class={styles.grid} data-pin="grid" role="group">
      {balanceColumns(screens, COLUMNS, COLUMN_WIDTHS_TALL).map((
        column,
        index,
      ) => (
        <ul
          class={styles.column}
          data-drift={index % 2 === 0 ? "down" : "up"}
          key={index}
        >
          {column.map((screen, row) => {
            const repeat = shown.has(screen.src);
            shown.add(screen.src);

            return (
              <li
                aria-hidden={repeat ? "true" : undefined}
                class={styles.tile}
                key={`${screen.src}-${row}`}
              >
                <a
                  class={styles.open}
                  data-zoom="page"
                  href={screen.src}
                  tabIndex={repeat ? -1 : undefined}
                >
                  <img
                    alt={repeat ? "" : screen.alt}
                    class={styles.image}
                    decoding="async"
                    height={screen.h}
                    loading="lazy"
                    src={screen.src}
                    width={screen.w}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}
