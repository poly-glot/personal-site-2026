import { End, Icon } from "./parts.tsx";
import styles from "./drawings.module.css";
import azadi from "./AzadiDrawings.module.css";

export default function AzadiLogin() {
  return (
    <figure
      aria-label="Drawing of the login: the same three details lead to the account when they are right, to one error message when any of them is wrong, and to a lock of 30 minutes after five wrong tries."
      class={`${styles.merge} ${styles.spread}`}
    >
      <End name="Three details" note="There's no password">
        <path d="M.75.75h142.5v23h-142.5zM.75 33h88v23h-88zM.75 65.25h142.5v23h-142.5z" />
        <path
          class={styles.soft}
          d="M13 12.25h21M47 12.25h21M81 12.25h34M13 44.5h42M13 76.75h76"
        />
      </End>
      <ul class={styles.branches}>
        <li>
          <Icon>
            <circle cx="12" cy="7.5" r="4" />
            <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
          </Icon>
          <div>
            <p class={styles.name}>All three are right</p>
            <p class={styles.note}>My account opens, for 15 minutes</p>
          </div>
        </li>
        <li>
          <Icon>
            <path d="M3.5 4.5h17v12H12l-4.5 4v-4h-4zM7.5 10.5h9" />
          </Icon>
          <div>
            <p class={styles.name}>Any one is wrong</p>
            <p class={styles.note}>The message doesn't say which</p>
          </div>
        </li>
        <li class={`${styles.focal} ${azadi.locked}`}>
          <Icon>
            <path d="M5 10.5h14v10H5zM8 10.5V7a4 4 0 0 1 8 0v3.5M12 14.5v2.5" />
          </Icon>
          <div>
            <p class={styles.name}>Wrong five times</p>
            <p class={styles.note}>The agreement is locked for 30 minutes</p>
          </div>
        </li>
      </ul>
    </figure>
  );
}
