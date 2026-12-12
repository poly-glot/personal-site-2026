import { assert, assertAlmostEquals } from "@std/assert";
import { OPEN_STILL_TIME, poseAt, SHUT_TIME, timeAt } from "./timeline.ts";

Deno.test("the lid is shut when the brief fills the screen", () => {
  const time = timeAt(0, 1000);
  const pose = poseAt(time);

  assertAlmostEquals(time, SHUT_TIME);
  assertAlmostEquals(pose.lidAngle, 0);
  assertAlmostEquals(pose.sleep, 0);
});

Deno.test("the lid is open with the screen lit at the start of the scroll", () => {
  const pose = poseAt(timeAt(500, 1000));

  assert(pose.lidAngle > 1.5);
  assertAlmostEquals(pose.lit, 1);
});

Deno.test("the animation starts with the brief halfway up the screen", () => {
  assertAlmostEquals(timeAt(500, 1000), 0);
  assertAlmostEquals(timeAt(250, 1000), SHUT_TIME / 2);
});

Deno.test("the still frame shows the screen open", () => {
  assert(poseAt(OPEN_STILL_TIME).lidAngle > 0.5);
});
