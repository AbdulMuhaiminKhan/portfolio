import { ThreeCanvas } from "@remotion/three";
import { loadFont as caveat } from "@remotion/google-fonts/Caveat";
import { loadFont as serif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as mono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as kanit } from "@remotion/google-fonts/Kanit";
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Acr, Craft, Cta, Hook, Klausel, More, Who, Why } from "./Scenes";
import { Dust, Rig } from "./three";
import VO from "../public/vo/vo.json";
import { CTA, FPS, FULL, Segment, SceneId, starts, TEASER } from "./timeline";

const F = {
  serif: serif("normal", { weights: ["400"] }).fontFamily,
  sans: kanit("normal", { weights: ["500", "600", "700"] }).fontFamily,
  mono: mono("normal", { weights: ["500"] }).fontFamily,
  hand: caveat("normal", { weights: ["600"] }).fontFamily,
};
const C = { paper: "#F5EEE2", ink: "#16130F", ink2: "#5E554B", red: "#C8371F", card: "#FFFDF8" };

const SCENES: Record<SceneId, React.FC> = { hook: Hook, who: Who, klausel: Klausel, acr: Acr, more: More, craft: Craft, why: Why, cta: Cta };

// at most ~6 words per line, balanced
const wrap = (text: string, max = 6) => text.split("\n").flatMap((t) => {
  const w = t.split(" "); const n = Math.ceil(w.length / max); const per = Math.ceil(w.length / n);
  return Array.from({ length: n }, (_, i) => w.slice(i * per, (i + 1) * per).join(" "));
});
// "*x*" → accent span
const Rich = ({ s }: { s: string }) => <>{s.split(/(\*[^*]+\*)/).map((p, i) => p.startsWith("*")
  ? <em key={i} style={{ fontStyle: "italic", color: C.red }}>{p.slice(1, -1)}</em> : <span key={i}>{p}</span>)}</>;

const Paper = ({ wide }: { wide: boolean }) => (
  <AbsoluteFill style={{ background: `radial-gradient(120% 90% at 50% 40%, #F8F2E7 0%, ${C.paper} 60%, #EADFCC 100%)` }}>
    <AbsoluteFill style={{ backgroundImage: `linear-gradient(rgba(22,19,15,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(22,19,15,.055) 1px, transparent 1px)`, backgroundSize: "48px 48px" }} />
    <div style={{ position: "absolute", top: 0, bottom: 0, left: wide ? 70 : 52, width: 2, background: "rgba(200,55,31,.35)" }} />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("tex/grain.png")})`, mixBlendMode: "multiply", opacity: 0.35 }} />
  </AbsoluteFill>
);

const Circle = ({ progress, children }: { progress: number; children: React.ReactNode }) => (
  <span style={{ position: "relative", display: "inline-block" }}>
    {children}
    <svg viewBox="0 0 200 100" preserveAspectRatio="none" style={{ position: "absolute", left: "-14%", top: "-22%", width: "128%", height: "144%", overflow: "visible" }}>
      <path d="M12 58 C 8 18, 120 4, 186 34 C 206 50, 170 92, 96 94 C 34 96, 4 76, 22 44" fill="none" stroke={C.red} strokeWidth={5}
        strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress} vectorEffect="non-scaling-stroke" />
    </svg>
  </span>
);

const Overlay = ({ seg, first, wide }: { seg: Segment; first: boolean; wide: boolean }) => {
  const f = useCurrentFrame();
  const inA = first ? 1 : interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  const rise = (1 - inA) * 24;
  const circle = interpolate(f, [28, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const t = f / FPS;
  const cap = seg.caps.find((c) => t >= c.t0 && t < c.t1) ?? seg.caps[seg.caps.length - 1];
  const capStart = Math.round(cap.t0 * FPS);
  const capA = first && cap.t0 === 0 ? 1 : interpolate(f - capStart, [0, 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const proof = !!seg.stat; const isCta = seg.id === "cta"; const center = seg.id === "why";

  const headSize = wide ? (seg.id === "who" ? 104 : center ? 130 : 88) : seg.id === "hook" ? 98 : seg.id === "who" ? 104 : center ? 122 : 88;
  const textBox: React.CSSProperties = wide
    ? { position: "absolute", left: 120, top: center ? 360 : 150, width: center ? 1680 : 740, textAlign: center ? "center" : "left" }
    : { position: "absolute", left: 92, right: 64, top: center ? 470 : 70, textAlign: center ? "center" : "left" };

  return (
    <AbsoluteFill style={{ opacity: inA, transform: `translateY(${rise}px)` }}>
      <div style={{ position: "absolute", top: wide ? 46 : 30, right: wide ? 70 : 52, fontFamily: F.mono, fontSize: wide ? 22 : 22, color: C.ink2, letterSpacing: 1 }}>
        Abdul Muhaimin Khan · AI engineer · Berlin
      </div>
      <div style={textBox}>
        {center && <div style={{ position: "absolute", inset: "-80px -60px", background: "radial-gradient(closest-side, rgba(248,242,231,.95), rgba(248,242,231,.8) 60%, rgba(248,242,231,0))", zIndex: -1 }} />}
        <div style={{ fontFamily: F.mono, fontSize: wide ? 28 : 28, color: C.red, letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>{seg.kicker}</div>
        {(!proof || wide) && (
          <div style={{ fontFamily: F.serif, fontSize: headSize, lineHeight: 1.02, color: C.ink, letterSpacing: -0.5 }}>
            {seg.id === "who" ? <span>Abdul Muhaimin Khan</span> : <Rich s={seg.head} />}
          </div>
        )}
        {seg.id === "who" && (
          <div style={{ marginTop: 18, fontFamily: F.sans, fontWeight: 500, fontSize: wide ? 40 : 38, color: C.ink, lineHeight: 1.3 }}>
            B.Sc. Computer Science, SRH Berlin<br />
            <Circle progress={circle}><span style={{ fontWeight: 700 }}>Available now</span></Circle> · AI Werkstudent · Berlin
          </div>
        )}
        {seg.stat && (
          <div style={{ marginTop: wide ? 36 : 4 }}>
            <div style={{ fontFamily: F.serif, fontSize: wide ? 150 : 136, lineHeight: 1, color: C.ink, whiteSpace: "nowrap" }}>
              {seg.stat.text.replace(seg.stat.circle, "")}<Circle progress={circle}><span style={{ color: C.red }}>{seg.stat.circle}</span></Circle>
            </div>
            <div style={{ fontFamily: F.mono, fontSize: wide ? 28 : 26, color: C.ink2, marginTop: 14 }}>{seg.stat.sub}</div>
          </div>
        )}
        {seg.note && (wide || (!proof && seg.id !== "who")) && (
          <div style={{ fontFamily: F.hand, fontSize: wide ? 56 : 50, color: C.red, transform: "rotate(-3deg)", marginTop: 22, opacity: circle }}>
            ↳ {seg.note}
          </div>
        )}
      </div>
      {!proof || wide ? null : seg.note && (
        <div style={{ position: "absolute", right: 70, top: 300, fontFamily: F.hand, fontSize: 44, color: C.red, transform: "rotate(-4deg)", opacity: circle }}>{seg.note} ↓</div>
      )}

      {isCta ? (
        <div style={{ position: "absolute", left: wide ? 120 : 64, right: wide ? undefined : 64, bottom: wide ? 110 : 96, display: "flex", flexDirection: "column", gap: 14, alignItems: wide ? "flex-start" : "center" }}>
          <div style={{ background: C.ink, color: C.card, fontFamily: F.sans, fontWeight: 700, fontSize: wide ? 50 : 46, padding: "16px 28px", borderRadius: 18 }}>abdulmuhaiminkhan.github.io/portfolio</div>
          <div style={{ fontFamily: F.sans, fontWeight: 600, fontSize: wide ? 40 : 40, color: C.ink }}>GitHub: AbdulMuhaiminKhan</div>
          <div style={{ fontFamily: F.sans, fontWeight: 600, fontSize: wide ? 40 : 40, color: C.red }}>{CTA[2]}</div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: wide ? 120 : 64, right: wide ? undefined : 64, bottom: wide ? 90 : 84, display: "flex", justifyContent: wide ? "flex-start" : "center", opacity: capA, transform: `translateY(${(1 - capA) * 10}px)` }}>
          <div style={{ background: C.card, borderLeft: `12px solid ${C.red}`, borderRadius: 16, padding: wide ? "18px 30px" : "18px 28px", boxShadow: "0 18px 40px -18px rgba(40,25,10,.45)", fontFamily: F.sans, fontWeight: 600, fontSize: wide ? 52 : 52, lineHeight: 1.18, color: C.ink, textAlign: wide ? "left" : "center", maxWidth: wide ? 1500 : 952 }}>
            {wrap(cap.text).map((l, i) => <div key={i}>{l}</div>)}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Promo = ({ variant }: { variant: "full" | "teaser" }) => {
  const { width, height } = useVideoConfig();
  const wide = width > height;
  const segs = variant === "full" ? FULL : TEASER;
  const st = starts(segs);
  const stage = wide ? { pos: [2.7, -0.1, 0] as [number, number, number], s: 0.85, fov: 31 } : { pos: [0, -0.02, 0] as [number, number, number], s: 1, fov: 38 };
  return (
    <AbsoluteFill>
      <Paper wide={wide} />
      <ThreeCanvas width={width} height={height} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} dpr={1}>
        <Rig fov={stage.fov} />
        <Dust />
        {segs.map((s, i) => {
          const S = SCENES[s.id];
          const pos: [number, number, number] = s.id === "why" ? [0, 0, 0] : stage.pos;
          return <Sequence key={i} from={Math.round(st[i] * FPS)} durationInFrames={Math.round(s.dur * FPS)} layout="none"><group position={pos} scale={s.id === "why" ? (wide ? 1.6 : 1) : stage.s}><S /></group></Sequence>;
        })}
      </ThreeCanvas>
      {segs.map((s, i) => (
        <Sequence key={i} from={Math.round(st[i] * FPS)} durationInFrames={Math.round(s.dur * FPS)}>
          <Overlay seg={s} first={i === 0} wide={wide} />
        </Sequence>
      ))}
      {/* Voiceover: Kokoro-82M (am_michael), made by tools/voice.py */}
      {VO[variant].map((v, i) => (
        <Sequence key={`vo${i}`} from={Math.round(v.start * FPS)} layout="none">
          <Audio src={staticFile(v.file)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
