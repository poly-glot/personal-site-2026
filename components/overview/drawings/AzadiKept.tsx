import { End } from "./parts.tsx";
import styles from "./drawings.module.css";
import azadi from "./AzadiDrawings.module.css";

export default function AzadiKept() {
  return (
    <figure
      aria-label="Drawing of two details kept apart by a dashed line: a card number goes from the customer to Stripe, and a bank account goes from the customer to the portal, which encrypts it and keeps six digits readable."
      class={azadi.kept}
    >
      <div>
        <p class={styles.heading}>Your card</p>
        <div class={azadi.lane}>
          <End name="Card number" note="Typed in Stripe's own box">
            <path d="M8 .75h128a7 7 0 0 1 7 7v73.5a7 7 0 0 1-7 7H8a7 7 0 0 1-7-7V7.75a7 7 0 0 1 7-7zM1 21h142M1 34h142" />
            <path
              class={styles.soft}
              d="M17 55h21M47 55h21M77 55h21M107 55h21M17 72h34"
            />
          </End>
          <End focal name="Stripe" note="Holds the amount on the card">
            <path d="M17.75.75h108.5v87.5H17.75z" />
            <circle cx="72" cy="44.5" r="21" />
            <path d="M72 23.5v10M72 55.5v10M51 44.5h10M83 44.5h10" />
            <path class={styles.soft} d="M30 17v14M30 58v14" />
          </End>
        </div>
      </div>
      <div>
        <p class={styles.heading}>Your bank account</p>
        <div class={azadi.lane}>
          <End name="Account details" note="Typed in the portal's form">
            <path d="M.75 13h142.5v23H.75zM.75 65.25h88v23h-88z" />
            <path
              class={styles.soft}
              d="M.75 2h55M13 24.5h76M.75 54h34M13 76.75h42"
            />
          </End>
          <End name="The portal" note="Encrypts all but six digits">
            <path d="M.75.75h142.5v34H.75zM.75 54h142.5v34.25H.75z" />
            <path
              class={styles.solid}
              d="M13 14h7v7h-7zM30 14h7v7h-7zM47 14h7v7h-7zM64 14h7v7h-7zM13 67.5h7v7h-7zM30 67.5h7v7h-7zM47 67.5h7v7h-7zM64 67.5h7v7h-7z"
            />
            <path class={styles.soft} d="M89 17.5h34M89 71h17" />
          </End>
        </div>
      </div>
    </figure>
  );
}
