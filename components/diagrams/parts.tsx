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
  { children, description, heading, height, step, title }: {
    children: ComponentChildren;
    description: string;
    heading?: string;
    height: number;
    step?: number;
    title: string;
  },
) {
  return (
    <Figure
      description={description}
      metrics={PANEL}
      svgClass={`${styles.svg} ${styles.panel}`}
      title={title}
      viewBox={`0 0 ${PANEL_W} ${height}`}
    >
      <Zone
        h={height - 1}
        label={heading}
        step={step}
        w={PANEL_W - 1}
        x={0.5}
        y={0.5}
      />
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

export function Node(
  { h, lines, title, tone, w, x, y }: {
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
      <text class={styles.name} x={left} y={y + scale.nameBaseline}>
        {title}
      </text>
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

export function Dot({ r = 5, x, y }: { r?: number; x: number; y: number }) {
  return <circle class={styles.head} cx={x} cy={y} r={r} />;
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
