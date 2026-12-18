import { useEffect } from "preact/hooks";

function parseLines(spec: string) {
  const lines = new Set<number>();

  for (const part of spec.split(",")) {
    const [from, to = from] = part.trim().split("-").map(Number);
    for (let line = from; line <= to; line++) lines.add(line);
  }

  return lines;
}

export default function CodeWalkSpy({ target }: { target: string }) {
  useEffect(() => {
    const figure = document.getElementById(target);
    if (!figure) return;

    const pre = figure.querySelector("pre");
    const lines = [...figure.querySelectorAll<HTMLElement>("pre .line")];
    const steps = [...figure.querySelectorAll<HTMLElement>("[data-lines]")];
    if (steps.length === 0) return;

    const reduceMotion = globalThis.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let current: HTMLElement | null = null;

    const apply = (step: HTMLElement) => {
      if (step === current) return;
      current = step;

      const active = parseLines(step.dataset.lines ?? "");
      figure.setAttribute("data-walking", "");
      lines.forEach((line, index) => {
        line.toggleAttribute("data-on", active.has(index + 1));
      });
      steps.forEach((other) => {
        other.toggleAttribute("data-current", other === step);
      });

      const first = lines.find((line) => line.hasAttribute("data-on"));
      if (!pre || !first || pre.scrollHeight <= pre.clientHeight + 1) return;

      const offset = first.getBoundingClientRect().top -
        pre.getBoundingClientRect().top;
      pre.scrollTo({
        top: pre.scrollTop + offset - 8,
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
    };

    const observer = new IntersectionObserver((entries) => {
      const hit = entries.find((entry) => entry.isIntersecting);
      if (hit) apply(hit.target as HTMLElement);
    }, { rootMargin: "-45% 0px -45% 0px" });

    const listeners = steps.map((step) => {
      const onSelect = () => apply(step);
      for (const type of ["pointerenter", "focusin", "click"]) {
        step.addEventListener(type, onSelect);
      }
      observer.observe(step);
      return () => {
        for (const type of ["pointerenter", "focusin", "click"]) {
          step.removeEventListener(type, onSelect);
        }
      };
    });

    apply(steps[0]);

    return () => {
      observer.disconnect();
      listeners.forEach((remove) => remove());
    };
  }, [target]);

  return null;
}
