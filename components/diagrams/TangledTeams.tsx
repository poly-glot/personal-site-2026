import TableScene, { type TableTalk } from "./TableScene.tsx";

const TANGLE: TableTalk = {
  answer: ["Then why are the", "shipping tests failing?"],
  description:
    "Two teams in one codebase. The tax team says they only changed how tax is worked out, and the shipping team asks why their shipping tests are failing, because shipping code calls tax code.",
  heading: "Two teams, one codebase",
  names: ["Tax team", "Shipping team"],
  question: ["We only changed how tax is worked out."],
  tone: "focal",
};

export default function TangledTeams() {
  return <TableScene talk={TANGLE} />;
}
