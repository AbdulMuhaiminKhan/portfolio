import { useThree } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import { continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import * as THREE from "three";

// ---------- textures (loaded once, render waits for them) ----------
const cache = new Map<string, Promise<THREE.Texture>>();
const load = (src: string) => {
  if (!cache.has(src)) {
    cache.set(src, new Promise((res, rej) => new THREE.TextureLoader().load(staticFile(src), (t) => {
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true;
      t.minFilter = THREE.LinearMipmapLinearFilter; res(t);
    }, undefined, rej)));
  }
  return cache.get(src)!;
};
export const useTex = (src: string) => {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const [handle] = useState(() => delayRender("texture " + src));
  useEffect(() => { load(src).then((t) => { setTex(t); continueRender(handle); }); }, [src, handle]);
  return tex;
};

// rounded rectangle with 0..1 UVs
const rounded = (w: number, h: number, r: number) => {
  const s = new THREE.Shape(); const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ShapeGeometry(s, 12); const p = g.attributes.position; const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - x) / w, (p.getY(i) - y) / h);
  return g;
};

export type CardProps = {
  src: string; ratio: number; w: number;
  pos?: [number, number, number]; rot?: [number, number, number];
  opacity?: number; mat?: boolean; tape?: 0 | 1 | 2; blur?: boolean;
};

// A real site screen on a paper mat, with tape and a soft shadow.
export const Card = ({ src, ratio, w, pos = [0, 0, 0], rot = [0, 0, 0], opacity = 1, mat = true, tape = 2, blur = false }: CardProps) => {
  const tex = useTex(blur ? src.replace(/\.(jpg|png)$/, "_blur.jpg") : src);
  const shadow = useTex("tex/shadow.png");
  const tapeT = useTex("tex/tape.png");
  const h = w / ratio; const pad = mat ? w * 0.035 : 0;
  const geo = useMemo(() => rounded(w, h, Math.min(w, h) * 0.035), [w, h]);
  const matGeo = useMemo(() => rounded(w + pad * 2, h + pad * 2, Math.min(w, h) * 0.045), [w, h, pad]);
  if (!tex || !shadow || !tapeT) return null;
  return (
    <group position={pos} rotation={rot}>
      <mesh position={[w * 0.04, -h * 0.07, -0.06]} scale={[w * 1.25, h * 1.35, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={shadow} transparent opacity={0.42 * opacity} color="#3b2a1a" depthWrite={false} />
      </mesh>
      {mat && (
        <mesh geometry={matGeo} position={[0, 0, -0.012]}>
          <meshBasicMaterial color="#FBF7EF" transparent opacity={opacity} />
        </mesh>
      )}
      <mesh geometry={geo}>
        <meshBasicMaterial map={tex} transparent opacity={opacity} toneMapped={false} />
      </mesh>
      {tape > 0 && [-1, 1].slice(0, tape).map((s) => (
        <mesh key={s} position={[s * (w / 2 - w * 0.06), h / 2 + pad * 0.2, 0.02]} rotation={[0, 0, s * -0.55]} scale={[w * 0.16, w * 0.045, 1]}>
          <planeGeometry />
          <meshBasicMaterial map={tapeT} transparent opacity={0.95 * opacity} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

// Cut-out portrait, no mat.
export const Portrait = ({ h, pos, rot = [0, 0, 0], opacity = 1 }: { h: number; pos: [number, number, number]; rot?: [number, number, number]; opacity?: number }) => {
  const tex = useTex("tex/me.png");
  if (!tex) return null;
  const r = (tex.image as HTMLImageElement).width / (tex.image as HTMLImageElement).height;
  return (
    <mesh position={pos} rotation={rot} scale={[h * r, h, 1]}>
      <planeGeometry />
      <meshBasicMaterial map={tex} transparent opacity={opacity} toneMapped={false} />
    </mesh>
  );
};

// Drifting paper dust for depth.
export const Dust = ({ count = 140 }: { count?: number }) => {
  const frame = useCurrentFrame();
  const base = useMemo(() => {
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: count }, () => [rnd() * 14 - 7, rnd() * 12 - 6, rnd() * 6 - 4, rnd()]);
  }, [count]);
  const pos = useMemo(() => new Float32Array(count * 3), [count]);
  base.forEach(([x, y, z, s], i) => {
    pos[i * 3] = x + Math.sin(frame / 90 + s * 6) * 0.25;
    pos[i * 3 + 1] = ((y + frame * 0.004 * (0.5 + s) + 6) % 12) - 6;
    pos[i * 3 + 2] = z;
  });
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={pos} itemSize={3} needsUpdate />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#8C6E52" transparent opacity={0.45} depthWrite={false} />
    </points>
  );
};

// Slow camera parallax.
export const Rig = ({ fov, z = 10 }: { fov: number; z?: number }) => {
  const frame = useCurrentFrame();
  const { camera } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  cam.fov = fov; cam.near = 0.1; cam.far = 100;
  cam.position.set(Math.sin(frame / 110) * 0.35, Math.cos(frame / 140) * 0.22, z);
  cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
  return null;
};
