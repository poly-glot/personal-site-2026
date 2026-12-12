import type { ComponentChildren } from "preact";
import { useEffect, useRef } from "preact/hooks";
import type { StoryFigure } from "@/src/types.ts";
import { formatStoryNumber } from "@/src/story-numbers.ts";
import styles from "./StoryStage.module.css";

const COUNT_COMPLETE_AT = 0.45;
const BAR_STAGGER = 0.12;
const BAR_REVEAL_SPEED = 2.2;
const EASE = 0.1;
const SETTLE = 0.0005;

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

function sceneProgress(scene: HTMLElement): number {
  const box = scene.getBoundingClientRect();
  const viewport = globalThis.innerHeight;
  return clamp((viewport - box.top) / (box.height + viewport), 0, 1);
}

function prefersStillMotion(): boolean {
  return globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function paintGlyph(root: HTMLElement, progress: number): void {
  const shift = (0.5 - progress) * root.clientHeight;
  const centreness = 1 - Math.abs(1 - 2 * progress);
  root.style.setProperty("--shift", `${shift.toFixed(1)}px`);
  root.style.setProperty(
    "--glyph-opacity",
    (0.05 + 0.2 * centreness).toFixed(3),
  );
}

function paint(root: HTMLElement, scene: HTMLElement, progress: number): void {
  root.querySelectorAll<HTMLElement>("[data-fill]").forEach((fill, index) => {
    const reveal = clamp(
      progress * BAR_REVEAL_SPEED - index * BAR_STAGGER,
      0,
      1,
    );
    fill.style.setProperty("--reveal", reveal.toFixed(3));
  });

  root.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
    const ratio = clamp(progress / COUNT_COMPLETE_AT, 0, 1);
    const value = Number(node.dataset.value) * ratio;
    node.textContent = formatStoryNumber(value, Number(node.dataset.decimals));
  });

  const steps = root.querySelectorAll<HTMLElement>("[data-step]");
  steps.forEach((step, index) => {
    step.dataset.on = String(progress >= index / steps.length);
  });

  scene.dataset.stageProgress = progress.toFixed(3);
}

function sizeBars(root: HTMLElement): void {
  const fills = Array.from(root.querySelectorAll<HTMLElement>("[data-fill]"));
  const largest = Math.max(...fills.map((fill) => Number(fill.dataset.value)));
  fills.forEach((fill) => {
    fill.style.setProperty(
      "--share",
      (Number(fill.dataset.value) / largest).toFixed(4),
    );
  });
}

function openDiagramDialog(root: HTMLElement | null): void {
  root?.querySelector<HTMLDialogElement>("dialog")?.showModal();
}

export default function StoryStage(
  { children, enlargeable, figure, glyph, tone }: {
    children?: ComponentChildren;
    enlargeable?: boolean;
    figure?: StoryFigure;
    glyph: string;
    tone: "black" | "graphite";
  },
) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const scene = root?.closest<HTMLElement>("[data-scene]");
    if (!root || !scene) return;

    sizeBars(root);
    const still = prefersStillMotion();
    if (still) {
      paint(root, scene, 1);
      paintGlyph(root, 0.5);
    }

    let frame = 0;
    let shown = -1;
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };
    const update = () => {
      frame = 0;
      if (still) return;
      const target = sceneProgress(scene);
      shown = shown < 0 ? target : shown + (target - shown) * EASE;
      paint(root, scene, shown);
      paintGlyph(root, shown);
      if (Math.abs(target - shown) > SETTLE) schedule();
    };

    update();
    globalThis.addEventListener("scroll", schedule, { passive: true });
    globalThis.addEventListener("resize", schedule);

    return () => {
      globalThis.removeEventListener("scroll", schedule);
      globalThis.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      class={styles.stage}
      data-theme="dark"
      data-tone={tone}
      ref={rootRef}
    >
      <span class={styles.glyph} aria-hidden="true">{glyph}</span>
      <div class={styles.figure}>
        {children}
        {figure?.kind === "bars" && (
          <ol class={styles.bars}>
            {figure.items.map((item) => (
              <li class={styles.bar} key={item.label}>
                <span class={styles.barLabel}>{item.label}</span>
                <span class={styles.track}>
                  <span
                    class={styles.fill}
                    data-fill
                    data-value={item.value}
                  />
                </span>
                <span
                  class={styles.barValue}
                  data-count
                  data-decimals={figure.decimals}
                  data-value={item.value}
                >
                  {formatStoryNumber(item.value, figure.decimals)}
                </span>
              </li>
            ))}
            <li class={styles.unit}>{figure.unit}</li>
          </ol>
        )}
        {figure?.kind === "count" && (
          <div class={styles.counts}>
            {figure.figures.map((item) => (
              <div class={styles.count} key={item.label}>
                <span
                  class={styles.countValue}
                  data-count
                  data-decimals={item.decimals}
                  data-value={item.value}
                >
                  {formatStoryNumber(item.value, item.decimals)}
                </span>
                <span class={styles.countLabel}>{item.label}</span>
              </div>
            ))}
          </div>
        )}
        {figure?.kind === "flow" && (
          <ol class={styles.steps}>
            {figure.steps.map((step, index) => (
              <li class={styles.step} data-step key={step} data-on="false">
                <span class={styles.stepIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
      {enlargeable && (
        <button
          aria-label="Enlarge diagram"
          class={styles.enlarge}
          onClick={() => openDiagramDialog(rootRef.current)}
          type="button"
        >
          Enlarge
        </button>
      )}
    </div>
  );
}
