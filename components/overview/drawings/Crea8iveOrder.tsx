import { End, Icon } from "./parts.tsx";
import styles from "./drawings.module.css";

const PERSON = "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4.5 21a7.5 7.5 0 0 1 15 0";

const PACKAGES = [
  { name: "Budget, $99", note: "2 designers, up to 4 concepts" },
  { name: "Basic, $199", note: "3 designers, up to 6 concepts" },
  { name: "Advance, $399", note: "4 designers, up to 8 concepts" },
] as const;

export default function Crea8iveOrder() {
  return (
    <figure
      aria-label="Drawing of an order: the customer chooses a package, shown here as three of the six for logos, and it sets the number of designers and concepts, and a lead designer checks the concepts before the customer sees them."
      class={styles.merge}
    >
      <End name="The customer" note="Chooses a package">
        <path d="M.75.75h142.5v87.5H.75zM.75 21h142.5" />
        <path d="M17 34h29v41H17zM57.5 34h29v41h-29zM98 34h29v41H98z" />
        <path class={styles.soft} d="M13 11h34" />
      </End>
      <ul class={styles.branches}>
        {PACKAGES.map(({ name, note }) => (
          <li key={name}>
            <Icon>
              <path d={PERSON} />
            </Icon>
            <div>
              <p class={styles.name}>{name}</p>
              <p class={styles.note}>{note}</p>
            </div>
          </li>
        ))}
      </ul>
      <End
        focal
        name="The lead designer"
        note="Checks the concepts before the customer sees them"
      >
        <path d="M.75.75h62v36h-62zM81.25.75h62v36h-62zM.75 52.25h62v36h-62zM81.25 52.25h62v36h-62z" />
        <path d="m22 18 7 7 13-14M102 18l7 7 13-14M22 70l7 7 13-14M102 70l7 7 13-14" />
      </End>
    </figure>
  );
}
