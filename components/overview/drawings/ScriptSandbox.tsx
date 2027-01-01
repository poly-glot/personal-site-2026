import { Icon, ReturnArrow } from "./parts.tsx";
import styles from "./drawings.module.css";

export default function ScriptSandbox() {
  return (
    <figure
      aria-label="Drawing of the sandbox: a request goes in and a response comes out, and four lines towards the outside stop at a dashed boundary."
      class={styles.sandbox}
    >
      <div class={`${styles.thread} ${styles.focal}`}>
        <svg aria-hidden="true" class={styles.code} viewBox="0 0 233 144">
          <path
            class={styles.codeFrame}
            d="M.5.5h232v143H.5zM.5 21.5h232M34.5 21.5v122"
          />
          <path
            class={styles.codeLine}
            d="M55 42h76M68 63h102M68 84h55M136 84h55M68 105h81M55 126h34"
          />
          <path
            class={styles.codeNumber}
            d="M13 42h8M13 63h8M13 84h8M13 105h8M13 126h8"
          />
        </svg>
        <p class={styles.name}>A script, in its own process</p>
      </div>
      <div class={styles.use}>
        <p class={styles.heading}>It can use</p>
        <ul>
          <li>
            <Icon>
              <path d="M3 7V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2" />
              <path d="M3 12h11M10.5 8.5 14 12l-3.5 3.5" />
            </Icon>
            The request
          </li>
          <li>
            <ReturnArrow />
            The response
          </li>
        </ul>
      </div>
      <div class={styles.reach}>
        <p class={styles.heading}>It can't reach</p>
        <ul>
          <li>
            <Icon>
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
            </Icon>
            The network
          </li>
          <li>
            <Icon>
              <path d="M6 3h8l4 4v14H6z" />
              <path d="M14 3v4h4M9 12h6M9 16h6" />
            </Icon>
            Files
          </li>
          <li>
            <Icon>
              <path d="M4 7h8M18 7h2M4 17h2M12 17h8" />
              <circle cx="15" cy="7" r="2.5" />
              <circle cx="9" cy="17" r="2.5" />
            </Icon>
            Environment variables
          </li>
          <li>
            <Icon>
              <rect x="3" y="3" width="7" height="6" />
              <rect x="14" y="8" width="7" height="5" />
              <rect x="14" y="16" width="7" height="5" />
              <path d="M6.5 9v9.5H14M6.5 10.5H14" />
            </Icon>
            Subprocesses
          </li>
        </ul>
      </div>
    </figure>
  );
}
