import { type ComponentChildren, createContext } from "preact";
import { useContext, useId } from "preact/hooks";
import type { Tone } from "@/src/types.ts";
import styles from "./diagram.module.css";

export type { Tone };

export const S1 = 8;
export const S2 = 13;
export const S3 = 21;
export const S4 = 34;
export const S5 = 55;
export const PANEL_W = 520;
export const NARROW_W = 342;

export type Anchor = "start" | "middle" | "end";
export type LabelKind =
  | "aside"
  | "caption"
  | "data"
  | "heading"
  | "label"
  | "micro"
  | "name"
  | "note";

interface Metrics {
  bare: number;
  boundaryGap: readonly [number, number];
  firstNote: number;
  head: number;
  leading: number;
  nameBaseline: number;
  pad: number;
  zonePad: number;
}

interface Scale extends Metrics {
  arrow: string;
  dot: string;
}

const PANEL: Metrics = {
  bare: S5,
  boundaryGap: [18, 9],
  firstNote: S5,
  head: 9,
  leading: S3,
  nameBaseline: S4,
  pad: S3,
  zonePad: S3,
};

const SHEET: Metrics = {
  bare: 78,
  boundaryGap: [22, 12],
  firstNote: 72,
  head: 12,
  leading: 24,
  nameBaseline: 46,
  pad: 22,
  zonePad: 24,
};

const ScaleContext = createContext<Scale>({ ...SHEET, arrow: "", dot: "" });

const TONES: Record<Tone, string> = {
  focal: styles.focal,
  ghost: styles.ghost,
  next: styles.next,
};

const KINDS: Record<LabelKind, string> = {
  aside: styles.aside,
  caption: styles.caption,
  data: styles.data,
  heading: styles.heading,
  label: styles.label,
  micro: styles.micro,
  name: styles.name,
  note: styles.note,
};

function frame(tone?: Tone): string {
  return tone ? `${styles.node} ${TONES[tone]}` : styles.node;
}

function numeral(step: number): string {
  return String(step).padStart(2, "0");
}

export function nodeHeight(lines: readonly string[]): number {
  return PANEL.bare + lines.length * PANEL.leading;
}

export function sheetNodeHeight(lines: readonly string[]): number {
  return SHEET.bare + lines.length * SHEET.leading;
}

function Figure(
  { children, description, metrics, svgClass, title, viewBox }: {
    children: ComponentChildren;
    description: string;
    metrics: Metrics;
    svgClass: string;
    title: string;
    viewBox: string;
  },
) {
  const id = useId();
  const arrow = `${id}-arrow`;
  const dot = `${id}-dot`;
  const { head } = metrics;

  return (
    <figure class={styles.figure}>
      <svg
        aria-labelledby={`${id}-title ${id}-desc`}
        class={svgClass}
        role="img"
        viewBox={viewBox}
      >
        <title id={`${id}-title`}>{title}</title>
        <desc id={`${id}-desc`}>{description}</desc>
        <defs>
          <marker
            id={arrow}
            markerHeight={head}
            markerUnits="userSpaceOnUse"
            markerWidth={head}
            orient="auto"
            refX={head - 2}
            refY={head / 2}
          >
            <path
              class={styles.head}
              d={`M0,0 L${head},${head / 2} L0,${head} z`}
            />
          </marker>
          <marker
            id={dot}
            markerHeight={head}
            markerUnits="userSpaceOnUse"
            markerWidth={head}
            refX={head / 2}
            refY={head / 2}
          >
            <circle
              class={styles.head}
              cx={head / 2}
              cy={head / 2}
              r={head / 3}
            />
          </marker>
        </defs>
        <ScaleContext.Provider value={{ ...metrics, arrow, dot }}>
          {children}
        </ScaleContext.Provider>
      </svg>
    </figure>
  );
}

const QUIET_SHEET: Metrics = { ...SHEET, head: 9 };

export function Canvas(
  { children, description, quiet, title, viewBox }: {
    children: ComponentChildren;
    description: string;
    quiet?: boolean;
    title: string;
    viewBox: string;
  },
) {
  return (
    <Figure
      description={description}
      metrics={quiet ? QUIET_SHEET : SHEET}
      svgClass={quiet ? `${styles.svg} ${styles.quiet}` : styles.svg}
      title={title}
      viewBox={viewBox}
    >
      {children}
    </Figure>
  );
}

export function Panel(
  { children, description, heading, height, narrow = false, step, title }: {
    children: ComponentChildren;
    description: string;
    heading?: string;
    height: number;
    narrow?: boolean;
    step?: number;
    title: string;
  },
) {
  const width = narrow ? NARROW_W : PANEL_W;
  const panelClass = `${styles.svg} ${styles.panel}`;

  return (
    <Figure
      description={description}
      metrics={PANEL}
      svgClass={narrow ? `${panelClass} ${styles.narrow}` : panelClass}
      title={title}
      viewBox={`0 0 ${width} ${height}`}
    >
      <g class={styles.edge}>
        <Zone
          h={height - 1}
          label={heading}
          step={step}
          w={width - 1}
          x={0.5}
          y={0.5}
        />
      </g>
      {children}
    </Figure>
  );
}

export function Pair(
  { abreast = false, children }: {
    abreast?: boolean;
    children: ComponentChildren;
  },
) {
  return (
    <div class={styles.pairFrame}>
      <div class={styles.pair} data-pair={abreast ? "abreast" : ""}>
        {children}
      </div>
    </div>
  );
}

export function Trio({ children }: { children: ComponentChildren }) {
  return (
    <div class={styles.pairFrame}>
      <div class={`${styles.pair} ${styles.trio}`}>{children}</div>
    </div>
  );
}

export function Zone(
  { h, label, step, w, x, y }: {
    h: number;
    label?: string;
    step?: number;
    w: number;
    x: number;
    y: number;
  },
) {
  const { zonePad } = useContext(ScaleContext);

  return (
    <g>
      <rect class={styles.zone} height={h} width={w} x={x} y={y} />
      {label && (
        <text class={styles.heading} x={x + zonePad} y={y + S4}>
          {step !== undefined && (
            <tspan class={styles.numeral}>{numeral(step)}</tspan>
          )}
          <tspan dx={step === undefined ? 0 : S1}>{label}</tspan>
        </text>
      )}
    </g>
  );
}

function ring(x: number, y: number, r: number): string {
  return `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${
    -r * 2
  } 0`;
}

const GLYPHS = {
  book:
    "M12 6.5c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2zM12 6.5v14",
  bolt: "M13.5 2.5 5 13.5h6l-1 8 8.5-11h-6z",
  bookmark: "M6.5 3.5h11v17L12 16l-5.5 4.5z",
  bubble: "M3.5 4.5h17v12H12L7.5 20.5v-4h-4zM7.5 8.5h9M7.5 12.5h6",
  checklist:
    "M3.5 6 5 7.5l3-3M3.5 12 5 13.5l3-3M3.5 18 5 19.5l3-3M12 6h8.5M12 12h8.5M12 18h8.5",
  code: "M7.5 7 2.5 12l5 5M16.5 7l5 5-5 5M13.5 4.5l-3 15",
  database:
    "M4 5.5c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3",
  exchange: "M4 8h16M16.5 4.5 20 8l-3.5 3.5M20 16H4M7.5 12.5 4 16l3.5 3.5",
  exit: "M10 4H4.5v16H10M10 12h11M17 8l4 4-4 4",
  magnifier: `${ring(10.6, 10.6, 7.1)}M15.8 15.8l5 5`,
  page: "M5.5 2.5h9l4 4v15h-13zM14.5 2.5v4h4M9 11h6M9 14.5h6M9 18h3.5",
  person: `${ring(12, 7.5, 4)}M4.5 20.5a7.5 7.5 0 0 1 15 0`,
  points: `M4 3.5V20h16.5${ring(9, 14.5, 1.5)}${ring(12.5, 7.5, 1.5)}${
    ring(17.5, 11.5, 1.5)
  }`,
  processor:
    "M6 6h12v12H6zM10 10h4v4h-4zM9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5",
  quotes: "M10 6.5c-3.7.8-6 3-6 7v4h6v-6H7M20 6.5c-3.7.8-6 3-6 7v4h6v-6h-3",
  returned: "M4 9h11a5 5 0 0 1 0 10H9M8 5 4 9l4 4",
  sequence: "M5 4v15.5M2 16.5l3 3 3-3M12 6h8.5M12 12h8.5M12 18h8.5",
  spanner:
    "M20.2 7.2a5.2 5.2 0 0 1-7 6.2L7 19.6A1.84 1.84 0 0 1 4.4 17l6.2-6.2a5.2 5.2 0 0 1 6.2-7l-2.9 3.1v3.2h3.2z",
} as const;

export type Glyph = keyof typeof GLYPHS;

const GLYPH_GRID = 24;
const ICON = S3;
const ICON_RISE = 17.5;

export function Icon(
  { glyph, x, y }: { glyph: Glyph; x: number; y: number },
) {
  return (
    <path
      aria-hidden="true"
      class={styles.icon}
      d={GLYPHS[glyph]}
      transform={`translate(${x} ${y}) scale(${ICON / GLYPH_GRID})`}
    />
  );
}

export function IconName(
  { glyph, text, x, y }: { glyph: Glyph; text: string; x: number; y: number },
) {
  return (
    <g>
      <Icon glyph={glyph} x={x} y={y - ICON_RISE} />
      <Label kind="name" text={text} x={x + ICON + S1} y={y} />
    </g>
  );
}

export function Node(
  { glyph, h, lines, title, tone, w, x, y }: {
    glyph?: Glyph;
    h?: number;
    lines: readonly string[];
    title: string;
    tone?: Tone;
    w: number;
    x: number;
    y: number;
  },
) {
  const scale = useContext(ScaleContext);
  const height = h ?? scale.bare + lines.length * scale.leading;
  const left = x + scale.pad;

  return (
    <g>
      <rect class={frame(tone)} height={height} width={w} x={x} y={y} />
      {glyph
        ? (
          <IconName
            glyph={glyph}
            text={title}
            x={left}
            y={y + scale.nameBaseline}
          />
        )
        : (
          <Label
            kind="name"
            text={title}
            x={left}
            y={y + scale.nameBaseline}
          />
        )}
      {lines.map((line, index) => (
        <text
          class={styles.note}
          key={line}
          x={left}
          y={y + scale.firstNote + index * scale.leading}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function chipVoice(strong?: boolean, plain?: boolean): string {
  if (strong) return styles.name;
  if (plain) return styles.label;

  return styles.data;
}

export function Chip(
  { h = S4, plain, strong, text, tone, w, x, y }: {
    h?: number;
    plain?: boolean;
    strong?: boolean;
    text?: string;
    tone?: Tone;
    w: number;
    x: number;
    y: number;
  },
) {
  const voice = chipVoice(strong, plain);

  return (
    <g>
      <rect class={frame(tone)} height={h} width={w} x={x} y={y} />
      {text && (
        <text
          class={`${voice} ${styles.centred}`}
          x={x + w / 2}
          y={y + h / 2}
        >
          {text}
        </text>
      )}
    </g>
  );
}

export function Label(
  { anchor = "start", faint, kind = "label", text, x, y }: {
    anchor?: Anchor;
    faint?: boolean;
    kind?: LabelKind;
    text: string;
    x: number;
    y: number;
  },
) {
  const className = faint ? `${KINDS[kind]} ${styles.faint}` : KINDS[kind];

  return <text class={className} text-anchor={anchor} x={x} y={y}>{text}</text>;
}

export function Wire({ d, from }: { d: string; from?: "dot" }) {
  const { arrow, dot } = useContext(ScaleContext);

  return (
    <path
      class={styles.wire}
      d={d}
      marker-end={`url(#${arrow})`}
      marker-start={from && `url(#${dot})`}
    />
  );
}

export function Slab(
  { h, radius = S3, round, tone, w, x, y }: {
    h: number;
    radius?: number;
    round: "all" | "bottom" | "top";
    tone?: Tone;
    w: number;
    x: number;
    y: number;
  },
) {
  const top = round === "bottom" ? 0 : radius;
  const bottom = round === "top" ? 0 : radius;
  const d = [
    `M${x} ${y + top}`,
    `A${top} ${top} 0 0 1 ${x + top} ${y}`,
    `L${x + w - top} ${y}`,
    `A${top} ${top} 0 0 1 ${x + w} ${y + top}`,
    `L${x + w} ${y + h - bottom}`,
    `A${bottom} ${bottom} 0 0 1 ${x + w - bottom} ${y + h}`,
    `L${x + bottom} ${y + h}`,
    `A${bottom} ${bottom} 0 0 1 ${x} ${y + h - bottom}`,
    "Z",
  ].join(" ");

  return <path class={frame(tone)} d={d} />;
}

export function Line({ d, from }: { d: string; from?: "dot" }) {
  const { dot } = useContext(ScaleContext);

  return (
    <path class={styles.wire} d={d} marker-start={from && `url(#${dot})`} />
  );
}

export function Sketch(
  { h, w, x, y }: { h: number; w: number; x: number; y: number },
) {
  return <rect class={styles.sketch} height={h} width={w} x={x} y={y} />;
}

export function Cell({ size, x, y }: { size: number; x: number; y: number }) {
  return <rect class={styles.cell} height={size} width={size} x={x} y={y} />;
}

export function Measure({ d }: { d: string }) {
  return <path class={styles.measure} d={d} />;
}

export function Guide({ d }: { d: string }) {
  return <path class={styles.guide} d={d} />;
}

export function Rule({ d }: { d: string }) {
  return <path class={styles.rule} d={d} />;
}

export function Band(
  { h, w, x, y }: { h: number; w: number; x: number; y: number },
) {
  return <rect class={styles.band} height={h} width={w} x={x} y={y} />;
}

export function Dot(
  { r = 5, tone, x, y }: {
    r?: number;
    tone?: "focal";
    x: number;
    y: number;
  },
) {
  return (
    <circle
      class={tone ? styles.cell : styles.head}
      cx={x}
      cy={y}
      r={r}
    />
  );
}

export function Boundary(
  { bottom, label, labelY, top, x }: {
    bottom: number;
    label: string;
    labelY: number;
    top: number;
    x: number;
  },
) {
  const { boundaryGap } = useContext(ScaleContext);
  const [above, below] = boundaryGap;
  const upperEnd = Math.min(bottom, labelY - above);
  const lowerStart = labelY + below;

  return (
    <g>
      <line class={styles.boundary} x1={x} x2={x} y1={top} y2={upperEnd} />
      {bottom > lowerStart && (
        <line
          class={styles.boundary}
          x1={x}
          x2={x}
          y1={lowerStart}
          y2={bottom}
        />
      )}
      <Label anchor="middle" text={label} x={x} y={labelY} />
    </g>
  );
}

export function Sticker(
  { lines, r = S4 + S2, x, y }: {
    lines: readonly string[];
    r?: number;
    x: number;
    y: number;
  },
) {
  const { leading } = useContext(ScaleContext);
  const firstLine = y - ((lines.length - 1) * leading) / 2;

  return (
    <g transform={`rotate(-12 ${x} ${y})`}>
      <circle class={styles.sticker} cx={x} cy={y} r={r} />
      {lines.map((line, index) => (
        <text
          class={`${styles.stickerText} ${styles.centred}`}
          key={line}
          x={x}
          y={firstLine + index * leading}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export function Spotlight(
  { h, w, x, y }: { h: number; w: number; x: number; y: number },
) {
  return <rect class={styles.spotlight} height={h} width={w} x={x} y={y} />;
}

const BUBBLE_RADIUS = S2;
const BUBBLE_TAIL = S2;
const BUBBLE_LINE = S3;

const BUBBLE_CHAR = 7.2;

export function bubbleWidth(lines: readonly string[]): number {
  const longest = Math.max(...lines.map((line) => line.length));

  return Math.ceil(longest * BUBBLE_CHAR) + S2 * 2;
}

export function bubbleHeight(lines: readonly string[]): number {
  return S2 * 2 + lines.length * BUBBLE_LINE - S1;
}

function bubblePath(
  x: number,
  y: number,
  w: number,
  h: number,
  tailX: number,
): string {
  const r = BUBBLE_RADIUS;
  const bottom = y + h;

  return [
    `M${x + r} ${y}`,
    `H${x + w - r}`,
    `A${r} ${r} 0 0 1 ${x + w} ${y + r}`,
    `V${bottom - r}`,
    `A${r} ${r} 0 0 1 ${x + w - r} ${bottom}`,
    `H${tailX + S1}`,
    `L${tailX} ${bottom + BUBBLE_TAIL}`,
    `V${bottom}`,
    `H${x + r}`,
    `A${r} ${r} 0 0 1 ${x} ${bottom - r}`,
    `V${y + r}`,
    `A${r} ${r} 0 0 1 ${x + r} ${y}`,
    "Z",
  ].join(" ");
}

export function Bubble(
  { lines, tailX, tone, x, y }: {
    lines: readonly string[];
    tailX: number;
    tone?: Tone;
    x: number;
    y: number;
  },
) {
  const w = bubbleWidth(lines);
  const h = bubbleHeight(lines);
  const voice = tone === "ghost" ? styles.note : styles.aside;
  const firstBaseline = y + S2 + 15;

  return (
    <g>
      <path class={frame(tone)} d={bubblePath(x, y, w, h, tailX)} />
      {lines.map((line, index) => (
        <text
          class={voice}
          key={line}
          x={x + S2}
          y={firstBaseline + index * BUBBLE_LINE}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

const HEAD_R = S3 - 4;
const SHOULDER_W = S5 + S3;

export function Person(
  { tone, x, y }: { tone?: "ghost"; x: number; y: number },
) {
  const neck = y + HEAD_R;
  const shoulder = neck + S1;
  const half = SHOULDER_W / 2;
  const body = [
    `M${x - half} ${shoulder + S4 + S2}`,
    `V${shoulder + S3}`,
    `Q${x - half} ${shoulder} ${x - S3} ${shoulder}`,
    `H${x + S3}`,
    `Q${x + half} ${shoulder} ${x + half} ${shoulder + S3}`,
    `V${shoulder + S4 + S2}`,
  ].join(" ");

  return (
    <g class={tone ? `${styles.person} ${styles.personGhost}` : styles.person}>
      <path d={body} />
      <circle cx={x} cy={y} r={HEAD_R} />
    </g>
  );
}

export function personHeight(): number {
  return HEAD_R * 2 + S1 + S4 + S2;
}

type Ground = "far" | "near" | "sky" | "sun";
type Layer = Ground | "person";

const DOT_STEP = S1 / 2;
const PERSON_AT = 0.4;
const PERSON_GAP = 0.05;

const DOTS: Record<Layer, string> = {
  far: styles.farDots,
  near: styles.nearDots,
  person: styles.personDots,
  sky: styles.skyDots,
  sun: styles.sunDots,
};

function farRidge(across: number): number {
  return 0.62 - 0.2 * Math.sin(Math.PI * across * 1.25);
}

function nearRidge(across: number): number {
  return 0.86 - 0.24 * Math.cos(Math.PI * across * 1.1);
}

function groundAt(across: number, down: number, aspect: number): Ground {
  if (down > nearRidge(across)) return "near";
  if (down > farRidge(across)) return "far";

  const fromSun = Math.hypot((across - 0.72) * aspect, down - 0.24);

  return fromSun < 0.15 ? "sun" : "sky";
}

function isPerson(offset: number, down: number, reach: number): boolean {
  const halfWidth = 0.24 + reach;
  const inHead = Math.hypot(offset, down - 0.36) < 0.125 + reach;
  const inShoulders =
    Math.hypot(offset / halfWidth, (down - 0.74) / (0.2 + reach)) < 1;
  const inBody = down > 0.74 && Math.abs(offset) < halfWidth;

  return inHead || inShoulders || inBody;
}

function dotCount(length: number): number {
  return Math.floor((length - S1) / DOT_STEP) + 1;
}

function firstDot(start: number, length: number): number {
  return Math.round(start + (length - (dotCount(length) - 1) * DOT_STEP) / 2);
}

function pictureLayers(
  { h, person, span, w, x, y }: {
    h: number;
    person: boolean;
    span: number;
    w: number;
    x: number;
    y: number;
  },
): Map<Layer, string> {
  const columns = dotCount(w);
  const rows = dotCount(h);
  const left = firstDot(x, w);
  const top = firstDot(y, h);
  const personColumn = Math.round((PERSON_AT * span) / DOT_STEP);
  const aspect = span / h;
  const paths = new Map<Layer, string>();

  const layerAt = (column: number, row: number): Layer | null => {
    const down = (row + 0.5) / rows;
    const offset = ((column - personColumn) * DOT_STEP) / h;

    if (person && isPerson(offset, down, 0)) return "person";
    if (person && isPerson(offset, down, PERSON_GAP)) return null;

    return groundAt((column * DOT_STEP) / span, down, aspect);
  };

  const addRun = (layer: Layer, from: number, to: number, row: number) => {
    const start = left + from * DOT_STEP;
    const end = left + to * DOT_STEP + 0.1;
    const run = `M${start} ${top + row * DOT_STEP}H${end}`;

    paths.set(layer, (paths.get(layer) ?? "") + run);
  };

  for (let row = 0; row < rows; row++) {
    let from = 0;
    let layer = layerAt(0, row);

    for (let column = 1; column <= columns; column++) {
      const next = column < columns ? layerAt(column, row) : null;
      if (column < columns && next === layer) continue;
      if (layer) addRun(layer, from, column - 1, row);

      from = column;
      layer = next;
    }
  }

  return paths;
}

export function Picture(
  { h, person = false, span, tone, w, x, y }: {
    h: number;
    person?: boolean;
    span?: number;
    tone?: "ghost";
    w: number;
    x: number;
    y: number;
  },
) {
  const layers = pictureLayers({ h, person, span: span ?? w, w, x, y });

  return (
    <g class={styles.picture}>
      <rect class={frame(tone)} height={h} width={w} x={x} y={y} />
      {[...layers].map(([layer, d]) => (
        <path
          class={`${styles.dots} ${DOTS[layer]}`}
          d={d}
          key={layer}
          stroke-dasharray={`0 ${DOT_STEP}`}
        />
      ))}
    </g>
  );
}
