import FanJoin, { type FanFlow } from "./FanJoin.tsx";

const ACCOUNT_PAGE: FanFlow = {
  captions: ["Gets one request", "Asked for their part", "Sent to the browser"],
  description:
    "The aggregator gets one request from the browser. It asks the orders service and the payments service for their part, puts the two answers together and sends the browser one account page.",
  heading: "One page from two services",
  rows: [{ text: "Orders service" }, { text: "Payments service" }],
  source: { text: "Aggregator", tone: "focal" },
  target: { text: "Account page" },
  widths: [120, 135, 125],
};

export default function AccountPage() {
  return <FanJoin flow={ACCOUNT_PAGE} />;
}
