import {
  Label,
  Line,
  Panel,
  PANEL_W,
  Picture,
  Rule,
  S1,
  S2,
  S3,
  S4,
  S5,
} from "./parts.tsx";

interface Side {
  heading: string;
  others: string[];
  subject: string;
  subjectNote: string;
}

const EXEMPT: Side = {
  heading: "No mark needed",
  others: [
    "Correcting grammar",
    "Source code",
    "Image captions and button labels",
    "Output that only machines exchange",
  ],
  subject: "Cropping a photo slightly",
  subjectNote: "Standard editing is exempt",
};

const MARKED: Side = {
  heading: "Has to be marked",
  others: ["Generated images, audio and video", "Generated text"],
  subject: "Adding or removing a person",
  subjectNote: "If it changes what the photo means",
};

const COLUMN_W = (PANEL_W - S3 * 3) / 2;
const MARKED_X = S3 * 2 + COLUMN_W;
const HEADINGS_Y = 68;
const PICTURE_Y = HEADINGS_Y + S2;
const PICTURE_H = S4 + S4 + S5;
const SUBJECT_Y = PICTURE_Y + PICTURE_H + S3;
const LIST_Y = SUBJECT_Y + S3 * 2;
const HEIGHT = LIST_Y + EXEMPT.others.length * S4 + S1;

const CROP = {
  bottom: PICTURE_Y + PICTURE_H - S1,
  left: S3 + S2,
  right: S3 + COLUMN_W - S2,
  top: PICTURE_Y + S1,
};

function SideText({ side, x }: { side: Side; x: number }) {
  return (
    <g>
      <Label kind="aside" text={side.heading} x={x} y={HEADINGS_Y} />
      <Label text={side.subject} x={x} y={SUBJECT_Y} />
      <Label
        kind="caption"
        text={side.subjectNote}
        x={x}
        y={SUBJECT_Y + S3}
      />
      {side.others.map((other, row) => (
        <g key={other}>
          <Rule d={`M${x} ${LIST_Y + row * S4} h${COLUMN_W}`} />
          <Label text={other} x={x} y={LIST_Y + row * S4 + S3} />
        </g>
      ))}
    </g>
  );
}

export default function MarkScope() {
  return (
    <Panel
      description="Outputs sorted into two columns. No mark is needed for cropping a photo slightly, correcting grammar, source code, image captions and button labels, or output that only passes between machines. A mark is needed for adding or removing a person, if it changes what the photo means, and for generated images, audio, video and text."
      heading="Does this output need a mark?"
      height={HEIGHT}
      title="Does this output need a mark?"
    >
      <Picture h={PICTURE_H} tone="ghost" w={COLUMN_W} x={S3} y={PICTURE_Y} />
      <Line
        d={`M${CROP.left} ${CROP.top} H${CROP.right} V${CROP.bottom} H${CROP.left} Z`}
      />
      <Picture h={PICTURE_H} person w={COLUMN_W} x={MARKED_X} y={PICTURE_Y} />
      <SideText side={EXEMPT} x={S3} />
      <SideText side={MARKED} x={MARKED_X} />
    </Panel>
  );
}
