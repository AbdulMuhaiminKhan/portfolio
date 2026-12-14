import { CTA as CTA_, FPS as FPS_, FULL as FULL_, TEASER as TEASER_ } from "./timeline-data.mjs";

export type SceneId = "hook" | "who" | "klausel" | "acr" | "more" | "craft" | "why" | "cta";
export type Cap = { t0: number; t1: number; text: string };
export type Segment = { id: SceneId; dur: number; kicker: string; head: string; stat?: { text: string; circle: string; sub: string }; note?: string; caps: Cap[] };

export const FPS: number = FPS_;
export const CTA: string[] = CTA_;
export const FULL = FULL_ as Segment[];
export const TEASER = TEASER_ as Segment[];
export const total = (s: Segment[]) => Math.round(s.reduce((a, b) => a + b.dur, 0) * FPS);
export const starts = (s: Segment[]) => { let t = 0; return s.map((x) => { const f = t; t += x.dur; return f; }); };
