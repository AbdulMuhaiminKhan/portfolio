// Timeline data (plain JS so render.mjs can read it for the SRT files).
// Every fact is taken from the portfolio's js/data.js, written from each project README.
export const FPS = 30;
const CTA_LINES = [
  "Portfolio: abdulmuhaiminkhan.github.io/portfolio",
  "GitHub: AbdulMuhaiminKhan",
  "DM me for AI Werkstudent roles in Berlin.",
];
export const CTA = CTA_LINES;

export const FULL = [
  { id: "hook", dur: 3, kicker: "Abdul Muhaimin Khan · AI engineer",
    head: "Most AI portfolios show projects. *Mine shows proof.*",
    caps: [{ t0: 0, t1: 3, text: "Abdul Muhaimin Khan · AI engineer · Berlin" }] },
  { id: "who", dur: 7, kicker: "Who", head: "Abdul Muhaimin Khan",
    note: "available now!",
    caps: [
      { t0: 0, t1: 2.3, text: "B.Sc. Computer Science, SRH Berlin" },
      { t0: 2.3, t1: 4.6, text: "Available now · AI Werkstudent · Berlin" },
      { t0: 4.6, t1: 7, text: "I build LLM systems, and the evals that prove they work." },
    ] },
  { id: "klausel", dur: 10, kicker: "Proof 1 · Klausel", head: "Checks a contract in about 6 seconds, for under a cent.",
    stat: { text: "F1 0.38 → 1.00", circle: "1.00", sub: "on 30 labelled contracts" },
    note: "same model, different pipeline",
    caps: [
      { t0: 0, t1: 2.5, text: "Input: a German lease you can't fully read" },
      { t0: 2.5, t1: 5, text: "AI: finds clauses courts have already struck down" },
      { t0: 5, t1: 7.5, text: "Result: the law, a fair rewrite and a letter" },
      { t0: 7.5, t1: 10, text: "Same Nemotron model: F1 0.38 asked directly, 1.00 in Klausel." },
    ] },
  { id: "acr", dur: 10, kicker: "Proof 2 · Agentic Code Reviewer", head: "Reviews every pull request for $0.",
    stat: { text: "4 / 39", circle: "4 / 39", sub: "real CVEs caught · 7 / 7 planted bugs" },
    note: "honest about what it misses",
    caps: [
      { t0: 0, t1: 2.5, text: "A $0 multi-agent pull request reviewer." },
      { t0: 2.5, t1: 5, text: "Caught 7 of 7 planted bugs." },
      { t0: 5, t1: 7.5, text: "But only 4 of 39 real CVEs." },
      { t0: 7.5, t1: 10, text: "And the write-up says so." },
    ] },
  { id: "more", dur: 10, kicker: "More work", head: "More builds, *each one measured.*",
    caps: [
      { t0: 0, t1: 2, text: "GitHub MCP Server: right tool 63% → 95%" },
      { t0: 2, t1: 4, text: "mcp-bench: fixed test repos for that benchmark" },
      { t0: 4, t1: 6, text: "Text-to-SQL: 9 in 10 vague questions right" },
      { t0: 6, t1: 8, text: "BVG Late Note: live on Azure, €0 a month" },
      { t0: 8, t1: 10, text: "SmartSpeaking: runs fully on your laptop" },
    ] },
  { id: "craft", dur: 8, kicker: "The craft", head: "Taught it. Shipped it. *Now I build it.*",
    caps: [
      { t0: 0, t1: 2.7, text: "Six things I build, in plain words." },
      { t0: 2.7, t1: 5.4, text: "Tutor first, then Think3DDD, May–Nov 2026." },
      { t0: 5.4, t1: 8, text: "Now building full-time in Berlin." },
    ] },
  { id: "why", dur: 7, kicker: "Why me", head: "Outcomes, *not buzzwords.*",
    caps: [
      { t0: 0, t1: 3.5, text: "Number-led. Honest. Measured." },
      { t0: 3.5, t1: 7, text: "Every number comes from the READMEs." },
    ] },
  { id: "cta", dur: 5, kicker: "Let's talk", head: "Let's build *what's next.*",
    caps: [{ t0: 0, t1: 5, text: CTA_LINES.join("\n") }] },
];

export const TEASER = [
  FULL[0],
  { ...FULL[1], dur: 3, caps: [{ t0: 0, t1: 3, text: "Available now · AI Werkstudent · Berlin" }] },
  { ...FULL[2], dur: 3, caps: [{ t0: 0, t1: 3, text: "Klausel: same model, F1 0.38 → 1.00" }] },
  { ...FULL[3], dur: 3, caps: [{ t0: 0, t1: 3, text: "Code reviewer: 4 of 39 real CVEs, stated openly" }] },
  { ...FULL[7], dur: 3 },
];

