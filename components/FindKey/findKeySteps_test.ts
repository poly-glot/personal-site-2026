import { assertEquals } from "@std/assert";
import {
  ALL_IDS,
  buildSteps,
  comparisonFor,
  descents,
  markFor,
  type Step,
} from "./findKeySteps.ts";

function path(steps: Step[]) {
  return steps.map((step) => step.page).filter((page, index, pages) =>
    page !== pages[index - 1]
  );
}

function ending(target: number) {
  const steps = buildSteps(target);
  const last = steps[steps.length - 1];

  return { steps, last };
}

Deno.test("an equal key goes right, so 359776 goes root, 9, 6 and sits at slot 0", () => {
  const { steps, last } = ending(359776);

  assertEquals(path(steps), [14, 9, 6]);
  assertEquals(last.outcome, "found");
  assertEquals(last.slot, 0);
});

Deno.test("359767 goes 14, 5, 2 and is found", () => {
  const { steps, last } = ending(359767);

  assertEquals(path(steps), [14, 5, 2]);
  assertEquals(last.outcome, "found");
});

Deno.test("359793 falls off the end twice and is found at slot 2 of page 12", () => {
  const { steps, last } = ending(359793);
  const rights = steps.filter((step) => step.outcome === "right");

  assertEquals(path(steps), [14, 13, 12]);
  assertEquals(rights.map((step) => step.page), [14, 13]);
  assertEquals(last.outcome, "found");
  assertEquals(last.slot, 2);
});

Deno.test("359771 goes 14, 5, 3 and is found at slot 1", () => {
  const { steps, last } = ending(359771);

  assertEquals(path(steps), [14, 5, 3]);
  assertEquals(last.outcome, "found");
  assertEquals(last.slot, 1);
});

Deno.test("359800 runs off the end of page 12 and is missing", () => {
  const { last } = ending(359800);

  assertEquals(last.page, 12);
  assertEquals(last.outcome, "missing");
  assertEquals(last.slot, null);
});

Deno.test("359766 is missing on page 2 at its first slot", () => {
  const { last } = ending(359766);

  assertEquals(last.page, 2);
  assertEquals(last.outcome, "missing");
  assertEquals(last.slot, 0);
});

Deno.test("every one of the 27 keys is found", () => {
  const outcomes = ALL_IDS.map((id) => ending(id).last.outcome);

  assertEquals(ALL_IDS.length, 27);
  assertEquals(outcomes.every((outcome) => outcome === "found"), true);
});

Deno.test("visited grows by the current page and the first step is the root", () => {
  const { steps } = ending(359776);

  assertEquals(steps[0].visited, [14]);
  assertEquals(
    steps[0].text,
    "Page 14 isn't a leaf, so the search looks at its keys.",
  );
  assertEquals(steps[steps.length - 1].visited, [14, 9, 6]);
});

Deno.test("a descent runs from the chosen slot to the child page", () => {
  const { steps } = ending(359771);
  const last = steps.length - 1;

  assertEquals(descents(steps, 0), []);
  assertEquals(descents(steps, last), [
    { page: 14, slot: 0, child: 5 },
    { page: 5, slot: 1, child: 3 },
  ]);
});

Deno.test("the compared slot is marked focal and the ones before it are passed", () => {
  const { steps } = ending(359771);
  const onLeaf = steps.length - 1;

  assertEquals(markFor(steps, onLeaf, 5, 0, 2).passed, true);
  assertEquals(markFor(steps, onLeaf, 3, 1, 3).focal, true);
  assertEquals(markFor(steps, onLeaf, 14, 0, 2).focal, false);
});

Deno.test("the comparison reads no then yes on an internal page", () => {
  const { steps } = ending(359776);
  const says = steps.map((step) => comparisonFor(step, 359776));

  assertEquals(says[1], { expression: "359776 < 359776?", verdict: "no" });
  assertEquals(says[2], { expression: "359776 < 359785?", verdict: "yes" });
});

Deno.test("the comparison on the right_sibling cell says none bigger", () => {
  const { steps } = ending(359793);
  const right = steps.find((step) => step.outcome === "right")!;

  assertEquals(comparisonFor(right, 359793)?.expression, "none bigger");
});

Deno.test("the comparison on a leaf says yes on a match and stop on an overshoot", () => {
  const found = ending(359776).last;
  const missing = ending(359766).last;

  assertEquals(comparisonFor(found, 359776), {
    expression: "359776 = 359776?",
    verdict: "yes",
  });
  assertEquals(comparisonFor(missing, 359766), {
    expression: "359766 < 359767",
    verdict: "stop",
  });
});
