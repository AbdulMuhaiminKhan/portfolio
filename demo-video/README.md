# Portfolio promo video

A 60-second 3D LinkedIn promo for [abdulmuhaiminkhan.github.io/portfolio](https://abdulmuhaiminkhan.github.io/portfolio/), built with **Remotion** and **@remotion/three** (React Three Fiber). It renders locally for free, with no paid plugins and no watermarks.

| File in `out/` | What it is |
|---|---|
| `portfolio-demo-4x5.mp4` | **Main LinkedIn upload.** 1080×1350, 30 fps, H.264, 60 s, captions burned in |
| `portfolio-demo-16x9.mp4` | 1920×1080 master for the website, YouTube and decks |
| `portfolio-teaser-15s.mp4` | 15 s cut, 1080×1350 |
| `poster.png` | Cover image (frame 75 of the 4:5 cut) |
| `portfolio-demo.srt`, `portfolio-teaser-15s.srt` | Subtitles, generated from the same timeline as the burned-in captions |

## Render

Requires Node 18+ and Google Chrome.

```bash
cd demo-video
npm install
npm run render                 # renders everything above into out/
```

Single outputs: `npm run render:4x5`, `npm run render:16x9`, `npm run render:teaser`, `npm run poster`.
Preview and edit live: `npm run studio`.

Remotion normally downloads its own headless Chrome. If that download is blocked, point it at your installed Chrome:

```bash
# macOS
BROWSER_EXECUTABLE="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run render
# Linux
BROWSER_EXECUTABLE=/usr/bin/google-chrome npm run render
```

Optional: `CONCURRENCY=4` sets the number of parallel frames, and `REMOTION_GL=swangle` is a fallback if WebGL fails.

## How it's built

- `src/timeline-data.mjs`: **all text and timing**: segments, headlines, stats and captions. Edit words here. The SRT files are written from it too.
- `src/Scenes.tsx`: the 3D shots. Real site screens are placed as cards on paper mats with tape strips, soft shadows and blurred background cards for depth.
- `src/three.tsx`: card, portrait, dust particles and camera parallax rig.
- `src/Promo.tsx`: the paper background (grid, red margin line, grain), serif headlines, red-pencil circles, handwritten notes, captions and CTA.
- `public/shots/`: real captures of the site (same build as the live site). `public/tex/` holds resized and blurred copies used as textures.

See [STORYBOARD.md](STORYBOARD.md) for the shot list and [QA.md](QA.md) for the checks.
