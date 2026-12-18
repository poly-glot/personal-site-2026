import { Pair } from "./parts.tsx";
import TableScene, { type TableTalk } from "./TableScene.tsx";

const EXCHANGES: readonly TableTalk[] = [
  {
    answer: ["I'm a perfectionist."],
    description:
      "I ask what their greatest weakness is and they give the answer they prepared: I'm a perfectionist.",
    heading: "The prepared answer",
    question: ["What's your greatest weakness?"],
    step: 1,
    tone: "ghost",
  },
  {
    answer: ["I said yes to too much", "and a release slipped."],
    description:
      "I ask when it last cost them, and the real answer comes out: they said yes to too much and a release slipped.",
    heading: "The next question",
    question: ["When did it last cost you?"],
    step: 2,
    tone: "focal",
  },
];

export default function InterviewFollowUp() {
  return (
    <Pair>
      {EXCHANGES.map((talk) => <TableScene key={talk.heading} talk={talk} />)}
    </Pair>
  );
}
