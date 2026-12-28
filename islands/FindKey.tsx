import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "preact/hooks";
import {
  buildSteps,
  type Descent,
  descents,
  flarePoints,
  type InternalPage,
  type LeafPage,
  LEVELS,
  lineLabel,
  markFor,
  PRESETS,
  ROOT,
  type SlotMark,
  type Step,
  TREE,
  verdictFor,
} from "@/components/FindKey/findKeySteps.ts";
import styles from "./FindKey.module.css";

const PLAY_MS = 1100;
const DEFAULT_TARGET = 359776;
const LEAF_GAP = 1;
const NAV_CLEARANCE = 72;
const VIEW_MARGIN = 16;
const LEAVES = LEVELS[LEVELS.length - 1];
const LEVEL_CLASSES = [styles.root, styles.middle, styles.leaf];

const LEVEL_OF = new Map(
  LEVELS.flatMap((pages, level) => pages.map((page) => [page, level] as const)),
);

interface View {
  steps: Step[];
  index: number;
  taken: Set<string>;
  lit: Set<number>;
}

interface PageProps {
  pageNo: number;
  view: View;
}

function cx(...names: (string | false | undefined)[]) {
  return names.filter(Boolean).join(" ");
}

function slotId({ page, slot }: Pick<Descent, "page" | "slot">) {
  return `${page}-${slot}`;
}

function slotClasses(mark: SlotMark, step: Step, taken = false) {
  const hit = taken || (mark.focal && step.outcome === "found");

  return cx(
    mark.passed && styles.passed,
    mark.focal && styles.focal,
    hit && styles.taken,
  );
}

function Verdict(
  { mark, step, taken }: { mark: SlotMark; step: Step; taken?: boolean },
) {
  if (mark.passed) return <span class={styles.verdict}>no</span>;
  if (taken) return <span class={styles.verdict}>yes</span>;
  if (!mark.focal) return null;

  return <span class={styles.verdict}>{verdictFor(step)}</span>;
}

function InternalSlots({ pageNo, view }: PageProps) {
  const page = TREE[pageNo] as InternalPage;
  const step = view.steps[view.index];
  const count = page.slots.length;
  const markOf = (slot: number | "right") =>
    markFor(view.steps, view.index, pageNo, slot, count);
  const isTaken = (slot: number | "right") =>
    view.taken.has(slotId({ page: pageNo, slot }));

  return (
    <div class={styles.strip}>
      {page.slots.map((slot, index) => (
        <div
          key={slot.key}
          class={cx(
            styles.slot,
            slotClasses(markOf(index), step, isTaken(index)),
          )}
          data-slot={index}
        >
          <span class={`${styles.key} mono`}>&lt; {slot.key}</span>
          <span class={styles.child}>page {slot.child}</span>
          <Verdict mark={markOf(index)} step={step} taken={isTaken(index)} />
        </div>
      ))}

      <div
        class={cx(
          styles.slot,
          slotClasses(markOf("right"), step, isTaken("right")),
        )}
        data-slot="right"
      >
        <span class={`${styles.sibling} mono`}>right_sibling</span>
        <span class={styles.child}>page {page.rightSibling}</span>
      </div>
    </div>
  );
}

function LeafKeys({ pageNo, view }: PageProps) {
  const page = TREE[pageNo] as LeafPage;
  const step = view.steps[view.index];
  const count = page.slots.length;

  return (
    <div class={`${styles.keys} mono`}>
      {page.slots.map((slot, index) => {
        const mark = markFor(view.steps, view.index, pageNo, index, count);

        return (
          <span
            key={slot.key}
            class={cx(styles.leafKey, slotClasses(mark, step))}
          >
            {slot.key}
          </span>
        );
      })}
    </div>
  );
}

function PageBox({ pageNo, view }: PageProps) {
  const step = view.steps[view.index];
  const level = LEVEL_OF.get(pageNo) ?? 0;
  const visited = step.visited.includes(pageNo);
  const levelRead = step.visited.some((visit) => LEVEL_OF.get(visit) === level);
  const lit = view.lit.has(pageNo);
  const classes = cx(
    styles.page,
    LEVEL_CLASSES[level],
    visited && styles.visited,
    pageNo === step.page && styles.current,
    levelRead && !visited && styles.ruledOut,
  );

  return (
    <div class={classes} data-page={pageNo}>
      {lit && <span class={styles.beam} />}
      <span class={styles.tag}>
        {pageNo === ROOT ? `The root, page ${pageNo}` : `Page ${pageNo}`}
      </span>

      {TREE[pageNo].kind === "internal"
        ? <InternalSlots pageNo={pageNo} view={view} />
        : <LeafKeys pageNo={pageNo} view={view} />}
    </div>
  );
}

function OpenLeaf({ view }: { view: View }) {
  const step = view.steps[view.index];
  const page = TREE[step.page];

  if (page.kind !== "leaf") {
    return (
      <div class={cx(styles.open, styles.waiting)} data-open>
        The leaf opens up here once the search gets to it
      </div>
    );
  }

  const count = page.slots.length;

  return (
    <>
      <svg
        key={`flare-${step.page}`}
        class={styles.flare}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polygon
          points={flarePoints(
            LEAVES.indexOf(step.page),
            LEAVES.length,
            LEAF_GAP,
          )}
        />
      </svg>

      <div key={step.page} class={cx(styles.open, styles.opened)} data-open>
        {page.slots.map((slot, index) => {
          const mark = markFor(view.steps, view.index, step.page, index, count);

          return (
            <div
              key={slot.key}
              class={cx(styles.link, slotClasses(mark, step))}
            >
              <span class={`${styles.key} mono`}>{slot.key}</span>
              <Verdict mark={mark} step={step} />
              <span class={styles.title}>{slot.title}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}

function tokenDock(canvas: HTMLElement, step: Step) {
  const page = canvas.querySelector(`[data-page="${step.page}"]`);

  return page?.querySelector(`[data-slot="${step.slot ?? 0}"]`) ?? page;
}

export default function FindKey() {
  const [target, setTarget] = useState(DEFAULT_TARGET);
  const [draft, setDraft] = useState(String(DEFAULT_TARGET));
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const token = useRef<HTMLSpanElement>(null);
  const arrived = useRef(false);

  const steps = useMemo(() => buildSteps(target), [target]);
  const last = steps.length - 1;
  const step = steps[index];
  const view = useMemo(() => {
    const path = descents(steps, index);

    return {
      steps,
      index,
      taken: new Set(path.map(slotId)),
      lit: new Set(path.map(({ child }) => child)),
    };
  }, [steps, index]);
  const atLeaf = TREE[step.page].kind === "leaf";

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
    const marker = token.current;
    if (!node || !marker) return;

    const place = () => {
      const dock = tokenDock(node, step);
      if (!dock) return;

      const origin = node.getBoundingClientRect();
      const box = dock.getBoundingClientRect();
      marker.style.setProperty("--token-x", `${box.left - origin.left}px`);
      marker.style.setProperty("--token-y", `${box.top - origin.top}px`);
    };
    const observer = new ResizeObserver(place);

    place();
    observer.observe(node);
    const frame = requestAnimationFrame(() => marker.dataset.placed = "true");

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [step]);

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

    const focus = atLeaf ? node.querySelector("[data-open]") : page;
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
        findLeaf on real DMOZSTYLE links, three links to a leaf
      </figcaption>

      <div class={styles.panel} data-theme="dark">
        <div class={styles.picker}>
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

        <div class={styles.narration}>
          <div class={styles.status}>
            <p class={styles.text} aria-live="polite">{step.text}</p>
            <p class={`${styles.meta} mono`}>
              {lineLabel(step.lines)}, step {index + 1} of {steps.length}
            </p>
          </div>

          <div class={styles.transport}>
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
            <button
              type="button"
              class={cx(styles.button, styles.play)}
              onClick={togglePlay}
            >
              {playing ? "Pause" : "Play"}
            </button>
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
              class={cx(styles.button, styles.primary)}
              disabled={index === last}
              onClick={() => setIndex(index + 1)}
            >
              Next
            </button>
          </div>
        </div>

        <div class={styles.stage} ref={stage}>
          <div class={styles.canvas} ref={canvas}>
            {LEVELS.map((pages, level) => (
              <div key={level} class={styles.level}>
                {pages.map((pageNo) => (
                  <PageBox key={pageNo} pageNo={pageNo} view={view} />
                ))}
              </div>
            ))}

            <OpenLeaf view={view} />

            <span
              class={`${styles.token} mono`}
              ref={token}
              aria-hidden="true"
            >
              {target}
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}
