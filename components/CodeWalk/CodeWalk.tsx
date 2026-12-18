import { type ComponentChildren, type VNode } from "preact";
import { toChildArray } from "preact";
import CodeWalkSpy from "@/islands/CodeWalkSpy.tsx";
import styles from "./CodeWalk.module.css";

interface CodeWalkProps {
  id: string;
  label?: string;
  children?: ComponentChildren;
}

interface StepProps {
  lines: string;
  children?: ComponentChildren;
}

function stepLabel(lines: string) {
  const ranges = lines.split(",").map((range) => range.trim());
  const plural = ranges.length > 1 || ranges[0].includes("-");

  return `${plural ? "Lines" : "Line"} ${
    ranges.join(", ").replaceAll("-", "–")
  }`;
}

export function Step({ lines, children }: StepProps) {
  return (
    <li class={styles.step} data-lines={lines}>
      <button type="button" class={`${styles.label} mono`}>
        {stepLabel(lines)}
      </button>
      <div class={styles.note}>{children}</div>
    </li>
  );
}

export function CodeWalk({ id, label, children }: CodeWalkProps) {
  const nodes = toChildArray(children);
  const isStep = (node: unknown) => (node as VNode).type === Step;
  const steps = nodes.filter(isStep);
  const code = nodes.filter((node) => !isStep(node));

  return (
    <div class={styles.frame}>
      <figure id={id} class={styles.walk}>
        {label && (
          <figcaption class={`${styles.caption} mono`}>{label}</figcaption>
        )}
        <div class={styles.pane}>{code}</div>
        <ol class={styles.steps}>{steps}</ol>
        <CodeWalkSpy target={id} />
      </figure>
    </div>
  );
}
