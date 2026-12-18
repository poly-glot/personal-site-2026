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
const NAV_CLEARANCE = 72;
const VIEW_MARGIN = 16;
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

interface Link {
  trace: string;
  head: string;
}

interface Edge extends Link {
  id: string;
  line: string;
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

function headPath(x: number, top: number) {
  return `M${x} ${top}L${x - 5} ${top - HEAD}L${x + 5} ${top - HEAD}Z`;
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
      head: headPath(x2, top),
    });
  }

  return edges;
}

function measureZoomLink(canvas: HTMLElement, pageNo: number): Link | null {
  const leaf = canvas.querySelector(`[data-page="${pageNo}"]`);
  const panel = canvas.querySelector("[data-zoom]");
  if (!leaf || !panel) return null;

  const origin = canvas.getBoundingClientRect();
  const leafBox = leaf.getBoundingClientRect();
  const panelBox = panel.getBoundingClientRect();
  const x1 = leafBox.left + leafBox.width / 2 - origin.left;
  const x2 = panelBox.left + panelBox.width / 2 - origin.left;
  const bottom = leafBox.bottom - origin.top;
  const top = panelBox.top - origin.top;
  const mid = (bottom + top) / 2;

  return {
    trace: route(x1, bottom, x2, mid, top - HEAD + 1),
    head: headPath(x2, top),
  };
}

function pillSpot(canvas: HTMLElement, step: Step, pill: HTMLElement) {
  const leaf = TREE[step.page].kind === "leaf";
  const host = canvas.querySelector(
    leaf ? "[data-zoom]" : `[data-page="${step.page}"]`,
  );
  const slot = host?.querySelector(
    leaf ? `[data-zslot="${step.slot}"]` : `[data-slot="${step.slot}"]`,
  );
  if (!host || !slot) return null;

  const origin = canvas.getBoundingClientRect();
  const bounds = host.getBoundingClientRect();
  const box = slot.getBoundingClientRect();
  const half = pill.offsetWidth / 2;
  const centre = box.left + box.width / 2;
  const left = bounds.left + half;
  const right = bounds.right - half;

  return {
    x: Math.min(Math.max(centre, left), right) - origin.left,
    y: box.top - origin.top,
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

function Zoom({ view }: { view: View }) {
  const step = view.steps[view.index];
  const page = TREE[step.page];

  if (page.kind !== "leaf") {
    return (
      <div class={styles.zoom} data-zoom>
        <span class={styles.zoomLabel}>Leaf page</span>
      </div>
    );
  }

  const count = page.slots.length;
  const missing = step.outcome === "missing";
  const gapAt = typeof step.slot === "number" ? step.slot : count;
  const cells = page.slots.map((slot, index) => {
    const mark = markFor(view.steps, view.index, step.page, index, count);
    const classes = cx(
      styles.zoomSlot,
      mark.passed && styles.passed,
      mark.focal && styles.focal,
      mark.focal && step.outcome === "found" && styles.found,
    );

    return (
      <div key={slot.key} class={classes} data-zslot={index}>
        <span class={`${styles.key} mono`}>{slot.key}</span>
        <span class={styles.zoomTitle} title={slot.title}>{slot.title}</span>
      </div>
    );
  });
  const marker = (
    <div key="missing" class={styles.zoomMissing}>
      <span>
        <span class="mono">{view.target}</span> isn't in the tree
      </span>
    </div>
  );
  const row = missing
    ? [...cells.slice(0, gapAt), marker, ...cells.slice(gapAt)]
    : cells;

  return (
    <div class={cx(styles.zoom, styles.zoomOn)} data-zoom>
      <div class={styles.zoomBody} key={step.page}>
        <span class={`${styles.zoomHeading} mono`}>page {step.page}</span>
        <div class={styles.zoomRow}>{row}</div>
      </div>
    </div>
  );
}

function PageBox({ pageNo, view }: { pageNo: number; view: View }) {
  const step = view.steps[view.index];
  const page = TREE[pageNo];
  const visited = step.visited.includes(pageNo);
  const level = LEVEL_OF.get(pageNo);
  const passed = step.visited.some((visit) => LEVEL_OF.get(visit) === level);
  const classes = cx(
    styles.page,
    page.kind === "leaf" && styles.leaf,
    visited && styles.visited,
    pageNo === step.page && styles.current,
    passed && !visited && styles.faded,
  );

  return (
    <div class={classes} data-page={pageNo}>
      <span class={`${styles.tag} mono`}>page {pageNo}</span>

      {page.kind === "internal" && (
        <InternalCells
          pageNo={pageNo}
          view={view}
        />
      )}

      {page.kind === "leaf" && <LeafCells pageNo={pageNo} view={view} />}
    </div>
  );
}

export default function FindKey() {
  const [target, setTarget] = useState(DEFAULT_TARGET);
  const [draft, setDraft] = useState(String(DEFAULT_TARGET));
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [zoomLink, setZoomLink] = useState<Link | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const lastComparison = useRef<Comparison | null>(null);
  const arrived = useRef(false);

  const steps = useMemo(() => buildSteps(target), [target]);
  const last = steps.length - 1;
  const step = steps[index];
  const view = { steps, index, target };
  const reached = useMemo(
    () => new Set(descents(steps, index).map(edgeId)),
    [steps, index],
  );

  const comparison = comparisonFor(step, target);
  const pillVisible = comparison !== null;
  const atLeaf = TREE[step.page].kind === "leaf";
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
    if (!node || !atLeaf) return setZoomLink(null);

    const measure = () => setZoomLink(measureZoomLink(node, step.page));
    const observer = new ResizeObserver(measure);

    measure();
    observer.observe(node);

    return () => observer.disconnect();
  }, [atLeaf, step.page]);

  useLayoutEffect(() => {
    const node = canvas.current;
    const pill = anchor.current;
    const body = pill?.firstElementChild as HTMLElement | null;
    if (!node || !pill || !body || !pillVisible) return;

    const place = () => {
      const spot = pillSpot(node, step, body);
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
    const behavior = reduce.matches ? "auto" : "smooth";
    const box = page.getBoundingClientRect();
    const view = node.getBoundingClientRect();
    const centre = box.left - view.left + node.scrollLeft + box.width / 2;

    node.scrollTo({ left: centre - node.clientWidth / 2, behavior });

    if (!arrived.current) {
      arrived.current = true;
      return;
    }

    const focus = atLeaf ? node.querySelector("[data-zoom]") : page;
    const bounds = focus?.getBoundingClientRect();
    if (!focus || !bounds) return;

    const overTop = bounds.top - NAV_CLEARANCE;
    const overBottom = bounds.bottom - (globalThis.innerHeight - VIEW_MARGIN);
    const delta = overTop < 0 ? overTop : Math.max(overBottom, 0);
    if (delta !== 0) globalThis.scrollBy({ top: delta, behavior });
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

            {zoomLink && (
              <g key={step.page}>
                <path
                  class={styles.trace}
                  d={zoomLink.trace}
                  pathLength="1"
                />
                <path class={styles.head} d={zoomLink.head} />
              </g>
            )}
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

          <Zoom view={view} />

          <div class={styles.anchor} ref={anchor} aria-hidden="true">
            <span class={cx(styles.pill, pillVisible && styles.shown)}>
              <span class="mono">{shown?.expression}</span>
              {shown?.verdict && <span>{shown.verdict}</span>}
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}
