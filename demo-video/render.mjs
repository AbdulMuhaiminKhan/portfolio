// Renders everything into out/. Usage: node render.mjs [4x5|16x9|teaser|poster|stills]
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "out");
fs.mkdirSync(out, { recursive: true });
const only = process.argv[2];
const chromiumOptions = { gl: process.env.REMOTION_GL || "angle" };
const browserExecutable = process.env.BROWSER_EXECUTABLE || null;
const concurrency = Number(process.env.CONCURRENCY) || Math.max(1, Math.floor(os.cpus().length / 2));

// SRT straight from the timeline, so captions and subtitles never drift apart
const { FULL, TEASER } = await import("./src/timeline-data.mjs");
const ts = (s) => { const ms = Math.round(s * 1000); const p = (n, l = 2) => String(n).padStart(l, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
const srt = (segs) => { let t = 0, n = 1, s = ""; for (const g of segs) { for (const c of g.caps) s += `${n++}\n${ts(t + c.t0)} --> ${ts(t + c.t1)}\n${c.text}\n\n`; t += g.dur; } return s; };
fs.writeFileSync(path.join(out, "portfolio-demo.srt"), srt(FULL));
fs.writeFileSync(path.join(out, "portfolio-teaser-15s.srt"), srt(TEASER));

console.log("Bundling…");
const serveUrl = await bundle({ entryPoint: path.join(here, "src/index.ts") });
const jobs = [
  ["4x5", "Promo4x5", "portfolio-demo-4x5.mp4"],
  ["16x9", "Promo16x9", "portfolio-demo-16x9.mp4"],
  ["teaser", "Teaser4x5", "portfolio-teaser-15s.mp4"],
];
const comp = (id) => selectComposition({ serveUrl, id, chromiumOptions, browserExecutable });

if (!only || only === "poster" || only === "stills") {
  const c = await comp("Promo4x5");
  await renderStill({ composition: c, serveUrl, output: path.join(out, "poster.png"), frame: 75, chromiumOptions, browserExecutable });
  console.log("poster.png");
  if (only === "stills") {
    for (const fr of [0, 150, 280, 420, 600, 720, 960, 1100, 1250, 1350, 1500, 1700]) {
      await renderStill({ composition: c, serveUrl, output: path.join(out, `still-4x5-${fr}.png`), frame: fr, chromiumOptions, browserExecutable });
    }
    const w = await comp("Promo16x9");
    for (const fr of [0, 150, 420, 720, 960, 1250, 1500, 1700]) {
      await renderStill({ composition: w, serveUrl, output: path.join(out, `still-16x9-${fr}.png`), frame: fr, chromiumOptions, browserExecutable });
    }
  }
}
for (const [key, id, file] of jobs) {
  if (only && only !== key) continue;
  const c = await comp(id);
  const t0 = Date.now();
  await renderMedia({ composition: c, serveUrl, codec: "h264", crf: 18, pixelFormat: "yuv420p", outputLocation: path.join(out, file),
    chromiumOptions, browserExecutable, concurrency,
    onProgress: ({ progress }) => process.stdout.write(`\r${file} ${(progress * 100).toFixed(0)}%   `) });
  console.log(`\n${file} done in ${((Date.now() - t0) / 60000).toFixed(1)} min`);
}
