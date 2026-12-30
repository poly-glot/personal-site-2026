import { End, Icon, ReturnArrow } from "./parts.tsx";
import styles from "./drawings.module.css";

export default function ConfirmedWrite() {
  return (
    <figure
      aria-label="Drawing of one write: a new link is added to the log, the log is saved to the disk, and the reply crosses a dashed line only after that. If the save fails, a dashed path leads to no reply."
      class={styles.write}
    >
      <End name="A new link">
        <path d="M.75.75h142.5v87.5H.75z" />
        <path class={styles.solid} d="M17 17h21v21H17z" />
        <path d="M51 27.5h72" />
        <path class={styles.soft} d="M17 55h106M17 72h68" />
      </End>
      <End name="The log" note="dmozdb adds the link">
        <path d="M.75.75h142.5v87.5H.75zM.75 66.5h142.5" />
        <path class={styles.soft} d="M34 16.5h89M34 34.5h68M34 52.5h76" />
        <path class={styles.soft} d="M13 16.5h8M13 34.5h8M13 52.5h8" />
        <path class={styles.solid} d="M13 73h8v8h-8z" />
        <path d="M34 77h89" />
      </End>
      <End focal name="The disk" note="The log is saved">
        <path d="M17.75 14C17.75 6.7 42.05.75 72 .75S126.25 6.7 126.25 14 101.95 27.25 72 27.25 17.75 21.3 17.75 14v61c0 7.3 24.3 13.25 54.25 13.25S126.25 82.3 126.25 75V14" />
        <path d="M17.75 44.5c0 7.3 24.3 13.25 54.25 13.25s54.25-5.95 54.25-13.25" />
        <path class={styles.solid} d="M68 68h8v8h-8z" />
      </End>
      <p class={styles.line}>Nothing is confirmed before this line</p>
      <ul class={styles.outcomes}>
        <li>
          <ReturnArrow />
          <div>
            <p class={styles.name}>The reply</p>
            <p class={styles.data}>ok</p>
          </div>
        </li>
        <li>
          <Icon>
            <circle cx="12" cy="12" r="9" />
            <path d="M5.7 5.7l12.6 12.6" />
          </Icon>
          <div>
            <p class={styles.name}>No reply</p>
            <p class={styles.note}>If the save fails, dmozdb stops</p>
          </div>
        </li>
      </ul>
    </figure>
  );
}
