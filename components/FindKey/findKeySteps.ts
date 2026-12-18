export interface LeafSlot {
  key: number;
  title: string;
}

export interface InternalSlot {
  key: number;
  child: number;
}

export interface LeafPage {
  kind: "leaf";
  slots: LeafSlot[];
}

export interface InternalPage {
  kind: "internal";
  slots: InternalSlot[];
  rightSibling: number;
}

export type Page = LeafPage | InternalPage;

export interface Step {
  page: number;
  visited: number[];
  slot: number | "right" | null;
  outcome: "read" | "next" | "down" | "right" | "leaf" | "found" | "missing";
  lines: string;
  text: string;
}

export interface Preset {
  id: number;
  title: string;
}

export interface SlotMark {
  passed: boolean;
  focal: boolean;
}

export interface Comparison {
  expression: string;
  verdict: string;
}

export interface Descent {
  page: number;
  slot: number | "right";
  child: number;
}

const FIRST_ID = 359767;

const TITLES = [
  "Python",
  "Python Meetup Day",
  "Mark Lutz's Python Advocacy Page",
  "A Conversation with Guido van Rossum",
  "Charming Python",
  "Python Squeezes the Web",
  "Proper XML Output in Python",
  "A Tour of 4Suite",
  "Interview of Guido van Rossum",
  "Why Python?",
  "Python Programming Language",
  "An Interview with Guido van Rossum",
  "Python Enhancement Proposals (PEPs)",
  "Simplified Exception Identification in Python",
  "Python: Yes, You Should Be Using It!",
  "Using Mix-ins with Python",
  "Embedding Python in Multi-Threaded C/C++ Applications",
  "Linux Journal Python Interview",
  "Developing GNOME Application with Python",
  "Python Persistence Management",
  "Make Python Run as Fast as C with Psyco",
  "Text Processing in Python",
  "Python Language Reference Manual",
  "Free Python books",
  "An Introduction to Python",
  "Sams Teach Yourself Python in 24 Hours",
  "XML Processing with Python",
];

export const ALL_IDS = TITLES.map((_, offset) => FIRST_ID + offset);

export const ROOT = 14;

export const LEVELS: number[][] = [
  [14],
  [5, 9, 13],
  [2, 3, 4, 6, 7, 8, 10, 11, 12],
];

export const ROW_LABELS = ["Root", "Middle pages", "Leaves"];

export const PRESETS: Preset[] = [359767, 359771, 359776, 359793].map((id) => ({
  id,
  title: titleOf(id),
}));

function titleOf(id: number) {
  return TITLES[id - FIRST_ID];
}

function leaf(first: number): LeafPage {
  const slots = [0, 1, 2].map((offset) => ({
    key: first + offset,
    title: titleOf(first + offset),
  }));

  return { kind: "leaf", slots };
}

function internal(
  pairs: [number, number][],
  rightSibling: number,
): InternalPage {
  const slots = pairs.map(([key, child]) => ({ key, child }));

  return { kind: "internal", slots, rightSibling };
}

export const TREE: Record<number, Page> = {
  2: leaf(359767),
  3: leaf(359770),
  4: leaf(359773),
  6: leaf(359776),
  7: leaf(359779),
  8: leaf(359782),
  10: leaf(359785),
  11: leaf(359788),
  12: leaf(359791),
  5: internal([[359770, 2], [359773, 3]], 4),
  9: internal([[359779, 6], [359782, 7]], 8),
  13: internal([[359788, 10], [359791, 11]], 12),
  14: internal([[359776, 5], [359785, 9]], 13),
};

export function keyRange(page: LeafPage) {
  const first = page.slots[0].key;
  const last = page.slots[page.slots.length - 1].key;

  return `${first}–${last}`;
}

export function lineLabel(lines: string) {
  if (lines === "search") return "search, the leaf loop";

  return `findLeaf, lines ${lines.replace("-", "–")}`;
}

function internalSteps(
  pageNo: number,
  page: InternalPage,
  target: number,
  visited: number[],
) {
  const steps: Step[] = [];
  const base = { page: pageNo, visited: [...visited] };

  steps.push({
    ...base,
    slot: null,
    outcome: "read",
    lines: "6-11",
    text: `Page ${pageNo} isn't a leaf, so the search looks at its keys.`,
  });

  for (const [index, slot] of page.slots.entries()) {
    if (target < slot.key) {
      steps.push({
        ...base,
        slot: index,
        outcome: "down",
        lines: "19-25",
        text:
          `${target} is less than ${slot.key}, so it goes down to page ${slot.child}.`,
      });

      return { steps, next: slot.child };
    }

    steps.push({
      ...base,
      slot: index,
      outcome: "next",
      lines: "19-25",
      text:
        `${target} isn't less than ${slot.key}, so it moves right to the next key.`,
    });
  }

  steps.push({
    ...base,
    slot: "right",
    outcome: "right",
    lines: "30-32",
    text:
      `None of the keys is bigger than ${target}, so it follows right_sibling down to page ${page.rightSibling}.`,
  });

  return { steps, next: page.rightSibling };
}

function leafSteps(
  pageNo: number,
  page: LeafPage,
  target: number,
  visited: number[],
) {
  const steps: Step[] = [];
  const base = { page: pageNo, visited: [...visited], lines: "search" };
  const missing =
    `${target} isn't on this page, so link ${target} isn't in the tree.`;

  steps.push({
    ...base,
    slot: null,
    outcome: "leaf",
    lines: "6-11",
    text: `Page ${pageNo} is a leaf, so findLeaf hands back page ${pageNo}.`,
  });

  for (const [index, slot] of page.slots.entries()) {
    if (slot.key === target) {
      steps.push({
        ...base,
        slot: index,
        outcome: "found",
        text: `${target} is the key, and its value is “${slot.title}”.`,
      });

      return steps;
    }

    if (slot.key > target) {
      steps.push({ ...base, slot: index, outcome: "missing", text: missing });

      return steps;
    }

    steps.push({
      ...base,
      slot: index,
      outcome: "next",
      text: `${slot.key} is smaller, so it keeps going.`,
    });
  }

  steps.push({ ...base, slot: null, outcome: "missing", text: missing });

  return steps;
}

export function buildSteps(target: number): Step[] {
  const steps: Step[] = [];
  const visited: number[] = [];
  let pageNo = ROOT;

  while (true) {
    visited.push(pageNo);
    const page = TREE[pageNo];

    if (page.kind === "leaf") {
      return [...steps, ...leafSteps(pageNo, page, target, visited)];
    }

    const found = internalSteps(pageNo, page, target, visited);
    steps.push(...found.steps);
    pageNo = found.next;
  }
}

export function markFor(
  steps: Step[],
  index: number,
  page: number,
  slot: number | "right",
  slotCount: number,
): SlotMark {
  const idle = { passed: false, focal: false };
  const last = steps.slice(0, index + 1).findLast((step) => step.page === page);
  if (!last) return idle;

  const position = slot === "right" ? slotCount : slot;
  const reached = last.slot === "right"
    ? slotCount
    : last.slot ?? (last.outcome === "missing" ? slotCount + 1 : -1);
  const current = last === steps[index];

  return {
    passed: position < reached,
    focal: current && position === reached,
  };
}

export function descents(steps: Step[], index: number): Descent[] {
  const found: Descent[] = [];

  for (let at = 0; at <= index && at < steps.length - 1; at++) {
    const { page, slot, outcome } = steps[at];
    if (slot === null) continue;
    if (outcome !== "down" && outcome !== "right") continue;

    found.push({ page, slot, child: steps[at + 1].page });
  }

  return found;
}

export function comparisonFor(step: Step, target: number): Comparison | null {
  if (step.slot === null) return null;
  if (step.slot === "right") {
    return { expression: "none bigger", verdict: "" };
  }

  const page = TREE[step.page];
  const key = page.slots[step.slot].key;

  if (page.kind === "internal") {
    const verdict = step.outcome === "down" ? "yes" : "no";

    return { expression: `${target} < ${key}?`, verdict };
  }

  if (step.outcome === "missing") {
    return { expression: `${target} < ${key}`, verdict: "stop" };
  }

  const verdict = step.outcome === "found" ? "yes" : "no";

  return { expression: `${target} = ${key}?`, verdict };
}
