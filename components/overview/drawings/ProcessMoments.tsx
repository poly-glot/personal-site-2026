import styles from "./drawings.module.css";

function Moment(
  { alt, area, src }: { alt: string; area: string; src: string },
) {
  return (
    <img
      alt={alt}
      class={`${styles.momentPicture} ${area}`}
      decoding="async"
      height={331}
      loading="lazy"
      src={src}
      width={280}
    />
  );
}

function Arrow({ area, src }: { area: string; src: string }) {
  return (
    <img
      alt=""
      class={`${styles.momentArrow} ${area}`}
      decoding="async"
      height={44}
      loading="lazy"
      src={src}
      width={44}
    />
  );
}

function Phase(
  { area, name, sentence }: { area: string; name: string; sentence: string },
) {
  return (
    <div class={`${styles.momentPhase} ${area}`}>
      <p class={styles.momentName}>{name}</p>
      <p class={styles.momentSentence}>{sentence}</p>
    </div>
  );
}

export default function ProcessMoments(
  { consultationName = "Consultation", goalsAlt, study }: {
    consultationName?: string;
    goalsAlt: string;
    study: string;
  },
) {
  const sketches = `/img/work/${study}/sketch`;
  const arrow = `${sketches}/moment-arrow.svg`;

  return (
    <figure class={styles.moments}>
      <figcaption class={styles.heading}>The process at a glance</figcaption>
      <div class={styles.momentRow}>
        <Phase
          area={styles.consultation}
          name={consultationName}
          sentence="Goals come first, then audience, content architecture, roles, workflow and assets."
        />
        <Moment
          alt={goalsAlt}
          area={styles.goals}
          src={`${sketches}/moment-goals.svg`}
        />
        <Arrow area={styles.first} src={arrow} />
        <Moment
          alt="Five people sit around a table with a site map on it."
          area={styles.team}
          src={`${sketches}/moment-team.svg`}
        />
        <Arrow area={styles.second} src={arrow} />
        <Phase
          area={styles.build}
          name="Build"
          sentence="Components come first, then editorial control."
        />
        <Moment
          alt="A person draws one of two web pages that are built from the same parts."
          area={styles.pages}
          src={`${sketches}/moment-pages.svg`}
        />
      </div>
    </figure>
  );
}
