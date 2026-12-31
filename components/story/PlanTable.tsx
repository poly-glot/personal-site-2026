import type { Picture } from "@/src/types.ts";
import styles from "./PlanTable.module.css";

interface PlanRow {
  name: string;
  note?: string;
  text: string;
}

interface PlanTableProps {
  caption: string;
  columns: [string, string];
  picture?: Picture;
  rows: PlanRow[];
}

export default function PlanTable(
  { caption, columns, picture, rows }: PlanTableProps,
) {
  const table = (
    <table class={styles.table}>
      <caption class={styles.caption}>
        {picture
          ? (
            <>
              <img
                alt={picture.alt}
                class={styles.picture}
                decoding="async"
                height={picture.h}
                loading="lazy"
                src={picture.src}
                width={picture.w}
              />
              <span class={styles.words}>{caption}</span>
            </>
          )
          : caption}
      </caption>
      <thead>
        <tr>
          {columns.map((column) => (
            <th class={styles.column} key={column} scope="col">{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr class={styles.row} key={row.name}>
            <th class={styles.head} scope="row">
              <span class={styles.name}>{row.name}</span>
              {row.note && <span class={styles.note}>{row.note}</span>}
            </th>
            <td class={styles.text}>{row.text}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  if (!picture) return table;

  return (
    <div class={styles.frame}>
      <div class={styles.pair}>{table}</div>
    </div>
  );
}
