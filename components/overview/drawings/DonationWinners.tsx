import type { ComponentChildren } from "preact";
import styles from "./drawings.module.css";
import donationStyles from "./Donation.module.css";

const COLUMNS = 14;
const ROWS = 5;
const PITCH = 34;
const TICKET = 26;
const WINNER = 37;
const SKIPPED = new Set([9, 52, 66]);

const TICKETS = Array.from({ length: COLUMNS * ROWS }, (_, index) => ({
  number: index + 1,
  x: (index % COLUMNS) * PITCH,
  y: Math.floor(index / COLUMNS) * PITCH,
}));

function ticketClass(number: number): string {
  if (number === WINNER) return donationStyles.winner;
  if (SKIPPED.has(number)) return donationStyles.skipped;

  return donationStyles.ticket;
}

function Outcome(
  { children, name, ticket }: {
    children: ComponentChildren;
    name: string;
    ticket: string;
  },
) {
  return (
    <li>
      <svg
        aria-hidden="true"
        class={donationStyles.key}
        viewBox={`-1 -1 ${TICKET + 2} ${TICKET + 2}`}
      >
        <rect class={ticket} height={TICKET} width={TICKET} />
      </svg>
      <div>
        <p class={styles.name}>{name}</p>
        <p class={styles.note}>{children}</p>
      </div>
    </li>
  );
}

export default function DonationWinners() {
  return (
    <figure
      aria-label="Drawing of the draw: 70 tickets in a grid, saved before the first pick. One is filled in as the winner, and three with dashed outlines are passed over. A key says what happens to each kind of ticket."
      class={donationStyles.draw}
    >
      <div class={donationStyles.entries}>
        <p class={styles.heading}>
          Tickets 1 to 70, counted before the first pick
        </p>
        <svg
          aria-hidden="true"
          viewBox={`-1 -1 ${(COLUMNS - 1) * PITCH + TICKET + 2} ${
            (ROWS - 1) * PITCH + TICKET + 2
          }`}
        >
          {TICKETS.map(({ number, x, y }) => (
            <rect
              class={ticketClass(number)}
              height={TICKET}
              key={number}
              width={TICKET}
              x={x}
              y={y}
            />
          ))}
        </svg>
      </div>
      <ul class={donationStyles.outcomes}>
        <Outcome name="The winner" ticket={donationStyles.winner}>
          Picked at random, and paid for
        </Outcome>
        <Outcome name="Still in the draw" ticket={donationStyles.ticket}>
          The same chance for the next prize
        </Outcome>
        <Outcome name="Passed over" ticket={donationStyles.skipped}>
          Refunded, or has already won
        </Outcome>
      </ul>
    </figure>
  );
}
