import {
  Chip,
  Label,
  Line,
  Panel,
  S2,
  S3,
  S4,
  type Tone,
  Wire,
} from "./parts.tsx";

export interface FanStep {
  text: string;
  tone?: Tone;
}

export interface FanFlow {
  captions: readonly [string, string, string];
  description: string;
  heading: string;
  rows: readonly [FanStep, FanStep];
  source: FanStep;
  target: FanStep;
  widths: readonly [number, number, number];
}

const SOURCE_X = S3 + 1;
const ROW_TOPS = [81, 81 + S4 + S2];
const ROW_MIDDLES = ROW_TOPS.map((top) => top + S4 / 2);
const CENTRE_Y = (ROW_MIDDLES[0] + ROW_MIDDLES[1]) / 2;
const SINGLE_Y = CENTRE_Y - S4 / 2;
const CAPTION_Y = ROW_TOPS[1] + S4 + S3 + 4;
const HEIGHT = CAPTION_Y + S4;

function layout(widths: FanFlow["widths"]) {
  const [sourceW, rowW] = widths;
  const sourceRight = SOURCE_X + sourceW;
  const fanX = sourceRight + S2;
  const rowX = fanX + S4;
  const rowRight = rowX + rowW;
  const joinX = rowRight + S2;
  const targetX = joinX + S4;

  return { fanX, joinX, rowRight, rowX, sourceRight, targetX };
}

function busPath(stubX: number, busX: number, fromCentre: boolean) {
  const stubs = fromCentre
    ? [`M${stubX} ${CENTRE_Y} L${busX} ${CENTRE_Y}`]
    : ROW_MIDDLES.map((y) => `M${stubX} ${y} L${busX} ${y}`);
  const bus = `M${busX} ${ROW_MIDDLES[0]} L${busX} ${ROW_MIDDLES[1]}`;

  return [...stubs, bus].join(" ");
}

export default function FanJoin({ flow }: { flow: FanFlow }) {
  const [sourceW, rowW, targetW] = flow.widths;
  const at = layout(flow.widths);
  const captionXs = [
    SOURCE_X + sourceW / 2,
    at.rowX + rowW / 2,
    at.targetX + targetW / 2,
  ];

  return (
    <Panel
      description={flow.description}
      heading={flow.heading}
      height={HEIGHT}
      title={flow.heading}
    >
      <Chip
        plain
        text={flow.source.text}
        tone={flow.source.tone}
        w={sourceW}
        x={SOURCE_X}
        y={SINGLE_Y}
      />
      <Line d={busPath(at.sourceRight, at.fanX, true)} />
      {ROW_MIDDLES.map((y) => (
        <Wire d={`M${at.fanX} ${y} L${at.rowX - 2} ${y}`} key={y} />
      ))}
      {flow.rows.map((row, index) => (
        <Chip
          key={row.text}
          plain
          text={row.text}
          tone={row.tone}
          w={rowW}
          x={at.rowX}
          y={ROW_TOPS[index]}
        />
      ))}
      <Line d={busPath(at.rowRight, at.joinX, false)} />
      <Wire d={`M${at.joinX} ${CENTRE_Y} L${at.targetX - 2} ${CENTRE_Y}`} />
      <Chip
        plain
        text={flow.target.text}
        tone={flow.target.tone}
        w={targetW}
        x={at.targetX}
        y={SINGLE_Y}
      />
      {flow.captions.map((caption, index) => (
        <Label
          anchor="middle"
          key={caption}
          kind="caption"
          text={caption}
          x={captionXs[index]}
          y={CAPTION_Y}
        />
      ))}
    </Panel>
  );
}
