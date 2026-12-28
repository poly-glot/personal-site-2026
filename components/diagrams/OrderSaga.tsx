import ChipRow, { type ChipFlow } from "./ChipRow.tsx";

const ORDER_SAGA: ChipFlow = {
  description:
    "The payments service charges the customer. The stock service then finds the item has sold out, so the saga refunds the payment and cancels the order.",
  heading: "An order that can't be finished",
  steps: [
    { caption: "Payment taken", text: "Payments service" },
    { caption: "Item sold out", text: "Stock service" },
    { caption: "Payment refunded", text: "Undo step", tone: "focal" },
  ],
};

export default function OrderSaga() {
  return <ChipRow flow={ORDER_SAGA} />;
}
