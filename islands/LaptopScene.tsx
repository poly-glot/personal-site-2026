import { useEffect, useRef, useState } from "preact/hooks";
import type { LaptopScene as Stage } from "@/src/laptop/scene.ts";
import {
  interpolate,
  OPEN_STILL_TIME,
  poseAt,
  railStopsAt,
  SHOT_STILL_TIME,
  shotFrameAt,
  shotProgressAt,
  SHUT_TIME,
  stepStartsAt,
  timeAt,
  TOUR_STILL_TIME,
  tourEnd,
  tourPoseAt,
  tourScreenAt,
  tourTimeAt,
} from "@/src/laptop/timeline.ts";
import type { LaptopScreen } from "@/src/types.ts";
import styles from "./LaptopScene.module.css";

interface WalkthroughClasses {
  rail: string;
  stage: string;
}

interface LaptopSceneProps {
  address: string;
  label: string;
  screens: LaptopScreen[];
  walkthrough?: WalkthroughClasses;
}

type Mode = "checking" | "animated" | "still";
type ScreenKit = typeof import("@/src/laptop/screen.ts");
type PagePainter = import("@/src/laptop/screen.ts").PagePainter;

const EASE = 0.1;
const SETTLE = 0.0005;
const SLIDER_STEPS = 1000;

function canRunWebGL2(): boolean {
  const context = document.createElement("canvas").getContext("webgl2");
  if (context === null) return false;

  context.getExtension("WEBGL_lose_context")?.loseContext();
  return true;
}

function stillTimeFor(tour: boolean, walkthrough: boolean): number {
  if (walkthrough) return SHOT_STILL_TIME;
  return tour ? TOUR_STILL_TIME : OPEN_STILL_TIME;
}

function stepTops(steps: HTMLElement[]): number[] {
  return steps.map((step) =>
    step.querySelector("figcaption")?.getBoundingClientRect().top ?? 0
  );
}

export default function LaptopScene(
  { address, label, screens, walkthrough }: LaptopSceneProps,
) {
  const tour = screens.length > 1;
  const endTime = tour ? tourEnd(screens.length) : SHUT_TIME;
  const stillTime = stillTimeFor(tour, walkthrough !== undefined);
  const captionsRef = useRef<HTMLOListElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<Mode>("checking");

  useEffect(() => {
    setMode(canRunWebGL2() ? "animated" : "still");
  }, []);

  useEffect(() => {
    if (mode !== "animated") return;
    const canvas = canvasRef.current;
    const slider = sliderRef.current;
    const section = canvas?.closest<HTMLElement>("[data-scene]");
    if (!canvas || !slider || !section) return;

    const still = globalThis.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    let stage: Stage | undefined;
    let disposed = false;
    let animation = 0;
    let shown = -1;
    let scrubTime: number | null = still ? stillTime : null;
    let pages: PagePainter[] = [];
    let display: HTMLCanvasElement | undefined;
    let painted = "";
    let screenKit: ScreenKit | undefined;

    const clicks = screens.map(({ shot }) => shot?.click ?? false);
    const steps = Array.from(
      section.querySelectorAll<HTMLElement>("[data-step]"),
    );
    const starts = walkthrough ? stepStartsAt(screens) : [];
    const played = [0, ...starts, 1];
    let rail = played;

    const scrollTime = () => {
      const { height, top } = section.getBoundingClientRect();
      const viewport = globalThis.innerHeight;
      return tour
        ? tourTimeAt(top, height, viewport, screens.length)
        : timeAt(top, viewport);
    };

    const markActive = (active: number) => {
      Array.from(captionsRef.current?.children ?? []).forEach((item, index) => {
        (item as HTMLElement).dataset.on = String(index === active);
      });
      steps.forEach((step) => {
        step.dataset.on = String(step.dataset.step === screens[active].name);
      });
    };

    const paint = (index: number, progress: number) =>
      pages[index](shotFrameAt(screens[index].shot, progress));

    const showScreen = (time: number) => {
      const { blend, index } = tourScreenAt(time, screens.length, clicks);
      const progress = screens[index].shot ? shotProgressAt(time, index) : 0;
      const key = `${index}:${blend.toFixed(3)}:${progress.toFixed(3)}`;
      if (!display || !screenKit || key === painted) return;
      painted = key;

      screenKit.blendScreens(
        display,
        paint(index, progress),
        blend > 0 ? paint(index + 1, 0) : undefined,
        blend,
      );
      stage?.refreshScreen();
      markActive(index + Math.round(blend));
    };

    const schedule = () => {
      if (animation === 0) animation = requestAnimationFrame(update);
    };

    const update = () => {
      animation = 0;
      if (!stage) return;
      const target = scrubTime ?? scrollTime();
      shown = shown < 0 ? target : shown + (target - shown) * EASE;
      if (tour) showScreen(shown);
      stage.render(tour ? tourPoseAt(shown) : poseAt(shown));
      const position = interpolate(shown / endTime, played, rail);
      slider.value = String(Math.round(position * SLIDER_STEPS));
      slider.style.setProperty("--played", `${(position * 100).toFixed(2)}%`);
      if (Math.abs(target - shown) > SETTLE) schedule();
    };

    const resize = () => {
      if (!stage) return;
      stage.resize(canvas.clientWidth, canvas.clientHeight);
      rail = [
        0,
        ...railStopsAt(starts, stepTops(steps), slider.offsetHeight),
        1,
      ];
      schedule();
    };

    const scrub = () => {
      const position = Number(slider.value) / SLIDER_STEPS;
      scrubTime = interpolate(position, rail, played) * endTime;
      schedule();
    };

    const followScroll = () => {
      scrubTime = null;
      schedule();
    };

    const start = async () => {
      const [{ buildLaptopScene }, kit] = await Promise.all([
        import("@/src/laptop/scene.ts"),
        import("@/src/laptop/screen.ts"),
      ]);
      pages = await Promise.all(
        screens.map((screen) => kit.loadScreen(screen, address)),
      );
      if (disposed) return;
      display = tour ? kit.blankScreen() : paint(0, 0);
      screenKit = kit;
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

  if (walkthrough) {
    if (mode === "still") return null;

    return (
      <>
        <div class={walkthrough.stage}>
          <canvas aria-label={label} ref={canvasRef} role="img" />
        </div>
        <input
          aria-label="Laptop animation position"
          aria-orientation="vertical"
          class={walkthrough.rail}
          max={SLIDER_STEPS}
          min={0}
          ref={sliderRef}
          step={1}
          type="range"
          value={0}
        />
      </>
    );
  }

  return (
    <div class={styles.frame} data-pin={tour}>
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
