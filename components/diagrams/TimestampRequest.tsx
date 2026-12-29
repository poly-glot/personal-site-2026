import {
  Chip,
  Label,
  Panel,
  PANEL_W,
  Picture,
  S1,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const FILE_W = S5 * 3 + S3;
const AUTHORITY_W = 137;
const AUTHORITY_X = PANEL_W - S3 - AUTHORITY_W;
const FILE_RIGHT = S3 + FILE_W;
const BETWEEN = (FILE_RIGHT + AUTHORITY_X) / 2;
const CAPTIONS_Y = 68;
const PICTURE_Y = CAPTIONS_Y + S2;
const PICTURE_H = S4 + S5;
const SIGNATURE_Y = PICTURE_Y + PICTURE_H;
const TIMESTAMP_Y = SIGNATURE_Y + S5;
const REQUEST_Y = SIGNATURE_Y + S5 / 2;
const REPLY_Y = TIMESTAMP_Y + S5 / 2;
const OUTCOME_Y = TIMESTAMP_Y + S5 + S4;
const HEIGHT = OUTCOME_Y + S3;
const AUTHORITY_TEXT_X = AUTHORITY_X + S2;
const AUTHORITY_NAME_Y = SIGNATURE_Y + S3 + S1;

export default function TimestampRequest() {
  return (
    <Panel
      description="The signing program sends a hash of the signature to the timestamp authority. The authority adds the time, signs the two together and sends them back, and the program stores that reply in the manifest. The authority never receives the image."
      heading="What a timestamp request sends"
      height={HEIGHT}
      title="What a timestamp request sends"
    >
      <Label
        kind="caption"
        text="In the signing program"
        x={S3}
        y={CAPTIONS_Y}
      />
      <Label
        kind="caption"
        text="At the authority"
        x={AUTHORITY_X}
        y={CAPTIONS_Y}
      />
      <Picture h={PICTURE_H} w={FILE_W} x={S3} y={PICTURE_Y} />
      <Chip h={S5} plain text="Signature" w={FILE_W} x={S3} y={SIGNATURE_Y} />
      <Chip
        h={S5}
        plain
        text="Timestamp"
        tone="focal"
        w={FILE_W}
        x={S3}
        y={TIMESTAMP_Y}
      />
      <Chip
        h={PICTURE_H - S3}
        plain
        text="Never gets the image"
        tone="ghost"
        w={AUTHORITY_W}
        x={AUTHORITY_X}
        y={PICTURE_Y}
      />
      <Chip h={S5 * 2} w={AUTHORITY_W} x={AUTHORITY_X} y={SIGNATURE_Y} />
      <Label
        kind="name"
        text="Timestamp"
        x={AUTHORITY_TEXT_X}
        y={AUTHORITY_NAME_Y}
      />
      <Label
        kind="name"
        text="authority"
        x={AUTHORITY_TEXT_X}
        y={AUTHORITY_NAME_Y + S3}
      />
      <Label
        kind="note"
        text="Adds the time"
        x={AUTHORITY_TEXT_X}
        y={AUTHORITY_NAME_Y + S3 * 2 + 2}
      />
      <Label
        kind="note"
        text="and signs both"
        x={AUTHORITY_TEXT_X}
        y={AUTHORITY_NAME_Y + S3 * 3 + 2}
      />
      <Wire d={`M${FILE_RIGHT} ${REQUEST_Y} H${AUTHORITY_X - 2}`} />
      <Label
        anchor="middle"
        text="Hash of the signature"
        x={BETWEEN}
        y={REQUEST_Y - S1}
      />
      <Wire d={`M${AUTHORITY_X} ${REPLY_Y} H${FILE_RIGHT + 3}`} />
      <Label
        anchor="middle"
        text="Hash and time, signed"
        x={BETWEEN}
        y={REPLY_Y - S1}
      />
      <Label
        kind="aside"
        text="The program stores the reply in the manifest."
        x={S3}
        y={OUTCOME_Y}
      />
    </Panel>
  );
}
