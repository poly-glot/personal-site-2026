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

export const SHUT_TIME = CLOSE_END + SLEEP_TAIL;
export const OPEN_STILL_TIME = 4.2;

export interface LaptopPose {
  drift: number;
  lidAngle: number;
  lit: number;
  sleep: number;
  turn: number;
  wake: number;
}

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
