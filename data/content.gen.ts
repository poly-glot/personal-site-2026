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
      "A webhook inspector for debugging requests and scripting responses, with no account required and every script running in an isolated sandbox.",
    "summary":
      "HookLab gives developers endpoints, addresses that catch webhooks, the automatic messages one service sends another. It shows each request it accepts and answers with a script the developer writes. The scripts come from strangers, so each one runs in a sandbox, its own thread with its permissions switched off.",
    "story": {
      "Audience":
        "Developers who need to see what a service such as Stripe or GitHub sends, and to control the reply it gets back.",
      "Outcome":
        "Anyone can create an endpoint, as a guest or with an account, and watch each request it accepts arrive with its headers, body and query string. A short script decides the reply. It runs on its own thread with no access to the network, files, environment variables or subprocesses, and the server stops it after 10 seconds at the latest. A reporting chat answers questions about past requests. The model supplies parts of a database query, and the server writes the user filter, the time window and the row limit itself.",
    },
    "client": "My own product",
    "kind": "study",
    "layout": "chapters",
    "heroTheme": "dark",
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
      "A geography game where friends join from one link, see the same street and score by how close their pin lands.",
    "summary":
      "OpenGuessr is a free, open-source game for a group of friends. Everyone sees the same Street View panorama, a street-level photograph you can look around, and drops a pin on a map where they think it is. A Cloud Function, code that runs on Google's servers, works out each score from the distance, and everyone sees the result at the same moment.",
    "story": {
      "Audience":
        "Groups of friends who want a quick geography game with no accounts.",
      "Outcome":
        "The host shares one link and friends join with a name. A game is five rounds of 60 seconds, a round is worth up to 5,000 points, and the room can vote in a new host.",
    },
    "client": "My own product, open source",
    "kind": "study",
    "layout": "chapters",
    "heroTheme": "dark",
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
      "A car finance portal where the customer sorts out their agreement themselves, built three times to see what each runtime costs to run.",
    "summary":
      "Azadi is the customer portal for a car finance company. You log in with your agreement number, date of birth and postcode and can then change your payment date, get your settlement figure or update your bank details yourself. I built it in Spring Boot, Go and Helidon and measured all three live on Cloud Run.",
    "story": {
      "Audience":
        "People with a finance agreement on an Azadi car who come to the portal a couple of times a year.",
      "Outcome":
        "Customers log in without a password, check their balance and next payment, get a settlement figure, can move their payment date or change their bank details. Card numbers go straight to Stripe and the bank details are encrypted. Go starts the fastest and uses the least memory and a busy hour on it costs the same as it would on Helidon.",
    },
    "client": "Azadi Financial Services, an imaginary brand",
    "kind": "study",
    "layout": "chapters",
    "heroTheme": "dark",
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
      "Business texting on AWS for small teams who pay per text in pounds, built so that a text goes out once and the balance is correct.",
    "summary":
      "txtlocal is a texting platform for small teams. You send a text or a campaign, you answer the replies from a shared inbox and you pay per text from a balance in pounds. You can also send from your own code. It's on AWS Lambda and DynamoDB. The bulk of my work was around ensuring that a retried job would never send a text twice and that every change to the balance was counted exactly once.",
    "story": {
      "Audience":
        "Made for small teams (a shop, a clinic front desk etc) who text their customers and pay per message.",
      "Outcome":
        "A shop signs up, gets £2 to try it with and sends its first texts out from the console. Later on their developer will then link that same account up to their own code via the API. Regardless of how it's sent out, a retried text only ever gets sent once and the balance is in whole micro-pounds.",
    },
    "client": "My own product",
    "kind": "study",
    "layout": "chapters",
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
      "A link shortener where a single short link can send people to different URLs depending on their country and device.",
    "summary":
      "Shorten is a link shortener with no sign up and no charge. You give it a URL and a few rules and the one short link can then send Androids in one country to one place, iPhones to a second and everyone else to a third. Each click is at most one database read and zero reads if CloudFront (Amazon's network in front of the app) already has the answer in its cache.",
    "story": {
      "Audience":
        "Anyone who shares one link with people on different phones and in different countries and doesn't want to sign up for an account.",
      "Outcome":
        "One short link takes each group of visitors to the page that's appropriate for them and you can of course change where that link goes months later should you wish to with the secret you've saved.",
    },
    "client": "My own product",
    "kind": "study",
    "layout": "chapters",
    "heroTheme": "dark",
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
      "A charity raffle where every ticket number is accounted for, even under a rush.",
    "summary":
      "A raffle site for an imaginary UK charity, running in Stripe's test mode. Supporters pick £1 tickets and pay by debit card, and the charity's staff run a recorded draw from a signed-in console.",
    "story": {
      "Audience":
        "Supporters of a UK charity who buy £1 raffle tickets, and the staff who run the draw.",
      "Outcome":
        "Supporters pick up to 20 tickets, add a donation with Gift Aid and pay by debit card. Every ticket number goes out once with no gaps, even when payments land together, and the staff run a recorded draw from a signed-in console.",
    },
    "client": "An imaginary charity",
    "delivered":
      "Supporter checkout, ticket ledger, recorded draw, admin console, scheduled checks, stress test",
    "role": "System author",
    "kind": "study",
    "layout": "chapters",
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
      "This is the skincare quiz I built for Azadi (a brand that doesn't actually exist) so a woman can answer three questions and walk into her nearest boutique with a voucher for a free trial.",
    "summary":
      "Amazing Landing is a promotion for a skincare brand that doesn't exist. A woman answers three questions, gets one product recommended and a voucher naming the nearest of eight boutiques, where she can collect a free trial. I first built it in 2015, then rebuilt it in 2026 next to the original and gave the staff an admin to run it.",
    "story": {
      "Audience":
        "It's for women of all ages who are shopping for skincare, and also for the staff who run the promotion.",
      "Outcome":
        "There are three questions and they lead her to one of four ranges, and the voucher says which of the eight boutiques is nearest to her. Staff can change the boutiques, the products and the questions in an admin and they can export every entry. It shows in about a second on a desktop and five seconds on a phone, though a keyboard can't answer the desktop questions yet. It's on Cloud Run and Firebase Hosting and GitHub deploys it.",
    },
    "client": "Azadi Cosmetics, an imaginary brand",
    "kind": "study",
    "layout": "chapters",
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
      "This is the website I made for Meridian, an airport in Birmingham that doesn't actually exist, so people can check their flight's on time before they've even left home.",
    "summary":
      "Meridian Airport is the website of an imaginary airport with two terminals in Birmingham. Its staff build the pages in Drupal and travellers get them from a Next.js app.",
    "story": {
      "Audience":
        "It's for anyone flying out of Birmingham, and for whoever's giving them a lift to the airport.",
      "Outcome":
        "You can get to the flights, the travel notices, the security queues, parking and directions straight from the home page on your phone or on a desktop. There are 29 pages which are put together from a set of 48 components I wrote and every pull request checks them all for accessibility at two different widths. The staff build and edit the pages themselves and anything they save is live straight away. Both halves are hosted on Cloud Run and GitHub deploys them.",
    },
    "client": "Meridian Airport, an imaginary brand",
    "kind": "study",
    "layout": "chapters",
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
      "This is the site I built for Academy (a training body in Birmingham that doesn't actually exist) so people working on contracts and suppliers can work out which of its certificates they might want.",
    "summary":
      "Academy is the website of an imaginary business-education body. I made its 26 pages in plain HTML first, then built them again in WordPress so its staff can change the content.",
    "story": {
      "Audience":
        "It's aimed at the people who actually do the contracts and suppliers work, and at the managers who decide where to send them for training.",
      "Outcome":
        "There are five certificates and each one has its own page. The information you'd want to compare them on is in the exact same place on each page. I built all 26 pages in plain HTML first and then rebuilt them in WordPress with the identical stylesheets, so the staff can change the copy and images without having to touch the design at all. It's on Cloud Run and GitHub deploys it.",
    },
    "client": "Academy, an imaginary brand",
    "kind": "study",
    "layout": "chapters",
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
      "This is the site I built for Wealth (an investment manager in London that doesn't actually exist) so that the people who are choosing where to put their pension fund can see who is looking after it.",
    "summary":
      "Wealth is the website of an imaginary investment manager in London. I made its 26 pages in plain HTML first, then built them again in WordPress so its staff can change the content.",
    "story": {
      "Audience":
        "It's for professional investors (pension funds, charities, family offices etc) and the advisers who work with them.",
      "Outcome":
        "There are four strategies and six people. Each strategy page will state who is managing it and each person's page will list what they are managing. Staff only enter that once on the strategy so there's no potential for the two to disagree. I built all 26 pages in plain HTML prior to porting them over to WordPress. It's currently running on Cloud Run and is deployed via GitHub.",
    },
    "client": "Wealth Asset Management, an imaginary brand",
    "kind": "study",
    "layout": "chapters",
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
      "This is the site I built for Halveron (which is a consultancy in Oxfordshire that doesn't actually exist) so that people who run service operations can find out who would be able to help them and how.",
    "summary":
      "Halveron is the website of an imaginary operations and customer-experience consultancy. I made its 57 pages in plain HTML first, then built them again in WordPress so its staff can change the content.",
    "story": {
      "Audience":
        "It's for operations leaders in UK service businesses, for anyone looking at a training course, the members of the forum and people looking for a job there.",
      "Outcome":
        "There are eight capabilities, eight sectors, five courses and 13 articles across 57 pages. Each person is entered once and every contact box, author box and team card pulls them from that one record. I built all 57 pages in plain HTML prior to porting them over to WordPress that very same evening. It's on Cloud Run and GitHub deploys it.",
    },
    "client": "Halveron Consulting, an imaginary brand",
    "kind": "study",
    "layout": "chapters",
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
      "This is the site I built for Parley (which is a communications agency in London that doesn't actually exist) so that people caught up in an international story can see what it has done before and who would do the work.",
    "summary":
      "Parley is the website of an imaginary London communications agency, for clients caught up in complex international issues and the law firms that refer them. I built it in WordPress, so that each case study is filed under one of five regions and Parley's own staff can keep the site up to date.",
    "story": {
      "Audience":
        "It's for foundations, family businesses, campaigners and public figures caught up in international issues, and for the law firms and agencies that refer them.",
      "Outcome":
        "There are seven services, five case studies (one for each region), six people and nine dispatches. Each case study is filed under its region once and the home page carousel, the Our Work page and the case study itself all take it from there. I moved it into WordPress in one commit, on 27th September. It's on Cloud Run and GitHub deploys it.",
    },
    "client": "Parley, an imaginary brand",
    "kind": "study",
    "layout": "chapters",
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
      "This is the site I built for Ferrow & Lisle (which is a law firm in London and New York that doesn't actually exist) so that someone caught up in a dispute that crosses borders can find the right lawyer and ring the firm at any hour.",
    "summary":
      "Ferrow & Lisle is the website of an imaginary law firm that handles cross-border disputes. I built it in WordPress, kept the layout of an existing theme, and replaced everything in it that identified a real organisation with the firm's own name, words and pictures.",
    "story": {
      "Audience":
        "It's for companies, states and individuals caught up in international disputes.",
      "Outcome":
        "There are six practice areas, four professionals, four white papers, five engagements and six news articles. The 24/7 hotline is entered once and sits at the top of every page. I didn't build the theme from scratch: I took an existing one and swapped out everything that identified a real firm, all in one evening. It's on Cloud Run and GitHub deploys it.",
    },
    "client": "Ferrow & Lisle, an imaginary brand",
    "kind": "study",
    "layout": "chapters",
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
      "This is the site I built for Boxes (which is a packaging shop in Northampton that doesn't actually exist) so that a small business can see what a pack costs at the quantity it wants and send in a trade order without paying by card.",
    "summary":
      "Boxes isn't a real shop. It's a made-up packaging supplier that sells boxes, mailers, bags and tape to small businesses by the pack, and the price per pack drops the more a buyer orders. I built the website in WordPress with no shop plugin, so the basket lives in the browser and the server works the price out again when an order lands.",
    "story": {
      "Audience":
        "Small businesses, mostly. The kind that buy their packaging by the pack, on the high street or online, and come back for more every few weeks.",
      "Outcome":
        "Put 12 packs in the basket and the price per pack drops, and it updates while you type. A trade order goes through without a card. Behind that there are 63 pages cut from 34 template parts, and a product only gets entered once. Axe finds nothing on the 12 pages I checked and the site doesn't set a single cookie, but nothing checks the delivery figures in the basket against Shop settings. It's on Cloud Run and GitHub deploys it.",
    },
    "client": "Boxes, an imaginary brand",
    "kind": "study",
    "layout": "chapters",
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
      "This is the charity run page I built for Outrun Extinction (a run that doesn't actually exist) so a visitor can answer five questions and be shown the way in that suits them.",
    "summary":
      "Outrun Extinction 2027 is an imaginary charity run, twelve Sunday mornings across the UK to raise money for cheetahs. Its page asks five questions and then shows the way in that suits the visitor, and a second campaign runs from the same build.",
    "story": {
      "Audience":
        "It's for people deciding whether to run, bring a team or just give, and for whoever sets up the next campaign.",
      "Outcome":
        "Five questions lead a visitor to one of three ways in, and nothing they answer is kept. It's in English and German, and a second campaign runs from the same build. Lighthouse gives it 96 on a phone and 100 on a desktop, and 16 accessibility audits and 12 journeys run before every deploy. It's a static site on Firebase Hosting and GitHub deploys it.",
    },
    "client": "Outrun Extinction, an imaginary brand",
    "kind": "study",
    "layout": "chapters",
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
      "I built the website for BHX Travel, a minibus hire firm in Birmingham, where groups ask for a quote and the owners edit their own pages.",
    "summary":
      "BHX Travel hires out minibuses and coaches with a driver. The owners change the site's four pages themselves in Builder.io, and each request from the quote form lands in their inbox.",
    "story": {
      "Audience":
        "It's for groups in and around Birmingham planning a day trip, a night out, a match or a run to the airport, and for the owners who price every job by hand.",
      "Outcome":
        "A group can request a quote from either the home page or the contact page and that request ends up in the owners' inbox. The owners edit all four pages themselves via Builder.io (from eight components that I created) and a change is live within 15 seconds. It's on Vercel (every push to main gets deployed) and I wrote a weekly backup of the content.",
    },
    "client": "BHX Travel, minibus hire in Birmingham",
    "kind": "study",
    "layout": "chapters",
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
      "This is the website I built in 2007 for Crea8ive Design, a logo studio that sold logos online to small businesses with eight designers working remotely behind it, and it's still online today.",
    "summary":
      "Crea8ive Design was a logo studio, run as a partnership from 2007, that sold logos online to small businesses. I built its website and hired and ran a team of eight designers, and the site is still online as it was.",
    "story": {
      "Audience":
        "It's for small businesses anywhere in the world that wanted a logo and had never met the people who would draw it.",
      "Outcome":
        "Packages with the price shown up front, from $99, on a 52-page site that showed the work and set out every step of an order. 23 of the pages were each written for one search phrase. Eight designers working remotely delivered more than 10,000 projects from 2007 to 2011, and the site is still online with its original code, now saved as plain pages on Firebase.",
    },
    "client": "Crea8ive Design, a partnership",
    "layout": "chapters",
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
      "I built the website for Elite Care Homes, a care home in Birmingham, in 2014 so that a family choosing care for someone they love could read about it on a phone.",
    "summary":
      "Elite Care Homes runs residential care in Birmingham for adults aged 18 to 64 with autism, Asperger's syndrome and learning disabilities. Its website is 12 plain HTML pages with no CMS that rearrange themselves for a phone.",
    "story": {
      "Audience":
        "It's for the parents and relatives choosing a care home, and for the social workers and local authorities who help them.",
      "Outcome":
        "There are 12 pages that explain the care, show the home and say what the company believes in. On a phone the menu folds into one button and the phone number is a link you can tap to call. There's no CMS and no library, and the files are on Firebase Hosting.",
    },
    "client": "Elite Care Homes Ltd",
    "kind": "study",
    "layout": "chapters",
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
