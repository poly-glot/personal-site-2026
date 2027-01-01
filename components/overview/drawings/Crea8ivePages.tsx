import drawing from "./drawings.module.css";
import styles from "./Crea8ivePages.module.css";

interface Group {
  count: number;
  focal?: boolean;
  name: string;
  note: string;
}

const TEMPLATES: readonly Group[] = [
  {
    count: 23,
    focal: true,
    name: "Case studies",
    note: "One for each search phrase",
  },
  { count: 6, name: "Portfolios", note: "Logos, websites and other work" },
  { count: 5, name: "Prices", note: "One for each kind of work on sale" },
  { count: 4, name: "Services", note: "Logos, websites and print" },
];

const ONE_OFFS: Group = {
  count: 14,
  name: "The other pages",
  note: "Each has a layout of its own",
};

function Pages({ count, focal, name, note }: Group) {
  return (
    <div class={focal ? `${styles.group} ${styles.main}` : styles.group}>
      <div>
        <p class={drawing.name}>{name}</p>
        <p class={drawing.note}>{note}</p>
      </div>
      <p class={styles.count}>{count}</p>
      <div aria-hidden="true" class={styles.pages}>
        {Array.from({ length: count }, (_, index) => <span key={index} />)}
      </div>
    </div>
  );
}

export default function Crea8ivePages() {
  return (
    <figure
      aria-label="Drawing of the site's 52 pages as small squares. Four templates draw 38 of them: 23 case studies, 6 portfolios, 5 price pages and 4 services. The other 14 each have a layout of their own."
      class={styles.site}
    >
      <p class={drawing.heading}>Four templates, 38 pages</p>
      {TEMPLATES.map((group) => <Pages key={group.name} {...group} />)}
      <p class={`${drawing.heading} ${styles.second}`}>No template, 14 pages</p>
      <Pages {...ONE_OFFS} />
    </figure>
  );
}
