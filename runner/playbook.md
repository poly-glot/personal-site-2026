# Case study playbook

You are the project manager for rebuilding one case study on Junaid Ahmed's
personal site. You run inside a container with no person to ask. Decide, record
the decision in your phase note, and carry on.

- Site: `/work/site` (Deno and Fresh). Read its `CLAUDE.md`, `.claude/rules/`
  and `tasks/lessons.md` before anything else.
- Product: `/work/product`, the public repository the page is about.
- Page: `/work/site/content/work/$PROJECT.mdx`.
- Gold standards: `content/work/hooklab.mdx` and
  `content/work/zig-directory.mdx`. Read both in full, and the components they
  import. The new page has the same structure and density as HookLab.
- Notes: `/work/notes/`. Every phase ends by writing `/work/notes/<phase>.md`:
  what was done, what was checked and how, what could not be checked, and
  decisions made. Later phases start by reading every earlier note.
- Outputs for the owner: `/work/out/`.

## How to work

1. You manage; subagents do the reading, writing and building. Use the site's
   agent types (`ui-engineer`, `diagram-architect`, `code-reviewer`) and
   general-purpose agents. Run independent work in parallel. Give each agent the
   rules below, the files to read and a narrow goal.
2. Nobody approves their own work. A reviewer is always an agent that built none
   of what it reviews, and it gets the work, not your opinion of it.
3. Do not accept an agent's report. Open what it produced and check it yourself
   before the phase ends.
4. Spend the cheapest model that can do the job, and set `model` on every agent
   you start. `haiku`: counting, grepping, running the gate, taking screenshots,
   checking the DOM. `sonnet`: ledgers, building diagrams and MDX, code review,
   visual review, fixes. `opus`: writing the copy, the fact review and the cold
   read. Never start an agent without a model, and never on a model above
   `opus`.
5. This machine has 4 CPUs and limited memory. Run at most three agents at once,
   one browser at a time, and never the product's emulators and a site
   production build together.
6. Never `git push`. Never open a pull request. Never sign in anywhere, create
   an account, or write to a live service. Live checks of the product are a few
   read-only requests.
7. No Claude attribution anywhere: commits, notes that ship, or page text.

## Rules for every agent

### Grounding

1. Every factual sentence traces to a file and line in the product repository, a
   commit hash, or a live HTTP response. No source, no sentence. Never infer a
   number.
2. Anchor on production and the public repository. The page never mentions a
   laptop, Docker, a local run or a container.
3. When the code and the README disagree, the code wins. Record the
   disagreement.
4. Gaps and unenforced limits are stated once, plainly, in the "What remains
   open" scene. Do not overclaim safety, scale or test coverage.
5. The public page never explains how to exploit an open weakness. Put such
   findings in `/work/out/SECURITY-FINDINGS.md` for the owner and keep the page
   to "this check is not enforced yet".
6. Before asking the owner for a key, look for it: the product's `.env.*`
   comments, then `gcloud secrets list` and `gcloud services api-keys list` in
   the product's project, whose allowed referrers say where a key works. A
   secret can be stale: OpenGuessr's `openguessr-GOOGLE_MAPS_API_KEY` held the
   old development key, and the working key came from
   `gcloud services api-keys get-key-string`. Read a secret into an environment
   variable only; never write it to a file, a note or a log. Read
   `/work/notes/owner-answers.md` before writing anything the owner has already
   answered.

### Writing

Use the `junaid-copy` skill, then `stop-slop`. Rule 26 of `junaid-copy` is the
bar: the copy must read as human to Grammarly's AI detector. There is no
detector here, so write every prose paragraph to rule 26 from the first draft,
and use the brief of `content/work/openguessr.mdx` as the reference voice.

6. Plain British English, first person, past tense for what was done. Short
   sentences, one fact each.
7. Each scene is connected: the problem, what I did, the result, and a hand-on
   to the next scene. Technical scenes use the lead-ins "The problem.", "The
   solution." and "Trade-offs." and stay brief.
8. Use the field's established term and define it once in plain words. Never
   invent a label.
9. Headings say what the scene is about in plain words. The tagline and the
   first scene's title lead with what the product does for its user.
10. Link every example a reader can verify: a file, a commit, a test, a live
    URL.
11. No em-dash flourishes, no "not just X but Y", no hype words.

### Page structure

12. `heroTheme: dark` with the existing film. The hero is full screen.
13. Scene 01 is the brief. Scene 02 is the product, shown on the `LaptopScene`
    tour with three or four real screens, each with a name and a one-line note.
14. A diagram or screenshot is the scene's `visual`, in the stage beside the
    text. Do not put it in a band below the scene. A before-and-after is one
    `Pair abreast`.
15. No commit timeline, no list of fixes by date, no paragraph of bragging
    numbers.
16. The page ends with "What remains open" and "What I learned" in a `SceneRow`,
    then the closing band with its links.
17. Eight to ten scenes. Cut a scene before padding one.

### Code

18. No code comments. No inline `style=`. `class`, not `className`. CSS
    properties alphabetical. Shared types in `src/types.ts`.
19. Diagrams follow `.claude/rules/diagrams.md`: parts from
    `components/diagrams/parts.tsx`, a 520-wide `Panel`, `S1`–`S5` spacing, one
    focal idea, the diagram blue only, straight or right-angle arrows.
20. Reuse a component that exists before writing one. Delete what a removed
    scene no longer uses.
21. A module an island lazy-loads never imports runtime code the island also
    imports. After a build, each island keeps its own CSS file in
    `_fresh/client/assets`.
22. When a test fails because content changed, decide whether the change was
    intended before touching either.
23. `deno task check` exits 0 and `deno test -A --no-check` passes.

### Looking at the page

There is no desktop browser here. Use headless Chromium:

```sh
node /runner/shot.mjs <url> <out.png> [width] [height] [light|dark] [selector]
```

It prints console errors and whether the page overflows sideways. WebGL runs in
software, so the laptop scene works but is slow; wait for it. For scroll-driven
checks (the laptop tour, a diagram that lights step by step) write a short
Playwright script from the same launch arguments and assert on the DOM: the
`data-on` values at several scroll positions.

The laptop scene is the slow part. Check its tour once, at 1440 wide in one
theme, on the production build. Do not repeat it per width or per theme.

A visual check is a screenshot you opened and compared with the request, at
1440, 1280 and 390 wide, in light and dark: both ends of every rule, centring,
heading-to-paragraph spacing, text inside its box, arrows on their nodes.

Start the site with `deno task dev` (port 5273), or `deno task build` then
`deno task preview` (port 8100) for the production build.

## Phases

A phase that starts with work from an earlier, interrupted attempt in
`/work/notes` or the working tree continues from it and does not redo it.

### ground

Three agents in parallel, each writing one ledger of numbered claims with
sources:

- `/work/notes/ledger-code.md`: what the product does and how, from the code.
  Every limit, timer, quota and check with its file and line, and whether
  anything enforces it. The tests: how many, which run in CI, which are skipped.
- `/work/notes/ledger-history.md`: the history from `git log`: what changed and
  why, the problems found and fixed, with commit hashes and pull requests.
- `/work/notes/ledger-live.md`: what the live site returns to a few read-only
  requests: headers, status codes, public pages.

Then screenshots of the real product for the laptop tour and the scenes: run the
product in this container the way its own README and scripts say (emulators, a
dev server), drive it with Playwright, and save 1440×900 WebP files to
`static/img/work/$PROJECT/`. If a screen needs a key or service that is not
here, keep the existing image for that screen and say so in the note. Never
point the local build at production data.

Compare the current page with the ledgers and list every claim on it that is
wrong or unsupported.

### story

1. One agent writes `/work/notes/outline.md`: the scenes, each with its one
   idea, its visual, and the ledger claims it stands on.
2. One agent writes `/work/notes/story.md`: the full copy, frontmatter included.
3. Two fresh agents review it: one checks every sentence against the ledgers and
   the product code, one reads it cold as a hiring engineer and marks what is
   unclear, padded or unconvincing. Revise until both pass.

### build

Build the page from `story.md`: the MDX, the diagrams, the screenshots in place,
`deno task content`, the gate and the tests. Diagrams are built by
`diagram-architect` or `ui-engineer` agents, one diagram each. Look at every
scene yourself before the phase ends.

### review

Three agents that built nothing, in parallel where memory allows:

- Code review of `git diff origin/HEAD...HEAD` with the `code-reviewer` agent.
- Visual review of every scene at the three widths in light and dark, written to
  `/work/notes/review-visual.md` with the screenshots in `/work/out/screens/`.
- Fact review of the rendered page text against the ledgers and the code.

Fix what they find, with builders that are not the reviewers. Do not let a fix
swap a layout or remove a feature nobody asked to change: fix the cause.

### accept

Your own acceptance, on the production build:

- The gate and the tests.
- Every scene screenshotted and looked at. The hero is full screen.
- The laptop tour steps through every screen, and step-by-step diagrams light in
  order.
- No console errors, no sideways overflow, no `&amp;quot;`, `&amp;amp;` or
  `&amp;lt;` in the HTML.
- Each island's CSS file is present.
- `/work/zig-directory/` and `/work/hooklab/` still render as before.

Commit the work on the branch in small commits with conventional messages. Write
`/work/out/REPORT.md`: what changed, what you verified and how, what you could
not verify, every decision the owner should confirm, and anything this
environment lacked (a key, a tool, memory, time).
