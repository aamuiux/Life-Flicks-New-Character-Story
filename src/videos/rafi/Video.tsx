// "যে কষ্ট কেউ বোঝে না" — 12 scenes, 1080x1920. Scene lengths come from timing.json (written by rafi/mix.py).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Dog, Face, FACE, INK, Look, Person, Pose, RAFI, Scorpion, STAND } from "./art";
import { Room, Stool, TeaStall, Village } from "./sets";
import timing from "./timing.json";

export const RAFI_FRAMES = timing.total;
const XF = 10;

type P = { f: number; n: number; t: number; cut?: number }; // local frame, scene length, seconds, angle change

const ease = Easing.inOut(Easing.cubic);
const k = (f: number, a: number, b: number, v0 = 0, v1 = 1) => interpolate(f, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const mixN = (a: number, b: number, q: number) => a + (b - a) * q;
const mixFace = (a: Partial<Face>, b: Partial<Face>, q: number): Face => {
  const x = { ...FACE, ...a } as Required<Face>, y = { ...FACE, ...b } as Required<Face>;
  return Object.fromEntries(Object.keys(FACE).map((key) => [key, mixN(x[key as keyof Face], y[key as keyof Face], q)])) as Face;
};
const mixPose = (a: Pose, b: Pose, q: number): Pose => {
  const m = (u: [number, number], v: [number, number]): [number, number] => [mixN(u[0], v[0], q), mixN(u[1], v[1], q)];
  return { armL: [m(a.armL[0], b.armL[0]), m(a.armL[1], b.armL[1])], armR: [m(a.armR[0], b.armR[0]), m(a.armR[1], b.armR[1])] };
};
/** 1 = open; a 5-frame blink every few seconds */
const blink = (f: number, seed: number) => {
  const c = (f + seed * 37) % (78 + (seed % 3) * 17);
  return c < 5 ? [0.6, 0.15, 0.04, 0.35, 0.75][c] : 1;
};
const live = (f: number, face: Partial<Face>, seed = 1): Face => {
  const v = { ...FACE, ...face };
  return { ...v, open: v.open * blink(f, seed) };
};

const Cam: React.FC<{ x: number; y: number; z: number; children: React.ReactNode }> = ({ x, y, z, children }) => (
  <g transform={`translate(540,960) scale(${z}) translate(${-x},${-y})`}>{children}</g>
);
const Frame: React.FC<{ children: React.ReactNode; tint?: string; vignette?: number }> = ({ children, tint, vignette = 0.38 }) => (
  <AbsoluteFill style={{ background: "#14101c" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      {children}
      {tint && <rect width={1080} height={1920} fill={tint} />}
      <radialGradient id="vig" cx="0.5" cy="0.46" r="0.78">
        <stop offset="0.55" stopColor="#0c0716" stopOpacity={0} /><stop offset="1" stopColor="#0c0716" stopOpacity={1} />
      </radialGradient>
      <rect width={1080} height={1920} fill="url(#vig)" opacity={vignette} />
    </svg>
  </AbsoluteFill>
);
const Blur: React.FC<{ px: number; children: React.ReactNode }> = ({ px, children }) => <g style={{ filter: `blur(${px}px)` }}>{children}</g>;

// ---------------- scenes ----------------
const S1: React.FC<P> = ({ f, n, t }) => (
  <Frame>
    <Cam x={540} y={mixN(960, 1060, f / n)} z={mixN(1, 1.12, f / n)}>
      <Village t={t} />
      <Person id="r1" x={265} y={1610} s={0.9} breath={t * 2.4} face={live(f, { turn: 0.75, lookX: 0.9, lookY: 0.2, smile: 0.1, sad: 0.2 })} tilt={3} />
      <Dog x={800} y={1600} s={1.02} tilt={Math.sin(t * 1.2) * 3} wag={Math.sin(t * 7) * 7} blink={blink(f, 4)} />
    </Cam>
  </Frame>
);

const S2: React.FC<P> = ({ f, n, t, cut = n }) => {
  const near = f >= cut;
  const up = k(f, 6, 24), w = Math.sin(t * 6) * 26 * up;
  const self: Pose = { armL: [[-150, -372], [-92 - w * 0.5, -330]], armR: [[168, -352], [34 + w * 0.3, -398]] };
  const explain: Pose = { armL: [[-150, -372], [-40 + w * 0.4, -385 - w * 0.4]], armR: [[196, -398], [282 + w * 0.5, -468 - w]] };
  return (
    <Frame>
      <Cam x={near ? mixN(350, 330, k(f, cut, n)) : mixN(530, 560, f / cut)} y={near ? 1130 : 1180} z={near ? mixN(1.75, 1.95, k(f, cut, n)) : mixN(1.2, 1.3, f / cut)}>
        <Village t={t + 5} />
        <Person id="r2" x={290} y={1610} s={0.92} lean={up * 3} breath={t * 2.4} pose={near ? self : mixPose(STAND, explain, up)}
          face={live(f, { turn: 0.75, lookX: 0.9, lookY: 0.3, sad: 0.55, smile: 0, mouth: up * Math.max(0, Math.sin(t * 9)) * 0.55 }, 2)} />
        {!near && <Dog x={795} y={1600} s={0.98} tilt={k(f, 30, 55, 0, -17) + k(f, cut, cut + 20, 0, 24)} wag={Math.sin(t * 5) * 6} blink={blink(f, 5)} />}
      </Cam>
    </Frame>
  );
};

const S3: React.FC<P> = ({ f, n, t, cut = n }) => (
  <Frame>
    <Cam x={f >= cut ? mixN(700, 715, k(f, cut, n)) : mixN(560, 600, f / cut)} y={f >= cut ? mixN(1470, 1500, k(f, cut, n)) : mixN(1120, 1240, k(f, 0, cut))} z={f >= cut ? mixN(1.85, 2.15, k(f, cut, n)) : mixN(1.08, 1.24, f / cut)}>
      <Blur px={4}><Village t={t + 11} /></Blur>
      <Person id="r3" x={270} y={1500} s={0.78} breath={t * 2.4} tilt={9} face={live(f, { turn: 0.7, lookX: 0.8, lookY: 1, sad: 0.15, smile: 0, mouth: 0.12 }, 3)} />
      <Scorpion x={mixN(780, 715, f / n)} y={1650} s={1.15} t={t * 2} />
    </Cam>
  </Frame>
);

const S4: React.FC<P> = ({ f, n, t }) => {
  const talk = k(f, 4, 18) * (1 - k(f, n * 0.48, n * 0.6));
  const push = k(f, n * 0.42, n);
  const g: Pose = { armL: [[-160, -380], [-110 + Math.sin(t * 5) * 18, -420]], armR: [[185, -385], [250, -420 + Math.sin(t * 5 + 1.6) * 22]] };
  return (
    <Frame>
      <Cam x={mixN(540, 300, push)} y={mixN(1200, 1010, push)} z={mixN(1.15, 2.15, push)}>
        <Blur px={3 + push * 8}><Village t={t + 15} /></Blur>
        <Person id="r4" x={290} y={1540} s={0.84} breath={t * 2.4} pose={mixPose(STAND, g, talk)} tilt={mixN(8, -3, push)}
          face={live(f, mixFace({ turn: 0.7, lookX: 0.8, lookY: 1, sad: 0.4, smile: 0, mouth: talk * Math.max(0, Math.sin(t * 9)) * 0.5 }, { turn: 0.15, lookX: 0.5, lookY: -0.5, sad: 0.65, smile: -0.2 }, push), 4)} />
        <Blur px={push * 9}><Scorpion x={760} y={1640} s={1.0} t={t * 2} /></Blur>
      </Cam>
    </Frame>
  );
};

const FRIENDS: Look[] = [
  { shirt: "#e8a14a", trousers: "#4a4458", shoes: "#5a4a48", hair: "#241a1c", skin: "#d99b74", style: "short" },
  { shirt: "#7fb07a", trousers: "#5b4a3c", shoes: "#e9e4da", hair: "#1c161c", skin: "#c98b66", style: "curly" },
  { shirt: "#c86a72", trousers: "#37415a", shoes: "#44404a", hair: "#2c1e1a", skin: "#ebbb94", style: "side" },
];
const Friends: React.FC<{ f: number; t: number; xs: number[]; y: number; s: number }> = ({ f, t, xs, y, s }) => (
  <>
    {FRIENDS.map((look, i) => {
      const laugh = Math.max(0, Math.sin(t * 2.2 + i * 2.1)), shake = Math.sin(t * 13 + i * 2) * 5 * laugh;
      const turn = [0.65, 0.1, -0.7][i];
      const wave = Math.sin(t * 4 + i * 1.7) * 30;
      const pose: Pose = i === 1
        ? { armL: [[-175, -390], [-215, -455 + wave]], armR: [[132, -378], [136, -280]] }
        : i === 0 ? { armL: [[-132, -378], [-136, -280]], armR: [[170, -370], [225, -405 + wave]] }
        : { armL: [[-170, -370], [-220, -400 - wave]], armR: [[132, -378], [136, -280]] };
      return (
        <Person key={i} id={`fr${i}`} look={look} x={xs[i]} y={y + [0, -34, 6][i] + shake} s={s} pose={pose} breath={t * 3 + i} tilt={turn * 6 + shake * 0.6}
          face={live(f, { turn, lookX: turn, smile: 1, mouth: 0.15 + laugh * 0.65, open: 1 - laugh * 0.75 }, i + 6)} />
      );
    })}
  </>
);

const S5: React.FC<P> = ({ f, n, t }) => {
  const alone = k(f, n * 0.3, n * 0.85);
  return (
    <Frame>
      <Cam x={mixN(545, 500, alone)} y={mixN(1160, 1190, alone)} z={mixN(1.03, 1.12, f / n)}>
        <Blur px={3}><TeaStall t={t} /></Blur>
        <Friends f={f} t={t} xs={[540, 730, 900]} y={1630} s={0.8} />
        <Person id="r5" x={mixN(235, 165, alone)} y={1650} s={0.84} breath={t * 2.2} tilt={alone * 8}
          face={live(f, mixFace({ turn: 0.7, lookX: 0.9, smile: 0.75 }, { turn: 0.2, lookX: 0, lookY: 0.9, smile: -0.35, sad: 0.8 }, alone), 1)} />
      </Cam>
    </Frame>
  );
};

const S6: React.FC<P> = ({ f, n, t }) => {
  const fall = k(f, n * 0.12, n * 0.75);
  return (
    <Frame tint={`rgba(40,48,92,${0.2 * fall})`} vignette={0.38 + fall * 0.25}>
      <Cam x={540} y={1010} z={mixN(1.02, 1.14, f / n)}>
        <Blur px={17}><TeaStall t={t + 6} /><Friends f={f} t={t} xs={[520, 760, 990]} y={1480} s={0.58} /></Blur>
        <Person id="r6" x={470} y={2610} s={2.25} breath={t * 2} tilt={fall * 5}
          face={live(f, mixFace({ turn: 0.25, lookX: 0.6, smile: 0.7 }, { turn: 0, lookX: -0.1, lookY: 0.75, smile: -0.5, sad: 1, wet: 0.65, open: 0.82 }, fall), 5)} />
      </Cam>
    </Frame>
  );
};

const HEART = "M0,112 C-30,80 -148,14 -148,-56 C-148,-132 -46,-152 0,-80 C46,-152 148,-132 148,-56 C148,14 30,80 0,112 Z";
const SHARDS: { clip: string; dx: number; dy: number; r: number }[] = [
  { clip: "-170,-170 0,-170 0,-80 -22,-38 14,-6 -170,10", dx: -46, dy: -26, r: -13 },
  { clip: "0,-170 170,-170 170,-14 60,4 14,-6 -22,-38 0,-80", dx: 50, dy: -30, r: 12 },
  { clip: "-170,10 14,-6 -16,40 12,70 0,112 0,170 -170,170", dx: -34, dy: 44, r: 9 },
  { clip: "14,-6 60,4 170,-14 170,170 0,170 0,112 12,70 -16,40", dx: 40, dy: 38, r: -10 },
];
export const Heart: React.FC<{ f: number; n: number; t: number }> = ({ f, n, t }) => {
  const appear = k(f, 4, 22), c1 = k(f, n * 0.2, n * 0.36), c2 = k(f, n * 0.38, n * 0.52), split = k(f, n * 0.56, n * 0.92);
  const beat = 1 + Math.pow(Math.max(0, Math.sin(t * 6.2)), 8) * 0.07 * (1 - split);
  const jolt = [0.2, 0.38, 0.56].reduce((a, q) => { const d = f - Math.round(n * q); return d >= 0 && d < 7 ? a + (d % 2 ? -1 : 1) * (7 - d) * 2 : a; }, 0);
  const crack = (d: string, q: number) => <path d={d} stroke="#5c0f2a" strokeWidth={7} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} opacity={q > 0.01 ? 1 : 0} />;
  return (
    <g transform={`translate(${540 + jolt},1255) scale(${appear * beat * 1.02})`} opacity={appear}>
      <radialGradient id="glow"><stop offset="0" stopColor="#ff8fa6" stopOpacity={0.85} /><stop offset="1" stopColor="#ff5c7c" stopOpacity={0} /></radialGradient>
      <linearGradient id="hfill" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#ff8c9c" /><stop offset="1" stopColor="#d52f5c" /></linearGradient>
      <circle r={330} fill="url(#glow)" opacity={1 - split * 0.55} />
      {SHARDS.map((s, i) => (
        <g key={i} transform={`translate(${s.dx * split},${s.dy * split}) rotate(${s.r * split})`}>
          <clipPath id={`sh${i}`}><polygon points={s.clip} /></clipPath>
          <g clipPath={`url(#sh${i})`}>
            <path d={HEART} fill="url(#hfill)" stroke="#fff0f3" strokeWidth={7} />
            <path d="M-108,-62 C-104,-98 -72,-110 -46,-96" stroke="#fff" strokeOpacity={0.65} strokeWidth={15} fill="none" strokeLinecap="round" />
            {split > 0.01 && <path d="M0,-80 L-22,-38 L14,-6 L-16,40 L12,70 L0,112 M14,-6 L60,4 L92,-22 L150,-16 M14,-6 L-52,6 L-88,-10 L-150,12" fill="none" stroke="#fff0f3" strokeWidth={9} />}
          </g>
        </g>
      ))}
      {split < 0.03 && <g>{crack("M0,-80 L-22,-38 L14,-6 L-16,40 L12,70 L0,112", c1)}{crack("M14,-6 L60,4 L92,-22 L132,-16", c2)}{crack("M14,-6 L-52,6 L-88,-10 L-136,12", c2)}</g>}
      {split > 0 && Array.from({ length: 22 }, (_, i) => {
        const a = random(`sa${i}`) * Math.PI * 2, d = 40 + split * (120 + random(`sd${i}`) * 220);
        return <path key={i} transform={`translate(${Math.cos(a) * d},${Math.sin(a) * d + split * split * 90}) rotate(${a * 90 + split * 200})`} d="M-9,6 L0,-11 L10,5 Z" fill="#ff9db0" opacity={(1 - split) * 1.1} />;
      })}
    </g>
  );
};
const S7: React.FC<P> = ({ f, n, t }) => {
  const hurt = k(f, n * 0.2, n * 0.7);
  const pose: Pose = { armL: [[-165, -380], [-150, -285]], armR: [[165, -380], [150, -285]] };
  return (
    <Frame vignette={0.62}>
      <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d1b3a" /><stop offset="1" stopColor="#3c3866" /></linearGradient>
      <rect width={1080} height={1920} fill="url(#night)" />
      {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={random(`bx${i}`) * 1080} cy={(random(`by${i}`) * 1920 - t * (14 + random(`bs${i}`) * 26) + 1920) % 1920} r={3 + random(`br${i}`) * 12} fill="#9fb2ff" opacity={0.08 + random(`bo${i}`) * 0.16} />)}
      <Cam x={540} y={mixN(1000, 1060, f / n)} z={mixN(1, 1.1, f / n)}>
        <Person id="r7" x={540} y={1810} s={1.4} pose={pose} breath={t * 2} tilt={hurt * 4}
          face={live(f, mixFace({ lookY: 0.8, sad: 0.6, smile: -0.2 }, { lookY: 0.9, sad: 1, smile: -0.55, wet: 0.8, open: 0.6 }, hurt), 2)} />
        <Heart f={f} n={n} t={t} />
      </Cam>
    </Frame>
  );
};

const SIT: Pose = { armL: [[-128, -352], [-156, -278]], armR: [[56, -336], [-72, -272]] };
const S8: React.FC<P> = ({ f, n, t }) => (
  <Frame tint="rgba(24,32,74,0.16)" vignette={0.55}>
    <Cam x={mixN(560, 520, f / n)} y={mixN(1010, 1090, f / n)} z={mixN(1.02, 1.17, f / n)}>
      <Room t={t} frame={f} rain={1} dawn={0} />
      <Stool x={330} y={1680} />
      <Person id="r8" x={375} y={1680} s={1.05} sitting flip pose={SIT} breath={t * 1.8} tilt={-5}
        face={live(f, { turn: -0.65, lookX: -0.85, lookY: 0.15, sad: 0.75, smile: -0.3, open: 0.85, wet: 0.35 }, 3)} />
    </Cam>
  </Frame>
);

const S9: React.FC<P> = ({ f, n, t }) => {
  const go = k(f, 0, n * 0.34), reach = k(f, n * 0.22, n * 0.38) * (1 - k(f, n * 0.62, n * 0.8)), stop = k(f, n * 0.6, n * 0.9);
  const call: Pose = { armL: [[-132, -378], [-136, -280]], armR: [[190, -405], [262, -480]] };
  const walking = 1 - k(f, n * 0.28, n * 0.36);
  return (
    <Frame tint={`rgba(40,48,92,${0.18 * stop})`}>
      <Cam x={mixN(520, 505, f / n)} y={mixN(1180, 1160, f / n)} z={mixN(1.06, 1.15, f / n)}>
        <Blur px={3}><TeaStall t={t + 12} /></Blur>
        <Friends f={f} t={t + 3} xs={[610, 790, 955]} y={1610} s={0.78} />
        <Person id="r9" x={mixN(90, 275, go)} y={1655 - Math.abs(Math.sin(t * 8)) * 14 * walking} s={0.86} walk={Math.sin(t * 8) * 13 * walking} lean={reach * 4}
          pose={mixPose(STAND, call, reach)} breath={t * 2.2} tilt={stop * 9}
          face={live(f, mixFace({ turn: 0.75, lookX: 0.9, sad: 0.55, smile: 0.15, mouth: reach * (0.25 + Math.max(0, Math.sin(t * 8)) * 0.35) }, { turn: 0.15, lookX: -0.2, lookY: 1, sad: 1, smile: -0.5 }, stop), 4)} />
      </Cam>
    </Frame>
  );
};

const S10: React.FC<P> = ({ f, n, t }) => {
  const q = f / n;
  const shut = k(f, n * 0.52, n * 0.62) * (1 - k(f, n * 0.7, n * 0.82));
  return (
    <Frame tint="rgba(30,42,96,0.2)" vignette={0.68}>
      <Blur px={20}><Room t={t} frame={f} rain={0.9} dawn={0} /></Blur>
      <Cam x={540} y={968} z={mixN(2.75, 3.15, q)}>
        <Person id="r10" x={540} y={1600} s={1} breath={t * 1.6}
          face={{ ...FACE, lookY: mixN(0.1, 0.7, k(f, 0, n * 0.6)), lookX: Math.sin(t * 1.1) * 0.15, sad: 0.95, smile: -0.4, wet: k(f, 0, n * 0.4, 0.5, 1), open: (0.92 - k(f, n * 0.3, n, 0, 0.14)) * (1 - shut * 0.95) }} />
      </Cam>
    </Frame>
  );
};

const S11: React.FC<P> = ({ f, n, t }) => {
  const dawn = k(f, n * 0.15, n * 0.95), see = k(f, n * 0.5, n * 0.85);
  return (
    <Frame tint={`rgba(24,32,74,${0.16 * (1 - dawn)})`} vignette={0.5 - dawn * 0.15}>
      <Cam x={mixN(520, 560, f / n)} y={mixN(990, 950, f / n)} z={mixN(1.05, 1.14, f / n)}>
        <Room t={t + 4} frame={f} rain={1 - k(f, 0, n * 0.6)} dawn={dawn} />
        <Person id="r11" x={330} y={1990} s={1.35} breath={t * 1.8} tilt={mixN(5, -3, see)}
          face={live(f, mixFace({ turn: 0.7, lookX: 0.9, lookY: 0.4, sad: 0.85, smile: -0.35, wet: 0.7, open: 0.82 }, { turn: 0.7, lookX: 0.9, lookY: -0.35, sad: 0.45, smile: 0.02, wet: 0.35, open: 1 }, see), 2)} />
      </Cam>
    </Frame>
  );
};

const S12: React.FC<P> = ({ f, n, t }) => {
  const turn = k(f, 14, 44), text = k(f, 48, 68), end = k(f, n - 12, n);
  return (
    <AbsoluteFill>
      <Frame vignette={0.42}>
        <Cam x={mixN(555, 430, k(f, 0, n * 0.7))} y={mixN(950, 1050, k(f, 0, n * 0.7))} z={mixN(1.14, 1.4, f / n)}>
          <Blur px={k(f, 10, 50, 0, 6)}><Room t={t + 9} frame={f} rain={0} dawn={1} /></Blur>
          <Person id="r12" x={mixN(330, 430, turn)} y={1990} s={1.35} breath={t * 1.6} tilt={mixN(-3, 0, turn)}
            face={live(f + 30, mixFace({ turn: 0.7, lookX: 0.9, lookY: -0.35, sad: 0.45, smile: 0.02, wet: 0.35 }, { turn: 0, lookX: 0, lookY: 0, sad: 0.5, smile: 0.06, wet: 0.45, open: 0.93 }, turn), 2)} />
        </Cam>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120c1c" stopOpacity={0} /><stop offset="0.4" stopColor="#120c1c" stopOpacity={0.78} /><stop offset="1" stopColor="#120c1c" stopOpacity={0.88} /></linearGradient>
        <rect y={1230} width={1080} height={690} fill="url(#shade)" opacity={text} />
      </Frame>
      {/* end message, added in the edit (not part of the drawn scene) */}
      <div lang="bn" style={{ position: "absolute", left: 60, right: 60, top: 1420 + (1 - text) * 30, textAlign: "center", opacity: text, color: "#fff8ee", fontFamily: "'Nirmala UI', 'Noto Sans Bengali', sans-serif", fontWeight: 700, fontSize: 84, lineHeight: 1.4, textShadow: "0 4px 24px rgba(0,0,0,0.55)" }}>
        সব আঘাত দেখা যায় না।
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: end }} />
    </AbsoluteFill>
  );
};

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];

const Scene: React.FC<{ i: number; n: number; cut?: number }> = ({ i, n, cut }) => {
  const f = useCurrentFrame();
  const C = SCENES[i];
  return <AbsoluteFill style={{ opacity: i === 0 ? 1 : Math.min(1, f / XF) }}><C f={f} n={n} t={f / 30} cut={cut} /></AbsoluteFill>;
};

export const RafiShort: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {timing.scenes.map((s, i) => (
      <Sequence key={i} from={s.from} durationInFrames={s.frames + (i < SCENES.length - 1 ? XF : 0)}>
        <Scene i={i} n={s.frames} cut={(s as { cut?: number }).cut} />
      </Sequence>
    ))}
    <Audio src={staticFile("rafi/mix.wav")} />
  </AbsoluteFill>
);

/** the fixed character reference: full body, neutral stand, plain background */
export const RafiReference: React.FC = () => (
  <AbsoluteFill style={{ background: "#eef3f8" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <ellipse cx={540} cy={1560} rx={420} ry={60} fill="#d8e2ec" />
      <Person id="ref" x={540} y={1560} s={1.5} />
    </svg>
  </AbsoluteFill>
);
export { INK, RAFI };
