import { End, Icon } from "./parts.tsx";
import styles from "./drawings.module.css";

const ICONS = {
  cards: "M3 5h8v14H3zM13 5h8v14h-8zM5.5 9h3M15.5 9h3",
  list: "M8 6h12M8 12h12M8 18h12M4 6h.5M4 12h.5M4 18h.5",
  page: "M5 3h14v18H5zM5 9h14M8 13h8M8 17h5",
} as const;

interface Place {
  icon: keyof typeof ICONS;
  name: string;
  note: string;
}

export default function OneForm(
  { label, name, note, places }: {
    label: string;
    name: string;
    note: string;
    places: Place[];
  },
) {
  return (
    <figure aria-label={label} class={`${styles.merge} ${styles.spread}`}>
      <End focal name={name} note={note}>
        <path d="M.75.75h142.5v87.5H.75z" />
        <path d="M17 24.5h110v13H17zM17 57h47v13H17zM80 57h47v13H80z" />
        <path
          class={styles.soft}
          d="M17 15h42M17 47.5h25M80 47.5h25"
        />
      </End>
      <ul class={styles.branches}>
        {places.map((place) => (
          <li key={place.name}>
            <Icon>
              <path d={ICONS[place.icon]} />
            </Icon>
            <div>
              <p class={styles.name}>{place.name}</p>
              <p class={styles.note}>{place.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
