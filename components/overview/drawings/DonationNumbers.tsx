import { End } from "./parts.tsx";
import styles from "./drawings.module.css";
import donationStyles from "./Donation.module.css";

export default function DonationNumbers() {
  return (
    <figure aria-label="Drawing of one paid order for five tickets: the site makes three checks, then makes three changes together, and the order gets tickets 71 to 75. A strip below shows the record: tickets 1 to 70 sold before, 71 to 75 for this order, 76 to 78 for the next order, and no ticket sold from 79 onwards.">
      <div class={styles.query}>
        <End name="A paid order" note="5 tickets">
          <path d="M.75 13.75h142.5v62H.75zM.75 31h142.5" />
          <path class={styles.soft} d="M17 48h55M17 61h34" />
          <path class={styles.solid} d="M106 48h21v13h-21z" />
        </End>
        <div class={styles.parts}>
          <div class={styles.part}>
            <p class={styles.heading}>The site checks</p>
            <ul>
              <li>Stripe sent the message</li>
              <li>The card is a debit card</li>
              <li>It has no tickets yet</li>
            </ul>
          </div>
          <div class={`${styles.part} ${styles.focal}`}>
            <p class={styles.heading}>All three happen, or none</p>
            <ul>
              <li>The count moves to 75</li>
              <li>The order is recorded</li>
              <li>It's marked as paid</li>
            </ul>
          </div>
        </div>
        <End name="Tickets 71 to 75">
          <path d="M10.75 10.75h108v56h-108zM82 10.75v56" />
          <path d="M118.75 22.75h14v56h-108v-12" />
          <path class={styles.soft} d="M25 29h40M25 46h27" />
        </End>
      </div>
      <p class={`${styles.heading} ${donationStyles.recordName}`}>
        The record of tickets sold
      </p>
      <ul class={donationStyles.record}>
        <li>
          <p class={styles.name}>1 to 70</p>
          <p class={styles.note}>Sold before</p>
        </li>
        <li class={`${styles.focal} ${donationStyles.current}`}>
          <p class={styles.name}>71 to 75</p>
          <p class={styles.note}>This order</p>
        </li>
        <li>
          <p class={styles.name}>76 to 78</p>
          <p class={styles.note}>The next order</p>
        </li>
        <li class={donationStyles.unsold}>
          <p class={styles.name}>79 onwards</p>
          <p class={styles.note}>Not sold yet</p>
        </li>
      </ul>
    </figure>
  );
}
