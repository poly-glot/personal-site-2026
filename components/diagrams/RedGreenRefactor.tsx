import ChipRow, { type ChipFlow } from "./ChipRow.tsx";

const RED_GREEN_REFACTOR: ChipFlow = {
  description:
    "The three steps of test-driven development. Red is a test that fails. Green is just enough code to make it pass. Refactor is tidying the code while the tests still pass.",
  heading: "One round of test-driven development",
  steps: [
    { caption: "Red", text: "A test that fails" },
    { caption: "Green", text: "Code that passes" },
    { caption: "Refactor", text: "Tidier code" },
  ],
};

export default function RedGreenRefactor() {
  return <ChipRow flow={RED_GREEN_REFACTOR} />;
}
