import {
  Bubble,
  bubbleHeight,
  bubbleWidth,
  Label,
  Line,
  Panel,
  PANEL_W,
  Person,
  personHeight,
  S2,
  S3,
  S4,
  S5,
  type Tone,
} from "./parts.tsx";

export interface TableTalk {
  answer?: readonly string[];
  description: string;
  heading: string;
  names?: readonly [string, string];
  question?: readonly string[];
  step?: number;
  tone?: Tone;
}

const ME_X = S5 + S4;
const THEM_X = PANEL_W - S5 - S4;
const QUESTION_X = S3;
const ANSWER_RIGHT = PANEL_W - S3;
const QUESTION_TOP = 68;
const TAIL_GAP = S2 + S2;
const HEAD_R = S3 - 4;

const ANSWER_BOTTOM = QUESTION_TOP + bubbleHeight(["one"]) + TAIL_GAP +
  bubbleHeight(["one", "two"]);
const HEAD_Y = ANSWER_BOTTOM + TAIL_GAP + HEAD_R;
const TABLE_Y = HEAD_Y - HEAD_R + personHeight();
const NAME_Y = TABLE_Y + S3;
const HEIGHT = NAME_Y + S4;

export default function TableScene({ talk }: { talk: TableTalk }) {
  const { answer, description, heading, question, step, tone } = talk;
  const [left, right] = talk.names ?? ["Me", "Candidate"];

  return (
    <Panel
      description={description}
      heading={heading}
      height={HEIGHT}
      step={step}
      title={heading}
    >
      {question && (
        <Bubble lines={question} tailX={ME_X} x={QUESTION_X} y={QUESTION_TOP} />
      )}
      {answer && (
        <Bubble
          lines={answer}
          tailX={THEM_X}
          tone={tone}
          x={ANSWER_RIGHT - bubbleWidth(answer)}
          y={ANSWER_BOTTOM - bubbleHeight(answer)}
        />
      )}
      <Person x={ME_X} y={HEAD_Y} />
      <Person x={THEM_X} y={HEAD_Y} />
      <Line d={`M${S3} ${TABLE_Y} H${PANEL_W - S3}`} />
      <Label anchor="middle" kind="caption" text={left} x={ME_X} y={NAME_Y} />
      <Label
        anchor="middle"
        kind="caption"
        text={right}
        x={THEM_X}
        y={NAME_Y}
      />
    </Panel>
  );
}
