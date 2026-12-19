import type { ComponentChildren } from "preact";
import SectionEyebrow from "@/components/SectionEyebrow/SectionEyebrow.tsx";
import StoryStage from "@/islands/StoryStage.tsx";
import styles from "./Scene.module.css";

interface SceneProps {
  children: ComponentChildren;
  bleed?: boolean;
  enlargeable?: boolean;
  label: string;
  num: string;
  side: "left" | "right";
  steps?: string[];
  title: string;
  visual?: ComponentChildren;
  wide?: boolean;
}

export default function Scene(
  {
    bleed,
    children,
    enlargeable = true,
    label,
    num,
    side,
    steps,
    title,
    visual,
    wide,
  }: SceneProps,
) {
  const sideClass = wide
    ? styles.wide
    : side === "left"
    ? styles.textLeft
    : styles.textRight;
  const tone = Number(num) % 2 === 1 ? "black" : "graphite";
  const canEnlarge = enlargeable && visual !== undefined;
  const id = `scene-${num}`;

  return (
    <section
      class={`${styles.scene} ${sideClass}`}
      data-scene
      id={id}
    >
      <div class={styles.text} data-story-text>
        <a class={styles.anchor} href={`#${id}`}>
          <SectionEyebrow
            num={`${num}.`}
            label={label}
            variant="sans"
            align="baseline"
            numTone="muted"
            rule={false}
          />
        </a>
        <h2 class={`${styles.title} display`}>{title}</h2>
        <div class={styles.body}>{children}</div>
      </div>
      {(steps !== undefined || visual !== undefined) && (
        <div
          class={styles.stageSlot}
          data-stage-slot
          data-theme="dark"
          data-tone={tone}
        >
          <div class={styles.stageSticky}>
            <StoryStage
              bleed={bleed}
              enlargeable={canEnlarge}
              glyph={num}
              steps={steps}
              tone={tone}
            >
              {visual !== undefined && (
                <div
                  class={canEnlarge
                    ? `${styles.visual} ${styles.reservedBand}`
                    : styles.visual}
                >
                  {visual}
                </div>
              )}
              {canEnlarge && (
                <dialog
                  aria-label={`${label}: enlarged view`}
                  class={styles.dialog}
                >
                  <form class={styles.dialogTools} method="dialog">
                    <button class={styles.close} type="submit">Close</button>
                  </form>
                  <div class={styles.dialogBody}>{visual}</div>
                </dialog>
              )}
            </StoryStage>
          </div>
        </div>
      )}
    </section>
  );
}
