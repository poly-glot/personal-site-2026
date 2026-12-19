import TableScene, { type TableTalk } from "./TableScene.tsx";

const QUESTION: TableTalk = {
  answer: ["How many teams ship it, and", "are they waiting on each other?"],
  description:
    "A team lead asks whether they should split the app into services. I answer with a question: how many teams ship it, and are they waiting on each other?",
  heading: "The question I answer with",
  names: ["Team lead", "Me"],
  question: ["Should we split it into services?"],
  tone: "focal",
};

export default function AskTheTeam() {
  return <TableScene talk={QUESTION} />;
}
