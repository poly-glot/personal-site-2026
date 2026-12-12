export interface KeyCap {
  label: string;
  units: number;
}

export interface KeyRow {
  depth: number;
  keys: KeyCap[];
}

export const FUNCTION_ROW_DEPTH = 0.1;
export const KEY_ROW_DEPTH = 0.185;

const FUNCTION_KEY_UNITS = 14.5 / 14;
const FUNCTION_KEYS = [
  "esc",
  ...Array.from({ length: 12 }, (_, index) => `F${index + 1}`),
  "",
];

function cap(label: string, units: number): KeyCap {
  return { label, units };
}

function letters(labels: string): KeyCap[] {
  return [...labels].map((label) => cap(label, 1));
}

export const KEY_ROWS: readonly KeyRow[] = [
  {
    depth: FUNCTION_ROW_DEPTH,
    keys: FUNCTION_KEYS.map((label) => cap(label, FUNCTION_KEY_UNITS)),
  },
  {
    depth: KEY_ROW_DEPTH,
    keys: [...letters("`1234567890-="), cap("delete", 1.5)],
  },
  {
    depth: KEY_ROW_DEPTH,
    keys: [cap("tab", 1.5), ...letters("QWERTYUIOP[]\\")],
  },
  {
    depth: KEY_ROW_DEPTH,
    keys: [cap("caps", 1.75), ...letters("ASDFGHJKL;'"), cap("return", 1.75)],
  },
  {
    depth: KEY_ROW_DEPTH,
    keys: [cap("shift", 2.25), ...letters("ZXCVBNM,./"), cap("shift", 2.25)],
  },
  {
    depth: KEY_ROW_DEPTH,
    keys: [
      cap("fn", 1),
      cap("⌃", 1),
      cap("⌥", 1),
      cap("⌘", 1.25),
      cap("", 5),
      cap("⌘", 1.25),
      cap("⌥", 1),
      cap("◀", 1),
      cap("▲▼", 1),
      cap("▶", 1),
    ],
  },
];
