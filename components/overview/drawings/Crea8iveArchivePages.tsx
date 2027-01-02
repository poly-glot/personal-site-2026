import { End } from "./parts.tsx";
import styles from "./drawings.module.css";

export default function Crea8iveArchivePages() {
  return (
    <figure
      aria-label="Drawing of the saved site: the PHP runs once for each page at a deploy and the page is saved as a file, then Firebase sends that file to every visitor and no PHP runs."
      class={styles.query}
    >
      <End name="The PHP">
        <path d="M.75.75h142.5v87.5H.75zM.75 18h142.5" />
        <path
          class={styles.soft}
          d="M17 34h42M30 48h68M30 62h42M17 76h21"
        />
      </End>
      <div class={styles.parts}>
        <div class={`${styles.part} ${styles.focal}`}>
          <p class={styles.heading}>When I deploy</p>
          <ul>
            <li>PHP runs once per page</li>
            <li>Each page is saved as a file</li>
          </ul>
        </div>
        <div class={styles.part}>
          <p class={styles.heading}>When somebody visits</p>
          <ul>
            <li>Firebase sends the saved file</li>
            <li>No PHP runs</li>
          </ul>
        </div>
      </div>
      <End name="The visitor's page">
        <path d="M.75.75h142.5v87.5H.75z" />
        <path d="M17 17h47v34H17z" />
        <path class={styles.soft} d="M80 22h47M80 36h34M17 68h110" />
      </End>
    </figure>
  );
}
