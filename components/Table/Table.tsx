import { h } from "preact";
import styles from "./Table.module.css";

interface TableProps {
  caption: string;
  head: readonly string[];
  rows: readonly (readonly string[])[];
}

export default function Table({ caption, head, rows }: TableProps) {
  return (
    <figure
      aria-label={caption}
      class={styles.frame}
      role="region"
      tabIndex={0}
    >
      <table class={styles.table}>
        {h("caption", { class: styles.caption }, caption)}
        <thead>
          <tr>
            {head.map((column) =>
              h("th", { class: styles.column, scope: "col" }, column)
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr class={styles.row}>
              {h("th", { class: styles.name, scope: "row" }, name)}
              {cells.map((cell) => h("td", { class: styles.cell }, cell))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
