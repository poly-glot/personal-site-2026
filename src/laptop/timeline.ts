import type {
  CursorPath,
  LaptopPose,
  LaptopScreen,
  LaptopShot,
  LaptopShotFrame,
  LaptopTourFrame,
  Point,
} from "@/src/types.ts";

const BACK_HOLD_END = 1.2;
const TURN_END = 2.7;
const FRONT_HOLD_END = 5.6;
const CLOSE_END = 7.3;
const SLEEP_FADE = 0.5;
const SLEEP_TAIL = 0.6;
const OPEN_ANGLE = (104 * Math.PI) / 180;
const DRIFT = 0.05;
const WAKE_END = 0.5;
const WAKE_BASE = 0.45;
const SCREEN_LIT_FROM = 0.12;
const SCREEN_LIT_TO = 0.6;
const START_AT_VIEWPORT = 0.5;
const SCREEN_HOLD = 1.6;
const BLEND_FROM = 0.75;
const BLEND_FROM_AFTER_CLICK = 0.86;
const CLICK_FROM = 0.76;
const CLICK_TO = 0.92;
const CURSOR_REST = 0.7;
const SCROLL_FROM = 0.1;
const SCROLL_TO = 0.75;

export const SHUT_TIME = CLOSE_END + SLEEP_TAIL;
export const OPEN_STILL_TIME = 4.2;
export const TOUR_STILL_TIME = TURN_END;
export const SHOT_STILL_TIME = TURN_END + SCREEN_HOLD * CURSOR_REST;

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

function span(time: number, start: number, end: number): number {
  return clamp((time - start) / (end - start), 0, 1);
}

function smoothstep(value: number, low: number, high: number): number {
  const amount = span(value, low, high);
  return amount * amount * (3 - 2 * amount);
}

function easeInOut(amount: number): number {
  return amount < 0.5
    ? 4 * amount * amount * amount
    : 1 - Math.pow(-2 * amount + 2, 3) / 2;
}

export function poseAt(time: number): LaptopPose {
  const turn = easeInOut(span(time, BACK_HOLD_END, TURN_END));
  const drift = span(time, TURN_END, FRONT_HOLD_END) * DRIFT;
  const closing = easeInOut(span(time, FRONT_HOLD_END, CLOSE_END));
  const lidAngle = OPEN_ANGLE * (1 - closing);

  return {
    drift,
    lidAngle,
    lit: smoothstep(lidAngle, SCREEN_LIT_FROM, SCREEN_LIT_TO),
    sleep: 1 - smoothstep(time, CLOSE_END - SLEEP_FADE, CLOSE_END + SLEEP_TAIL),
    turn,
    wake: WAKE_BASE + (1 - WAKE_BASE) * smoothstep(time, 0, WAKE_END),
  };
}

export function timeAt(sectionTop: number, viewportHeight: number): number {
  const startTop = viewportHeight * START_AT_VIEWPORT;
  return SHUT_TIME * clamp((startTop - sectionTop) / startTop, 0, 1);
}

export function tourEnd(screens: number): number {
  return TURN_END + screens * SCREEN_HOLD;
}

export function tourPoseAt(time: number): LaptopPose {
  return poseAt(Math.min(time, FRONT_HOLD_END));
}

function blendFrom(clicked: boolean | undefined): number {
  return clicked ? BLEND_FROM_AFTER_CLICK : BLEND_FROM;
}

export function tourScreenAt(
  time: number,
  screens: number,
  clicks: readonly boolean[] = [],
): LaptopTourFrame {
  const last = screens - 1;
  const position = clamp((time - TURN_END) / SCREEN_HOLD, 0, screens);
  const index = Math.min(Math.floor(position), last);
  const blend = index === last
    ? 0
    : smoothstep(position - index, blendFrom(clicks[index]), 1);

  return { blend, index };
}

export function tourTimeAt(
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number,
  screens: number,
): number {
  const startTop = viewportHeight * START_AT_VIEWPORT;
  const pinned = Math.max(sectionHeight - viewportHeight, 1);
  const turning = clamp((startTop - sectionTop) / startTop, 0, 1);
  const touring = clamp(-sectionTop / pinned, 0, 1);

  return TURN_END * turning + (tourEnd(screens) - TURN_END) * touring;
}

export function stepStartsAt(screens: readonly LaptopScreen[]): number[] {
  const end = tourEnd(screens.length);

  return screens.slice(1).flatMap(({ name }, index) => {
    const previous = screens[index];
    if (previous.name === name) return [];

    const halfBlended = (blendFrom(previous.shot?.click) + 1) / 2;
    return (TURN_END + SCREEN_HOLD * (index + halfBlended)) / end;
  });
}

export function railStopsAt(
  starts: readonly number[],
  tops: readonly number[],
  railHeight: number,
): readonly number[] {
  const lastStart = starts[starts.length - 1];
  const lastTop = tops[tops.length - 1];
  const stops = tops.slice(1).map((top) =>
    lastStart - (lastTop - top) / railHeight
  );
  const descending = [...stops, 1].every((stop, index) =>
    stop > (stops[index - 1] ?? 0)
  );

  return descending ? stops : starts;
}

export function interpolate(
  value: number,
  from: readonly number[],
  to: readonly number[],
): number {
  const passed = from.findLastIndex((knot) => knot <= value);
  const start = clamp(passed, 0, from.length - 2);
  const amount = span(value, from[start], from[start + 1]);

  return to[start] + (to[start + 1] - to[start]) * amount;
}

export function shotProgressAt(time: number, index: number): number {
  return clamp((time - TURN_END) / SCREEN_HOLD - index, 0, 1);
}

export function cursorAt({ from, to }: CursorPath, progress: number): Point {
  const start = from ?? to;
  const moved = smoothstep(progress, 0, CURSOR_REST);

  return {
    x: start.x + (to.x - start.x) * moved,
    y: start.y + (to.y - start.y) * moved,
  };
}

export function clickAgeAt(progress: number): number {
  return span(progress, CLICK_FROM, CLICK_TO);
}

export function scrolledAt(depth: number, progress: number): number {
  return depth * smoothstep(progress, SCROLL_FROM, SCROLL_TO);
}

export function shotFrameAt(
  shot: LaptopShot | undefined,
  progress: number,
): LaptopShotFrame {
  return {
    clickAge: shot?.click ? clickAgeAt(progress) : 0,
    cursor: shot?.cursor && cursorAt(shot.cursor, progress),
    scrolled: scrolledAt(shot?.scroll ?? 0, progress),
  };
}
