import TableScene, { type TableTalk } from "./TableScene.tsx";

const CLOSING: TableTalk = {
  answer: ["What's broken, and what would", "I work on in my first month?"],
  description:
    "At the end of the interview I ask if they have any questions for me, and the roles swap. The candidate asks me what's broken and what they would work on in their first month.",
  heading: "Their questions at the end",
  question: ["Any questions for me?"],
  tone: "focal",
};

export default function CandidateAsks() {
  return <TableScene talk={CLOSING} />;
}
