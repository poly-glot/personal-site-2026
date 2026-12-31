import { type ComponentChildren, h } from "preact";
import { Link } from "@/components/Prose/proseComponents.tsx";
import LaptopScene from "@/islands/LaptopScene.tsx";
import { stepStartsAt } from "@/src/laptop/timeline.ts";
import type { LaptopScreen, Picture } from "@/src/types.ts";
import { linkedPost } from "./linkedPost.ts";
import styles from "./overview.module.css";
import tourStyles from "./tour.module.css";

interface Slot {
  children: ComponentChildren;
}

interface Titled {
  label: string;
  title: string;
}

function Opening(
  { children, label, title }: Titled & { children?: ComponentChildren },
) {
  return (
    <>
      <p class={styles.label}>{label}</p>
      <h2 class={`${styles.heading} display`}>{title}</h2>
      {children && h("p", { class: styles.text }, children)}
    </>
  );
}

function Zoomable(
  { alt, class: placement = "", full, h: height, src, w }: Picture & {
    class?: string;
    full?: string;
  },
) {
  return (
    <a class={`${styles.zoom} ${placement}`} data-zoom href={full ?? src}>
      <img
        alt={alt}
        decoding="async"
        height={height}
        loading="lazy"
        src={src}
        width={w}
      />
    </a>
  );
}

export function Brief(
  { bleed, children, label, title, ...picture }:
    & Slot
    & Titled
    & Picture
    & { bleed?: boolean; full?: string },
) {
  return (
    <section class={styles.brief}>
      <div class={styles.briefText}>
        <Opening label={label} title={title}>{children}</Opening>
      </div>
      <Zoomable {...picture} class={bleed ? styles.bleed : styles.picture} />
    </section>
  );
}

export function Product(
  { children, label, note, title }: Slot & Titled & { note: string },
) {
  return (
    <section class={styles.product}>
      <div class={styles.head}>
        <Opening label={label} title={title}>{note}</Opening>
      </div>
      {children}
    </section>
  );
}

export function ProductScreen(
  { children, name, ...picture }: Slot & Picture & { name: string },
) {
  return (
    <figure class={styles.screen}>
      <Zoomable {...picture} />
      <figcaption>
        <h3 class={styles.screenName}>{name}</h3>
        {h("p", null, children)}
      </figcaption>
    </figure>
  );
}

export function ProductTour(
  { address, children, laptop, screens, ...opening }: Slot & Titled & {
    address: string;
    laptop: string;
    note: string;
    screens: LaptopScreen[];
  },
) {
  const starts = stepStartsAt(screens);
  const timing = `--shots: ${screens.length}; --steps: ${
    starts.length + 1
  }; --switch: ${starts.at(-1)}`;
  const places = starts.map((_, index) =>
    `.${tourStyles.step}:nth-of-type(${index + 2}) { --at: ${index + 1} }`
  );
  const placement = starts.length > 1
    ? `${tourStyles.tour} ${tourStyles.many}`
    : tourStyles.tour;

  return (
    <Product {...opening}>
      <style>{`.${tourStyles.tour} { ${timing} } ${places.join(" ")}`}</style>
      <div class={placement} data-scene>
        <div class={tourStyles.frame}>
          <LaptopScene
            address={address}
            label={laptop}
            screens={screens}
            walkthrough={{ rail: tourStyles.rail, stage: tourStyles.stage }}
          />
          {children}
        </div>
      </div>
    </Product>
  );
}

export function TourStep(
  { action, children, href, name, ...picture }: Slot & Picture & {
    action: string;
    href: string;
    name: string;
  },
) {
  return (
    <figure class={`${styles.screen} ${tourStyles.step}`} data-step={name}>
      <Zoomable {...picture} class={tourStyles.zoom} />
      <figcaption class={tourStyles.caption}>
        <h3 class={styles.screenName}>{name}</h3>
        {h("p", null, children)}
        <span class={tourStyles.live}>
          <Link href={href}>{action}</Link>
        </span>
      </figcaption>
    </figure>
  );
}

export function Mechanism(
  { children, dark, drawing, film, label, title }: Slot & Titled & {
    dark?: boolean;
    drawing: ComponentChildren;
    film?: ComponentChildren;
  },
) {
  return (
    <section
      class={dark ? `${styles.darkBand} bleed-panel` : styles.lightBand}
      data-theme={dark ? "dark" : undefined}
    >
      <div class={styles.head}>
        <Opening label={label} title={title}>{children}</Opening>
      </div>
      {drawing}
      {film && <div class={styles.film}>{film}</div>}
    </section>
  );
}

export function Lesson({ children, label, title }: Slot & Titled) {
  return (
    <section class={styles.lesson}>
      <Opening label={label} title={title}>{children}</Opening>
    </section>
  );
}

export function Numbers(
  { children, label, long }: Slot & { label: string; long?: boolean },
) {
  return (
    <section class={long ? `${styles.numbers} ${styles.long}` : styles.numbers}>
      <h2 class={styles.label}>{label}</h2>
      <dl>{children}</dl>
    </section>
  );
}

export function Stat({ children, value }: Slot & { value: string }) {
  return (
    <div>
      <dt>{value}</dt>
      {h("dd", null, children)}
    </div>
  );
}

export function Posts({ ids, label, title }: Titled & { ids: string[] }) {
  return (
    <section class={styles.posts}>
      <div class={styles.postsText}>
        <Opening label={label} title={title} />
      </div>
      <ul>
        {ids.map(linkedPost).map(({ href, readingTime, title }) => (
          <li key={href}>
            <a href={href}>{title}</a>
            <span class={styles.readingTime}>{readingTime}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const overviewComponents = {
  Brief,
  Lesson,
  Mechanism,
  Numbers,
  Posts,
  Product,
  ProductScreen,
  ProductTour,
  Stat,
  TourStep,
};
