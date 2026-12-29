# Lessons

## 2026-11-16: copy for a process (Academy case study, chapter 02)

- **Pattern:** I described a build process in homemade words ("parts", "named
  values", "plain pages", "prototype"), started it at the wrong step (the design
  instead of the brief and the copy deck), and padded it with a claim nothing
  proved ("could be rebuilt on Drupal or Adobe Experience Manager"). In the
  rewrite I then added "so no page was built around placeholder text" without
  evidence, and caught it only on a second read.
- **Rule:** Name each step the way UK teams do (content architecture,
  components, design tokens, static pages, content model) and define it once in
  plain words. Back each step with the project's own brief, model or code, and
  show a repeated pattern through the other builds that followed it.
- **Check before handing over:** every sentence in a process story has a file, a
  count or a command behind it. Anything I cannot show comes out.
- Detail: `feedback/copy_issues.md` (local, gitignored).

## 2026-11-21: a case study is shown, then told (Academy, `feedback/img_32.png`)

- **Pattern:** The Academy study explained its content architecture, components
  and content model in facts lists, and its screenshots were sections picked for
  one chapter each, in no order a visitor would meet them. The hero spent four
  rows on Year, Role, Domain and Delivered and none on the story. Junaid:
  "reduce the copy", "speak visual language", "do not make screenshots
  randomly", "non-verbal communication or visual communication is the best form
  of communication".
- **Rule:** Draw what has a shape before writing about it. Content architecture
  is a site map, components are page wireframes, the content model is an
  entity-relationship diagram, and who can change what is a set of routes. A
  chapter gets its picture first and three or four facts under it.
- **Rule:** A screenshot tour follows the site's own menu: home, then each
  section in order, then the pages linked from the footer. Every plate is the
  top of a page. A screenshot of one section belongs to the chapter that is
  about that section.
- **Rule:** The hero carries the story in one line each (`story:` in the
  frontmatter): Audience, Brief, Decision, Design system, Editorial control,
  Outcome. Year and domain sit in the Client line. Role and Delivered are not
  shown. (Cut to Audience and Outcome the same day; see the last entry.)
- **Check before handing over:** count the facts and the pictures in each
  chapter. A chapter with no picture and more than four facts needs a diagram,
  or fewer facts.

## 2026-11-21: a site tour is a board, composed (Academy, `feedback/img_33.png`)

- **Pattern:** I showed the tour as a captioned figure grid: two large and four
  small screenshots at 16:10, each with a line underneath saying what it showed,
  and the only phone screen tucked beside one desktop shot. Junaid: "apply a
  mood board type layout", "remove unnecessary one liner explanation, express it
  with correct screenshot", "use 16x9 for desktop, skyscraper for mobile", "make
  sure that layout pleases human attention, rather than randomly filling the
  box", "two columns on mobile, tablet, 4 on desktop".
- **Rule:** A tour is a `Board` of `Screen` tiles with no captions. If a
  screenshot needs a line to explain it, it is the wrong screenshot.
- **Rule:** Each device keeps its own shape. Desktop pages are 16:9 and phone
  screens are tall. The grid has one row unit, a single-column 16:9 tile, so a
  large page is 2 columns by 2 rows, a phone is 1 by 4, and the board closes
  into a rectangle: 4 columns on desktop, 2 on tablet and phone. (The column
  counts were replaced the same day; see the next entry.)
- **Rule:** Compose it. One way in (Home, top left), the phones as the tall
  accent, the remaining menu pages as a strip, all in the order of the menu.
- **Rule:** Choose the capture size so the bottom edge of a tile never slices a
  headline, and keep the image a little squatter than its tile so the crop comes
  off the sides. Academy uses 1200×675 for desktop and 402×940 for phones.
- **Rule:** The board's chapter is dark (`<Chapter … dark>`), because the
  WordPress sites are white and so is this site, and white screenshots on white
  lose their edges. The chapter carries `data-theme="dark"`, so it renders in
  the site's own dark palette in both themes, with no new colours. The closing
  band can't be reused: it turns light in dark mode.
- **Check before handing over:** measure and look at the board at 390, 834,
  1080, 1440 and 1920 wide, in light and dark.

## 2026-11-21: a board fits the screen and scrolls sideways (Academy, `feedback/img_34.png`)

- **Pattern:** The board was a 4-column grid sized from the width and capped at
  1600px. On a 1440×900 screen it stood 992px tall, on a 1024×768 tablet it
  stacked to 2780px, and wide screens left dark margins either side. Readers
  scrolled up and down to compare pages. Junaid marked the board up edge to edge
  with an arrow to the right: "fit within the available viewport", "horizontal
  scrolling and dragging", "maximise the size of each screenshot while
  maintaining its original aspect ratio".
- **Rule:** A board's height comes from the screen: the space under the header,
  less 34px above and below, and no taller than lets two lead pages stacked take
  about half the width (most of it on a portrait screen). Each column is as wide
  as its screenshots' own shape, so nothing is cropped.
- **Rule:** The board runs edge to edge and scrolls sideways: native scrolling
  for trackpads and touch, drag with a mouse, keyboard focus brings a tile fully
  into view, and one glide (2.4s, stops on any input, none with reduced motion)
  shows there is more.
- **Rule:** Write the tiles in column order. A column holds two lead pages, one
  phone or four small pages; on a portrait screen, three desktop pages. Academy:
  Home, About, home phone, Membership, Certification, Courses, Community,
  certificate phone.
- **Check before handing over:** the board fits under the header at 390×844,
  834×1194, 1024×768, 1440×900, 1920×1080 and 2560×1440; the first landscape
  view shows two lead pages, a phone and the small pages; a click after a drag
  does not open the lightbox; and the board adds no layout shift while its
  images load.

## 2026-11-21: four hero rows, not eight (Academy)

- **Pattern:** The hero had Client, Audience, Brief, Decision, Design system,
  Editorial control, Outcome and Stack. Junaid: "so many headings. Reduce those
  headings to client, audience, outcome, and stack".
- **Rule:** The hero rows are Client, Audience, Outcome and Stack. What was
  built and what it does for people (components, accessibility, what editors can
  change) goes in the Outcome line. The brief and the decision have their own
  chapters.
- **Check before handing over:** every fact taken out of the hero still appears
  in a chapter.

## 2026-11-21: sample wording is a direction, not the copy (Academy Outcome)

- **Pattern:** Junaid said the Outcome line read as patronising ("Staff can
  change any of 125 fields without breaking a layout") and gave a rough
  alternative "something like…". I pasted his sentence in with one comma moved.
  Junaid: "I have given you an idea, not to do exactly… what is the point of
  asking you if I am doing the copy myself".
- **Rule:** When Junaid gives example wording, take the intent from it (here:
  accessible, reusable, staff in control, consistent design) and write my own
  line in his voice. Never hand his draft back.
- **Rule:** Describe what staff can do, not what they are stopped from doing.
  "Cannot break a layout" and "by accident" cast the client's staff as a risk.
  Say "staff edit the content themselves, and the design stays consistent".
- **Check before handing over:** grep the whole study for the phrasing that drew
  the feedback and fix every echo of it, not just the quoted line.
- **Second correction, same day:** my own version still only reworded the line I
  was handed, and left out that the site is deployed on secure infrastructure.
  Junaid: "lazy and narrow focussed… keep the outcome brief but it does not mean
  that you just reword the existing handed message".
- **Rule:** An Outcome line answers the whole brief. Before writing it, list
  what the brief asked for (Academy: accessible, quick to load, secure, staff
  can update it) and what the chapters prove, and check each one is in the line.
  Brief means few words per point, not fewer points.

## 2026-11-21: the board is the outcome, and it shows every page (Academy)

- **Pattern:** The study says "26 pages" in five places and the board showed
  eight of them, under the label "The site". Junaid: "you did not produce 26+
  pages screenshots, '02. The site' should read as '02. Outcome' because this is
  what it is".
- **Rule:** The board chapter is labelled "The outcome" and carries the outcome
  as its title. The closing chapter is "The lessons". A board shows every page
  the study counts, in menu order: home, the menu pages, their child pages, then
  the pages linked from the header and footer, ending on Page not found.
- **Rule:** A number in the copy is a promise about the pictures. If the study
  says 26 pages, 26 page tops are on the board.
- **Rule:** The board must close into a rectangle at both orientations. A
  portrait column now holds two desktop pages (it held three), so any even count
  closes; landscape needs two lead pages and a multiple of four small ones.
- **Check before handing over:** count the tiles against the site's own sitemap,
  and measure that every column ends on the same line at 1440, 1280, 834 and
  390.

## 2026-11-21: do the marked-up change, not my own redesign (Academy, `feedback/img_35.png`)

- **Pattern:** Junaid marked three things on the board: (1) the log-in page as a
  phone, with an arrow to the FCCP phone's place; (2) the certificate column as
  cluttered; (3) a box round News and the three tiles beside and under it,
  "media can be taking the big space". I redesigned the whole board instead:
  eight large pages, three phones, certificates shuffled among articles. Junaid:
  "You did not follow my instructions correctly… move mobile login view in place
  of 'foundation certificate fccp', and fccp page as a box in login place… news
  and media to be big but two boxes above and bottom should be maintained
  instead of making them bigger as well, not happy, lazy approach".
- **Rule:** An arrow on a screenshot is a move: the thing at its tail goes to
  the place at its head, and what was there takes the tail's place. A box drawn
  round tiles is the exact area the named tile takes. Everything not marked
  stays where it is.
- **Rule:** Before building, write the marked change back as a list of moves
  (what goes where, what stays) and build only that. If the grid cannot close
  with those moves alone, fill the gap with the smallest addition and say so.
- **How it was built:** `<Screen size="feature">` spans two columns and the two
  middle rows in landscape, and is an ordinary tile in portrait. News is the
  feature, with CCR and one article above it and two articles below. The three
  tiles it displaced, plus the two news category pages, fill one more column and
  the certificate column's fourth slot. Portrait is back to three pages a
  column; 27 desktop tiles close at both orientations.
- **Check before handing over:** lay my strip photograph beside the marked-up
  screenshot and tick each mark off against it. Capture phones with a true
  mobile viewport; headless Chrome's window will not go as narrow as 402px.

## 2026-11-21: a strategy chapter runs aim, rule, proof (Academy)

- **Pattern:** After the label became "Strategy", the chapter still read as
  three loose facts under a diagram ("Why this order", "The same HTML",
  "Repeated"). Junaid: "make the section read like a strategy rather than random
  words piece together".
- **Rule:** A strategy chapter says what the situation needs (the lede names the
  brief and the one part that needs a CMS), the rule that follows from it, the
  steps that carry the rule out (the diagram), the proof the rule held, and
  where else it was used. Each fact answers the one before it, and the labels
  say the role: The rule, The proof, Repeated.
- **Check before handing over:** read the lede and the three facts aloud in
  order; each must follow from the last, and every claim must have a file or a
  count behind it.
- **Second correction:** the lede still had "the software staff use to update a
  site" and "bring WordPress in last to hold only the words staff change".
  Junaid: "who speaks like this?".
- **Rule:** Name a tool by an example people know ("a content management system
  (CMS) like WordPress") instead of defining it in a clause. Say "content" or
  "text", never "the words staff change". Say "editable field", not "changeable
  word". Read a new line aloud: if nobody would say it to a client across a
  table, rewrite it.
- **Third correction, and the real cause:** I fixed each quoted phrase and left
  the section as it was, so the rule and the proof still did not connect.
  Junaid: "why am I keep instructing you line by line, is it not obvious that
  you put together whole section lazily and random rather than connected block
  which share a story?".
- **Rule:** A line of feedback on copy is a symptom of the whole block. Reread
  the whole chapter and the chapters either side of it, write the section as one
  story first (situation, decision, steps, result, where it was used again), and
  only then touch wording. Every fact opens by picking up the last thing the
  reader just read.
- **Rule:** A chapter that follows a summary chapter must not repeat the
  sentence before it. Academy's Strategy lede restated the brief word for word
  although the outcome board now sits between them.
- **Check before handing over:** read the chapter's lede and facts as one
  paragraph, then read its last line and the next chapter's first line as one
  more. If any hop needs a second read, the block is not finished.

## 2026-11-21: test copy on a cold reader, and give it a layout that holds sentences (Academy Strategy, `feedback/img_36.png`)

- **Pattern:** I kept rewording the Strategy chapter inside a layout that forces
  shorthand: a five-box diagram with seven-word notes, then three label-and-fact
  rows. Every version used words nobody had explained ("the theme", "the
  fields", "the two folders") and named three sites a visitor had never heard
  of. Junaid: "You are making a wrong assumption that people knows me and how I
  work… without running any synthetic testing… it looks like a AI slop,
  tokenized, incomplete word". He then gave a reference layout
  (`feedback/img_36.png`): a heading with its copy beside it, the order as a
  numbered list that opens, and the related sites as pictures.
- **Rule:** A visitor knows nothing about Junaid, the project or its vocabulary.
  Before handing over a section, run a play-back test. Fresh readers with no
  context read screenshots of the page up to that section and say in their own
  words what it says, quote what they had to guess, and say what they still want
  to know. Use at least a non-technical buyer and a sceptical engineer. Fix what
  two readers flag, then test the final text again.
- **Rule:** When copy keeps coming out as shorthand, the layout is the cause.
  Boxes, labels and fact rows hold fragments. A heading with a paragraph beside
  it and rows that open hold sentences.
- **What the readers taught:** say what the choice gave the people it was for,
  not only what made the work easier. Show the reason, do not assert it ("a
  change still meant editing one file"). Write steps in the first person. Leave
  a count out unless the reader can weigh it. Say whether a named site is real.
  Make a link look like a link. Never point at "the two folders" or "three
  places" without saying which.
- **Built:** `<Chapter split>` puts the lede beside the title. `<Split reverse>`
  mirrors the golden split. `<Steps>` and `<Step name hint open>` are the home
  page's "How I work" list inside a chapter. `<Sites note>` and `<Site>` list
  related studies with their covers. `BuildSteps.tsx` is gone.
- **Check before handing over:** every reader can play the section back from its
  first view alone, and the gate, the tests and the five screen sizes pass.
- **Strategy rows (later the same day):** readers said the Strategy rows only
  read as decisions once opened, and that rows without a cost read as steps.
  Each row's grey note now states its cost ("the cost: …"), every row names one,
  and the names are plain nouns, not "X, not Y" pairs.

## 2026-11-21: define a section before writing it (Academy Strategy)

- **Pattern:** Over a dozen rounds I redefined the Strategy section each time
  (build order, decisions, trade-offs, decisions from the brief), so every
  version contradicted the last. Junaid: "I am going round and round in circle…
  you suggest one thing and radically change another, some time you are writing
  an approach like strategy", then "this still feels like I am more focussed on
  my decision".
- **Rule:** Strategy is the client's, not mine: goal, where to play, how to win,
  what it takes, how we'd know (Martin and Lafley, Playing to Win). My decisions
  are the actions that follow, in the later chapters.
- **Rule:** When a section's copy keeps failing, stop rewriting and agree what
  the section is for, grounded in a named source, before drafting again.

## 2026-11-22: show the real interface, not a list about it (Academy, Editorial control)

- **Pattern:** Chapter 06 described the edit forms in four fact rows. Junaid:
  "plenty of text, extremely poor design choice and no visual… an admin screen
  showing component is connected to three screens centrally makes more sense… a
  picture worth thousands words".
- **Rule:** When a chapter is about what someone does in a tool, show the tool.
  Photograph the real screen (run the site locally when the live admin is
  closed) and draw what it feeds. `<Fanout source targets>` in the study kit is
  one screen joined by a bus line to three pages, the source centred on the
  middle target.

## 2026-11-22: an open decision comes with a recommendation (Halveron rebuild)

- **Pattern:** I ended the Halveron report with seven "decisions for you". Some
  were neutral notes ("It is your phrase, so I kept it", "Tell me whether you
  want it in all three", "Say if you want me to prepare it"), so Junaid had to
  answer what I could have decided from the evidence. Junaid: "Go with your
  recommendation based on your grounded facts".
- **Rule:** For each open decision say what I recommend, the fact it rests on,
  and what I will do next. Then do everything that needs no permission (edits,
  local runs, verification) in the same turn, and keep only a push or another
  gated action for his go-ahead.
- **Rule:** A recommendation needs a source. Where the facts do not support a
  change, say so and leave it: Academy got no design-origin sentence because
  neither its repository nor its study's history says where its design came
  from, while Wealth got its sentence back because the old study and the
  repository both do.
- **Rule:** A limit that names a fault on a live site is also a fix to
  recommend. When the fix is applied, the limit comes out of the study, and the
  study is not published before the fix is live.
- **Check before handing over:** read my own closing list; any item that ends in
  a question I could answer from a file, a commit or a measurement is not
  finished.

## 2026-11-22: a status note says what I am doing, not what I propose (Parley rebuild)

- **Pattern:** Mid-run on the Parley rebuild I listed four faults on the live
  Parley site under "that I recommend fixing before the study is published" and
  closed with "nothing is pushed without your go-ahead". The fix was already
  under way, but the note read as a request for approval, and Junaid had to
  repeat himself: "Go with your recommendation based on your grounded facts".
- **Rule:** A status note states the decision as a fact: what I found, what I am
  doing about it and why. "I recommend" and "I will have it prepared" belong
  only where the choice really is his.
- **Rule:** The one thing I still need from him is a push. Ask for it once, by
  name (which repository, which commits, what goes live), at the moment it is
  ready, and keep working on everything that does not depend on it.
- **Check before sending a status note:** would he have to answer it for the
  work to continue? If not, it must not read like a question.

## 2026-11-22: get the brief right, so the checking is short (after the Parley rebuild)

- **Pattern:** The Parley rebuild spent more time checking and redoing than
  making. The wireframe brief did not say what a component is and named three
  pages I had not counted, so it came back and was redrawn. The site-fix agent
  was started before the audit had finished, so it needed seven more faults in a
  second message, and a second agent then found five more. The copy went three
  rounds for things earlier lessons already name. The board and Lighthouse were
  taken twice, because the site changed after the first time. Junaid: "reduce
  the time in verification make sure that instructions are correct in the first
  place".
- **Rule:** Ground first. Before a brief is written I count and decide with
  scripts: every number, list, name and page in a brief is one I have checked,
  and every counted thing is defined (a component is one stylesheet, a page is
  one address the theme draws).
- **Rule:** One complete brief per agent. Its inputs exist before it starts, the
  acceptance checks are written into it so the maker tests its own work, and no
  second agent repeats those checks. A second pair of eyes is kept for what can
  hurt a live site (a seed run over an old database), not for restating the
  first agent's results.
- **Rule:** Order the work so nothing is done twice: audit, then any site fix
  and its push, then screenshots and Lighthouse once, on the site as it will be
  published.
- **Rule:** Put the known traps in the brief (refrains, a chapter name used as a
  noun, two names for one thing, a value too long for its column), read the
  result myself against them, and run one round of cold readers.
- **Rule:** Fix on a live site only what is dishonest or contradicts a headline
  claim of the study. Smaller faults are limits, said plainly.
- **Check before sending a brief:** could the agent finish from this brief alone
  without a follow-up from me? If I can already name a follow-up, it belongs in
  the brief.

## 2026-11-23: a partnership is not "my own studio" (Crea8ive)

- **Pattern:** I asked "whose business was it?" with options "a client" or "your
  own studio". Junaid answered "My own studio", and the study then said "I set
  up", "my own studio" and "Founder" throughout. Junaid: "the word I setup is
  misleading because it was a partnership so some thing along the lines of
  ventured".
- **Rule:** When a question about ownership offers only "client" or "mine", add
  "shared with a partner". Write ownership the way it was held: "a studio I
  co-founded" for a partnership, and "I" only for what Junaid did himself (built
  the site, hired and ran the designers).
- **Check before handing over:** grep the study and its diagrams for "set up",
  "my own", "founder" and "I started", and read each against how the business
  was actually owned.

## 2026-11-23: "keep the format" meant the site's study format (Zig Directory)

- **Pattern:** Asked to "rewrite zig-directory, keep the format but expand on it
  as a product", I kept that one study's old layout (Rows, Figures, no story, no
  board, no Strategy chapter) and only added chapters. Junaid: "the laout should
  be like academy , crea8ive other".
- **Rule:** "The format" of a case study means the format every rebuilt study
  shares: `story:` hero, The brief, a dark outcome board, Strategy with Similar
  strategy, the deep chapters, limits, lessons. When an instruction could mean
  "this file's layout" or "the house layout", take the house layout for any
  study rewrite.
- **Check before handing over:** compare the chapter labels and hero rows with
  academy.mdx and the last rebuilt study; any difference must be one he asked
  for.

## 2026-11-24 — Say where a figure was measured, not what wasn't

- Correction: a chart caption in the DMOZSTYLE study ended "I haven't measured
  the production cluster." Junaid: on a live application that line takes the
  confidence away.
- Rule: outside "The limits", a caption or fact states the conditions of a
  measurement (test store size, machine) and stops there. Gaps belong in "The
  limits", once, set against the strategy row they put at risk. Drop asides like
  "on my Mac" that make a result sound provisional.

## 2026-11-24 — Production is the reference point

- Correction: the ranking lede mixed "a copy of 91,995 links" with "the live
  store holds 3,042,241". Junaid: nobody has access to my laptop, so local
  numbers are moot or unverifiable.
- Rule: anchor every figure on production. Date a test against what production
  held then. Cite a benchmark as the public repository's, without hardware.
  Sweep for laptop, Mac, M1, Docker, synthetic and copy before handing over.

## 2026-11-24 — Explain a mechanism as a chain of short sentences

- Correction: "compares the sentence" is an odd way to say "search query"; the
  dates trail on the timing item went; Junaid's own rewrite of the
  stale-embeddings item set the pattern.
- Rule: promise first, then what, when, condition, consequence, one fact per
  sentence. One name per thing, on the page and in its diagrams. Check every
  "when" and "before" against the code: the fingerprint is checked when an
  embedding is saved, and an edit deletes the old embedding. Rules 22 to 25 are
  in the `junaid-copy` skill.

## 2026-11-24 — Use the established term, never a homemade label

- Correction: "meaning list" and "meaning score" were my labels for semantic
  search. Junaid: it is well known, and a made-up word is patronising.
- Rule: before naming a technique, ask whether the field already has a word for
  it (semantic search, keyword search, approximate, embedding). Use it, define
  it once in plain words, and keep it on the page and in its diagrams. A
  homemade label hides the real name from engineers.

## 2026-11-24 — Check arrow geometry, not just text fit

- Correction: the new search-flow diagram had disconnected arrows. I centred
  three columns with `/ 3` instead of `/ 2`, so the middle column's centre
  missed the centre line every bus and the fusion node use. My earlier checks
  only measured text inside boxes.
- Rule: for a diagram with wires, check in the browser that every wire's end
  point lands on a node edge at the node's centre, and that the centre constants
  (column middle, sheet middle) are equal. Look at the whole sheet once, not
  only the part that changed.

## 2026-11-25: one example named means the whole set

- Junaid asked for the "art in japan about buddhism" figure to link to the live
  site. I linked that one and offered the other seven. He asked why only one.
- Rule: when a request names one item of a set (a figure in a gallery, a row in
  a list), apply it to every item that shares the property, check each one, and
  report the whole set done.

## 2026-11-25: a repeated element lines up across the row

- I put "Run this search on the live site" at the end of each caption's
  sentence, so the eight links landed at eight different heights and wrapped
  mid-phrase (feedback/img_42).
- Rule: an element repeated in every cell of a grid (a link, a button, a meta
  line) gets its own line pinned to the cell's foot, so it sits on one baseline
  across the row. Measure the bottoms of the repeats per row at 1440, 1280 and
  900 before calling it done; equal numbers, not a glance.

## 2026-11-27: motion never makes the reader wait

- The first homepage headline motion held a square of dots, then took 2.5
  seconds to form the words. Junaid called the delay unpleasing, and asked for
  the intro to carry on as the hero animation instead of ending.
- Rule: an intro starts moving on the first frame and lands inside about a
  second. If it is worth building, it continues as a loop the visitor can steer
  (step markers, pause, pointer), not a one-off that plays and stops.
- Rule: watch the reference film frame by frame before building from it. The
  Solvd shot's idea was one square frame at four scales, which a single
  screenshot did not show.

## 2026-11-27: an animation belongs to the page, not to one box

- The second headline motion kept everything inside the headline: the orange
  frame stayed one size on every step and the portfolio below never moved.
  Junaid called it good but naive for a portfolio of this weight.
- Rule: give the motion one subject and let it act on the whole page. Here the
  frame changes scale on every step and ends on the work band's registration
  marks, the cards reveal on load, and the pointer moves the project windows as
  well as the dots.
- Rule: review motion mid-flight, not only at rest. The frame reached page size
  in a third of a second until a capture at 350 ms showed it; a large change of
  scale needs about a second.
- Rule: work in stages (read the structure, state the direction, build, review
  each layer in the browser) and say which stage is in hand.

## 2026-11-27: measure the work, not the frame rate

- A frame-interval measurement showed 33 ms in motion, and I started optimising.
  The same 33 ms showed with the animation at rest, so it was the browser
  capping the window at 30 frames a second. The work per frame was 1.4 ms.
- Rule: time the callback itself before optimising. Take a reading at rest as
  the control, and trust a frame-interval figure only when it differs from that
  control.

## 2026-11-27: a homepage claim needs proof on the same screen

- The headline said AI and enterprise while the cards under it showed two
  screenshots with no words, and the lead project's cover was its home page.
- Rule: each featured card carries its tagline, the lead project's cover shows
  the claim being true (the search answering a sentence), and the list order
  puts the proof first. The order is written in each study's `order` field.
- Rule: when one page's positioning changes, change the About title and the page
  descriptions in `src/site.ts` in the same piece of work.

- 2026-11-28: A highlight gradient asked to "animate" must visibly flow all the
  time (one colour cycle in about 2.6 s through the word), not drift slowly.
  "Too obvious" applied to the large card backgrounds, not to a single
  highlighted word. Check motion by sampling pixels over time, not by one
  screenshot.

## 2026-11-28: emphasis patches in a grey paragraph read as cheap

- I copied a reference's "grey paragraph, phrases turn black" effect onto the
  17px hero paragraph. Junaid's feedback: poor contrast, attention in the wrong
  place, no authority. The reference works at 28px with a pale grey; at body
  size with an accessible grey the black patches look blotchy, and the last
  patch landed on the disclaimer, not the credential.
- Rule: before borrowing a motion, check the type it sits on. Fix the hierarchy
  first (message in ink at `--fs-lg`, caveat as a muted note), then animate the
  whole message once in reading order. Emphasis uses the site's orange mark, one
  per block.
- Rule: a timed highlight that runs ahead of where the reader is reading is a
  distraction. Entrance motion belongs before reading starts.

## 2026-11-28: a sequenced reveal needs placeholders

- After I spaced the hero reveal into steps, the page sat largely empty and each
  piece popped in from nothing. Junaid: set the expectation, then fulfil it.
- Rule: every element that arrives late is on screen from the first frame as a
  ghost in its final place (pale text, an empty framed panel). The reveal then
  only changes its state: ink wipes through, the curtain lifts, the caption
  comes up to full strength. Nothing moves into a gap.

## 2026-12-11: a film tells the visitor's story, not the brief's outline

- **Pattern:** Asked for a draft film of DMOZSTYLE, I followed a pasted brief
  scene by scene: five minutes, engineering from the second minute, abstract 3D
  shapes (boxes, rings, particle clouds) and screenshots floating under a
  camera. Junaid: "it does not resonate at all, I do not understand the story,
  very confusing message".
- **Rule:** A film uses the house format in `.claude/agents/case-study-video.md`
  whatever engine draws it: what a person can do first, on the product's real
  interface rebuilt from its own strings and styles, one thing at a time, a
  statement of five words or fewer before each demo, engineering only in the
  last quarter, about a minute long. A pasted brief is a request, not the
  structure.
- **Rule:** Write the cue sheet (the words) before any picture, and check that
  the words alone tell the story to someone who has never heard of the product.
- **Check before handing over:** take every demo from the live product. The
  first draft claimed "remove a chip and the search widens", and the live search
  for "art in japan" answers "Narrow your search".

## 2026-12-11: a demo inside a film plays whole and steady

Junaid scored the DMOZSTYLE production film 75% and called the demonstration
"distorted and distraction". I had recorded the site at 1120px, then zoomed and
panned inside each window to make small text readable, at 1.5× speed.

- Record the product at the size it will be shown (1024×576 for a 1320-unit
  window), so the whole page is legible with no zoom.
- Never animate a crop inside a demo window. The camera moves; the recording
  stays still.
- One scroll per recording at most, and no decoration that keeps moving during a
  hold.

## 2026-12-11: change the one thing asked for, keep the rest

Junaid asked to "try hero transition from one screen to another, than boxed like
you have implemented". I rebuilt the whole film full frame and dropped the
canvas, lines and parallax. He replied that I "should kept the video as it was,
just transition one screen (the actual demo) in a hero style".

- A request to change a transition changes the transition. Keep everything else
  in the film as it was.
- "Screen" meant the demo window. The window is the hero: it lifts off one stop
  and flies to the next while the canvas moves behind it.
- When a short request could mean a small change or a rebuild, make the small
  change.

## 2026-12-11: judge a film's pace by measured motion, not by eye

Junaid compared the film with portfolio.mp4 frame by frame and said the pace,
easing and micro-motion felt amateur. Measure the reference before tuning: mean
frame-to-frame change per second, and the peak in each transition. The reference
averages about 5 and peaks at about 41; my first cut averaged 1.3 and peaked at
25 with a near-static hold. Blur lowers frame-to-frame change, so a blur change
needs a visual check on the whip frames rather than a number.

## 2026-12-11: numbers on screen count up, they do not appear finished

Junaid noted the figures in the film appeared already finished. A figure that is
shown in a film counts up from zero to its value as its card arrives, with the
same easing as the card.

## 2026-12-11: every title bar types the same way, after its stop lands

Junaid saw the bar text animate on stop 04 but not on the others. The labels
typed at 24 letters a second and started during the whip, so most bars were
finished before the viewer's eye reached them. Every bar now starts typing half
a second after its stop lands, at 14 letters a second.

## 2026-12-11: a heading says what is on screen, in plain words

Junaid on the storyboard's "Filed by hand": "do not use any sloppy ai heading …
what does it even mean". The heading tried to be evocative and said nothing. A
title bar names the feature the viewer is watching ("Browse by topic", "Filter
by country"), and the caption under it states one fact in a plain sentence. Read
every heading cold before it goes on screen.

## 2026-12-11: a critique fixes the story, it does not reset the craft

After the director's review, I rebuilt the DMOZSTYLE film as a flat 2D cut and
dropped the animation Junaid had already approved: lines drawing on, hatch,
ticks, block reveals, depth of field and the flying demo window. "how come we
lost all the work on nice animation before, now it looks like some crappy video
transition one after another". The fix put the new story, copy and recordings
back into the animated film. When a review changes content, change the content
in the system that works; never swap out an approved motion system without
asking.

## QA sign-off must test the user's words, not a proxy metric

The owner asked for the scene 04 runs to stop stretching "the whole section". QA
reduced that to one number (each run's height equals its content height), the
developer passed it, and QA approved, while the block still spanned the full
stage width with labels 900px from their values and the stage numeral crossing a
row (feedback/img_48.png). Before approving a visual change, look at the
screenshot against the request itself, and check width as well as height,
overlap with decorative layers, and how close labels sit to their values.

## "Fits" is not "looks right": check alignment and text rhythm too

QA signed off stages on clientH = scrollH alone, so the scene 03 tiles sat
pinned to the top of a mostly empty stage (feedback/img_49.png), and nobody
reviewed the text column, where a flex gap put a subheading as far from its own
paragraph as from the one above (feedback/img_50.png). For every visual change,
check vertical and horizontal centring, and the spacing between a heading and
its paragraph, in the screenshot itself.

## A scroll effect is verified in every browser the owner uses

The band colour fade passed in Chrome and flipped in Firefox: Firefox animates a
registered custom property discretely, while it interpolates a real property
such as `background-color`. Check scroll-driven work in Chrome and Firefox (a
headless Firefox over WebDriver BiDi, stepping `scrollTo` with two frames per
step), and animate the property that paints rather than a variable that feeds
it.

## A rule is done when it meets the viewport edge or another rule

On the zig-directory case study the 11/12 row got a plain `border-top` and
`border-bottom`, so both rules stopped at the text column while every other rule
on the page bleeds edge to edge. A computed `1px solid` and a zoom on the middle
of the line both passed; the break was at the right end (feedback/img_55). Any
horizontal rule a section owns goes through `.bleed-rule` / `.bleed-divider`,
and the check is a zoom on both ends of every rule, plus every place where a
vertical rule should meet a horizontal one.

## 2026-12-13: an island the build splits loses its CSS, and a test is not the spec

The live zig-directory laptop rendered at its pixel size, 2018px in a 1009px
stage, with an unstyled slider. `scene.ts`, loaded lazily by the island,
imported `poseAt` from `timeline.ts`, which the island imports too, so Rollup
moved the island and its CSS module into a shared chunk. Fresh links only the
`fresh-island__*.css` of the island entry. Dev serves no chunks, so it looked
right locally.

- A module an island loads lazily never imports runtime code the island also
  imports. Pass values in; share only types (`import type`).
- After a build, `ls _fresh/client/assets | grep <Island>`: an island with a CSS
  module must have a `fresh-island__<Island>-*.css`. Check the production build
  (`deno task build && deno task preview`) in Chrome, not only dev.
- When a test fails on content, find out whether the content change was intended
  before restoring the content. Kubernetes had been removed from the
  zig-directory stack on purpose; the test needed updating.

## 2026-12-13 — Copy that follows the voice rules still read as AI to Grammarly

- **Correction:** OpenGuessr's scene 01 brief "keeps detecting it as strongly
  AI" in Grammarly's AI Detector, though the copy followed the voice rules. A
  BBC news story passes the same detector.
- **Cause:** the rules produce tidy, balanced prose: short parallel sentences,
  contrast pairs, reason clauses that argue, glossary sentences and stand-alone
  lists. The detector reads that register as model text.
- **Rule:** prose a reader sees must pass Grammarly's AI Detector with no
  passages left to review. Write it in a spoken register (second person for what
  the user does, contractions, loose joins, plain repeated words) and test it in
  the detector, rewriting the darkest highlight until it passes. The full list
  is rule 26 of the `junaid-copy` skill.

## 2026-12-13 — A case study read as a pile of facts, not a story

- **Correction:** "pay close attention instead of just throwing random
  information". Each OpenGuessr scene was four labelled blocks (problem,
  solution, result, trade-offs), each repeated facts from other scenes, and the
  lessons restated the open gaps.
- **Rule:** a case study is one story. Each scene tells its problem and its fix
  in one paragraph, hands on to the next scene in one line, and says a fact
  once: limits live in "What remains open" and other scenes point to it. Read
  the whole page in order for repeats before calling it done, and pass every
  section through the detector on its own.

## 2026-12-13 — A server left running stalled the case-study runner

- **Symptom:** the review phase wrote its notes and its result at 13:37, but
  `claude -p` stayed alive for an hour because a `deno task dev` its agent
  started in the background was still running, so accept never started.
- **Rule:** the runner never waits on an agent's children. `entrypoint.sh` runs
  each phase in its own process group, watches the log for the result line and
  then kills the group.

## 2026-12-13 — A new copy rule was never applied to the pages already live

- **Correction:** "Confirm the lesson learn to avoid AI slop ... has been
  applied to Dmozstyle and Hooklab retrospectively". It had not: both pages
  still had bold lead-in labels and the HookLab brief alone drew three strong
  detector passages.
- **Rule:** when a copy rule is learned on one page, list every published page
  it covers and re-test each one in the same session. Passing drafts through the
  Grammarly Humanizer first, then fixing its fact errors with the smallest edit,
  passes far more often than rewording by hand. Paste text into the detector by
  typing it; `execCommand("insertText")` does not re-run the detector and can
  crash the Coda doc.

## 2026-12-14 — A scene panel taller than the stage renders small

- **Symptom:** the first Shorten panels were 875, 697 and 655 units tall. The
  story scene stage caps a visual at 573px, so they rendered 340–440px wide and
  every label fell below the type ramp. Type-checks and curl passed.
- **Rule:** a `Panel` used as a scene visual stays at or under 560 units tall,
  so it renders at 520. Cut nodes and one-line the notes before touching the
  spacing ladder. Measure the rendered svg width, not the viewBox.

## 2026-12-14 — A diagram arrow can state a falsehood the prose avoids

- **Symptom:** the prose said CloudFront logs the query string the visitor sent,
  but two diagrams drew the access log downstream of the edge function, with
  `s=…` on the arrow into it.
- **Rule:** fact-review every diagram's arrows and labels against the code, the
  same as the copy, and feed each node from what really reaches it.

## 2026-12-14 — A dev port held by another worktree

- **Correction:** the operator found port 5275 was served from another worktree,
  so pages read there were not this branch.
- **Rule:** before using any local port, check that the listening process's cwd
  is this worktree (`readlink /proc/$pid/cwd`).

## 2026-12-14: copy the reference shot the owner names, not a nearby one (CMS studies, scene 02)

- **Pattern:** Junaid asked for a 3D carousel "like in the DMOZSTYLE video". I
  picked the ring shot at 0:08 and built a three.js ring. He said it did not
  look well and pointed at the film's last shot: a grid whose columns drift in
  opposite directions.
- **Rule:** Before building from a reference film, cut a contact sheet of the
  whole film and confirm which shot is meant. If two shots fit the words, show
  both frames and ask.
- **Rule:** Climb the ladder first. Columns drifting on scroll are a CSS scroll
  timeline, not a WebGL island.
- **Second correction, same day:** the grid showed only the top of each page.
  Junaid: "it is not banner, it is page", and "reduce the same page, there are
  various pages look like same but only heading change".
- **Rule:** A page tour shows whole pages, captured full length from the live
  site at 1440 wide, at their own height. Show one page per template: a set of
  pages that share a layout and differ only in heading and text is one tile.

## 2026-12-14: what the AI Detector flags in a case-study scene (Airport)

- **Pattern:** Airport's eight scenes took about 60 scans. Hand rewrites of the
  same idea kept scoring strong; three things accounted for nearly every flag: a
  run of three or more items (a list, or a chain of verbs), an opening that
  defines a term ("A component is…"), and step-by-step process description (CI
  and deploy steps).
- **Rule:** Find the flagged sentence by bisection: scan it with a paragraph
  that already passed and see whether the pair flags. Fix only that sentence.
  When a sentence describes a process the panel beside it already shows, cut it
  and let the panel carry it.
- **Rule:** After two failed hand rewrites of a section, run it through the
  Grammarly Humanizer, fix its fact slips (it swaps "I" for "we" and loses
  subjects), and re-scan the exact final text.
- **Rule:** Re-scan after every fact fix. A one-word change can move a section
  from passing to strong.

## 2026-12-14: restore means restore (CMS studies, `feedback/airport-drupal/changes/`)

- **Pattern:** Asked to bring back the content architecture, I let an agent
  restore the old site maps and then re-lay them out (shorter pages, squashed
  sketches, moved columns) so they fitted a full-width scene. I accepted the
  report without comparing it to the original. Junaid: "the diagram used to be
  better in previous version, I am not sure why you changed, use svg if you
  think it wont fit".
- **Rule:** A restored diagram keeps its original geometry. When it doesn't fit,
  scale the SVG and offer Enlarge; never redraw it to fit.
- **Rule:** A scene with a picture is a split scene, text beside the visual, and
  the sides alternate down the page. A new scene can flip its neighbour, never
  break the alternation.
- **Check before handing over:** put the restored diagram beside its original
  render from the commit it came from; any difference needs a reason the owner
  asked for.

## 2026-12-18: a reference post is study material (zig-bplus-tree)

- **Pattern:** The B+ tree post sent readers to Brad Cypert's article "to read
  first" and then went straight into zigstore's code. Junaid: "remove reference
  … you should be using this for yourself, use it to explain the concept and
  then how it is used, do not rush it, see how well it is written".
- **Rule:** Read the reference for its teaching order and leave it out of the
  post. Explain the idea first with no code (why a page-sized node, how a B+
  tree differs from a B-tree, how a search goes down), then each part of the
  implementation, with every claim taken from that implementation's source.
- **Rule:** When the explanation is a comparison, draw it as a `Pair` with both
  panels the same shape, and let the prose describe one side. The "X does this,
  Y does that" paragraph scored strong in Grammarly in every wording.
- **Check before handing over:** every sentence about the implementation names
  the file it rests on, and the post passes the detector section by section and
  then in order.

## 2026-12-19: a shorter scene shows what sits under its stage (scene-peek)

- **Pattern:** Case-study scenes became one peek (`--s-6`) shorter than the
  window so the next eyebrow shows at the bottom. During a pin the sticky stage
  ends 89px above the window edge and the stage slot fills the gap. The slot
  took the scene's tone, but the 3D laptop paints its own opaque black, so on
  the seven pages where it sits in a graphite scene a grey band showed under it.
  Landing screenshots never showed it; only a capture mid-pin did.
- **Rule:** Every full-height rule in the story sequence uses `--scene-h`, and
  `--scene-peek` is set in one place, `styles/tokens.css`. The slot behind a
  sticky stage is the colour the stage actually paints: its tone, or
  `--stage-black` while the laptop canvas is mounted.
- **Check before handing over:** sample every pinned or tall scene mid-pin at
  1440 and 1920 with WebGL on, and compare the strip under the stage with the
  stage's bottom edge. The Chrome extension pins the tab's viewport, so check
  other window sizes in a same-origin iframe of the exact size.

## 2026-12-25: a comment on a list repeats the item it is about (25 years post)

- **Pattern:** The post said "I've only changed numbers 3, 17 and 21" and then
  explained each change in two lines without saying what the item used to be or
  what it became. Junaid: "you are assuming reader has just copied the whole
  list in their head".
- **Rule:** Never make a reader look something up by number. Each explanation
  stands on its own: my wording as the heading, the original quoted in the first
  sentence, then the reason with room to tell it.
- **Check before handing over:** read each explanation with the list covered up.
  If it doesn't make sense, it is missing the item it is about.

## 2026-12-25: use the career-wide figure, not the smallest one (25 years post)

- **Pattern:** The estimates section rested on "over 100 projects as a
  freelancer", which is seven years of a career of nearly 25. Junaid: "do not
  undersell my experience".
- **Rule:** When a point is about the whole career, lead with the whole-career
  figure (over 1,000 projects in an agency environment, from Junaid). Use a
  figure from one period only for a claim about that period.
- **Same day, same post:** "You are under selling my poly-glot abilities". The
  range was told as a dated timeline (PHP, then React by 2017, then Kubernetes
  in 2023), followed by "knowing nothing" and "a bit embarrassing".
- **Rule:** Show breadth as disciplines side by side, without years. Never add
  self-deprecation Junaid didn't write.
- **Same day, same post:** "this still does not read like a Principal who is
  leading engineering teams will say". The sections described what Junaid can do
  himself.
- **Rule:** Career writing in Junaid's name speaks as someone leading teams: the
  decision, who has to live with it, and what the team can do without him. Take
  the example from the Trajectory on the About page before a side project.

## 2026-12-28: the point first, then the detector (microservice patterns post)

- **Pattern:** The first version was reworded until Grammarly passed it and the
  meaning went. Each pattern was buried in a story about ordering a kettle, the
  sections followed the source article's order, and the post credited the
  article Junaid had sent as reference. Junaid: "who talk about kettle? I have
  no idea what are you saying", "some words mashed together with no focus on
  what is the point", "it was for your reference, not for the audience".
- **Rule:** A link Junaid sends as reference is for me. Never name or link it in
  the copy unless he asks for it.
- **Rule:** In an explainer, each section opens with the problem, then the fix,
  then where he used it. Use the plainest standard example and keep its details
  out unless the point needs them.
- **Rule:** Choose the reading order from how one problem leads to the next, not
  from the source. Group the sections so the contents list shows that order.
- **Check before handing over:** get the meaning right with a cold reader first,
  then change the register for the detector, then have the final text read cold
  again. `monolith-or-microservices.mdx` is the register to match: clear, full
  paragraphs, and it passes.

## 2026-12-28: Junaid's own explaining style (his CQRS text)

- **Pattern:** I took "human" to mean chatty. My version said "send a copy of
  whatever's changed" where his named the mechanism: each service publishes
  events, a reporting component consumes them.
- **Rule:** Explain a technical idea in this order, one job per paragraph: the
  problem, how it works with a named example for each part, the cost and its
  cause, then the precise term. State claims at their real strength ("might",
  "usually", "an example of").
- **Rule:** When he uses a project as an example, say what is shared or split,
  the real limit, and why it was built that way. "A busy day can slow the other
  two down" says none of that.
- **Grammarly:** his own CQRS text had one paragraph marked "very likely AI", so
  the detector can't be the judge of clear technical writing. Report the score
  and keep the clear version.

## 2026-12-29: Size a fan of agents to the rate limits

- **Pattern:** I started six background agents at once. Four were Opus
  researchers loading Dribbble pages in the same Chrome, each with a budget of
  about 45 screenshots. Dribbble rate-limited the browser several times and
  Junaid said "be careful of the ratelimit". He did not say which limit; I read
  it as both the site's and his Claude usage.
- **Rule:** One browsing agent per website at a time. Pace the page loads, read
  text with `get_page_text` before taking a screenshot, and give each agent a
  small stated budget of about 12 browser calls.
- **Rule:** Before a fan of agents, say in one line how many will start and on
  which model. Run heavy Opus agents two at a time, and prove a pipeline with
  one agent, not with all of them.
- **Rule:** When a limit is hit, cut the budgets of the agents that are running.
  Stopping them wastes what they have already read.

## 2026-12-29: A post needs an outline before it needs sentences

- **Pattern:** The FizzBuzz post was rejected: "does post make any sense, it
  feels like some rubbish cluttered together, no appreciation for human
  attention and reading flow". I had no stated point in the opening, opened a
  testing post with a Zig memory bug, described steps without showing their
  code, and then rewrote clear sentences into chat ("have a tidy up", "the
  breaking bit") to lower the Grammarly score. The lesson above already said
  human does not mean chatty and the detector is not the judge.
- **Rule:** Write the outline first: the opening says what the post covers and
  in what order, each section has one job, and each paragraph has one job. Check
  the outline against a post he approved before writing a sentence.
- **Rule:** One story per post. A second finding, however interesting, goes in
  its own post or is cut.
- **Rule:** Show every step's code. If the prose says "I added a check", the
  check is on the page.
- **Rule:** Run the detector once on the finished text and report the score.
  Never reword a clear sentence to move it.
- **Rule:** Before handing over, read the post cold as a reviewer and say what
  its point is in one sentence. If that takes a second read, it is not ready.
- **Rule (same day):** "do we need to patronise technical audience with tdd
  explanation?" Don't define a term the post's readers use every day (TDD, red,
  green, refactor, refactoring, filter and map). Link it at most. Define only
  the post's own terms, such as "plain number".
