import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Card, Portrait } from "./three";

const R = { hero: 1.6, card: 2.153, ss: 1.074, build: 0.748, path: 2.7, contact: 1.859, cv: 0.501, mobile: 0.462, search: 1.566, stats: 1.651, note: 1.452 };
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v: number) => { const x = clamp(v); return x * x * (3 - 2 * x); };

const useSpr = (delay = 0, damping = 18) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, mass: 0.9 } });
};
const useDrift = (k = 1) => { const f = useCurrentFrame(); return Math.sin(f / 70) * 0.04 * k; };

export const Hook = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 90], [0, 0.55]);
  return <Card src="tex/hero.jpg" ratio={R.hero} w={4.7} pos={[0, 0, z]} rot={[0.04, -0.12 + f * 0.0008, 0.01]} />;
};

export const Who = () => {
  const a = useSpr(0), b = useSpr(8), c = useSpr(16); const d = useDrift();
  return (<>
    <Card src="tex/hero.jpg" blur ratio={R.hero} w={4.4} tape={0} pos={[-0.5, 0.45 + d, interpolate(a, [0, 1], [0.4, -1.6])]} rot={[0, 0.12, 0]} opacity={0.9} />
    <Card src="tex/mobile.jpg" ratio={R.mobile} w={1.55} pos={[interpolate(b, [0, 1], [4, 1.35]), -0.1 - d, 0.6]} rot={[0.02, -0.28 + d, 0.02]} tape={1} />
    <Card src="tex/stats.jpg" ratio={R.stats} w={2.5} pos={[interpolate(c, [0, 1], [-4.5, -0.95]), -0.95 + d, 0.3]} rot={[0, 0.22, -0.03]} tape={1} />
  </>);
};

const Proof = ({ src, dir, bg }: { src: string; dir: 1 | -1; bg: string }) => {
  const a = useSpr(0, 16); const f = useCurrentFrame(); const d = useDrift();
  return (<>
    <Card src={bg} blur ratio={R.card} w={4.6} tape={0} pos={[-dir * 1.2, 1.0, -2.6]} rot={[0, dir * 0.2, 0]} opacity={0.7} />
    <Card src={src} ratio={R.card} w={5.0} pos={[interpolate(a, [0, 1], [dir * 6, 0]), d, interpolate(f, [0, 300], [0, 0.45])]}
      rot={[0.05, interpolate(a, [0, 1], [dir * 0.7, dir * 0.12]) - f * 0.0003 * dir, dir * -0.01]} />
  </>);
};
export const Klausel = () => <Proof src="tex/card-klausel.jpg" dir={1} bg="tex/card-bvg.jpg" />;
export const Acr = () => <Proof src="tex/card-acr.jpg" dir={-1} bg="tex/card-klausel.jpg" />;

const MORE = [
  { src: "tex/card-mcp.jpg", r: R.card }, { src: "tex/note-mcpbench.jpg", r: R.note }, { src: "tex/card-sql.jpg", r: R.card },
  { src: "tex/card-bvg.jpg", r: R.card }, { src: "tex/card-smartspeaking.jpg", r: R.ss },
];
export const More = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  let idx = 0; for (let k = 1; k < MORE.length; k++) idx += smooth((t - (k * 2 - 0.45)) / 0.45);
  const enter = smooth(t / 0.5);
  return (<>
    {MORE.map((m, i) => {
      const d = i - idx; const ad = Math.abs(d);
      const w = Math.min(4.8, 2.35 * m.r);
      const pos: [number, number, number] = [d * 3.3 + (1 - enter) * 3, Math.sin(f / 60 + i) * 0.05, -ad * 1.7];
      const rot: [number, number, number] = [0.04, -d * 0.5, d * -0.02];
      const sharp = clamp(1 - ad * 1.6); const vis = clamp(1.9 - ad);
      if (vis <= 0) return null;
      return (<group key={i}>
        {sharp < 1 && <Card src={m.src} blur ratio={m.r} w={w} pos={pos} rot={rot} tape={0} opacity={vis * (1 - sharp)} />}
        {sharp > 0 && <Card src={m.src} ratio={m.r} w={w} pos={[pos[0], pos[1], pos[2] + 0.01]} rot={rot} tape={2} opacity={sharp} />}
      </group>);
    })}
  </>);
};

export const Craft = () => {
  const a = useSpr(0), b = useSpr(81), c = useSpr(162); const d = useDrift();
  return (<>
    <Card src="tex/build.jpg" ratio={R.build} w={2.6} pos={[interpolate(a, [0, 1], [-5, -1.3]), 0.15 + d, -0.4]} rot={[0, 0.3, 0.02]} tape={2} />
    <Card src="tex/path.jpg" ratio={R.path} w={3.9} pos={[interpolate(b, [0, 1], [5, 0.55]), -1.05 - d, 0.7]} rot={[-0.03, -0.14, -0.015]} tape={1} />
    <Portrait h={2.4} pos={[interpolate(c, [0, 1], [5, 1.45]), 0.85 + d, 0.25]} rot={[0, -0.15, 0]} opacity={c} />
  </>);
};

export const Why = () => {
  const f = useCurrentFrame(); const x = f * 0.004;
  const items: [string, number, number, [number, number, number]][] = [
    ["tex/search.jpg", R.search, 2.7, [-1.7 + x, 1.35, -2.2]], ["tex/cv.jpg", R.cv, 1.8, [1.8 - x, 0.3, -1.6]],
    ["tex/stats.jpg", R.stats, 2.3, [-1.3 - x, -1.4, -1.2]], ["tex/mobile.jpg", R.mobile, 1.4, [2.1 + x, -1.5, -2.8]],
    ["tex/card-rag.jpg", R.card, 3.6, [0.2, 2.6, -4]],
  ];
  return (<>{items.map(([s, r, w, p], i) => <Card key={s} src={s} blur ratio={r} w={w} pos={p} rot={[0, (i % 2 ? -1 : 1) * 0.25, 0]} tape={0} opacity={0.6} />)}</>);
};

export const Cta = () => {
  const a = useSpr(0, 22);
  return <Card src="tex/contact.jpg" ratio={R.contact} w={4.9} pos={[0, 0.05, interpolate(a, [0, 1], [-2, 0])]} rot={[0.03, -0.06, 0]} opacity={a} />;
};
