import { useEffect, useRef, useState } from "preact/hooks";
import type { LaptopScene as Stage } from "@/src/laptop/scene.ts";
import {
  OPEN_STILL_TIME,
  poseAt,
  SHUT_TIME,
  timeAt,
  TOUR_STILL_TIME,
  tourEnd,
  tourPoseAt,
  tourScreenAt,
  tourTimeAt,
} from "@/src/laptop/timeline.ts";
import type { LaptopScreen } from "@/src/types.ts";
import styles from "./LaptopScene.module.css";

interface LaptopSceneProps {
  address: string;
  label: string;
  screens: LaptopScreen[];
}

type Mode = "checking" | "animated" | "still";
type BlendScreens = (
  display: HTMLCanvasElement,
  from: HTMLCanvasElement,
  to: HTMLCanvasElement | undefined,
  amount: number,
) => void;

const EASE = 0.1;
const SETTLE = 0.0005;
const SLIDER_STEPS = 1000;

function canRunWebGL2(): boolean {
  const context = document.createElement("canvas").getContext("webgl2");
  if (context === null) return false;

  context.getExtension("WEBGL_lose_context")?.loseContext();
  return true;
}

export default function LaptopScene(
  { address, label, screens }: LaptopSceneProps,
) {
  const tour = screens.length > 1;
  const endTime = tour ? tourEnd(screens.length) : SHUT_TIME;
  const stillTime = tour ? TOUR_STILL_TIME : OPEN_STILL_TIME;
  const captionsRef = useRef<HTMLOListElement>(null);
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
    let scrubTime: number | null = still ? stillTime : null;
    let pages: HTMLCanvasElement[] = [];
    let display: HTMLCanvasElement | undefined;
    let painted = "";

    const scrollTime = () => {
      const { height, top } = section.getBoundingClientRect();
      const viewport = globalThis.innerHeight;
      return tour
        ? tourTimeAt(top, height, viewport, screens.length)
        : timeAt(top, viewport);
    };

    const showScreen = (time: number, blend: BlendScreens) => {
      const frame = tourScreenAt(time, screens.length);
      const key = `${frame.index}:${frame.blend.toFixed(3)}`;
      if (!display || key === painted) return;
      painted = key;

      blend(display, pages[frame.index], pages[frame.index + 1], frame.blend);
      stage?.refreshScreen();

      const active = frame.index + Math.round(frame.blend);
      Array.from(captionsRef.current?.children ?? []).forEach((item, index) => {
        (item as HTMLElement).dataset.on = String(index === active);
      });
    };

    let blendScreens: BlendScreens | undefined;

    const schedule = () => {
      if (animation === 0) animation = requestAnimationFrame(update);
    };

    const update = () => {
      animation = 0;
      if (!stage) return;
      const target = scrubTime ?? scrollTime();
      shown = shown < 0 ? target : shown + (target - shown) * EASE;
      if (tour && blendScreens) showScreen(shown, blendScreens);
      stage.render(tour ? tourPoseAt(shown) : poseAt(shown));
      const position = shown / endTime;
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
      scrubTime = (Number(slider.value) / SLIDER_STEPS) * endTime;
      schedule();
    };

    const followScroll = () => {
      scrubTime = null;
      schedule();
    };

    const start = async () => {
      const [{ buildLaptopScene }, screenKit] = await Promise.all([
        import("@/src/laptop/scene.ts"),
        import("@/src/laptop/screen.ts"),
      ]);
      pages = await Promise.all(
        screens.map((screen) => screenKit.loadScreen(screen.src, address)),
      );
      if (disposed) return;
      display = tour ? screenKit.blankScreen() : pages[0];
      blendScreens = screenKit.blendScreens;
      stage = buildLaptopScene(canvas, display);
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
  }, [mode]);

  return (
    <div class={styles.frame} data-pin={tour} ref={frameRef}>
      {mode === "still"
        ? <img alt={label} class={styles.still} src={screens[0].src} />
        : (
          <>
            <canvas
              aria-label={label}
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
      {tour && (
        <ol class={styles.captions} ref={captionsRef}>
          {screens.map((screen, index) => (
            <li class={styles.caption} data-on={index === 0} key={screen.src}>
              <span class={styles.name}>
                <span class={styles.count}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {screen.name}
              </span>
              <span class={styles.note}>{screen.note}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
