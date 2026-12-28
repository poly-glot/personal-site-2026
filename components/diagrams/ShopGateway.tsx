import { Chip, Label, Line, Panel, S2, S3, S4, S5, Wire } from "./parts.tsx";

const SERVICES = ["Orders", "Stock", "Payments"];

const CHIP_W = 120;
const BROWSER_X = S3 + 1;
const GATEWAY_X = BROWSER_X + CHIP_W + S5;
const BUS_X = GATEWAY_X + CHIP_W + S3;
const SERVICE_X = BUS_X + S4;

const ROWS_Y = 68;
const ROW_STEP = S4 + S2;
const rowTop = (index: number) => ROWS_Y + index * ROW_STEP;
const rowMiddle = (index: number) => rowTop(index) + S4 / 2;

const CENTRE_Y = rowMiddle(1);
const CAPTION_Y = rowTop(2) + S4 + S3 + 4;
const HEIGHT = CAPTION_Y + S3;

const BUS = [
  `M${GATEWAY_X + CHIP_W} ${CENTRE_Y} L${BUS_X} ${CENTRE_Y}`,
  `M${BUS_X} ${rowMiddle(0)} L${BUS_X} ${rowMiddle(2)}`,
].join(" ");

const CAPTIONS = [
  { text: "Knows one address", x: BROWSER_X },
  { text: "Checks the customer", x: GATEWAY_X },
  { text: "Do the work", x: SERVICE_X },
];

export default function ShopGateway() {
  return (
    <Panel
      description="The browser calls one address, the API gateway. The gateway checks who the customer is and passes the request to the orders, stock or payments service."
      heading="One address in front of three services"
      height={HEIGHT}
      title="An API gateway in front of the shop's three services"
    >
      <Chip plain text="Browser" w={CHIP_W} x={BROWSER_X} y={rowTop(1)} />
      <Wire
        d={`M${BROWSER_X + CHIP_W} ${CENTRE_Y} L${GATEWAY_X - 2} ${CENTRE_Y}`}
      />
      <Chip
        plain
        text="API gateway"
        tone="focal"
        w={CHIP_W}
        x={GATEWAY_X}
        y={rowTop(1)}
      />
      <Line d={BUS} />
      {SERVICES.map((service, index) => (
        <g key={service}>
          <Wire
            d={`M${BUS_X} ${rowMiddle(index)} L${SERVICE_X - 2} ${
              rowMiddle(index)
            }`}
          />
          <Chip
            plain
            text={service}
            w={CHIP_W}
            x={SERVICE_X}
            y={rowTop(index)}
          />
        </g>
      ))}
      {CAPTIONS.map((caption) => (
        <Label
          anchor="middle"
          key={caption.text}
          kind="caption"
          text={caption.text}
          x={caption.x + CHIP_W / 2}
          y={CAPTION_Y}
        />
      ))}
    </Panel>
  );
}
