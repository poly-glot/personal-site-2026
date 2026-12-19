import FanJoin, { type FanFlow } from "./FanJoin.tsx";

const ONE_ZIP: FanFlow = {
  captions: [
    "Built once",
    "Same code, different handler",
    "Keys start txtlocal#",
  ],
  description:
    "txtlocal builds one zip. It's deployed as three HTTP functions and eight background functions on AWS Lambda, which run the same code with a different handler, and all of them read and write one shared DynamoDB table where every key starts txtlocal#.",
  heading: "Eleven functions from one zip",
  rows: [{ text: "3 HTTP functions" }, { text: "8 background functions" }],
  source: { text: "One zip" },
  target: { text: "One table", tone: "focal" },
  widths: [90, 160, 120],
};

export default function OneZip() {
  return <FanJoin flow={ONE_ZIP} />;
}
