import {
  Chip,
  Label,
  Pair,
  Panel,
  PANEL_W,
  Picture,
  S1,
  S2,
  S3,
  S4,
  S5,
  type Tone,
} from "./parts.tsx";

const HINTS = ["Address", "Arrows", "Road names"];
const TOOLS = ["Compass", "Zoom"];
const CONTROLS = [...HINTS, ...TOOLS];

const PICTURE_W = PANEL_W - S3 * 2;
const PICTURE_H = S5 + S5 + S4;
const PICTURE_Y = S5;
const CAPTION_Y = PICTURE_Y + PICTURE_H + S4;
const CHIP_W = (PICTURE_W - S1 * (CONTROLS.length - 1)) / CONTROLS.length;
const CHIP_Y = CAPTION_Y + S2;
const RESULT_Y = CHIP_Y + S4 + S4;
const HEIGHT = RESULT_Y + S3;

function View(
  { description, heading, hintTone, result, title }: {
    description: string;
    heading: string;
    hintTone: Tone;
    result: string;
    title: string;
  },
) {
  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      title={title}
    >
      <Picture h={PICTURE_H} w={PICTURE_W} x={S3} y={PICTURE_Y} />
      <Label kind="caption" text="On the picture" x={S3} y={CAPTION_Y} />
      {CONTROLS.map((control, index) => (
        <Chip
          key={control}
          plain
          text={control}
          tone={index < HINTS.length ? hintTone : undefined}
          w={CHIP_W}
          x={S3 + index * (CHIP_W + S1)}
          y={CHIP_Y}
        />
      ))}
      <Label kind="aside" text={result} x={S3} y={RESULT_Y} />
    </Panel>
  );
}

export default function GuessrStreetView() {
  return (
    <Pair>
      <View
        description="The embedded frame. An address, arrows, road names, a compass and zoom buttons are all on the picture, and the first three help a player find the street."
        heading="The embedded frame"
        hintTone="focal"
        result="Three of the five help a player find the street."
        title="The embedded Street View frame shows five things on the picture"
      />
      <View
        description="The JavaScript API. The address, the arrows and the road names are switched off. The compass and the zoom buttons stay."
        heading="The JavaScript API"
        hintTone="ghost"
        result="The three are switched off, and two stay."
        title="With the JavaScript API, three of the five are switched off"
      />
    </Pair>
  );
}
