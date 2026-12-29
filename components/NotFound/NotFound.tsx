import styles from "./NotFound.module.css";

const TILE = "M0 0h118v52H0z";
const ESSAY_DETAIL = "M13 12h47v6H13zM13 26h92v2H13zM13 34h71v2H13z";
const PROJECT_DETAIL =
  "M13 12h34v28H13zM60 12h45v2H60zM60 25h45v2H60zM60 38h29v2H60z";

const ESSAYS = [
  [0, 0],
  [0, 65],
  [0, 130],
  [262, 130],
  [262, 195],
  [262, 260],
  [441, 195],
  [441, 260],
  [441, 325],
  [572, 0],
  [572, 390],
  [703, 65],
  [703, 130],
  [703, 325],
  [882, 65],
  [882, 130],
  [882, 195],
  [1013, 260],
  [1144, 0],
  [1144, 195],
  [1144, 260],
  [1144, 325],
];
const PROJECTS = [
  [0, 195],
  [0, 260],
  [131, 260],
  [262, 0],
  [262, 65],
  [262, 325],
  [262, 390],
  [441, 65],
  [441, 130],
  [703, 195],
  [703, 260],
  [882, 0],
  [882, 260],
  [1144, 65],
  [1144, 130],
];

const TIES =
  "M59 52v13M59 117v13M59 182v13M59 247v13M118 286h13M249 286h13M321 52v13M321 117v13M321 182v13M321 247v13M321 312v13M321 377v13M500 117v13M500 182v13M500 247v13M500 312v13M762 117v13M762 182v13M762 247v13M762 312v13M941 52v13M941 117v13M941 182v13M941 247v13M1000 286h13M1131 286h13M1203 52v13M1203 117v13M1203 182v13M1203 247v13M1203 312v13M500 65V26H572M690 26H762V65M500 377V416H572M690 416H762V377";

function Tiles(
  { detail, positions }: { detail: string; positions: number[][] },
) {
  return (
    <>
      {positions.map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <path class={styles.tile} d={TILE} />
          <path class={styles.detail} d={detail} />
        </g>
      ))}
    </>
  );
}

export default function NotFound() {
  return (
    <div class={styles.layout}>
      <div class={styles.sign}>
        <span class="sr-only">404</span>
        <svg
          class={styles.glyph}
          viewBox="0 0 1262 442"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path class={styles.ties} d={TIES} />
          <Tiles detail={ESSAY_DETAIL} positions={ESSAYS} />
          <Tiles detail={PROJECT_DETAIL} positions={PROJECTS} />
        </svg>
        <span class={styles.missing}>Error</span>
      </div>
      <div class={styles.words}>
        <h1 class={styles.title}>Page not found.</h1>
        <p class={styles.lede}>
          The page you were after isn't here. The rest of the site is one link
          away.
        </p>
      </div>
      <a class={styles.home} href="/">Back to home</a>
    </div>
  );
}
