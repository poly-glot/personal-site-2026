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
  comparisonFor,
  descents,
  type InternalPage,
  keyRange,
  type LeafPage,
  LEVELS,
  lineLabel,
  markFor,
  PRESETS,
  ROOT,
  ROW_LABELS,
  type SlotMark,
  type Step,
  TREE,
} from "@/components/FindKey/findKeySteps.ts";
import styles from "../components/FindKey/FindKey.module.css";

const PLAY_MS = 1100;
const DEFAULT_TARGET = 359776;

interface View {
  steps: Step[];
  index: number;
  target: number;
}

interface Connector {
  line: string;
  head: string;
}

interface SlotProps {
  slot: number | "right";
  mark: SlotMark;
  view: View;
  ghost?: boolean;
  children: ComponentChildren;
}

function cx(...names: (string | false | undefined)[]) {
  return names.filter(Boolean).join(" ");
}

function Slot({ slot, mark, view, ghost, children }: SlotProps) {
  const step = view.steps[view.index];
  const comparison = mark.focal ? comparisonFor(step, view.target) : null;
  const cell = cx(
    styles.cell,
    ghost && styles.ghost,
    mark.passed && styles.passed,
    mark.focal && styles.focal,
  );

  return (
    <div class={styles.slot}>
      <div class={styles.band}>
        {comparison && (
          <span class={styles.pill}>
            <span class="mono">{comparison.expression}</span>
            {comparison.verdict && <span>{comparison.verdict}</span>}
          </span>
        )}
      </div>
      <div class={cell} data-slot={slot}>{children}</div>
    </div>
  );
}

function InternalCells({ pageNo, view }: { pageNo: number; view: View }) {
  const page = TREE[pageNo] as InternalPage;
  const count = page.slots.length;
  const markOf = (slot: number | "right") =>
    markFor(view.steps, view.index, pageNo, slot, count);

  return (
    <div class={styles.cells}>
      {page.slots.map((slot, index) => (
        <Slot key={slot.key} slot={index} mark={markOf(index)} view={view}>
          <span class={`${styles.key} mono`}>{slot.key}</span>
          <span class={styles.sub}>→ page {slot.child}</span>
        </Slot>
      ))}

      <Slot slot="right" mark={markOf("right")} view={view} ghost>
        <span class={`${styles.sibling} mono`}>right_sibling</span>
        <span class={styles.sub}>→ page {page.rightSibling}</span>
      </Slot>
    </div>
  );
}

function LeafCells({ pageNo, view }: { pageNo: number; view: View }) {
  const page = TREE[pageNo] as LeafPage;
  const count = page.slots.length;

  return (
    <div class={styles.cells}>
      {page.slots.map((slot, index) => (
        <Slot
          key={slot.key}
          slot={index}
          mark={markFor(view.steps, view.index, pageNo, index, count)}
          view={view}
        >
          <span class={`${styles.key} mono`}>{slot.key}</span>
          <span class={cx(styles.sub, styles.title)} title={slot.title}>
            {slot.title}
          </span>
        </Slot>
      ))}
    </div>
  );
}

function measureConnectors(tree: HTMLElement, steps: Step[], index: number) {
  const origin = tree.getBoundingClientRect();
  const connectors: Connector[] = [];

  for (const { page, slot, child } of descents(steps, index)) {
    const from = tree.querySelector(
      `[data-page="${page}"] [data-slot="${slot}"]`,
    );
    const parent = tree.querySelector(`[data-page="${page}"]`);
    const to = tree.querySelector(`[data-page="${child}"]`);
    const label = to?.parentElement?.previousElementSibling;
    if (!from || !parent || !to || !label) continue;

    const start = from.getBoundingClientRect();
    const end = to.getBoundingClientRect();
    const gapTop = parent.getBoundingClientRect().bottom;
    const x1 = start.left + start.width / 2 - origin.left;
    const x2 = end.left + end.width / 2 - origin.left;
    const y1 = start.bottom - origin.top;
    const mid = (gapTop + label.getBoundingClientRect().top) / 2 - origin.top;
    const tip = end.top - origin.top;

    connectors.push({
      line: `M${x1} ${y1}V${mid}H${x2}V${tip - 6}`,
      head: `M${x2} ${tip}L${x2 - 4} ${tip - 7}L${x2 + 4} ${tip - 7}Z`,
    });
  }

  return connectors;
}

function PageBox({ pageNo, view }: { pageNo: number; view: View }) {
  const step = view.steps[view.index];
  const page = TREE[pageNo];
  const visited = step.visited.includes(pageNo);
  const expanded = pageNo === ROOT || visited;
  const classes = cx(
    styles.page,
    visited && styles.visited,
    pageNo === step.page && styles.current,
    !expanded && styles.compact,
  );

  return (
    <div class={classes} data-page={pageNo}>
      <span class={`${styles.header} mono`}>page {pageNo}</span>

      {!expanded && page.kind === "leaf" && (
        <span class={`${styles.range} mono`}>{keyRange(page)}</span>
      )}

      {expanded && page.kind === "internal" && (
        <InternalCells pageNo={pageNo} view={view} />
      )}

      {expanded && page.kind === "leaf" && (
        <LeafCells pageNo={pageNo} view={view} />
      )}
    </div>
  );
}

export default function FindKey() {
  const [target, setTarget] = useState(DEFAULT_TARGET);
  const [draft, setDraft] = useState(String(DEFAULT_TARGET));
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [connectors, setConnectors] = useState<Connector[]>([]);
  const figure = useRef<HTMLElement>(null);
  const tree = useRef<HTMLDivElement>(null);

  const steps = useMemo(() => buildSteps(target), [target]);
  const last = steps.length - 1;
  const step = steps[index];
  const view = { steps, index, target };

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
    const node = tree.current;
    if (!node) return;

    const measure = () => setConnectors(measureConnectors(node, steps, index));
    const observer = new ResizeObserver(measure);

    measure();
    observer.observe(node);
    node.addEventListener("scroll", measure, true);

    return () => {
      observer.disconnect();
      node.removeEventListener("scroll", measure, true);
    };
  }, [steps, index]);

  useEffect(() => {
    const box = figure.current?.querySelector<HTMLElement>(
      `[data-page="${step.page}"]`,
    );
    const row = box?.parentElement;
    if (!box || !row) return;

    const reduce = globalThis.matchMedia("(prefers-reduced-motion: reduce)");
    const left = box.offsetLeft - (row.clientWidth - box.offsetWidth) / 2;

    row.scrollTo({ left, behavior: reduce.matches ? "auto" : "smooth" });
  }, [step.page]);

  return (
    <figure
      class={styles.figure}
      ref={figure}
      aria-labelledby="findkey-caption"
    >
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

      <div class={styles.tree} ref={tree}>
        <svg class={styles.connectors} aria-hidden="true">
          {connectors.map((connector) => (
            <g key={connector.line}>
              <path class={styles.wire} d={connector.line} />
              <path class={styles.head} d={connector.head} />
            </g>
          ))}
        </svg>

        {LEVELS.map((pages, level) => (
          <div key={ROW_LABELS[level]} class={styles.level}>
            <span class={styles.rowLabel}>{ROW_LABELS[level]}</span>
            <div class={styles.row}>
              {pages.map((pageNo) => (
                <PageBox key={pageNo} pageNo={pageNo} view={view} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
