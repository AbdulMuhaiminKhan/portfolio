# QA checklist

Checked on 14 Dec 2026 against the rendered files in `out/`.

## Content

- [x] **Real screenshots only.** Every card is a capture of this repo's site (`public/shots/`, the same build deployed to GitHub Pages): hero, phone view, stats, Klausel, Agentic Code Reviewer, GitHub MCP Server, Text-to-SQL, BVG Late Note, SmartSpeaking, RAG Eval Harness, What I build, Path, search, CV and contact. The one added card (mcp-bench) quotes the site's own text.
- [x] **No invented data.** Every number traces to `js/data.js`:
  - Klausel: F1 0.38 (Nemotron asked directly) → 1.00 (in Klausel) on 30 labelled contracts; "about 6 seconds, for under a cent".
  - Agentic Code Reviewer: 7 of 7 planted bugs, 4 of 39 real CVEs, $0.
  - GitHub MCP Server: 63% → 95%. Text-to-SQL: 9 in 10 vague questions right. BVG Late Note: €0 a month on Azure.
  - Path: Think3DDD May–Nov 2026; tutor before that; building full-time now.
- [x] **No testimonials, logos, lorem ipsum or placeholders.** No [CHECK] markers were needed.
- [x] **Brief correction:** the F1 1.00 vs 0.38 chart belongs to Klausel, so it's shown in Proof 1, not with the code reviewer.

## Readability (phone, sound off)

- [x] The first frame is fully composed: headline, name caption and hero card are all visible at frame 0, with no fade-in.
- [x] Captions are 52 px Kanit SemiBold, dark ink on near-white cards with a red edge. That's about 4.8% of the frame height in 4:5, with at most 6 words per line and 2 lines.
- [x] Headlines are 88–122 px serif; stats are 136 px.
- [x] Text stays clear of LinkedIn's bottom UI: captions sit 84 px above the bottom edge in 4:5.
- [x] An SRT is provided for the full cut and for the teaser.

## CTA and links

- [x] Portfolio: `abdulmuhaiminkhan.github.io/portfolio`, matching the live GitHub Pages URL.
- [x] GitHub: `AbdulMuhaiminKhan`.
- [x] "DM me for AI Werkstudent roles in Berlin." is held for 5 s at the end (more than the 2 s required).

## Exports

- [x] `portfolio-demo-4x5.mp4`: 1080×1350, 30 fps, H.264 (yuv420p), 60 s.
- [x] `portfolio-demo-16x9.mp4`: 1920×1080, 30 fps, H.264, 60 s.
- [x] `portfolio-teaser-15s.mp4`: 1080×1350, 30 fps, H.264, 15 s.
- [x] `poster.png`: 1080×1350.

The actual values from `ffprobe` are in `out/ffprobe.txt` after each render.

## Voiceover

- [x] Every spoken line matches a caption or headline on screen; no new claims.
- [x] Each line fits inside its segment (checked by `tools/voice.py`, which fails if the voice runs past the end).
- [x] Loudness normalised to about -15 LUFS, true peak -1.5 dB.
- [x] Captions remain, so the video still works with the sound off.
