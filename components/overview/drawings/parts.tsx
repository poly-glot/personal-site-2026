import type { ComponentChildren } from "preact";
import styles from "./drawings.module.css";

export function Icon({ children }: { children: ComponentChildren }) {
  return (
    <svg aria-hidden="true" class={styles.icon} viewBox="0 0 24 24">
      {children}
    </svg>
  );
}

export function ReturnArrow() {
  return (
    <Icon>
      <path d="M9 6 4 11l5 5" />
      <path d="M4 11h11a5 5 0 0 1 5 5v2" />
    </Icon>
  );
}

export function End(
  { children, focal, name, note }: {
    children: ComponentChildren;
    focal?: boolean;
    name: string;
    note?: string;
  },
) {
  return (
    <div class={focal ? `${styles.end} ${styles.focal}` : styles.end}>
      <svg aria-hidden="true" class={styles.endPicture} viewBox="0 0 144 89">
        {children}
      </svg>
      <p class={styles.name}>{name}</p>
      {note && <p class={styles.note}>{note}</p>}
    </div>
  );
}

export function SpeechBubble() {
  return (
    <>
      <path d="M.75.75h142.5v67H42l-21 20v-20H.75z" />
      <path class={styles.soft} d="M21 26h89M21 45h55" />
    </>
  );
}
