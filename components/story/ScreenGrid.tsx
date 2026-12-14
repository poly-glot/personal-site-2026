import type { GridScreen } from "@/src/types.ts";
import styles from "./ScreenGrid.module.css";

const COLUMNS = 3;

function toColumns(screens: GridScreen[]): GridScreen[][] {
  const columns: GridScreen[][] = Array.from({ length: COLUMNS }, () => []);
  screens.forEach((screen, index) => columns[index % COLUMNS].push(screen));
  return columns;
}

export default function ScreenGrid(
  { label, screens }: { label: string; screens: GridScreen[] },
) {
  return (
    <div aria-label={label} class={styles.grid} data-pin="grid" role="group">
      {toColumns(screens).map((column, index) => (
        <ul
          class={styles.column}
          data-drift={index % 2 === 0 ? "down" : "up"}
          key={index}
        >
          {column.map((screen) => (
            <li class={styles.tile} key={screen.src}>
              <img
                alt={screen.alt}
                class={styles.image}
                decoding="async"
                height={900}
                loading="lazy"
                src={screen.src}
                width={1600}
              />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
