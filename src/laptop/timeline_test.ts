import { assert, assertAlmostEquals, assertEquals } from "@std/assert";
import type { LaptopScreen } from "@/src/types.ts";
import {
  clickAgeAt,
  cursorAt,
  interpolate,
  OPEN_STILL_TIME,
  poseAt,
  railStopsAt,
  scrolledAt,
  SHOT_STILL_TIME,
  shotFrameAt,
  shotProgressAt,
  SHUT_TIME,
  stepStartsAt,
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

const WALKTHROUGH: LaptopScreen[] = [
  { name: "Browse", shot: { click: true, h: 1950, w: 1600 }, src: "home" },
  { name: "Browse", shot: { click: true, h: 2700, w: 1600 }, src: "arts" },
  { name: "Search", shot: { h: 900, w: 1600 }, src: "typed" },
  { name: "Search", shot: { h: 2630, scroll: 0.55, w: 1600 }, src: "results" },
];

Deno.test("each shot runs from start to end while it holds the screen", () => {
  const hold = tourEnd(1) - TOUR_STILL_TIME;
  const thirdShot = TOUR_STILL_TIME + 2 * hold;

  assertAlmostEquals(shotProgressAt(0, 0), 0);
  assertAlmostEquals(shotProgressAt(thirdShot, 1), 1);
  assertAlmostEquals(shotProgressAt(thirdShot, 2), 0, 1e-9);
  assertAlmostEquals(shotProgressAt(thirdShot + hold / 2, 2), 0.5);
  assertAlmostEquals(shotProgressAt(tourEnd(4), 3), 1);
});

Deno.test("a clicked shot holds longer before the next screen blends in", () => {
  const hold = tourEnd(1) - TOUR_STILL_TIME;
  const time = TOUR_STILL_TIME + 0.8 * hold;

  assert(tourScreenAt(time, 4).blend > 0);
  assertEquals(tourScreenAt(time, 4, [true]).blend, 0);
  assert(tourScreenAt(time + 0.1 * hold, 4, [true]).blend > 0);
});

Deno.test("the cursor travels to its target, then rests", () => {
  const path = { from: { x: 0.6, y: 0.8 }, to: { x: 0.2, y: 0.4 } };
  const halfway = cursorAt(path, 0.35);

  assertEquals(cursorAt(path, 0), path.from);
  assertAlmostEquals(halfway.x, 0.4);
  assertAlmostEquals(halfway.y, 0.6);
  assertAlmostEquals(cursorAt(path, 0.7).x, path.to.x);
  assertAlmostEquals(cursorAt(path, 1).y, path.to.y);
  assertEquals(cursorAt({ to: path.to }, 0), path.to);
});

Deno.test("the click ring spreads after the cursor rests and ends before the shot does", () => {
  assertEquals(clickAgeAt(0.7), 0);
  assertAlmostEquals(clickAgeAt(0.84), 0.5);
  assertEquals(clickAgeAt(0.95), 1);
});

Deno.test("a shot scrolls to its depth, then rests", () => {
  assertEquals(scrolledAt(0.55, 0.1), 0);
  assertAlmostEquals(scrolledAt(0.55, 0.425), 0.275);
  assertAlmostEquals(scrolledAt(0.55, 0.75), 0.55);
  assertAlmostEquals(scrolledAt(0.55, 1), 0.55);
});

Deno.test("a frame holds only what its shot asks for", () => {
  const to = { x: 0.2, y: 0.4 };
  const page = { h: 900, w: 1600 };

  assertEquals(shotFrameAt(undefined, 0.84), {
    clickAge: 0,
    cursor: undefined,
    scrolled: 0,
  });
  assertEquals(shotFrameAt({ ...page, cursor: { to } }, 0.84).clickAge, 0);
  assertEquals(shotFrameAt({ ...page, cursor: { to } }, 0.84).cursor, to);
  assert(shotFrameAt({ ...page, click: true }, 0.84).clickAge > 0);
});

Deno.test("the lazy laptop modules never import the timeline", async () => {
  const lazyModules = ["scene.ts", "screen.ts"].map((name) =>
    Deno.readTextFile(new URL(name, import.meta.url))
  );

  for (const source of await Promise.all(lazyModules)) {
    assert(!source.includes("timeline.ts"));
  }
});

Deno.test("the second step starts halfway through the blend into its first shot", () => {
  const starts = stepStartsAt(WALKTHROUGH);
  const time = starts[0] * tourEnd(WALKTHROUGH.length);
  const { blend, index } = tourScreenAt(time, WALKTHROUGH.length, [true, true]);

  assertEquals(starts.length, 1);
  assertEquals(index, 1);
  assertAlmostEquals(blend, 0.5);
});

Deno.test("the still walkthrough shows the first shot with the cursor at rest", () => {
  const progress = shotProgressAt(SHOT_STILL_TIME, 0);
  const target = { x: 0.2, y: 0.4 };

  assertEquals(tourScreenAt(SHOT_STILL_TIME, 4), { blend: 0, index: 0 });
  assertAlmostEquals(
    cursorAt({ from: { x: 1, y: 1 }, to: target }, progress).x,
    target.x,
  );
  assertAlmostEquals(clickAgeAt(progress), 0);
});

Deno.test("every step starts halfway through the blend into its own shot", () => {
  const screens = ["Endpoints", "Requests", "Script", "Reports"].map((
    name,
  ) => ({
    name,
    shot: { click: true, h: 1000, w: 1600 },
    src: name,
  }));
  const clicks = screens.map(() => true);

  const starts = stepStartsAt(screens);
  const frames = starts.map((start) =>
    tourScreenAt(start * tourEnd(screens.length), screens.length, clicks)
  );

  assertEquals(frames.map(({ index }) => index), [0, 1, 2]);
  frames.forEach(({ blend }) => assertAlmostEquals(blend, 0.5));
});

Deno.test("the rail reaches each step's caption when that step starts", () => {
  const starts = [0.4, 0.6, 0.8];
  const stops = railStopsAt(starts, [0, 100, 200, 300], 400);
  const played = [0, ...starts, 1];
  const rail = [0, ...stops, 1];

  [0.3, 0.55, 0.8].forEach((stop, index) =>
    assertAlmostEquals(stops[index], stop)
  );
  assertAlmostEquals(interpolate(0.5, played, rail), 0.425);
  assertAlmostEquals(interpolate(0.425, rail, played), 0.5);
  assertAlmostEquals(interpolate(0, played, rail), 0);
  assertAlmostEquals(interpolate(1, played, rail), 1);
});

Deno.test("the rail follows the timing alone with two steps or with no height", () => {
  const starts = [0.4, 0.6, 0.8];

  assertEquals(railStopsAt([0.6], [0, 235], 338), [0.6]);
  assertEquals(railStopsAt(starts, [0, 100, 200, 300], 0), starts);
  assertEquals(railStopsAt(starts, [0, 0, 0, 0], 400), starts);
});
