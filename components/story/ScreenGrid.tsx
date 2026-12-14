import { balanceColumns } from "@/src/grid/columns.ts";
import type { GridScreen } from "@/src/types.ts";
import styles from "./ScreenGrid.module.css";

const COLUMNS = 4;

export default function ScreenGrid(
  { label, screens }: { label: string; screens: GridScreen[] },
) {
  return (
    <div aria-label={label} class={styles.grid} data-pin="grid" role="group">
      {balanceColumns(screens, COLUMNS).map((column, index) => (
        <ul
          class={styles.column}
          data-drift={index % 2 === 0 ? "down" : "up"}
          key={index}
        >
          {column.map((screen) => (
            <li class={styles.tile} key={screen.src}>
              <a class={styles.open} data-zoom="page" href={screen.src}>
                <img
                  alt={screen.alt}
                  class={styles.image}
                  decoding="async"
                  height={screen.h}
                  loading="lazy"
                  src={screen.src}
                  width={screen.w}
                />
              </a>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
