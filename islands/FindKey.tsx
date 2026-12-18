import type { ComponentChildren } from "preact";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "preact/hooks";
import {
  buildSteps,
  type Comparison,
  comparisonFor,
  type Descent,
  descents,
  type InternalPage,
  type LeafPage,
  LEVELS,
  lineLabel,
  markFor,
  PRESETS,
  ROW_LABELS,
  type SlotMark,
  type Step,
  TREE,
} from "@/components/FindKey/findKeySteps.ts";
import styles from "../components/FindKey/FindKey.module.css";

const PLAY_MS = 1100;
const DEFAULT_TARGET = 359776;
const CORNER = 6;
const HEAD = 8;
const LEAVES = LEVELS[LEVELS.length - 1];

const LEVEL_OF = new Map(
  LEVELS.flatMap((pages, level) => pages.map((page) => [page, level] as const)),
);

const EDGES: Descent[] = LEVELS.flat().flatMap((pageNo) => {
  const page = TREE[pageNo];
  if (page.kind === "leaf") return [];

  const slots = page.slots.map((slot, index) => ({
    page: pageNo,
    slot: index,
    child: slot.child,
  }));
  const right = {
    page: pageNo,
    slot: "right" as const,
    child: page.rightSibling,
  };

  return [...slots, right];
});

interface View {
  steps: Step[];
  index: number;
  target: number;
}

interface Edge {
  id: string;
  line: string;
  trace: string;
  head: string;
}

interface CellProps {
  slot: number | "right";
  mark: SlotMark;
  ghost?: boolean;
  children: ComponentChildren;
}

function cx(...names: (string | false | undefined)[]) {
  return names.filter(Boolean).join(" ");
}

function edgeId({ page, slot }: Descent) {
  return `${page}-${slot}`;
}

function isFinal(step: Step) {
  return step.outcome === "found" || step.outcome === "missing";
}

function route(x1: number, y1: number, x2: number, mid: number, end: number) {
  if (x1 === x2) return `M${x1} ${y1}V${end}`;

  const dir = Math.sign(x2 - x1);
  const radius = Math.min(CORNER, Math.abs(x2 - x1) / 2);

  return [
    `M${x1} ${y1}`,
    `V${mid - radius}`,
    `Q${x1} ${mid} ${x1 + dir * radius} ${mid}`,
    `H${x2 - dir * radius}`,
    `Q${x2} ${mid} ${x2} ${mid + radius}`,
    `V${end}`,
  ].join("");
}

function measureEdges(canvas: HTMLElement) {
  const origin = canvas.getBoundingClientRect();
  const edges: Edge[] = [];

  for (const edge of EDGES) {
    const parent = canvas.querySelector(`[data-page="${edge.page}"]`);
    const cell = parent?.querySelector(`[data-slot="${edge.slot}"]`);
    const target = canvas.querySelector(`[data-page="${edge.child}"]`);
    if (!parent || !cell || !target) continue;

    const cellBox = cell.getBoundingClientRect();
    const targetBox = target.getBoundingClientRect();
    const x1 = cellBox.left + cellBox.width / 2 - origin.left;
    const x2 = targetBox.left + targetBox.width / 2 - origin.left;
    const bottom = parent.getBoundingClientRect().bottom - origin.top;
    const top = targetBox.top - origin.top;
    const mid = (bottom + top) / 2;

    edges.push({
      id: edgeId(edge),
      line: route(x1, bottom, x2, mid, top),
      trace: route(x1, bottom, x2, mid, top - HEAD + 1),
      head: `M${x2} ${top}L${x2 - 5} ${top - HEAD}L${x2 + 5} ${top - HEAD}Z`,
    });
  }

  return edges;
}

function pillSpot(canvas: HTMLElement, step: Step) {
  const page = canvas.querySelector(`[data-page="${step.page}"]`);
  const leaf = TREE[step.page].kind === "leaf";
  const target = leaf
    ? page
    : page?.querySelector(`[data-slot="${step.slot}"]`);
  if (!target) return null;

  const origin = canvas.getBoundingClientRect();
  const box = target.getBoundingClientRect();

  return {
    x: box.left + box.width / 2 - origin.left,
    y: (leaf ? box.bottom : box.top) - origin.top,
  };
}

function Cell({ slot, mark, ghost, children }: CellProps) {
  const classes = cx(
    styles.cell,
    ghost && styles.ghost,
    mark.passed && styles.passed,
    mark.focal && styles.focal,
  );

  return <div class={classes} data-slot={slot}>{children}</div>;
}

function InternalCells({ pageNo, view }: { pageNo: number; view: View }) {
  const page = TREE[pageNo] as InternalPage;
  const count = page.slots.length;
  const markOf = (slot: number | "right") =>
    markFor(view.steps, view.index, pageNo, slot, count);

  return (
    <div class={cx(styles.cells, styles.internalCells)}>
      {page.slots.map((slot, index) => (
        <Cell key={slot.key} slot={index} mark={markOf(index)}>
          <span class={`${styles.key} mono`}>{slot.key}</span>
          <span class={styles.sub}>→ page {slot.child}</span>
        </Cell>
      ))}

      <Cell slot="right" mark={markOf("right")} ghost>
        <span class={`${styles.sibling} mono`}>right_sibling</span>
        <span class={styles.sub}>→ page {page.rightSibling}</span>
      </Cell>
    </div>
  );
}

function LeafCells({ pageNo, view }: { pageNo: number; view: View }) {
  const page = TREE[pageNo] as LeafPage;
  const count = page.slots.length;

  return (
    <div class={cx(styles.cells, styles.leafCells)}>
      {page.slots.map((slot, index) => (
        <Cell
          key={slot.key}
          slot={index}
          mark={markFor(view.steps, view.index, pageNo, index, count)}
        >
          <span class={`${styles.key} mono`}>{slot.key}</span>
        </Cell>
      ))}
    </div>
  );
}

function Result({ pageNo, view }: { pageNo: number; view: View }) {
  const step = view.steps[view.index];
  const page = TREE[pageNo] as LeafPage;
  const found = step.outcome === "found" && step.slot !== null &&
    step.slot !== "right";

  if (!found) {
    return (
      <>
        <span class={cx(styles.drop, styles.dropGhost)} />
        <div class={cx(styles.result, styles.missing)}>
          <span>
            <span class="mono">{view.target}</span> isn't in the tree
          </span>
        </div>
      </>
    );
  }

  const hit = page.slots[step.slot as number];

  return (
    <>
      <span class={styles.drop} />
      <div class={cx(styles.result, styles.hit)}>
        <span class={`${styles.key} mono`}>{hit.key}</span>
        <span class={styles.resultTitle}>{hit.title}</span>
      </div>
    </>
  );
}

function resultAlign(pageNo: number) {
  if (pageNo === LEAVES[0]) return "start";
  if (pageNo === LEAVES[LEAVES.length - 1]) return "end";

  return "centre";
}

function PageBox({ pageNo, view }: { pageNo: number; view: View }) {
  const step = view.steps[view.index];
  const page = TREE[pageNo];
  const visited = step.visited.includes(pageNo);
  const level = LEVEL_OF.get(pageNo);
  const passed = step.visited.some((visit) => LEVEL_OF.get(visit) === level);
  const showResult = page.kind === "leaf" && pageNo === step.page &&
    isFinal(step);
  const classes = cx(
    styles.page,
    page.kind === "leaf" && styles.leaf,
    visited && styles.visited,
    pageNo === step.page && styles.current,
    passed && !visited && styles.faded,
  );

  return (
    <div class={classes} data-page={pageNo} data-align={resultAlign(pageNo)}>
      <span class={`${styles.header} mono`}>page {pageNo}</span>

      {page.kind === "internal" && (
        <InternalCells
          pageNo={pageNo}
          view={view}
        />
      )}

      {page.kind === "leaf" && <LeafCells pageNo={pageNo} view={view} />}

      {showResult && <Result pageNo={pageNo} view={view} />}
    </div>
  );
}

export default function FindKey() {
  const [target, setTarget] = useState(DEFAULT_TARGET);
  const [draft, setDraft] = useState(String(DEFAULT_TARGET));
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [edges, setEdges] = useState<Edge[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const lastComparison = useRef<Comparison | null>(null);

  const steps = useMemo(() => buildSteps(target), [target]);
  const last = steps.length - 1;
  const step = steps[index];
  const view = { steps, index, target };
  const reached = useMemo(
    () => new Set(descents(steps, index).map(edgeId)),
    [steps, index],
  );

  const comparison = comparisonFor(step, target);
  const pillVisible = comparison !== null && !isFinal(step);
  const pillSide = TREE[step.page].kind === "leaf" ? "below" : "above";
  if (comparison) lastComparison.current = comparison;
  const shown = lastComparison.current;

  const choose = (id: number) => {
    setTarget(id);
    setDraft(String(id));
    setIndex(0);
    setPlaying(false);
  };

  const commit = (value: string) => {
    const id = Number(value);
    if (!Number.isInteger(id) || id < 0) return setDraft(String(target));

    choose(id);
  };

  const togglePlay = () => {
    if (playing) return setPlaying(false);
    if (index >= last) setIndex(0);

    setPlaying(true);
  };

  useEffect(() => {
    if (!playing) return;
    if (index >= last) return setPlaying(false);

    const timer = setTimeout(() => setIndex(index + 1), PLAY_MS);

    return () => clearTimeout(timer);
  }, [playing, index, last]);

  useLayoutEffect(() => {
    const node = canvas.current;
    if (!node) return;

    let live = true;
    const measure = () => {
      if (live) setEdges(measureEdges(node));
    };
    const observer = new ResizeObserver(measure);

    measure();
    observer.observe(node);
    document.fonts.ready.then(measure);

    return () => {
      live = false;
      observer.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    const node = canvas.current;
    const pill = anchor.current;
    if (!node || !pill || !pillVisible) return;

    const place = () => {
      const spot = pillSpot(node, step);
      if (!spot) return;

      pill.style.setProperty("--pill-x", `${spot.x}px`);
      pill.style.setProperty("--pill-y", `${spot.y}px`);
    };
    const observer = new ResizeObserver(place);

    place();
    observer.observe(node);
    const frame = requestAnimationFrame(() => pill.dataset.placed = "true");

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [step, pillVisible]);

  useEffect(() => {
    const node = stage.current;
    const page = node?.querySelector(`[data-page="${step.page}"]`);
    if (!node || !page) return;

    const reduce = globalThis.matchMedia("(prefers-reduced-motion: reduce)");
    const box = page.getBoundingClientRect();
    const view = node.getBoundingClientRect();
    const centre = box.left - view.left + node.scrollLeft + box.width / 2;

    node.scrollTo({
      left: centre - node.clientWidth / 2,
      behavior: reduce.matches ? "auto" : "smooth",
    });
  }, [step.page]);

  return (
    <figure class={styles.figure} aria-labelledby="findkey-caption">
      <figcaption id="findkey-caption" class={`${styles.caption} mono`}>
        findLeaf on real DMOZSTYLE links, three keys to a page
      </figcaption>

      <div class={styles.controls}>
        <div class={styles.look}>
          <span id="findkey-look" class={styles.label}>Look for</span>

          <div
            class={styles.presets}
            role="group"
            aria-labelledby="findkey-look"
          >
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                class={styles.preset}
                aria-pressed={preset.id === target}
                onClick={() => choose(preset.id)}
              >
                <span>{preset.title}</span>
                <span class="mono">{preset.id}</span>
              </button>
            ))}
          </div>

          <label class={styles.custom}>
            <span class={styles.label}>or a link id</span>
            <input
              class={`${styles.input} mono`}
              type="number"
              min="0"
              value={draft}
              onInput={(event) => setDraft(event.currentTarget.value)}
              onChange={(event) => commit(event.currentTarget.value)}
            />
          </label>
        </div>

        <div class={styles.transport}>
          <button
            type="button"
            class={styles.button}
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            Back
          </button>
          <button
            type="button"
            class={styles.button}
            disabled={index === last}
            onClick={() => setIndex(index + 1)}
          >
            Next
          </button>
          <button type="button" class={styles.button} onClick={togglePlay}>
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            class={styles.button}
            onClick={() => {
              setIndex(0);
              setPlaying(false);
            }}
          >
            Start again
          </button>
        </div>
      </div>

      <div class={styles.status}>
        <p class={styles.text} aria-live="polite">{step.text}</p>
        <p class={`${styles.meta} mono`}>
          {lineLabel(step.lines)} · Step {index + 1} of {steps.length}
        </p>
      </div>

      <div class={styles.stage} ref={stage}>
        <div class={styles.canvas} ref={canvas}>
          <svg class={styles.edges} aria-hidden="true">
            {edges.map((edge) => (
              <path key={edge.id} class={styles.line} d={edge.line} />
            ))}

            {edges.filter((edge) => reached.has(edge.id)).map((edge) => (
              <g key={edge.id}>
                <path
                  class={styles.trace}
                  d={edge.trace}
                  pathLength="1"
                />
                <path class={styles.head} d={edge.head} />
              </g>
            ))}
          </svg>

          {LEVELS.map((pages, level) => (
            <div
              key={ROW_LABELS[level]}
              class={cx(styles.level, pages === LEAVES && styles.leafRow)}
            >
              <span class={styles.rowLabel}>{ROW_LABELS[level]}</span>
              {pages.map((pageNo) => (
                <PageBox key={pageNo} pageNo={pageNo} view={view} />
              ))}
            </div>
          ))}

          <div class={styles.anchor} ref={anchor} aria-hidden="true">
            <span
              class={cx(styles.pill, pillVisible && styles.shown)}
              data-side={pillSide}
            >
              <span class="mono">{shown?.expression}</span>
              {shown?.verdict && <span>{shown.verdict}</span>}
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}
