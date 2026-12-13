import { assert, assertAlmostEquals, assertEquals } from "@std/assert";
import {
  OPEN_STILL_TIME,
  poseAt,
  SHUT_TIME,
  timeAt,
  TOUR_STILL_TIME,
  tourEnd,
  tourPoseAt,
  tourScreenAt,
  tourTimeAt,
} from "./timeline.ts";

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

Deno.test("the tour turns the laptop before the scene pins, then shows each screen in turn", () => {
  const screens = 4;
  const atPin = tourTimeAt(0, 1700, 1000, screens);
  const atEnd = tourTimeAt(-700, 1700, 1000, screens);

  assertAlmostEquals(tourTimeAt(500, 1700, 1000, screens), 0);
  assertAlmostEquals(atPin, TOUR_STILL_TIME);
  assertAlmostEquals(atEnd, tourEnd(screens));
  assertEquals(tourScreenAt(atPin, screens), { blend: 0, index: 0 });
  assertEquals(tourScreenAt(atEnd, screens), { blend: 0, index: 3 });
  assertEquals(tourScreenAt((atPin + atEnd) / 2, screens).index, 2);
  assert(tourPoseAt(atEnd).lidAngle > 1.5);
});
