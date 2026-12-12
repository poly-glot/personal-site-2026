import { useEffect, useRef } from "preact/hooks";
import styles from "./StoryRail.module.css";

export interface StoryRailScene {
  id: string;
  label: string;
  num: string;
}

const ACTIVE_LINE = 0.4;

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

function overallProgress(): number {
  const room = document.documentElement.scrollHeight - globalThis.innerHeight;
  if (room <= 0) return 0;
  return clamp(globalThis.scrollY / room, 0, 1);
}

function activeSceneId(scenes: StoryRailScene[]): string | undefined {
  const line = globalThis.innerHeight * ACTIVE_LINE;
  let current: string | undefined;
  for (const scene of scenes) {
    const el = document.getElementById(scene.id);
    if (el && el.getBoundingClientRect().top <= line) current = scene.id;
  }
  return current;
}

export default function StoryRail({ scenes }: { scenes: StoryRailScene[] }) {
  const railRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || scenes.length === 0) return;

    let frame = 0;
    const paint = () => {
      frame = 0;
      rail.style.setProperty("--progress", overallProgress().toFixed(4));
      const active = activeSceneId(scenes);
      rail.querySelectorAll<HTMLElement>("[data-scene-link]").forEach(
        (link) => {
          const index = scenes.findIndex((s) =>
            s.id === link.dataset.sceneLink
          );
          const current = scenes.findIndex((s) => s.id === active);
          link.dataset.state = index < current
            ? "passed"
            : index === current
            ? "current"
            : "ahead";
        },
      );
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(paint);
    };

    paint();
    globalThis.addEventListener("scroll", schedule, { passive: true });
    globalThis.addEventListener("resize", schedule);

    return () => {
      globalThis.removeEventListener("scroll", schedule);
      globalThis.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [scenes.map((s) => s.id).join("|")]);

  return (
    <nav class={styles.rail} aria-label="Story progress" ref={railRef}>
      <ol class={styles.list}>
        {scenes.map((scene) => (
          <li class={styles.item} key={scene.id}>
            <a
              class={styles.link}
              href={`#${scene.id}`}
              data-scene-link={scene.id}
              data-state="ahead"
            >
              <span class={styles.dot} aria-hidden="true" />
              <span class={styles.label}>{scene.num}. {scene.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
