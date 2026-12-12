import type { ComponentChildren } from "preact";
import type { StoryFigure } from "@/src/types.ts";
import SectionEyebrow from "@/components/SectionEyebrow/SectionEyebrow.tsx";
import StoryStage from "@/islands/StoryStage.tsx";
import styles from "./Scene.module.css";

interface SceneProps {
  children: ComponentChildren;
  bleed?: boolean;
  enlargeable?: boolean;
  figure?: StoryFigure;
  label: string;
  num: string;
  row?: boolean;
  side: "left" | "right";
  title: string;
  visual?: ComponentChildren;
}

export default function Scene(
  {
    bleed,
    children,
    enlargeable = true,
    figure,
    label,
    num,
    row,
    side,
    title,
    visual,
  }: SceneProps,
) {
  const sideClass = side === "left" ? styles.textLeft : styles.textRight;
  const tone = Number(num) % 2 === 1 ? "black" : "graphite";
  const canEnlarge = enlargeable && visual !== undefined;

  return (
    <section
      class={`${styles.scene} ${sideClass}${row ? ` ${styles.inRow}` : ""}`}
      data-scene
      id={`scene-${num}`}
    >
      <div class={styles.text} data-story-text>
        <SectionEyebrow
          num={`${num}.`}
          label={label}
          variant="sans"
          align="baseline"
          numTone="muted"
          rule={false}
        />
        <h2 class={`${styles.title} display`}>{title}</h2>
        <div class={styles.body}>{children}</div>
      </div>
      {(figure !== undefined || visual !== undefined) && (
        <div class={styles.stageSlot}>
          <div class={styles.stageSticky}>
            <StoryStage
              bleed={bleed}
              enlargeable={canEnlarge}
              figure={figure}
              glyph={num}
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
                <dialog aria-label={`${label}: diagram`} class={styles.dialog}>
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
