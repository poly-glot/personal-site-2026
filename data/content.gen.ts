import type { BlogPost, WorkProject } from "@/src/types.ts";

export const POSTS: BlogPost[] = [
  {
    "id": "adr-as-build-gates",
    "title":
      "What HookLab's out-of-date README taught me about written decisions",
    "deck":
      "I write my decisions down in READMEs and rules files. The ones something checked were still true.",
    "date": "2026-11-15",
    "year": 2026,
    "topics": [
      "Architecture",
      "Process",
    ],
    "readMin": 7,
    "abstract": "GATE",
    "tone": "linear-gradient(135deg, #f8a41d22, #02292008)",
    "teaser":
      "I went back through four of my projects to see which written decisions were still true.",
    "toc": [
      {
        "id": "which-stayed-true",
        "text": "Which of my decisions stayed true",
      },
      {
        "id": "four-places",
        "text": "The guest limit, written in four places",
      },
      {
        "id": "two-small-checks",
        "text": "Two small checks",
      },
      {
        "id": "not-everything",
        "text": "Decisions I would not check",
      },
      {
        "id": "closing",
        "text": "Try it on one decision",
      },
    ],
  },
  {
    "id": "agentic-ai",
    "title": "What makes an AI system agentic",
    "deck":
      "A chatbot, a scripted automation and retrieval-augmented generation all follow steps that a developer fixed in advance. I've set out the one test I use for whether a system is agentic, what other agents and a protocol add to it, and when I'd build an agent.",
    "date": "2026-02-05",
    "year": 2026,
    "topics": [
      "Architecture",
    ],
    "readMin": 9,
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #2193b022, #01010108)",
    "teaser":
      "The test I use for whether an AI system is agentic, three common systems that don't pass it, and when I'd build an agent.",
    "toc": [
      {
        "id": "fixed-path",
        "text": "Three systems that follow a fixed path",
      },
      {
        "id": "agent-loop",
        "text": "One agent is a loop that the model controls",
      },
      {
        "id": "agent-team",
        "text": "What other agents and a protocol add",
      },
      {
        "id": "costs",
        "text": "What the loop costs",
      },
      {
        "id": "when",
        "text": "When I'd build an agent",
      },
    ],
  },
  {
    "id": "azadi-go-card-and-bank-details",
    "title": "What Azadi stores about a card and a bank account",
    "deck":
      "Azadi's server never receives a card number, and it encrypts bank details before it saves them. I've gone through what it keeps of each, what it can show without decrypting anything, and which part of a payment is still to be built.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
    ],
    "readMin": 4,
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #2193b022, #02292011)",
    "teaser":
      "How a car finance portal takes a card without receiving its number, and stores a bank account with only six digits readable.",
    "toc": [
      {
        "id": "card",
        "text": "The card number goes straight to Stripe",
      },
      {
        "id": "paid",
        "text": "Stripe's message decides that a payment is paid",
      },
      {
        "id": "bank",
        "text": "Bank details are encrypted before they're saved",
      },
      {
        "id": "read-back",
        "text": "The portal never reads the full number back",
      },
      {
        "id": "not-yet",
        "text": "Taking the payment is still to be built",
      },
    ],
  },
  {
    "id": "azadi-go-login-limits",
    "title": "How Azadi logs customers in without a password",
    "deck":
      "Azadi's customers log in with three details that other people might know. The portal limits how often anyone can guess them and how long a login lasts, and it counts both within one running copy.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Platform",
    ],
    "readMin": 4,
    "abstract": "GATE",
    "tone": "linear-gradient(135deg, #2193b022, #65656511)",
    "teaser":
      "How a car finance portal limits wrong guesses when there's no password, and where it keeps the counts and the sessions.",
    "toc": [
      {
        "id": "two-counts",
        "text": "Two counts on every login",
      },
      {
        "id": "session",
        "text": "What a login gives you",
      },
      {
        "id": "memory",
        "text": "Where the counts and sessions are kept",
      },
    ],
  },
  {
    "id": "azadi-go-three-runtimes",
    "title":
      "What changed when I built one portal in Spring Boot, Go and Helidon",
    "deck":
      "I spent most of the comparison on memory, and it came to less than a tenth of the bill. The wait for the first page was five seconds on all three builds, because of a setting I'd already fixed somewhere else.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Performance",
      "Platform",
    ],
    "readMin": 6,
    "abstract": "GRID",
    "tone": "linear-gradient(135deg, #2193b022, #03222811)",
    "teaser":
      "One customer portal built in Spring Boot, Go and Helidon and measured on Cloud Run, and why the bill and the first page hardly changed.",
    "toc": [
      {
        "id": "builds",
        "text": "How the three builds differ",
      },
      {
        "id": "busy-hour",
        "text": "What a busy hour costs",
      },
      {
        "id": "first-page",
        "text": "Why the first page took five seconds on all of them",
      },
      {
        "id": "measure-first",
        "text": "What I'd measure first",
      },
    ],
  },
  {
    "id": "c2pa-ai-act",
    "title":
      "What the EU AI Act says about marking AI content, and how I did it with C2PA",
    "deck":
      "The EU AI Act now requires AI-generated content to carry a mark that software can read. I built a demonstration that signs AI images with C2PA, and this is what the law asks for, what a signature covers, and why it stops working after a year without a timestamp.",
    "date": "2026-12-29",
    "year": 2026,
    "topics": [
      "Architecture",
      "Process",
    ],
    "readMin": 11,
    "abstract": "SIGN",
    "tone": "linear-gradient(135deg, #2193b022, #01010108)",
    "teaser":
      "What Article 50 of the EU AI Act asks for, how I sign AI images with C2PA, and why the signature needs a timestamp.",
    "toc": [
      {
        "id": "article-50",
        "text": "What Article 50 asks for, and of whom",
      },
      {
        "id": "two-marks",
        "text": "What the law leaves to you",
      },
      {
        "id": "manifest",
        "text": "What a C2PA manifest says, and what it proves",
      },
      {
        "id": "signing",
        "text": "How c2pa-demo signs a file",
      },
      {
        "id": "certificate",
        "text": "The signing certificate expires after a year",
      },
      {
        "id": "timestamp",
        "text": "A timestamp keeps the signature valid after that",
      },
      {
        "id": "before-you-build",
        "text": "What I'd settle before building this for a product",
      },
    ],
  },
  {
    "id": "crea8ive-page-templates",
    "title": "How four templates drew 38 of a site's 52 pages",
    "deck":
      "Most of the Crea8ive Design site comes from four PHP templates. A template can only vary what its pages are able to hand to it, and the browser title shows what happens when they can't.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Engineering Culture",
    ],
    "readMin": 5,
    "abstract": "GRID",
    "tone": "linear-gradient(135deg, #1565c020, #f8a41d0a)",
    "teaser":
      "How a PHP site kept 52 pages in step with four templates, and why all of those pages share one title.",
    "toc": [
      {
        "id": "page-file",
        "text": "A page file names its section and its template",
      },
      {
        "id": "data",
        "text": "The packages are data",
      },
      {
        "id": "conditions",
        "text": "The headings are conditions",
      },
      {
        "id": "title",
        "text": "The title is printed before the page runs",
      },
      {
        "id": "when",
        "text": "When a condition belongs in the data",
      },
    ],
  },
  {
    "id": "crea8ive-rounded-corners",
    "title": "How I built rounded boxes before every browser could draw them",
    "deck":
      "The Crea8ive Design site had to look right in Internet Explorer 6, which couldn't round a corner. I built each box from three images, and only the middle one repeats, so the box fits any amount of text.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Engineering Culture",
    ],
    "readMin": 4,
    "abstract": "FIG",
    "tone": "linear-gradient(135deg, #1565c020, #f8a41d0a)",
    "teaser":
      "How three images make a rounded box that grows with its text, what each new width costs, and the CSS property that replaced them.",
    "toc": [
      {
        "id": "three-images",
        "text": "Only the middle image repeats",
      },
      {
        "id": "widths",
        "text": "Every width needs its own images",
      },
      {
        "id": "ie6",
        "text": "Internet Explorer 6 needed a patch",
      },
      {
        "id": "now",
        "text": "What CSS has in its place",
      },
    ],
  },
  {
    "id": "crea8ive-saved-pages",
    "title": "How I keep an old PHP site online without a PHP server",
    "deck":
      "I keep the Crea8ive Design site online by running its PHP once at each deploy and saving every page as HTML. That works when every visitor gets the same page, and when the list of pages to save comes from the site's own links.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Platform",
    ],
    "readMin": 6,
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #1565c020, #f8a41d0a)",
    "teaser":
      "How a deploy saves an old PHP site as HTML, why the list of pages misses 41 addresses, and what saving the pages doesn't fix.",
    "toc": [
      {
        "id": "same-page",
        "text": "Every visitor gets the same page",
      },
      {
        "id": "deploy",
        "text": "The deploy runs the PHP once for each page",
      },
      {
        "id": "list",
        "text": "The list of pages comes from the files",
      },
      {
        "id": "links",
        "text": "Following the links finds the pages that are missing",
      },
      {
        "id": "not-fixed",
        "text": "What saving the pages doesn't fix",
      },
      {
        "id": "when",
        "text": "When a site can be saved like this",
      },
    ],
  },
  {
    "id": "dmozdb-durable-writes",
    "title":
      "How my database keeps every write durable without syncing each one",
    "deck":
      "dmozdb answers a write only once it's on disk. Doing that link by link made large requests slow, so I moved the wait to the end of the request. This is how that works, and what dmozdb does when a sync fails.",
    "date": "2026-12-30",
    "year": 2026,
    "topics": [
      "Architecture",
      "Performance",
      "Open Source",
    ],
    "readMin": 12,
    "abstract": "GRID",
    "tone": "linear-gradient(135deg, #2193b022, #01010108)",
    "teaser":
      "Why dmozdb waits for the disk once per request instead of once per write, what that did for large requests, and what it does when a sync fails.",
    "toc": [
      {
        "id": "before-the-answer",
        "text": "What happens before dmozdb answers",
      },
      {
        "id": "sync-per-link",
        "text": "Why a sync for every link was slow",
      },
      {
        "id": "one-wait",
        "text": "Waiting once for the whole request",
      },
      {
        "id": "failed-sync",
        "text": "What happens when a sync fails",
      },
      {
        "id": "recovery",
        "text": "What dmozdb accepts when it restarts",
      },
      {
        "id": "when-its-enough",
        "text": "When one wait is enough",
      },
    ],
  },
  {
    "id": "dmozstyle-mcp",
    "title": "What an AI assistant is allowed to do in my web directory",
    "deck":
      "Any AI assistant can search DMOZSTYLE without an account, and it can approve or reject links once an admin has signed it in. I'll show how the website checks that permission, and what its checks don't cover.",
    "date": "2026-12-30",
    "year": 2026,
    "topics": [
      "Architecture",
      "Platform",
    ],
    "readMin": 11,
    "abstract": "MAP",
    "tone": "linear-gradient(135deg, #2193b022, #f8a41d11)",
    "teaser":
      "How AI assistants use my web directory through MCP, when they have to sign in, and why the website checks their permission again.",
    "toc": [
      {
        "id": "reach",
        "text": "What an assistant can reach",
      },
      {
        "id": "sign-in",
        "text": "When an assistant has to sign in",
      },
      {
        "id": "second-check",
        "text": "The website checks the account again",
      },
      {
        "id": "own-link",
        "text": "Why an assistant can't submit a link of its own",
      },
      {
        "id": "limits",
        "text": "What the checks don't cover",
      },
      {
        "id": "when",
        "text": "When I'd build it this way",
      },
    ],
  },
  {
    "id": "dmozstyle-rank-fusion",
    "title": "How I merge three searches into one ranked list",
    "deck":
      "My web directory answers a query with three searches and merges their results by position. Even last place on a second list is worth slightly more than moving from 19th to first on one, so this is how each search chooses the links it puts forward.",
    "date": "2026-12-30",
    "year": 2026,
    "topics": [
      "Architecture",
      "Performance",
    ],
    "readMin": 12,
    "abstract": "DOTS",
    "tone": "linear-gradient(135deg, #2193b022, #f8a41d11)",
    "teaser":
      "How DMOZSTYLE merges keyword, semantic and category search by position, and why last place on a second list is worth slightly more than moving from 19th to first on one.",
    "toc": [
      {
        "id": "merge",
        "text": "How the merge scores a link",
      },
      {
        "id": "two-lists",
        "text": "Why two lists beat first place on one",
      },
      {
        "id": "semantic",
        "text": "How the semantic search chooses its 200",
      },
      {
        "id": "ties",
        "text": "What happens when the keyword search ties",
      },
      {
        "id": "when",
        "text": "When I'd merge by position",
      },
    ],
  },
  {
    "id": "dmozstyle-search-tests",
    "title": "What I tested before I chose hybrid search over GraphRAG",
    "deck":
      "GraphRAG looked like a good fit for my web directory. I compared it with simpler searches in Python before I built anything, and this is what the test showed, what I built from it and what its score couldn't tell me.",
    "date": "2026-12-30",
    "year": 2026,
    "topics": [
      "Architecture",
      "Process",
    ],
    "readMin": 11,
    "abstract": "FIG",
    "tone": "linear-gradient(135deg, #2193b022, #01010108)",
    "teaser":
      "How a test in Python ruled out GraphRAG for my web directory, what I built instead, and which searches the test didn't cover.",
    "toc": [
      {
        "id": "test",
        "text": "What the test measured",
      },
      {
        "id": "graphrag",
        "text": "GraphRAG showed no gain over hybrid search",
      },
      {
        "id": "built",
        "text": "What I built from the result",
      },
      {
        "id": "limits",
        "text": "What the score didn't tell me",
      },
      {
        "id": "when",
        "text": "When I'd test like this again",
      },
    ],
  },
  {
    "id": "dmozstyle-sentence-filters",
    "title": "How I turn a sentence into search filters with lookup tables",
    "deck":
      "My web directory reads a sentence with lookup tables and shows what it understood as labels you can remove. This is how it works, what the labels can put right and what they can't.",
    "date": "2026-12-30",
    "year": 2026,
    "topics": [
      "Architecture",
      "Performance",
    ],
    "readMin": 11,
    "abstract": "SIGN",
    "tone": "linear-gradient(135deg, #2193b022, #65656511)",
    "teaser":
      "How DMOZSTYLE turns a sentence into search filters with lookup tables, and what the removable labels can and can't put right.",
    "toc": [
      {
        "id": "facts",
        "text": "What the directory knows about each link",
      },
      {
        "id": "matching",
        "text": "How the words are matched",
      },
      {
        "id": "evidence",
        "text": "Which phrases are too weak to be a filter",
      },
      {
        "id": "labels",
        "text": "What a label can undo",
      },
      {
        "id": "too-broad",
        "text": "When removing a label asks for too much",
      },
      {
        "id": "when",
        "text": "When I'd use lookup tables or a model",
      },
    ],
  },
  {
    "id": "donation-fair-draw",
    "title": "How Charity Raffle keeps its draw fair",
    "deck":
      "A raffle draw picks a random number, and most of the work is around that line. The code has to settle which tickets are in the draw, give each one the same chance, and check who is running it.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Process",
    ],
    "readMin": 4,
    "abstract": "GATE",
    "tone": "linear-gradient(135deg, #1c90e322, #f8a41d11)",
    "teaser":
      "How my raffle app fixes the entries before it picks a winner, gives every ticket the same chance, and checks who can run the draw.",
    "toc": [
      {
        "id": "fixed-entries",
        "text": "The entries are fixed before the first pick",
      },
      {
        "id": "same-chance",
        "text": "Every ticket has the same chance",
      },
      {
        "id": "who-can-run-it",
        "text": "The function checks who is asking",
      },
      {
        "id": "limits",
        "text": "What the design leaves out",
      },
    ],
  },
  {
    "id": "donation-ticket-counter",
    "title": "How many orders one ticket counter can take",
    "deck":
      "Every paid order in my raffle app has to update the same number. I sent orders to the live site to see where that stops working. It kept up with 20 a second, and refused 5 of 40 when they arrived in the same instant.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Performance",
      "Architecture",
    ],
    "readMin": 5,
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #2193b022, #1c90e311)",
    "teaser":
      "What happened when I sent 160 orders to one DynamoDB counter in the same instant, and what eight counters changed.",
    "toc": [
      {
        "id": "one-count",
        "text": "Every paid order changes the same count",
      },
      {
        "id": "bursts",
        "text": "Orders that arrive together get refused",
      },
      {
        "id": "local-tests",
        "text": "My local tests hid the limit",
      },
      {
        "id": "eight-counters",
        "text": "Eight counters took every burst",
      },
      {
        "id": "database-limit",
        "text": "The database runs out first on a long sale",
      },
      {
        "id": "one-counter",
        "text": "The live raffle has one counter",
      },
    ],
  },
  {
    "id": "donation-ticket-numbers",
    "title": "How Charity Raffle gives out ticket numbers with no gaps",
    "deck":
      "Raffle tickets need numbers that never repeat and never skip, and payments don't arrive in a tidy queue. One database transaction gives each paid order its numbers, and a daily check looks for anything it missed.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
    ],
    "readMin": 6,
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #1c90e322, #65656511)",
    "teaser":
      "How one DynamoDB transaction gives each paid raffle order its ticket numbers once, even when two payments land together or Stripe sends a message twice.",
    "toc": [
      {
        "id": "after-payment",
        "text": "Tickets only exist after the payment",
      },
      {
        "id": "same-count",
        "text": "Two orders can read the same count",
      },
      {
        "id": "one-transaction",
        "text": "One transaction makes three changes",
      },
      {
        "id": "retries",
        "text": "An order that loses tries again",
      },
      {
        "id": "daily-check",
        "text": "A daily check reads the ledger",
      },
      {
        "id": "turns",
        "text": "The orders take turns",
      },
    ],
  },
  {
    "id": "ech-uk-one-set-of-pages",
    "title": "How one set of pages fits phones and desktops on a 2014 site",
    "deck":
      "In 2014 a lot of small businesses gave phones the desktop page or sent them to a separate mobile site. I built one set of pages for Elite Care Homes instead, and one breakpoint does most of the work.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Performance",
    ],
    "readMin": 5,
    "abstract": "GRID",
    "tone": "linear-gradient(135deg, #00a3e022, #ffffff05)",
    "teaser":
      "How one breakpoint, a grid set in percentages and one small function let the same 12 pages work on a phone and on a desktop.",
    "toc": [
      {
        "id": "one-breakpoint",
        "text": "One breakpoint switches the layout",
      },
      {
        "id": "download",
        "text": "A phone doesn't download what it won't show",
      },
      {
        "id": "menu",
        "text": "The menu needed a second copy and a function",
      },
      {
        "id": "result",
        "text": "What one set of pages gave the site",
      },
    ],
  },
  {
    "id": "ech-uk-plain-html",
    "title": "How a 12-page website works without a CMS",
    "deck":
      "Elite Care Homes is 12 plain HTML files, with no CMS, no build step and no server code. That leaves almost nothing to run, and it puts the menu and the footer in 12 places.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Process",
    ],
    "readMin": 5,
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #00a3e022, #65656511)",
    "teaser":
      "What 12 plain HTML files save you from running, what the repeated menu and footer cost, and the one change that would fix it.",
    "toc": [
      {
        "id": "nothing-runs",
        "text": "Nothing runs when somebody opens a page",
      },
      {
        "id": "twelve-copies",
        "text": "The menu and the footer are in all 12 files",
      },
      {
        "id": "drift",
        "text": "The copies have drifted apart",
      },
      {
        "id": "one-file",
        "text": "One file for the menu and one for the footer",
      },
    ],
  },
  {
    "id": "fizzbuzz-tests",
    "title": "What FizzBuzz taught me about testing before I refactor",
    "deck":
      "I built FizzBuzz one test at a time, and all the tests still passed when I broke the code on purpose. This is how I found the gap, and the test I added before refactoring.",
    "date": "2026-12-29",
    "year": 2026,
    "topics": [
      "Engineering Culture",
      "Process",
    ],
    "readMin": 7,
    "abstract": "DOTS",
    "tone": "linear-gradient(135deg, #f8a41d22, #2193b011)",
    "teaser":
      "FizzBuzz built one test at a time in JavaScript, what those tests didn't check, and the test I added before refactoring the code.",
    "toc": [
      {
        "id": "odd-example",
        "text": "Why use an example this small",
      },
      {
        "id": "tdd",
        "text": "Building it one test at a time",
      },
      {
        "id": "the-gap",
        "text": "What these tests don't check",
      },
      {
        "id": "better-test",
        "text": "A test that checks every answer",
      },
      {
        "id": "refactor",
        "text": "Refactoring with the test in place",
      },
      {
        "id": "worth-it",
        "text": "When the refactor is worth it",
      },
      {
        "id": "real-code",
        "text": "Checking the tests on a real project",
      },
    ],
  },
  {
    "id": "hiring-principal-engineers",
    "title": "What I look for in a Principal Engineer",
    "deck":
      "I used to be proud of being needed for everything. Now I look for a Principal Engineer whose team runs well on a day they're not there.",
    "date": "2026-11-15",
    "year": 2026,
    "topics": [
      "Career",
      "Engineering Culture",
      "Checklist",
    ],
    "readMin": 9,
    "abstract": "DOTS",
    "tone": "linear-gradient(135deg, #f8a41d22, #65656511)",
    "teaser":
      "I explain how I'd interview a Principal Engineer, and what being always on taught me.",
    "toc": [
      {
        "id": "guardrails",
        "text": "From always on to guardrails",
      },
      {
        "id": "the-role",
        "text": "The other half of the job",
      },
      {
        "id": "what-i-ask",
        "text": "Four questions I'd ask",
      },
      {
        "id": "a-real-document",
        "text": "A real document instead of a whiteboard",
      },
      {
        "id": "signals",
        "text": "Signals I look for",
      },
      {
        "id": "closing",
        "text": "The same test for me",
      },
    ],
  },
  {
    "id": "hooklab-model-sql",
    "title": "How HookLab checks the SQL a model helps to write",
    "deck":
      "A model helps to write the SQL behind HookLab's reports, and every user's requests are in one table. Three checks on that SQL weren't enough, so the server now writes the user filter itself and only accepts what's on a list.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Engineering Culture",
    ],
    "readMin": 8,
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #2193b022, #65656511)",
    "teaser":
      "Why three checks on a model's SQL weren't enough to keep each user to their own rows, and how the server builds and checks each query now.",
    "toc": [
      {
        "id": "one-table",
        "text": "One table holds every user's requests",
      },
      {
        "id": "first-checks",
        "text": "My first two checks only looked for the filter",
      },
      {
        "id": "server-writes-it",
        "text": "The server writes the filter",
      },
      {
        "id": "banned-words",
        "text": "My third check was a list of banned words",
      },
      {
        "id": "one-list",
        "text": "One list for the check and the prompt",
      },
      {
        "id": "limits",
        "text": "What the check refuses, and what it doesn't prove",
      },
      {
        "id": "when",
        "text": "When a model can write the whole query",
      },
    ],
  },
  {
    "id": "hooklab-script-sandbox",
    "title": "Why HookLab runs each stranger's script in its own process",
    "deck":
      "HookLab lets anyone write the script that answers a webhook. A Worker kept those scripts away from my server's data but couldn't limit their memory, so each script now runs in a process of its own.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Platform",
      "Engineering Culture",
    ],
    "readMin": 10,
    "abstract": "GATE",
    "tone": "linear-gradient(135deg, #2193b022, #65656511)",
    "teaser":
      "What a Deno Worker couldn't limit when it ran a stranger's script, what a separate process limits instead, and what still isn't limited for each script.",
    "toc": [
      {
        "id": "without-a-sandbox",
        "text": "What a script could reach without a sandbox",
      },
      {
        "id": "hidden-names",
        "text": "Why hiding Deno and fetch isn't enough",
      },
      {
        "id": "worker-limits",
        "text": "What a Worker couldn't limit",
      },
      {
        "id": "one-process",
        "text": "One process for each script",
      },
      {
        "id": "two-timers",
        "text": "Stopping a script that never finishes",
      },
      {
        "id": "reply",
        "text": "Checking what a script sends back",
      },
      {
        "id": "still-open",
        "text": "What isn't limited for each script",
      },
      {
        "id": "when-its-enough",
        "text": "When a Worker is enough",
      },
    ],
  },
  {
    "id": "hooklab-webhook-checks",
    "title": "What it took to make HookLab's limits hold",
    "deck":
      "A limit holds when one part of the system sees every request it covers, and counts each one before doing the work. Three of the limits in HookLab didn't work that way until I fixed them, and one still doesn't.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Platform",
    ],
    "readMin": 9,
    "abstract": "HOOK",
    "tone": "linear-gradient(135deg, #2193b022, #65656511)",
    "teaser":
      "The limits in my webhook inspector, why three of them could be passed, and how the server counts each request before it does the work.",
    "toc": [
      {
        "id": "where-each-part-runs",
        "text": "Where each part runs",
      },
      {
        "id": "checks",
        "text": "The checks on a webhook",
      },
      {
        "id": "count-first",
        "text": "Counting before the work",
      },
      {
        "id": "endpoints",
        "text": "Creating endpoints on the server",
      },
      {
        "id": "rate-limit",
        "text": "A limit that each instance counts for itself",
      },
      {
        "id": "your-limits",
        "text": "Checking the limits in your own system",
      },
    ],
  },
  {
    "id": "interview-questions",
    "title": "What I listen for when I ask the usual interview questions",
    "deck":
      "Most of the questions I ask in an interview are ones you'll have heard before. I still ask them, and what I'm really listening for is what comes out after the prepared answer.",
    "date": "2026-12-18",
    "year": 2026,
    "topics": [
      "Career",
      "Engineering Culture",
    ],
    "readMin": 9,
    "abstract": "SIGN",
    "tone": "linear-gradient(135deg, #2193b022, #65656511)",
    "teaser":
      "Fourteen common interview questions, why I still ask each one and what I'm actually listening for.",
    "toc": [
      {
        "id": "curiosity",
        "text": "Curiosity",
      },
      {
        "id": "transparency",
        "text": "Transparency",
      },
      {
        "id": "figuring-things-out",
        "text": "Figuring things out",
      },
      {
        "id": "learning",
        "text": "Learning from it",
      },
      {
        "id": "judgement",
        "text": "Judgement",
      },
      {
        "id": "closing",
        "text": "How it comes together",
      },
    ],
  },
  {
    "id": "microservice-patterns",
    "title": "Ten microservice patterns and the problem each one solves",
    "deck":
      "Names like saga and sidecar don't tell you what a pattern is for. I've gone through ten of them, starting with the problem each one solves, and said which ones I've used in my own projects.",
    "date": "2026-12-28",
    "year": 2026,
    "topics": [
      "Architecture",
    ],
    "readMin": 10,
    "abstract": "GRID",
    "tone": "linear-gradient(135deg, #2193b022, #f8a41d11)",
    "teaser":
      "Ten microservice patterns explained with one example, starting with the problem each one solves and ending with where I've used it.",
    "toc": [
      {
        "id": "data",
        "text": "Splitting up the data",
      },
      {
        "id": "requests",
        "text": "Handling requests from the browser",
      },
      {
        "id": "dependencies",
        "text": "When something else fails or changes",
      },
      {
        "id": "running",
        "text": "Running a lot of services",
      },
      {
        "id": "where-to-start",
        "text": "Which ones to start with",
      },
    ],
  },
  {
    "id": "monolith-or-microservices",
    "title": "What I ask before splitting an app into services",
    "deck":
      "People have been arguing about monoliths and microservices for years and teams still come to me with the question. It's got a lot more to do with how many teams ship the app, and if they're stuck waiting on each other, than it has with the code so that's what I'll ask about.",
    "date": "2026-12-18",
    "year": 2026,
    "topics": [
      "Architecture",
      "Engineering Culture",
    ],
    "readMin": 11,
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #2193b022, #65656511)",
    "teaser":
      "I've gone through three of my own builds and what Shopify, Airbnb, Segment, Uber and Prime Video have written up about theirs to show how I go about deciding between one app and a set of services.",
    "toc": [
      {
        "id": "one-app",
        "text": "What one app gets you",
      },
      {
        "id": "where-it-hurts",
        "text": "Where one app starts to hurt",
      },
      {
        "id": "airbnb",
        "text": "Same problem, the other answer",
      },
      {
        "id": "network",
        "text": "What a network call costs",
      },
      {
        "id": "too-many",
        "text": "When there are too many services",
      },
      {
        "id": "one-zip",
        "text": "The shape on a diagram isn't the shape of the code",
      },
      {
        "id": "prime-video",
        "text": "What Prime Video found",
      },
      {
        "id": "question",
        "text": "The question I ask back",
      },
    ],
    "ogImage": "/img/blog/monolith-or-microservices.png",
    "ogImageAlt":
      "A team lead asks whether to split the app into services, and I ask how many teams ship it and whether they're waiting on each other",
  },
  {
    "id": "openguessr-fair-play",
    "title": "What building OpenGuessr taught me about security",
    "deck":
      "A geography game I built for playing with friends from one link. The server does all the scoring, but it turns out every player's browser gets sent the answers to all five rounds as well and I've not fixed that yet, only planned it.",
    "date": "2026-05-04",
    "year": 2026,
    "topics": [
      "Architecture",
      "Open Source",
      "Checklist",
    ],
    "readMin": 12,
    "abstract": "MAP",
    "tone": "linear-gradient(135deg, #f8a41d22, #f8a41d05)",
    "teaser":
      "If a game sends something to the browser then the player can read it.",
    "toc": [
      {
        "id": "the-browser",
        "text": "Why a browser game is hard to keep fair",
      },
      {
        "id": "the-score",
        "text": "The server works out the score",
      },
      {
        "id": "the-distance",
        "text": "Measuring how far off a pin is",
      },
      {
        "id": "the-rules",
        "text": "The database checks every read and write",
      },
      {
        "id": "the-leak",
        "text": "Every player can read the answers",
      },
      {
        "id": "the-fix",
        "text": "The fix so far is only a plan",
      },
      {
        "id": "the-audit",
        "text": "Four holes I closed on 7 April",
      },
      {
        "id": "smaller-gaps",
        "text": "Three smaller holes, still open",
      },
      {
        "id": "checklist",
        "text": "A checklist for small multiplayer games",
      },
      {
        "id": "closing",
        "text": "In short",
      },
    ],
  },
  {
    "id": "openguessr-round-end",
    "title": "How OpenGuessr ends a round when no server is watching the clock",
    "deck":
      "A round of my geography game lasts 60 seconds, but its server code only runs when somebody calls it. The players' browsers ask for the round to end, and the server decides whether it's time.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Open Source",
    ],
    "readMin": 6,
    "abstract": "MAP",
    "tone": "linear-gradient(135deg, #2193b022, #65656511)",
    "teaser":
      "How a multiplayer game on Cloud Functions ends each round for everybody at once, and what happens when a player leaves.",
    "toc": [
      {
        "id": "result-with-the-guess",
        "text": "The result used to arrive with the guess",
      },
      {
        "id": "three-endings",
        "text": "Three events can end a round",
      },
      {
        "id": "server-decides",
        "text": "The browser asks and the server decides",
      },
      {
        "id": "host-vote",
        "text": "The vote for a new host works the same way",
      },
      {
        "id": "leaving",
        "text": "A player who leaves still counts",
      },
      {
        "id": "when",
        "text": "When I'd schedule the ending instead",
      },
    ],
  },
  {
    "id": "openguessr-street-view",
    "title": "Why I replaced the embedded Street View in my geography game",
    "deck":
      "The Street View frame that Google lets you embed shows the address of the street, and it has no setting to hide it. I moved the game to Google's JavaScript API, where each control can be switched off.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Open Source",
    ],
    "readMin": 4,
    "abstract": "MAP",
    "tone": "linear-gradient(135deg, #f8a41d22, #2193b011)",
    "teaser":
      "What an embedded Street View frame gives away in a guessing game, and what changed when I moved to the Maps JavaScript API.",
    "toc": [
      {
        "id": "embedded-frame",
        "text": "The embedded frame showed the address",
      },
      {
        "id": "settings",
        "text": "The JavaScript API has a setting for each control",
      },
      {
        "id": "cost",
        "text": "What the change costs",
      },
      {
        "id": "other-ways",
        "text": "The picture was only one way to the answer",
      },
      {
        "id": "when",
        "text": "When the embedded frame is enough",
      },
    ],
  },
  {
    "id": "outrun-accessibility-audits",
    "title": "Why two accessibility audits disagreed about the same page",
    "deck":
      "Lighthouse marks the Outrun Extinction page down for contrast, and axe finds nothing wrong with it. They measured the page at different moments, and axe once missed a button that was hidden under the logo.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Engineering Culture",
      "Performance",
    ],
    "readMin": 6,
    "abstract": "GATE",
    "tone": "linear-gradient(135deg, #2193b022, #65656511)",
    "teaser":
      "Why Lighthouse gives a page 96 for accessibility when axe finds nothing, and the checks I run on the page beside both of them.",
    "toc": [
      {
        "id": "two-scores",
        "text": "Lighthouse measured text that hadn't faded in",
      },
      {
        "id": "settle",
        "text": "The script scrolls the page before it measures",
      },
      {
        "id": "covered",
        "text": "axe missed a button that was under the logo",
      },
      {
        "id": "journeys",
        "text": "Twelve checks use the page",
      },
      {
        "id": "limits",
        "text": "What they still don't cover",
      },
      {
        "id": "scores",
        "text": "What each score tells you",
      },
    ],
  },
  {
    "id": "outrun-quiz-state",
    "title": "How five answers change a page that has no server behind it",
    "deck":
      "The Outrun Extinction page asks a visitor five questions and then changes its photographs, prices and cards to suit them. I kept the whole thing to one short function and one value in the browser's memory.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Engineering Culture",
    ],
    "readMin": 5,
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #2193b022, #01010108)",
    "teaser":
      "How a static campaign page turns five quiz answers into one value, how the rest of the page follows it, and what it can't do without a server.",
    "toc": [
      {
        "id": "rule",
        "text": "The rule is one short function",
      },
      {
        "id": "one-value",
        "text": "Every section reads one value",
      },
      {
        "id": "announced",
        "text": "The change has to be announced",
      },
      {
        "id": "cost",
        "text": "What saving nothing costs",
      },
      {
        "id": "limits",
        "text": "What the browser can't be trusted with",
      },
    ],
  },
  {
    "id": "outrun-second-campaign",
    "title": "What adding a second campaign showed me about the first",
    "deck":
      "I built Outrun Extinction as a site for one campaign, and added a second about eleven hours after the first commit. Building the second one showed me which parts of the code belonged to the first.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Platform",
    ],
    "readMin": 6,
    "abstract": "GRID",
    "tone": "linear-gradient(135deg, #2193b022, #f8a41d11)",
    "teaser":
      "How one campaign site became a site for two, what moved into each campaign's own folder, and what now keeps them apart.",
    "toc": [
      {
        "id": "shared",
        "text": "The sections stayed shared",
      },
      {
        "id": "moved",
        "text": "What moved into the campaign's folder",
      },
      {
        "id": "boundary",
        "text": "The boundary is checked",
      },
      {
        "id": "changing",
        "text": "What changing a campaign takes now",
      },
      {
        "id": "still-shared",
        "text": "What the campaigns still share",
      },
      {
        "id": "first-day",
        "text": "The split came on the first day",
      },
    ],
  },
  {
    "id": "platform-team-outcomes",
    "title": "What 29 apps taught me about measuring a platform",
    "deck":
      "I run a small platform for my own apps. Counting what was on it told me very little so I looked at how often each new app required me to make a change to it in its first week.",
    "date": "2026-11-15",
    "year": 2026,
    "topics": [
      "Engineering Culture",
      "Platform",
    ],
    "readMin": 5,
    "abstract": "GRID",
    "tone": "linear-gradient(135deg, #f8a41d22, #65656520)",
    "teaser":
      "My very first WordPress site had five setup changes required on my platform in the first week. The six I built after that had one change between them and three changes to the module they share.",
    "toc": [
      {
        "id": "receipts",
        "text": "Counting what the platform holds",
      },
      {
        "id": "first-week",
        "text": "Counting each app's first week",
      },
      {
        "id": "wordpress",
        "text": "The six WordPress sites",
      },
      {
        "id": "limits",
        "text": "Where the counts fall short",
      },
      {
        "id": "closing",
        "text": "Try it on your own platform",
      },
    ],
  },
  {
    "id": "react-hook-budgets",
    "title": "One websocket, not 600: fixing a slow React dashboard",
    "deck":
      "Every card on our asset dashboard was opening a websocket of its own, and that was fine right up until a customer had 600 cards on screen.",
    "date": "2025-09-18",
    "year": 2025,
    "topics": [
      "Performance",
      "DevEx",
      "Engineering Culture",
      "Checklist",
    ],
    "readMin": 7,
    "abstract": "HOOK",
    "tone": "linear-gradient(135deg, #f8a41d22, #01010108)",
    "teaser":
      "Our first go at fixing the dashboard was to open its 600 websockets a few at a time and that didn't get us very far, so we moved the connection out of the cards and now there's just the one.",
    "toc": [
      {
        "id": "the-symptom",
        "text": "The problem",
      },
      {
        "id": "the-diagnosis",
        "text": "The cause",
      },
      {
        "id": "the-wrong-fix",
        "text": "What didn't work: throttling",
      },
      {
        "id": "the-right-fix",
        "text": "What worked: one shared connection",
      },
      {
        "id": "hook-budgets",
        "text": "The rule we use now",
      },
      {
        "id": "what-i-tell-juniors",
        "text": "A checklist for hooks",
      },
      {
        "id": "closing",
        "text": "In short",
      },
    ],
  },
  {
    "id": "shorten-cached-redirects",
    "title": "How Shorten caches a redirect that depends on who clicks",
    "deck":
      "The same short link can send an Android phone and an iPhone to different places, so a stored answer isn't right for everybody. I put a short description of the visitor in the cache key, and a click costs one database read at most.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Performance",
    ],
    "readMin": 7,
    "abstract": "GRID",
    "tone": "linear-gradient(135deg, #1c90e322, #65656511)",
    "teaser":
      "How my link shortener stores an answer for each kind of visitor, why the rules read the same value as the cache key, and what that design gives up.",
    "toc": [
      {
        "id": "one-read",
        "text": "What a click costs without the cache",
      },
      {
        "id": "wrong-answer",
        "text": "Why one stored answer isn't enough",
      },
      {
        "id": "segment",
        "text": "One string for each kind of visitor",
      },
      {
        "id": "checking",
        "text": "Checking that visitors are kept apart",
      },
      {
        "id": "costs",
        "text": "What this design gives up",
      },
      {
        "id": "when",
        "text": "Why four values are enough",
      },
    ],
  },
  {
    "id": "shorten-click-counts",
    "title": "Why my click count read zero while its tests passed",
    "deck":
      "Shorten counts clicks once a night from CloudFront's log. I tested that job with a log I'd written myself, and my log had a value in it that the real one never has.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Engineering Culture",
    ],
    "readMin": 7,
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #1c90e322, #f8a41d11)",
    "teaser":
      "How my link shortener counts clicks from a log, why the count was zero on the live site, and what the count still can't show.",
    "toc": [
      {
        "id": "why-a-log",
        "text": "Why the clicks are counted from a log",
      },
      {
        "id": "expected",
        "text": "What I expected to find in the log",
      },
      {
        "id": "real-log",
        "text": "What the real log held",
      },
      {
        "id": "the-fix",
        "text": "Counting a click when part of it is missing",
      },
      {
        "id": "limits",
        "text": "What the count still can't tell you",
      },
      {
        "id": "real-record",
        "text": "One real line would have shown it",
      },
    ],
  },
  {
    "id": "shorten-no-accounts",
    "title": "What Shorten uses in place of accounts",
    "deck":
      "Nobody signs in to my link shortener. Each link comes with a secret that can change it, so there's no password to store, and no way to recover a secret that's been lost.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
    ],
    "readMin": 4,
    "abstract": "GATE",
    "tone": "linear-gradient(135deg, #1c90e322, #01010108)",
    "teaser":
      "How a secret for each link replaces an account in my link shortener, how the secret and the link's code are made, and what a secret can't do.",
    "toc": [
      {
        "id": "the-secret",
        "text": "A secret for each link",
      },
      {
        "id": "the-code",
        "text": "A code that says nothing about the link",
      },
      {
        "id": "the-costs",
        "text": "What an account would have done",
      },
      {
        "id": "when",
        "text": "What a secret covers",
      },
    ],
  },
  {
    "id": "twenty-five-years",
    "title": "21 reflections after nearly 25 years in tech",
    "deck":
      "Owain Lewis wrote down 21 things he'd learnt from 15 years in tech. I've been at it for nearly 25, and I'd only change three of them.",
    "date": "2025-05-06",
    "year": 2025,
    "topics": [
      "Career",
      "Engineering Culture",
    ],
    "readMin": 3,
    "abstract": "DOTS",
    "tone": "linear-gradient(135deg, #f8a41d22, #65656511)",
    "teaser":
      "Owain Lewis's 21 reflections on working in tech, with the three I'd put differently after nearly 25 years.",
    "toc": [
      {
        "id": "what-i-changed",
        "text": "The three I changed",
      },
    ],
  },
  {
    "id": "txtlocal-balance",
    "title": "How txtlocal counts a payment or a refund only once",
    "deck":
      "Stripe can report the same payment twice, and a job that gives a refund can run twice. txtlocal builds the key of each record from the event it describes and writes it in the same transaction as the balance, so a repeat of either one leaves the balance as it was.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Engineering Culture",
    ],
    "readMin": 6,
    "abstract": "GRID",
    "tone": "linear-gradient(135deg, #2193b022, #01010108)",
    "teaser":
      "How my texting app takes the price of a send, refunds the unsent part and adds a card payment, without counting a repeat.",
    "toc": [
      {
        "id": "micro-pounds",
        "text": "Amounts are whole numbers",
      },
      {
        "id": "reserve",
        "text": "The price is taken before anything is sent",
      },
      {
        "id": "settle",
        "text": "The refund can only be written once",
      },
      {
        "id": "top-ups",
        "text": "A payment is recorded by its event id",
      },
      {
        "id": "limits",
        "text": "What the keys don't cover",
      },
      {
        "id": "choosing-the-key",
        "text": "Choosing the key",
      },
    ],
  },
  {
    "id": "txtlocal-send-once",
    "title": "How txtlocal avoids sending the same text twice",
    "deck":
      "A worker can call AWS and then die before it saves the answer, so it can't know whether the text went out. When you send from the console, txtlocal records each attempt before it makes the call and doesn't repeat it, because a lost text can be refunded and a second copy can't be taken back.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Platform",
    ],
    "readMin": 6,
    "abstract": "DOTS",
    "tone": "linear-gradient(135deg, #2193b022, #65656511)",
    "teaser":
      "Why the worker in my texting app writes two records before it sends a text, and why a repeated job doesn't retry one that AWS might already have.",
    "toc": [
      {
        "id": "second-copy",
        "text": "Where a second copy comes from",
      },
      {
        "id": "claim",
        "text": "The worker claims the text first",
      },
      {
        "id": "attempt",
        "text": "A claim doesn't show that the text was sent",
      },
      {
        "id": "worker-dies",
        "text": "What happens when a worker dies after the attempt",
      },
      {
        "id": "one-rule",
        "text": "One rule for every kind of text",
      },
    ],
  },
  {
    "id": "txtlocal-send-policy",
    "title": "Why txtlocal checks a text again before it sends it",
    "deck":
      "txtlocal runs seven checks on each number in a Quick SMS, but a text can wait in a queue, or be scheduled for next month. Two of those checks depend on things that change in the meantime, so the worker runs them again.",
    "date": "2027-01-01",
    "year": 2027,
    "topics": [
      "Architecture",
      "Engineering Culture",
    ],
    "readMin": 6,
    "abstract": "GATE",
    "tone": "linear-gradient(135deg, #2193b022, #f8a41d11)",
    "teaser":
      "The seven checks my texting app runs before it queues a text, and which of them have to run again before it goes out.",
    "toc": [
      {
        "id": "seven-checks",
        "text": "Seven checks when you press Send",
      },
      {
        "id": "waiting",
        "text": "What can change while a text waits",
      },
      {
        "id": "daily-limit",
        "text": "The daily limit is counted at the worker",
      },
      {
        "id": "once",
        "text": "The checks that only run once",
      },
      {
        "id": "which-to-repeat",
        "text": "Which checks to run twice",
      },
    ],
  },
  {
    "id": "work-politics-rules",
    "title": "10 Rules of Work Politics I Learned Too Late",
    "deck":
      "Politics at work can't be avoided, so it's worth understanding. Justin Bateh's ten rules, with what sticks with me and how each one is commonly misread.",
    "date": "2025-07-25",
    "year": 2025,
    "topics": [
      "Bookmark",
      "Career",
    ],
    "readMin": 5,
    "abstract": "GRID",
    "tone": "linear-gradient(135deg, #65656522, #f8a41d11)",
    "teaser":
      "Justin Bateh's ten rules about politics at work, with what sticks with me and how each one is commonly misread.",
    "toc": [
      {
        "id": "how-youre-seen",
        "text": "How you're seen",
      },
      {
        "id": "before-the-meeting",
        "text": "Before the meeting",
      },
      {
        "id": "loyalty",
        "text": "Loyalty",
      },
      {
        "id": "hierarchy",
        "text": "Hierarchy",
      },
      {
        "id": "staying-out",
        "text": "Staying out",
      },
      {
        "id": "allies",
        "text": "Allies",
      },
      {
        "id": "information",
        "text": "Information",
      },
      {
        "id": "reputation",
        "text": "Reputation",
      },
      {
        "id": "other-people",
        "text": "Other people",
      },
      {
        "id": "politics-itself",
        "text": "Politics itself",
      },
    ],
  },
  {
    "id": "zig-bplus-tree",
    "title": "What writing a B+ tree in Zig taught me about pages",
    "deck":
      "DMOZSTYLE has 3 million links and every one of them lives in a B+ tree I wrote in Zig. This is what a B+ tree is, and then how mine works, one 16 KiB page at a time.",
    "date": "2026-12-17",
    "year": 2026,
    "topics": [
      "Architecture",
      "Open Source",
      "Performance",
    ],
    "readMin": 14,
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #2193b022, #01010108)",
    "teaser":
      "I wrote the B+ tree under my web directory in Zig. Here's the idea on its own first, and then how zigstore finds one link in three million, splits a full page and why the order the links go in decides how full the leaves are.",
    "toc": [
      {
        "id": "why-pages",
        "text": "Why not a binary tree",
      },
      {
        "id": "why-a-page-at-a-time",
        "text": "Why a page at a time",
      },
      {
        "id": "b-tree-and-b-plus-tree",
        "text": "B-tree vs B+ tree",
      },
      {
        "id": "what-a-b-plus-tree-is",
        "text": "How a search goes down the tree",
      },
      {
        "id": "the-page",
        "text": "Everything lives on a 16 KiB page",
      },
      {
        "id": "finding-a-key",
        "text": "Finding a key",
      },
      {
        "id": "splitting",
        "text": "When a page fills up it splits",
      },
      {
        "id": "reading-a-range",
        "text": "Reading a range",
      },
      {
        "id": "how-full",
        "text": "How full the leaves end up",
      },
    ],
  },
];

export const PROJECTS: WorkProject[] = [
  {
    "id": "zig-directory",
    "order": 1,
    "name": "DMOZSTYLE",
    "tagline":
      "A web directory of three million links for browsing by topic and finding a site by describing it, on a database I built in Zig.",
    "summary":
      "DMOZSTYLE brings back DMOZ, the old Open Directory Project, as a directory of 3 million links that people and AI assistants can browse by topic or search by describing what they want. Underneath is dmozdb, a database I built in Zig that confirms a new link only once it is safely on disk.",
    "story": {
      "Audience":
        "People looking for a website, the AI assistants that search for them, and the people who send in or approve new links.",
    },
    "client": "My own product",
    "kind": "study",
    "layout": "overview",
    "stack": [
      "Zig",
      "Deno",
      "Fresh",
      "Preact",
      "Python",
    ],
    "domains": [
      "Directory",
    ],
    "year": 2026,
    "url": "directory.junaid.guru",
    "href": "https://directory.junaid.guru/",
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #0a0a0a22, #ffffff05)",
    "cover": "/img/work/zig-directory.webp",
    "source": "https://github.com/poly-glot/zig-directory",
    "video": {
      "src": "/video/zig-directory.mp4",
      "poster": "/video/zig-directory.jpg",
      "captions": "/video/zig-directory.vtt",
    },
  },
  {
    "id": "hooklab",
    "order": 2,
    "name": "HookLab",
    "tagline":
      "A webhook inspector for debugging requests and scripting responses, with no account required. Each script runs in its own process, with no network or file access.",
    "summary":
      "HookLab gives developers endpoints, addresses that catch webhooks, the automatic messages one service sends another. It shows each request it accepts and answers with a script the developer writes. The scripts come from strangers, so each one runs in a sandbox, a process of its own with no network, file or environment access, a memory limit on its heap and 10 seconds to run.",
    "story": {
      "Audience":
        "Developers who need to see what a service such as Stripe or GitHub sends, and to control the response it gets back.",
    },
    "client": "My own product",
    "kind": "study",
    "layout": "overview",
    "stack": [
      "Deno",
      "React",
      "Firebase",
      "Cloud Run",
      "BigQuery",
      "Terraform",
    ],
    "domains": [
      "Reporting",
    ],
    "year": 2026,
    "url": "hooklab.junaid.guru",
    "href": "https://hooklab.junaid.guru/",
    "abstract": "HOOK",
    "tone": "linear-gradient(135deg, #f8a41d22, #01010108)",
    "cover": "/img/work/hooklab.webp",
    "source": "https://github.com/poly-glot/hooklab",
    "video": {
      "src": "/video/hooklab.mp4",
      "poster": "/video/hooklab.webp",
      "captions": "/video/hooklab.vtt",
    },
  },
  {
    "id": "openguessr",
    "order": 3,
    "name": "OpenGuessr",
    "tagline":
      "A multiplayer geography game for guessing where a street is, with no account required. Friends join from one link, and the server scores each guess by how close the pin lands.",
    "summary":
      "OpenGuessr is a free, open-source game for a group of friends. Everyone sees the same Street View panorama, a street-level photograph you can look around, and drops a pin on a map where they think it is. A Cloud Function, code that runs on Google's servers, works out each score from the distance, and everyone sees the result at the same moment.",
    "story": {
      "Audience":
        "Groups of friends who want a quick geography game with no accounts.",
    },
    "client": "My own product, open source",
    "kind": "study",
    "layout": "overview",
    "stack": [
      "JavaScript",
      "Lit",
      "Firebase",
      "Leaflet",
      "Google Maps",
      "Gemini",
    ],
    "domains": [
      "Games",
    ],
    "year": 2026,
    "url": "openguessr.junaid.guru",
    "href": "https://openguessr.junaid.guru/",
    "abstract": "MAP",
    "tone": "linear-gradient(135deg, #2e7d3220, #01010808)",
    "cover": "/img/work/openguessr.webp",
    "source": "https://github.com/poly-glot/openguessr",
    "video": {
      "src": "/video/openguessr.mp4",
      "poster": "/video/openguessr.webp",
      "captions": "/video/openguessr.vtt",
    },
  },
  {
    "id": "azadi-go",
    "order": 4,
    "name": "Azadi",
    "tagline":
      "A self-service portal where car finance customers check their balance, get a settlement figure and change their bank details, with no password to remember.",
    "summary":
      "Azadi is the customer portal for a car finance company. Customers log in with their agreement number, date of birth and postcode, then get a settlement figure, move their payment date or change their bank details themselves. I built it in Spring Boot, Go and Helidon and measured what each one costs to run on Cloud Run.",
    "story": {
      "Audience":
        "People with a finance agreement on an Azadi car, who use the portal a couple of times a year.",
    },
    "client": "Azadi Financial Services, an imaginary brand",
    "kind": "study",
    "layout": "overview",
    "stack": [
      "Java",
      "Spring",
      "Helidon",
      "Go",
      "Firestore",
      "Stripe",
      "Cloud Run",
    ],
    "domains": [
      "Automotive",
    ],
    "year": 2026,
    "url": "azadi-go.junaid.guru",
    "href": "https://azadi-go.junaid.guru/",
    "abstract": "FLAG",
    "tone": "linear-gradient(135deg, #02292022, #03222808)",
    "cover": "/img/work/azadi-go.webp",
    "source": "https://github.com/poly-glot/azadi-go",
    "video": {
      "src": "/video/azadi-go.mp4",
      "poster": "/video/azadi-go.webp",
      "captions": "/video/azadi-go.vtt",
    },
  },
  {
    "id": "cabinet",
    "order": 5,
    "name": "Cabinet",
    "tagline":
      "A CMS that gives each individual small shop its own site, its own admin and its own API, all from one shared database.",
    "summary":
      "Cabinet is a free, open source CMS for small shops and studios. You sign up for a workspace and you get a website, an admin area to write in and a GraphQL API that your other apps can read from. All the workspaces live in the same MySQL database so the majority of my work was around ensuring one shop's pages didn't end up in another shop's.",
    "story": {
      "Audience":
        "Built for small shops and studios who want a website they can write themselves without having to run their own server.",
      "Outcome":
        "A shop signs up with a name and an address and gets a site at that address. They get an admin area for pages, posts, collections and reusable blocks and a GraphQL API. All finds and saves on the 19 tables are limited to that shop.",
    },
    "client": "My own product, open source",
    "kind": "study",
    "layout": "chapters",
    "heroTheme": "dark",
    "stack": [
      "CakePHP",
      "PHP",
      "MySQL",
      "GraphQL",
      "TipTap",
      "Cloud Run",
    ],
    "domains": [
      "CMS",
    ],
    "year": 2026,
    "url": "cms.junaid.guru",
    "href": "https://cms.junaid.guru/",
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #4a6fa522, #ffffff05)",
    "cover": "/img/work/cabinet.webp",
    "source": "https://github.com/poly-glot/cms",
    "video": {
      "src": "/video/cabinet.mp4",
      "poster": "/video/cabinet.webp",
      "captions": "/video/cabinet.vtt",
    },
  },
  {
    "id": "txtlocal",
    "order": 6,
    "name": "txtlocal",
    "tagline":
      "A texting platform for small teams to message customers and answer the replies in one inbox. You pay per text, and the console shows the price before you send.",
    "summary":
      "txtlocal is a texting platform for small teams. You send a text or a campaign, answer the replies from a shared inbox and pay per text from a balance in pounds. Texts from the console wait in a queue, and a worker records each attempt before it sends, so a repeated job doesn't send the text again.",
    "story": {
      "Audience":
        "Small teams, such as a shop or a clinic's front desk, who text their customers and pay per message.",
    },
    "client": "My own product",
    "kind": "study",
    "layout": "overview",
    "heroTheme": "dark",
    "stack": [
      "Python",
      "FastAPI",
      "AWS Lambda",
      "DynamoDB",
      "React",
      "Stripe",
    ],
    "domains": [
      "Messaging",
    ],
    "year": 2026,
    "url": "txtlocal.junaid.guru",
    "href": "https://txtlocal.junaid.guru/",
    "abstract": "DOTS",
    "tone": "linear-gradient(135deg, #2657c422, #ffffff05)",
    "cover": "/img/work/txtlocal.webp",
    "source": "https://github.com/poly-glot/txtlocal",
    "video": {
      "src": "/video/txtlocal.mp4",
      "poster": "/video/txtlocal.webp",
      "captions": "/video/txtlocal.vtt",
    },
  },
  {
    "id": "shorten",
    "order": 7,
    "name": "Shorten",
    "tagline":
      "A link shortener that sends each visitor to the right page for their country and device, with no account required. One short link holds up to 20 rules, and you can change them later.",
    "summary":
      "Shorten turns an address and a few rules into one short link, which can send an Android phone, an iPhone and a desktop computer to three different pages. There's no sign-up and no charge, and a click needs one database read at most.",
    "story": {
      "Audience":
        "Anyone who shares one link with people in different countries, or on different phones, and doesn't want to open an account.",
    },
    "client": "My own product",
    "kind": "study",
    "layout": "overview",
    "stack": [
      "Rust",
      "AWS Lambda",
      "CloudFront",
      "DynamoDB",
      "Athena",
      "JavaScript",
    ],
    "domains": [
      "Developer Tools",
    ],
    "year": 2026,
    "url": "shorten.junaid.guru",
    "href": "https://shorten.junaid.guru/",
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #1c90e322, #ffffff05)",
    "cover": "/img/work/shorten.webp",
    "source": "https://github.com/poly-glot/shorten",
    "video": {
      "src": "/video/shorten.mp4",
      "poster": "/video/shorten.webp",
      "captions": "/video/shorten.vtt",
    },
  },
  {
    "id": "flyvipcms",
    "order": 8,
    "name": "FlyVIP",
    "tagline":
      "This is the membership system I built for a private-jet club so that members can turn their fees into points and spend them on seats, and I wrote it twice, once in PHP and once in .NET.",
    "summary":
      "FlyVIP is a membership system for a private-jet club. Members put their fees into points which they then spend on seats. The club is run from a back office by staff. I rebuilt a 2015 app in PHP and then rewrote it in .NET with the same pages.",
    "story": {
      "Audience":
        "It's for the members of the private-jet club and the staff who run the club for them.",
      "Outcome":
        "A member can see their points, their next payment and their flights all on one page and book a seat from a cabin map. The club is run from 31 pages in a back office and every payment, booking and refund is a row in one ledger so any balance can be explained. There are 40 pages in total. The gate scores 100 on Lighthouse for performance and accessibility. Every pull request is checked with axe. It's on Cloud Run and GitHub deploys it.",
    },
    "client": "FlyVIP, a private-jet club, rebuilt as my own product",
    "kind": "study",
    "layout": "chapters",
    "stack": [
      "PHP",
      "CodeIgniter",
      "ASP.NET Core",
      "MySQL",
      "Playwright",
      "Cloud Run",
    ],
    "domains": [
      "CMS",
      "Travel",
    ],
    "year": 2026,
    "url": "flyvipcms.junaid.guru",
    "href": "https://flyvipcms.junaid.guru/",
    "abstract": "PLANE",
    "tone": "linear-gradient(135deg, #3a3dcb22, #ffffff05)",
    "cover": "/img/work/flyvipcms.webp",
    "source": "https://github.com/poly-glot/flyvipcms",
    "video": {
      "src": "/video/flyvipcms.mp4",
      "poster": "/video/flyvipcms.webp",
      "captions": "/video/flyvipcms.vtt",
    },
  },
  {
    "id": "donation",
    "order": 9,
    "name": "Charity Raffle",
    "tagline":
      "A raffle site for an imaginary UK charity, where supporters buy £1 tickets, add a donation and pay by debit card. Each ticket number goes out once, and staff run a recorded draw.",
    "summary":
      "A raffle site for an imaginary UK charity, running in Stripe's test mode. Supporters pick £1 tickets and pay by debit card, and the charity's staff run a recorded draw from a signed-in console.",
    "story": {
      "Audience":
        "Supporters of a UK charity who buy £1 raffle tickets, and the staff who run the draw.",
    },
    "client": "An imaginary charity",
    "kind": "study",
    "layout": "overview",
    "heroPicture": {
      "alt": "Charity Raffle home page while the Winter 2026 raffle was open",
      "src": "/img/work/donation.webp",
      "w": 2560,
      "h": 1440,
    },
    "stack": [
      "Rust",
      "AWS Lambda",
      "DynamoDB",
      "Stripe",
      "Terraform",
      "Cognito",
    ],
    "domains": [
      "Charity",
    ],
    "year": 2026,
    "url": "donation.junaid.guru",
    "href": "https://donation.junaid.guru/",
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #1c90e322, #ffffff05)",
    "cover": "/img/work/donation.webp",
    "source": "https://github.com/poly-glot/donation",
  },
  {
    "id": "amazing-landing",
    "order": 10,
    "name": "Amazing Landing",
    "tagline":
      "A skincare quiz that matches a woman to one product, by rules that staff set.",
    "summary":
      "Amazing Landing is a skincare quiz for an imaginary brand. A woman answers three questions, gets one product recommended and takes a voucher to her nearest boutique, and staff choose what the quiz recommends in an admin I built for them.",
    "story": {
      "Audience":
        "Women of all ages who are choosing skincare, the boutique staff who take their vouchers, and the staff who run the promotion.",
    },
    "client": "Azadi Cosmetics, an imaginary brand",
    "kind": "study",
    "layout": "overview",
    "stack": [
      "Vite",
      "Web Animations API",
      "Go",
      "Firestore",
      "Cloud Run",
    ],
    "domains": [
      "CMS",
      "High End Campaigns",
    ],
    "year": 2015,
    "period": "2015 → 2026",
    "url": "amazing-landing.junaid.guru",
    "href": "https://amazing-landing.junaid.guru/",
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #c2185b1f, #f8a41d0a)",
    "cover": "/img/work/amazing-landing.webp",
    "source": "https://github.com/poly-glot/amazing-landing",
    "video": {
      "src": "/video/amazing-landing.mp4",
      "poster": "/video/amazing-landing.webp",
      "captions": "/video/amazing-landing.vtt",
    },
  },
  {
    "id": "airport-drupal",
    "order": 11,
    "name": "Meridian Airport",
    "tagline":
      "An imaginary airport's website, for passengers about to leave home and the staff who build its pages.",
    "summary":
      "Meridian Airport is the website of an imaginary airport in Birmingham. I made its 29 pages in plain HTML first, then built them again from 48 components, with Drupal for editing and Next.js for the pages that visitors see.",
    "story": {
      "Audience":
        "People flying from Birmingham, drivers who need to park, people meeting a flight, passengers who need assistance, and the staff who edit the site.",
    },
    "client": "Meridian Airport, an imaginary airport",
    "kind": "study",
    "layout": "overview",
    "heroPicture": {
      "alt": "Meridian Airport home page",
      "src": "/img/work/airport-drupal/board/home.webp",
      "w": 1600,
      "h": 900,
    },
    "stack": [
      "Drupal",
      "Next.js",
      "React",
      "Playwright",
      "Cloud Run",
    ],
    "domains": [
      "Travel",
      "CMS",
    ],
    "year": 2026,
    "url": "airport.junaid.guru",
    "href": "https://airport.junaid.guru/",
    "abstract": "PLANE",
    "tone": "linear-gradient(135deg, #14213d22, #ffffff05)",
    "cover": "/img/work/airport-drupal.webp",
    "source": "https://github.com/poly-glot/airport-drupal",
  },
  {
    "id": "academy",
    "order": 12,
    "name": "Academy",
    "tagline":
      "A website for an imaginary training body, designed around the visitors who compare its five certificates and the staff who fill in its forms.",
    "summary":
      "Academy is the website of an imaginary training body. I made its 26 pages in plain HTML first, then built them again in WordPress, where staff fill in one form for each certificate.",
    "story": {
      "Audience":
        "People who write contracts and choose suppliers, the managers who send them on training, and the staff who edit the site.",
    },
    "client": "Academy, an imaginary training body",
    "kind": "study",
    "layout": "overview",
    "heroPicture": {
      "alt": "Academy home page",
      "src": "/img/work/academy/home.webp",
      "w": 1600,
      "h": 900,
    },
    "stack": [
      "WordPress",
      "PHP",
      "HTML5",
      "CSS",
      "Cloud Run",
      "Firebase",
    ],
    "domains": [
      "Education",
    ],
    "year": 2026,
    "url": "academy.junaid.guru",
    "href": "https://academy.junaid.guru/",
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #0a5fa322, #ffffff05)",
    "cover": "/img/work/academy.webp",
    "source": "https://github.com/poly-glot/academy",
  },
  {
    "id": "wealth",
    "order": 13,
    "name": "Wealth",
    "tagline":
      "A website for an imaginary investment manager, designed around the investors who want to know who would manage their money and the staff who keep each strategy up to date.",
    "summary":
      "Wealth is the website of an imaginary investment manager in London. I made its 26 pages in plain HTML first, then built them again in WordPress, where a strategy's list of managers also feeds each manager's own page.",
    "story": {
      "Audience":
        "Pension schemes and charities choosing who invests their money, the advisers who help them, journalists, and the staff who edit the site.",
    },
    "client": "Wealth Asset Management, an imaginary investment manager",
    "kind": "study",
    "layout": "overview",
    "heroPicture": {
      "alt": "Wealth home page",
      "src": "/img/work/wealth/home.webp",
      "w": 1600,
      "h": 900,
    },
    "stack": [
      "WordPress",
      "PHP",
      "HTML5",
      "CSS",
      "Cloud Run",
      "Firebase",
    ],
    "domains": [
      "Professional Services",
    ],
    "year": 2026,
    "url": "wealth.junaid.guru",
    "href": "https://wealth.junaid.guru/",
    "abstract": "DOTS",
    "tone": "linear-gradient(135deg, #58727922, #ffffff05)",
    "cover": "/img/work/wealth.webp",
    "source": "https://github.com/poly-glot/wealth",
  },
  {
    "id": "halveron",
    "order": 14,
    "name": "Halveron",
    "tagline":
      "A website for an imaginary operations consultancy, designed around the leaders who want to know who would help them and the staff who keep each person's details up to date.",
    "summary":
      "Halveron is the website of an imaginary operations and customer-experience consultancy. I made its 57 pages in plain HTML first, then built them again in WordPress, where staff fill in one form for each person.",
    "story": {
      "Audience":
        "Operations leaders who want help, people choosing a training course, forum members, people looking for a job, and the staff who edit the site.",
    },
    "client": "Halveron Consulting, an imaginary consultancy",
    "kind": "study",
    "layout": "overview",
    "heroPicture": {
      "alt": "Halveron home page",
      "src": "/img/work/halveron/home.webp",
      "w": 1600,
      "h": 900,
    },
    "stack": [
      "WordPress",
      "PHP",
      "HTML5",
      "CSS",
      "Cloud Run",
      "Firebase",
    ],
    "domains": [
      "Professional Services",
    ],
    "year": 2026,
    "url": "halveron.junaid.guru",
    "href": "https://halveron.junaid.guru/",
    "abstract": "DOTS",
    "tone": "linear-gradient(135deg, #39207c22, #ffffff05)",
    "cover": "/img/work/halveron.webp",
    "source": "https://github.com/poly-glot/halveron",
  },
  {
    "id": "parley",
    "order": 15,
    "name": "Parley",
    "tagline":
      "A website for an imaginary communications agency, designed around the clients who want to see its work in their region and the staff who write about that work without naming a client.",
    "summary":
      "Parley is the website of an imaginary London communications agency, for clients caught up in international issues. I made the site in plain HTML first, then built it again in WordPress, where each case study describes its client in one line and gives no name.",
    "story": {
      "Audience":
        "Foundations, family businesses, campaigners and public figures caught up in an international story, the law firms that refer them, and the staff who edit the site.",
    },
    "client": "Parley, an imaginary agency",
    "kind": "study",
    "layout": "overview",
    "heroPicture": {
      "alt": "Parley home page",
      "src": "/img/work/parley/home.webp",
      "w": 1600,
      "h": 900,
    },
    "stack": [
      "WordPress",
      "PHP",
      "HTML5",
      "CSS",
      "Cloud Run",
      "Firebase",
    ],
    "domains": [
      "Professional Services",
    ],
    "year": 2026,
    "url": "parley.junaid.guru",
    "href": "https://parley.junaid.guru/",
    "abstract": "MAP",
    "tone": "linear-gradient(135deg, #16299c22, #ffffff05)",
    "cover": "/img/work/parley.webp",
    "source": "https://github.com/poly-glot/parley",
  },
  {
    "id": "legal",
    "order": 16,
    "name": "Ferrow & Lisle",
    "tagline":
      "A website for an imaginary law firm, designed for people who need a lawyer at any hour and the staff who keep each lawyer's page.",
    "summary":
      "Ferrow & Lisle is the website of an imaginary law firm that handles disputes across borders. I built its 33 pages in WordPress on the layout of an existing theme, and staff fill in one form for each lawyer.",
    "story": {
      "Audience":
        "Companies, states and individuals in an international dispute, people who read the firm's articles, and the staff who edit the site.",
    },
    "client": "Ferrow & Lisle, an imaginary law firm",
    "kind": "study",
    "layout": "overview",
    "heroPicture": {
      "alt": "Ferrow & Lisle home page",
      "src": "/img/work/legal/home.webp",
      "w": 1600,
      "h": 900,
    },
    "stack": [
      "WordPress",
      "PHP",
      "HTML5",
      "CSS",
      "Cloud Run",
      "Firebase",
    ],
    "domains": [
      "Professional Services",
    ],
    "year": 2026,
    "url": "legal.junaid.guru",
    "href": "https://legal.junaid.guru/",
    "abstract": "MAP",
    "tone": "linear-gradient(135deg, #00145e22, #ffffff05)",
    "cover": "/img/work/legal.webp",
    "source": "https://github.com/poly-glot/legal",
  },
  {
    "id": "boxes",
    "order": 17,
    "name": "Boxes",
    "tagline":
      "An online shop for an imaginary packaging supplier, designed around small businesses that want the price at the quantity they need and the staff who set those prices.",
    "summary":
      "Boxes is the online shop of an imaginary packaging supplier. I made its 63 pages in plain HTML first, then built them again in WordPress, where staff fill in one form for each product.",
    "story": {
      "Audience":
        "Small businesses that buy packaging by the pack, regular buyers who want a trade account, and the staff who edit the site.",
    },
    "client": "Boxes, an imaginary packaging supplier",
    "kind": "study",
    "layout": "overview",
    "heroPicture": {
      "alt": "Boxes home page",
      "src": "/img/work/boxes/tour/home.webp",
      "w": 1600,
      "h": 900,
    },
    "stack": [
      "WordPress",
      "PHP",
      "JavaScript",
      "Node.js",
      "Cloud Run",
    ],
    "domains": [
      "E-commerce",
    ],
    "year": 2026,
    "url": "boxes.junaid.guru",
    "href": "https://boxes.junaid.guru/",
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #2d1b8022, #ffffff05)",
    "cover": "/img/work/boxes.webp",
    "source": "https://github.com/poly-glot/boxes",
  },
  {
    "id": "outrun",
    "order": 18,
    "name": "Outrun Extinction",
    "tagline":
      "A campaign page for an imaginary charity run, where five questions show each visitor whether to run alone, bring a team or give. A second campaign runs on the same site.",
    "summary":
      "Outrun Extinction 2027 is an imaginary charity run, twelve Sunday mornings across the UK to raise money for cheetahs. Its page asks five questions and then shows the way in that suits the visitor, and a second campaign runs on the same site.",
    "story": {
      "Audience":
        "People deciding whether to run, bring a team or give, and the charity's staff who plan the next campaign.",
    },
    "client": "Outrun Extinction, an imaginary brand",
    "kind": "study",
    "layout": "overview",
    "heroPicture": {
      "alt": "Outrun Extinction home page",
      "src": "/img/work/outrun/tour/home.webp",
      "w": 1600,
      "h": 900,
    },
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "MDX",
      "Framer Motion",
      "Firebase",
    ],
    "domains": [
      "Charity",
      "High End Campaigns",
    ],
    "year": 2026,
    "url": "outrun.junaid.guru",
    "href": "https://outrun.junaid.guru/outrun/en",
    "abstract": "BLOCKS",
    "tone": "linear-gradient(135deg, #ffcd1122, #ffffff05)",
    "cover": "/img/work/outrun.webp",
    "source": "https://github.com/poly-glot/outrun",
  },
  {
    "id": "bhx-travel",
    "order": 19,
    "name": "BHX Travel",
    "tagline":
      "A website for a minibus hire firm in Birmingham, designed around the groups who need a price for their trip and the owners who quote for each one.",
    "summary":
      "BHX Travel hires out minibuses and coaches with a driver. I built its four pages around a form that asks for the details of a trip and emails them to the owners.",
    "story": {
      "Audience":
        "Groups in and around Birmingham who need a minibus or a coach with a driver, and the owners who quote for each trip and edit the site.",
    },
    "client": "BHX Travel, minibus hire in Birmingham",
    "kind": "study",
    "layout": "overview",
    "heroPicture": {
      "alt": "BHX Travel home page",
      "src": "/img/work/bhx-travel/board/home.webp",
      "w": 1600,
      "h": 900,
    },
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Builder.io",
      "Vercel",
      "Resend",
    ],
    "domains": [
      "Travel",
    ],
    "year": 2022,
    "url": "bhxtravel.com",
    "href": "https://bhxtravel.com/",
    "abstract": "PLANE",
    "tone": "linear-gradient(135deg, #e5262620, #1a1a1a08)",
    "cover": "/img/work/bhx-travel.webp",
    "source": "https://github.com/poly-glot/bhxtravel",
  },
  {
    "id": "crea8ive",
    "order": 20,
    "name": "Crea8ive Design",
    "tagline":
      "I co-founded a logo studio and built the website that sold its logos, from $99, to small businesses it would never meet. Eight designers working remotely drew them.",
    "summary":
      "Crea8ive Design was a logo studio I co-founded, run as a partnership from 2007. I built its website and hired and ran a team of eight designers, and the site is still online as an archive.",
    "story": {
      "Audience":
        "Small businesses anywhere in the world that wanted a logo and had never met the people who would draw it.",
    },
    "client": "Crea8ive Design, a partnership",
    "layout": "overview",
    "heroPicture": {
      "alt": "Crea8ive Design home page",
      "src": "/img/work/crea8ive/board/home.webp",
      "w": 1600,
      "h": 900,
    },
    "stack": [
      "PHP",
      "jQuery",
      "XHTML",
      "CSS",
      "Firebase",
    ],
    "domains": [
      "E-commerce",
    ],
    "year": 2007,
    "period": "2007 → 2026",
    "url": "crea8ivedesign.junaid.guru",
    "href": "https://crea8ivedesign.junaid.guru/",
    "abstract": "DOTS",
    "tone": "linear-gradient(135deg, #1565c020, #f8a41d0a)",
    "cover": "/img/work/crea8ive.webp",
    "source": "https://github.com/poly-glot/crea8ivedesign",
  },
  {
    "id": "ech-uk",
    "order": 21,
    "name": "Elite Care Homes",
    "tagline":
      "A website for a residential care home in Birmingham, built in 2014 so that families choosing care for someone they love can read about it, see the house and call from a phone.",
    "summary":
      "Elite Care Homes runs residential care in Birmingham for adults aged 18 to 64 with autism, Asperger's syndrome and learning disabilities. Its website is 12 plain HTML pages with no CMS that rearrange themselves for a phone.",
    "story": {
      "Audience":
        "Parents and relatives choosing a care home, and the social workers and local authorities who help them.",
    },
    "client": "Elite Care Homes Ltd",
    "kind": "study",
    "layout": "overview",
    "heroPicture": {
      "alt": "Elite Care Homes home page",
      "src": "/img/work/ech-uk/board/home.webp",
      "w": 1600,
      "h": 900,
    },
    "stack": [
      "HTML5",
      "CSS",
      "JavaScript",
      "Firebase",
    ],
    "domains": [
      "Healthcare",
    ],
    "year": 2014,
    "url": "ech.junaid.guru",
    "href": "https://ech.junaid.guru/",
    "abstract": "GRID",
    "tone": "linear-gradient(135deg, #00a3e022, #ffffff05)",
    "cover": "/img/work/ech-uk.webp",
  },
];
