/*
╔══════════════════════════════════════════════════════════════════════╗
║  js/content.js — YOUR CONTENT LIVES HERE                             ║
║                                                                      ║
║  This is the ONLY file you need to edit regularly.                   ║
║  - Fill in your details below                                        ║
║  - Add/remove projects, jobs, books, interest cards                  ║
║  - All changes take effect immediately — no build step needed        ║
║                                                                      ║
║  js/main.js  → app logic (leave alone)                               ║
║  css/style.css → all styling (edit for visual changes)               ║
║  index.html  → structure (edit only to add/rename tabs)              ║
╚══════════════════════════════════════════════════════════════════════╝
*/

/* ── YOUR IDENTITY ──────────────────────────────────────────────────
   Used to build the contact buttons on the home page.
   GITHUB:   your GitHub username (just the username, no URL)
   LINKEDIN: the part after linkedin.com/in/ (auto-wired into the
             LinkedIn button on the home page)
   EMAIL:    your email address (auto-wired into the mailto: button)
────────────────────────────────────────────────────────────────── */
const GITHUB = "singh-raman01"; // ← your GitHub username
const LINKEDIN = "ramandeep-singh-178551305"; // ← your LinkedIn handle
const EMAIL = "rds.ramandeeep+portfolio@gmail.com"; // ← your email address

/* ── HOME QUOTE ─────────────────────────────────────────────────────
   Appears below the headline on the home page.
   Keep it to one or two short lines. HTML is not supported here.
────────────────────────────────────────────────────────────────── */
const HOME_QUOTE = "The best code is the one that didn't need to be written.";

/* ── HOME BIO SNIPPET ───────────────────────────────────────────────
   Short 2-3 sentence bio shown bottom-right of the home page.
   Keep it punchy. HTML not supported here.
────────────────────────────────────────────────────────────────── */
const HOME_BIO_SNIPPET =
  "I build software that solves real problems. Focused on open-source tools, side experiments, and things I made because they didn't exist yet.";

/* ── TICKER ITEMS ───────────────────────────────────────────────────
   Keywords/skills that scroll across the home page.
   Add or remove strings freely. Order doesn't matter.
────────────────────────────────────────────────────────────────── */
const TICKER_ITEMS = [
  "Open Source",
  "Systems Engineering",
  "Side Projects",
  "Clean Code",
  "Learning in Public",
  "Software Engineering",
  "Linux",
  "Rust",
];

/* ── PROJECTS ───────────────────────────────────────────────────────
   HOW TO ADD A PROJECT:
   Copy one of the objects below and paste it into the array.
   The card appears automatically — no HTML to touch.

   Fields:
     name      — display name on the card
     desc      — short teaser (1-2 lines, shown on the card)
     long_desc — full story (shown in the modal when the card is clicked)
     tags      — technology / tools array (keep each tag short)
     github    — "username/repo" or "" to hide the GitHub link
     demo      — "https://..." or "" to hide the Live link
     status    — "live" | "wip" | "archived"

   HOW TO ADD A LIVE DEMO LINK:
   Set demo: "https://your-live-url.com"

   HOW TO HIDE GITHUB / DEMO LINKS:
   Set github: "" or demo: ""
────────────────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    name: "Project Alpha",
    desc: "What this project does and why you built it. Keep it to two sentences for the card.",
    long_desc:
      "The full story goes here. Explain the problem you were solving, your approach, what you learned, and why it matters. This text only appears when someone clicks the card — so you can be more personal and technical here than in the short description. Mention specific challenges or interesting decisions.",
    tags: ["TypeScript", "Node.js", "CLI"],
    github: `${GITHUB}/project-alpha`,
    demo: "",
    status: "live",
  },
  {
    name: "Project Beta",
    desc: "What problem does it solve? Who is it for? Why does it matter?",
    long_desc:
      "Deeper explanation here. What was the hardest part to build? What would you do differently next time? Any interesting technical trade-offs worth noting? This is your chance to show how you think — not just what you built.",
    tags: ["Python", "API", "Automation"],
    github: `${GITHUB}/project-beta`,
    demo: "https://example.com",
    status: "live",
  },
  {
    name: "WIP Project",
    desc: "Currently building. Showing the process is part of the work.",
    long_desc:
      "What you're trying to build and why. Where it's at right now. What's blocking you or what you're figuring out. Being open about works-in-progress is a feature, not a bug — it shows you're always building.",
    tags: ["Rust", "Systems"],
    github: "",
    demo: "",
    status: "wip",
  },
];

/* ── EXPERIENCE ─────────────────────────────────────────────────────
   HOW TO ADD A ROLE: copy one object, paste it in, fill values.
   Keep the most recent role FIRST.

   Fields:
     role     — your job title
     company  — company name
     period   — "2024 — Present" or "2021 — 2024"
     location — city, country, or "Remote"
     desc     — 2-3 sentences, focus on impact not just responsibilities
     tags     — key technologies or skills
     current  — true for your current role, false for past roles
     logo     — path or URL to company logo image, or "" for initials placeholder
                e.g. logo: "./assets/logos/company.png"
                     logo: "https://logo.clearbit.com/company.com"  ← free logo API
     photo    — optional team/office photo shown at bottom of card, or "" to hide
                e.g. photo: "./assets/photos/team.jpg"
────────────────────────────────────────────────────────────────── */
const EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "Current Company",
    period: "2024 — Present",
    location: "Taipei, Taiwan",
    desc: "Describe what you're building here. What does your team own? What's the impact of your work? Two or three sentences — focus on outcomes over process.",
    tags: ["Go", "Kubernetes", "PostgreSQL", "gRPC"],
    current: true,
    logo: "", // ← e.g. "https://logo.clearbit.com/google.com" or "./assets/logos/company.png"
    photo: "", // ← e.g. "./assets/photos/office.jpg" — leave "" to hide
  },
  {
    role: "Junior Developer",
    company: "Previous Company",
    period: "2022 — 2024",
    location: "Remote",
    desc: "What you built, what you owned, what you shipped. Mention scale or scope where it's impressive. Keep it factual and specific rather than vague.",
    tags: ["Python", "Django", "AWS", "React"],
    current: false,
    logo: "",
    photo: "",
  },
];

/* ── FLICKR PHOTOS ──────────────────────────────────────────────────
   HOW TO FIND YOUR FLICKR NSID:
   1. Sign in to flickr.com
   2. Go to: flickr.com/services/api/explore/?method=flickr.people.findByUsername
   3. Enter your Flickr username and click "Call Method"
   4. Find "nsid" in the result — it looks like "12345678@N00"
   5. Paste it below (keep the quotes)

   Leave it as "" to show a placeholder message instead of photos.
   Your photostream must be set to Public on Flickr.
────────────────────────────────────────────────────────────────── */
const FLICKR_NSID = ""; // ← e.g. "12345678@N00"

/* ── ABOUT BIO ──────────────────────────────────────────────────────
   Full bio shown in the Personal tab.
   HTML is supported — wrap key words in <strong> for emphasis.
────────────────────────────────────────────────────────────────── */
const ABOUT_BIO = `
  I'm <strong>Ramandeep Singh</strong> — a software engineer who cares about craft.
  I believe good code is readable, purposeful, and honest.
  Outside of software, I'm curious about the world in a lot of directions:
  through a camera, through music, through building things with my hands.
  This page is the parts of me that don't fit in a README.
`;

/* ── LIFE CARDS (Personal tab) ──────────────────────────────────────
   HOW TO ADD A NEW INTEREST CARD:
   Copy one object and paste it into the array.
   The grid fills automatically — no HTML to touch.

   Three card types:
     "tags"   — a short paragraph + tag pills
                Good for: hobbies, interests, tools
     "list"   — rows of name + subtitle
                Good for: music, films, podcasts, books (basic)
     "resume" — a download-PDF card (one is usually enough)

   EXAMPLE — add a new "Podcasts" card:
   {
     type: "tags",
     label: "Podcasts",
     title: "Always Listening",
     body: "What you listen to and why. Keep it honest.",
     tags: ["Tech", "Philosophy", "Design"]
   },

   EXAMPLE — add a "Films" list:
   {
     type: "list",
     label: "Cinema",
     title: "Favourite Films",
     items: [
       { name: "Film Title", sub: "Director, Year" },
       { name: "Another Film", sub: "Director, Year" },
     ]
   },
────────────────────────────────────────────────────────────────── */
const LIFE_CARDS = [
  {
    type: "tags",
    label: "Interests",
    title: "Other Things",
    body: "What else you're into — hobbies, sports, cooking, whatever feels authentic.",
    tags: ["Open Source", "Systems", "Travel", "Coffee", "Reading"],
  },
  {
    type: "resume",
    label: "Resume",
    title: "Download My CV",
    body: "Full engineering resume: work history, education, projects, and technical skills.",
    file: "./resume.pdf", // ← put your resume.pdf in the same folder as index.html
  },
];

/* ── BOOKS ──────────────────────────────────────────────────────────
   Shown in the Books section at the bottom of the Personal tab.

   currently_reading:
     title    — book title
     author   — author name(s)
     progress — 0 to 100 (shown as a progress bar)
     note     — one sentence on your current impressions

   recommended:
     title    — book title
     author   — author name(s)
     note     — one sentence on why you recommend it

   HOW TO ADD A BOOK:
   Copy one object from either array and paste inside the same array.
────────────────────────────────────────────────────────────────── */
const BOOKS = {
  currently_reading: [
    {
      title: "The Pragmatic Programmer",
      author: "David Thomas & Andrew Hunt",
      progress: 60,
      note: "A reminder that software craft is a mindset, not just technique.",
    },
  ],
  recommended: [
    {
      title: "A Philosophy of Software Design",
      author: "John Ousterhout",
      note: "The clearest thinking I have read on what makes code needlessly complex.",
    },
    {
      title: "Designing Data-Intensive Applications",
      author: "Martin Kleppmann",
      note: "Essential reading if you care about how systems work at scale.",
    },
    {
      title: "The Mythical Man-Month",
      author: "Fred Brooks",
      note: "50-year-old insights that still land like they were written yesterday.",
    },
  ],
};
