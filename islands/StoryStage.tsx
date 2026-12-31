import type { ComponentChildren } from "preact";
import { useEffect, useRef } from "preact/hooks";
import styles from "./StoryStage.module.css";

const EASE = 0.1;
const REVEAL_START = 0.25;
const PINNED_SHARE = 0.85;
const CUES_FROM = 0.3;
const CUES_TO = 0.9;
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

function revealAt(progress: number, sceneHeight: number): number {
  const viewport = globalThis.innerHeight;
  const top = viewport - progress * (sceneHeight + viewport);
  const start = viewport * REVEAL_START;
  const pinned = Math.max(sceneHeight - viewport, 0) * PINNED_SHARE;
  return clamp((start - top) / (start + pinned), 0, 1);
}

function paintCues(root: HTMLElement, reveal: number): void {
  const cues = root.querySelectorAll<HTMLElement>(
    "[data-cue]:not(dialog [data-cue])",
  );
  const spacing = (CUES_TO - CUES_FROM) / cues.length;
  cues.forEach((cue, index) => {
    cue.dataset.on = String(reveal >= CUES_FROM + index * spacing);
  });
}

function paint(root: HTMLElement, scene: HTMLElement, progress: number): void {
  const reveal = revealAt(progress, scene.offsetHeight);
  root.style.setProperty("--reveal", reveal.toFixed(3));
  paintCues(root, reveal);

  const steps = root.querySelectorAll<HTMLElement>("[data-step]");
  steps.forEach((step, index) => {
    step.dataset.on = String(progress >= index / steps.length);
  });
}

export default function StoryStage(
  { bleed, children, enlargeable, glyph, steps, tone }: {
    bleed?: boolean;
    children?: ComponentChildren;
    enlargeable?: boolean;
    glyph?: string;
    steps?: string[];
    tone: "black" | "graphite";
  },
) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const scene = root?.closest<HTMLElement>("[data-scene]");
    if (!root || !scene) return;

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
      data-bleed={bleed === true}
      data-tone={tone}
      ref={rootRef}
    >
      {glyph && <span class={styles.glyph} aria-hidden="true">{glyph}</span>}
      <div class={styles.figure}>
        {children}
        {steps !== undefined && (
          <ol class={styles.steps}>
            {steps.map((step, index) => (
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
          aria-label="Enlarge"
          class={styles.enlarge}
          onClick={() =>
            rootRef.current?.querySelector<HTMLDialogElement>("dialog")
              ?.showModal()}
          type="button"
        >
          Enlarge
        </button>
      )}
    </div>
  );
}
