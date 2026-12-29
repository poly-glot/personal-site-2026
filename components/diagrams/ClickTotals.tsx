import ChipRow, { type ChipFlow } from "./ChipRow.tsx";

const CLICK_TOTALS: ChipFlow = {
  description:
    "Every click is already in CloudFront's log. A nightly job adds up the clicks from the day before and saves the daily totals, which are what you see in Shorten.",
  heading: "How Shorten counts clicks",
  steps: [
    { caption: "Has every click", text: "CloudFront log" },
    { caption: "Adds up the day", text: "Nightly job", tone: "focal" },
    { caption: "What you see", text: "Daily totals" },
  ],
};

export default function ClickTotals() {
  return <ChipRow flow={CLICK_TOTALS} />;
}
