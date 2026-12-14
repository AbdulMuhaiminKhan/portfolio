# Storyboard and shot list

Audience: recruiters in Berlin scrolling LinkedIn on a phone, with the sound off.
In the first 3 seconds they should know: **Abdul Muhaimin Khan · AI engineer · available now for AI Werkstudent roles in Berlin.**

Look: a lab notebook. Warm paper with a faint grid, a red margin line, serif headlines (Instrument Serif), red-pencil circles and underlines, and tape strips on the cards. The real site screens float on top as 3D cards, with soft shadows, slow camera parallax, drifting dust and blurred background cards for depth of field.

Every screen is a real capture of the site (`public/shots/`, captured from this repo, the same build as the live site). Every number comes from `js/data.js` and the project READMEs.

| Time | Shot | 3D on screen | Headline (serif) | Captions (burned in + SRT) |
|---|---|---|---|---|
| 0–3s | **Hook** | The hero card (name and photo) is already in frame on frame 1 and slowly pushes in. The photo cutout lifts off the card. | Most AI portfolios show projects. *Mine shows proof.* | Most AI portfolios show projects. / Mine shows proof. |
| 3–10s | **Who** | Hero card, phone view and stats card fan out. A red pencil circles "Available now". | Abdul Muhaimin Khan | B.Sc. Computer Science, SRH Berlin / Available now · AI Werkstudent · Berlin / I build LLM systems, / and the evals that prove they work. |
| 10–20s | **Proof 1 · Klausel** | The Klausel case-study card, tilted, with an Input → AI → Result strip. The F1 bars draw on. | Proof 1 · Klausel | Checks a German contract / in about 6 seconds, for under a cent. / Same model, different pipeline: / F1 0.38 → 1.00 on 30 contracts. |
| 20–30s | **Proof 2 · Agentic Code Reviewer** | The ACR card with its own chart. A red pencil circles "4 / 39". | Proof 2 · Agentic Code Reviewer | A $0 multi-agent PR reviewer. / Caught 7 of 7 planted bugs, / but only 4 of 39 real CVEs. / And the write-up says so. |
| 30–40s | **More work** | A montage of tilting cards: GitHub MCP Server, Text-to-SQL that asks first, BVG Late Note, SmartSpeaking, and an mcp-bench index card. | More builds | GitHub MCP Server: right tool 63% → 95%. / Text-to-SQL: 9 in 10 vague questions right. / BVG Late Note: live on Azure, €0 a month. / SmartSpeaking: runs fully on your laptop. |
| 40–48s | **The craft** | The "What I build" band, the Path timeline and the photo cutout. | Taught it. Shipped it. Now I build it. | Six things I build, in plain words. / Tutor, then Think3DDD (May–Nov 2026). / Now building full-time in Berlin. |
| 48–55s | **Why me** | The search menu, CV and stats cards drift past, blurred, behind big type. | Outcomes, not buzzwords. | Number-led. Honest. Measured. / Every number comes from the READMEs. |
| 55–60s | **CTA** (held 2s+) | The contact card, centred and still. | Let's build what's next. | Portfolio: abdulmuhaiminkhan.github.io/portfolio / GitHub: AbdulMuhaiminKhan / DM me for AI Werkstudent roles in Berlin. |

**Teaser (15s):** Hook (0–3) → Who (3–6) → Klausel (6–9) → ACR (9–12) → CTA (12–15).

## Notes on the brief

- The brief pairs "F1 1.00 vs 0.38" with the Agentic Code Reviewer. That chart is **Klausel's**, so it appears in Proof 1. Proof 2 uses the reviewer's own chart (7/7 planted, 4/39 real CVEs).
- Think3DDD is shown as past work (May–Nov 2026). Abdul is now building full-time, as the site says.
- mcp-bench has no page of its own on the site, so it appears as an index card that quotes the site's text ("part of GitHub MCP Server").
- The video uses English only; Urdu and German add nothing here.
- No number needed a [CHECK] marker. Each one matches `js/data.js` (the "about 6 seconds" and "under a cent" figures appear on the site as written).
