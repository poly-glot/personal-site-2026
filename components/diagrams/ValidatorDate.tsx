import {
  Band,
  Chip,
  Dot,
  Label,
  Line,
  Panel,
  PANEL_W,
  Rule,
  S1,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

interface Check {
  heading: string;
  outcome: string;
  signing: string;
  usesSigningDate: boolean;
}

const CHECKS: Check[] = [
  {
    heading: "Without a timestamp",
    outcome: "Rejected",
    signing: "Signed",
    usesSigningDate: false,
  },
  {
    heading: "With a timestamp",
    outcome: "Accepted",
    signing: "Signed and timestamped",
    usesSigningDate: true,
  },
];

const RIGHT = PANEL_W - S3;
const VALID_W = 224;
const EXPIRY_X = S3 + VALID_W;
const EXPIRED_X = EXPIRY_X + S1;
const DATES_Y = 68;
const BAR_Y = DATES_Y + S2;
const ROWS_Y = BAR_Y + S4;
const ROW_H = S4 + S5 + S4;
const BAND_H = S4 + ROW_H * CHECKS.length;
const HEIGHT = BAR_Y + BAND_H + S3;
const TEXT_X = S3 + S2;
const SIGNED_X = S5;
const OPENED_X = RIGHT - S5 * 2;
const ARROW_GAP = S1 + 1;

function DateCheck({ check, top }: { check: Check; top: number }) {
  const { usesSigningDate } = check;
  const headingY = top + S4;
  const axisY = headingY + S5;
  const turnY = axisY - S4;
  const checkedX = usesSigningDate ? SIGNED_X : OPENED_X;
  const otherX = usesSigningDate ? OPENED_X : SIGNED_X;
  const arrowEnd = `V${axisY - ARROW_GAP}`;
  const arrow = usesSigningDate
    ? `M${OPENED_X} ${axisY} V${turnY} H${SIGNED_X} ${arrowEnd}`
    : `M${OPENED_X} ${turnY} ${arrowEnd}`;

  return (
    <g>
      <Label kind="aside" text={check.heading} x={TEXT_X} y={headingY} />
      <Label
        anchor="end"
        kind="name"
        text={check.outcome}
        x={RIGHT}
        y={headingY}
      />
      <Line d={`M${S3} ${axisY} H${RIGHT}`} />
      <Wire d={arrow} />
      <Label
        anchor={usesSigningDate ? "start" : "end"}
        text="Validator checks this date"
        x={usesSigningDate ? checkedX + S2 : checkedX - S2}
        y={axisY - S2}
      />
      <Dot x={otherX} y={axisY} />
      <Dot r={S1} tone="focal" x={checkedX} y={axisY} />
      <Label
        kind="caption"
        text={check.signing}
        x={TEXT_X}
        y={axisY + S3 + 2}
      />
      <Label
        anchor="middle"
        kind="caption"
        text="Opened in 2028"
        x={OPENED_X}
        y={axisY + S3 + 2}
      />
    </g>
  );
}

export default function ValidatorDate() {
  return (
    <Panel
      description="Two images share one timeline. The certificate is valid from 14 November 2026 to 14 November 2027. Both images are signed in that year and opened in 2028. Without a timestamp, the validator checks the date the image is opened, finds that the certificate has expired, and rejects the manifest. With a timestamp, it checks the date in the timestamp, finds that the certificate was valid then, and accepts the signature."
      heading="Which date the validator checks"
      height={HEIGHT}
      title="Which date the validator checks"
    >
      <Band h={BAND_H} w={VALID_W} x={S3} y={BAR_Y} />
      <Label kind="caption" text="14 Nov 2026" x={S3} y={DATES_Y} />
      <Label
        anchor="end"
        kind="caption"
        text="14 Nov 2027"
        x={EXPIRY_X}
        y={DATES_Y}
      />
      <Chip plain text="Certificate is valid" w={VALID_W} x={S3} y={BAR_Y} />
      <Chip
        plain
        text="Expired"
        tone="ghost"
        w={RIGHT - EXPIRED_X}
        x={EXPIRED_X}
        y={BAR_Y}
      />
      <Rule d={`M${S3} ${ROWS_Y + ROW_H} H${RIGHT}`} />
      {CHECKS.map((check, row) => (
        <DateCheck
          check={check}
          key={check.heading}
          top={ROWS_Y + row * ROW_H}
        />
      ))}
    </Panel>
  );
}
