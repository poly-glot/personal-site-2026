import { useEffect, useRef, useState } from "preact/hooks";
import type { LaptopScene as Stage } from "@/src/laptop/scene.ts";
import {
  OPEN_STILL_TIME,
  poseAt,
  SHUT_TIME,
  timeAt,
} from "@/src/laptop/timeline.ts";
import styles from "./LaptopScene.module.css";

interface LaptopSceneProps {
  screenSrc: string;
}

type Mode = "checking" | "animated" | "still";

const EASE = 0.1;
const SETTLE = 0.0005;
const SLIDER_STEPS = 1000;

function canRunWebGL2(): boolean {
  const context = document.createElement("canvas").getContext("webgl2");
  if (context === null) return false;

  context.getExtension("WEBGL_lose_context")?.loseContext();
  return true;
}

export default function LaptopScene({ screenSrc }: LaptopSceneProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<Mode>("checking");

  useEffect(() => {
    setMode(canRunWebGL2() ? "animated" : "still");
  }, []);

  useEffect(() => {
    if (mode !== "animated") return;
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    const slider = sliderRef.current;
    const section = frame?.closest<HTMLElement>("[data-scene]");
    if (!frame || !canvas || !slider || !section) return;

    const still = globalThis.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    let stage: Stage | undefined;
    let disposed = false;
    let animation = 0;
    let shown = -1;
    let scrubTime: number | null = still ? OPEN_STILL_TIME : null;

    const schedule = () => {
      if (animation === 0) animation = requestAnimationFrame(update);
    };

    const update = () => {
      animation = 0;
      if (!stage) return;
      const target = scrubTime ??
        timeAt(section.getBoundingClientRect().top, globalThis.innerHeight);
      shown = shown < 0 ? target : shown + (target - shown) * EASE;
      stage.render(poseAt(shown));
      const position = shown / SHUT_TIME;
      slider.value = String(Math.round(position * SLIDER_STEPS));
      slider.style.setProperty("--played", `${(position * 100).toFixed(2)}%`);
      if (Math.abs(target - shown) > SETTLE) schedule();
    };

    const resize = () => {
      if (!stage) return;
      stage.resize(frame.clientWidth, frame.clientHeight);
      schedule();
    };

    const scrub = () => {
      scrubTime = (Number(slider.value) / SLIDER_STEPS) * SHUT_TIME;
      schedule();
    };

    const followScroll = () => {
      scrubTime = null;
      schedule();
    };

    const start = async () => {
      const [{ buildLaptopScene }, { loadScreen }] = await Promise.all([
        import("@/src/laptop/scene.ts"),
        import("@/src/laptop/screen.ts"),
      ]);
      const screen = await loadScreen(screenSrc);
      if (disposed) return;
      stage = buildLaptopScene(canvas, screen);
      resize();
      if (!still) {
        globalThis.addEventListener("scroll", followScroll, { passive: true });
      }
    };

    start().catch(() => {
      if (!disposed) setMode("still");
    });
    slider.addEventListener("input", scrub);
    globalThis.addEventListener("resize", resize);

    return () => {
      disposed = true;
      slider.removeEventListener("input", scrub);
      globalThis.removeEventListener("scroll", followScroll);
      globalThis.removeEventListener("resize", resize);
      cancelAnimationFrame(animation);
      stage?.dispose();
    };
  }, [mode, screenSrc]);

  return (
    <div class={styles.frame} ref={frameRef}>
      {mode === "still"
        ? (
          <img
            alt="The DMOZ home page on a laptop screen"
            class={styles.still}
            src={screenSrc}
          />
        )
        : (
          <>
            <canvas
              aria-label="A laptop showing the DMOZ home page turns to the viewer, then shuts as you scroll"
              class={styles.canvas}
              ref={canvasRef}
              role="img"
            />
            <label class={styles.control}>
              <span class={styles.label}>Animation</span>
              <input
                aria-label="Laptop animation position"
                class={styles.slider}
                max={SLIDER_STEPS}
                min={0}
                ref={sliderRef}
                step={1}
                type="range"
                value={0}
              />
            </label>
          </>
        )}
    </div>
  );
}
