import { Chip, Label, Panel, S3, S4, Wire } from "./parts.tsx";

const PROGRAMS = [
  { text: "MCP server" },
  { text: "Website" },
  { text: "dmozdb", tone: "focal" as const },
];

const RUNTIMES = ["Python", "Deno and Fresh", "Zig"];
const LINKS = ["JSON API", "TCP, 38 operations"];

const CHIP_W = 110;
const CHIP_GAP = 74;
const LEFTS = PROGRAMS.map((_, index) => S3 + 1 + index * (CHIP_W + CHIP_GAP));
const CENTRES = LEFTS.map((left) => left + CHIP_W / 2);
const CHIP_Y = 68;
const MIDDLE = CHIP_Y + S4 / 2;
const LINK_Y = CHIP_Y + S4 + S3;
const RUNTIME_Y = LINK_Y + S4 - 4;
const HEIGHT = RUNTIME_Y + S3;
const GAP_CENTRES = [0, 1].map((index) => LEFTS[index] + CHIP_W + CHIP_GAP / 2);

export default function DirectoryPrograms() {
  return (
    <Panel
      description="DMOZSTYLE is three programs. The MCP server, written in Python, calls the website's JSON API. The website, a Deno and Fresh app, talks to dmozdb over TCP using 38 binary operations. dmozdb is written in Zig. Only the MCP server and the website face the internet."
      heading="Three programs, two network hops"
      height={HEIGHT}
      title="Three programs, two network hops"
    >
      {PROGRAMS.map((program, index) => (
        <Chip
          key={program.text}
          plain
          text={program.text}
          tone={program.tone}
          w={CHIP_W}
          x={LEFTS[index]}
          y={CHIP_Y}
        />
      ))}
      {[0, 1].map((index) => (
        <Wire
          d={`M${LEFTS[index] + CHIP_W} ${MIDDLE} L${
            LEFTS[index + 1] - 2
          } ${MIDDLE}`}
          key={index}
        />
      ))}
      {LINKS.map((link, index) => (
        <Label
          anchor="middle"
          key={link}
          text={link}
          x={GAP_CENTRES[index]}
          y={LINK_Y}
        />
      ))}
      {RUNTIMES.map((runtime, index) => (
        <Label
          anchor="middle"
          key={runtime}
          kind="data"
          text={runtime}
          x={CENTRES[index]}
          y={RUNTIME_Y}
        />
      ))}
    </Panel>
  );
}
