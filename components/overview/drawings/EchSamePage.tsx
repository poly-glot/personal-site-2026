import type { ComponentChildren } from "preact";
import drawing from "./drawings.module.css";
import styles from "./Ech.module.css";

function Screen(
  { children, facts, focal, name, viewBox }: {
    children: ComponentChildren;
    facts: readonly string[];
    focal?: boolean;
    name: string;
    viewBox: string;
  },
) {
  return (
    <div class={focal ? `${styles.screen} ${drawing.focal}` : styles.screen}>
      <svg aria-hidden="true" class={styles.wireframe} viewBox={viewBox}>
        {children}
      </svg>
      <div>
        <p class={drawing.name}>{name}</p>
        <ul class={styles.facts}>
          {facts.map((fact) => <li key={fact}>{fact}</li>)}
        </ul>
      </div>
    </div>
  );
}

export default function EchSamePage() {
  return (
    <figure
      aria-label="Drawing of the Homes page on two screens. On a wide screen it has seven links along the top, photographs two to a row and the phone number at the foot. On a phone it has one Menu button, one photograph to a row and a phone number you can tap."
      class={styles.same}
    >
      <Screen
        facts={[
          "Seven links along the top",
          "Photographs two to a row",
          "Phone number at the foot",
        ]}
        name="On a wide screen"
        viewBox="0 0 320 233"
      >
        <path d="M.75.75h318.5v231.5H.75zM.75 28h318.5M.75 84h318.5" />
        <path
          class={styles.soft}
          d="M13 14.5h48M118 14.5h18M146 14.5h18M174 14.5h18M202 14.5h18M230 14.5h18M258 14.5h18M286 14.5h18M21 48h76M21 62h102"
        />
        <path
          class={styles.photo}
          d="M160 28h159.25v56H160zM55 97h99v42H55zM166 97h99v42h-99zM55 150h99v42H55zM166 150h99v42h-99z"
        />
        <path class={styles.mark} d="M55 212h76" />
      </Screen>
      <svg aria-hidden="true" class={styles.arrow} viewBox="0 0 34 12">
        <path d="M0 6h31M26 1l6 5-6 5" />
      </svg>
      <Screen
        facts={[
          "One Menu button",
          "One photograph to a row",
          "A phone number you can tap",
        ]}
        focal
        name="On a phone"
        viewBox="0 0 120 233"
      >
        <path d="M.75.75h118.5v231.5H.75zM.75 28h118.5M.75 71h118.5" />
        <path
          class={styles.soft}
          d="M11 14.5h42M11 44h76M11 57h55"
        />
        <path
          class={styles.photo}
          d="M11 82h98v42H11zM11 134h98v42H11z"
        />
        <path class={styles.mark} d="M84 10h25M84 14.5h25M84 19h25M11 204h76" />
      </Screen>
    </figure>
  );
}
