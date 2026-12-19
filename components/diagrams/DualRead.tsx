import FanJoin, { type FanFlow } from "./FanJoin.tsx";

const DUAL_READ: FanFlow = {
  captions: ["The old app", "Same read, two paths", "Ramped from 1%"],
  description:
    "Airbnb's Rails app, Monorail, sends the same read two ways: straight to the database as before, and through the new home service. The two answers are compared, starting with 1% of traffic and ramping up to all of it.",
  heading: "Moving one read without breaking it",
  rows: [{ text: "To the database" }, {
    text: "Via the home service",
    tone: "focal",
  }],
  source: { text: "Monorail" },
  target: { text: "Compare answers" },
  widths: [90, 170, 130],
};

export default function DualRead() {
  return <FanJoin flow={DUAL_READ} />;
}
