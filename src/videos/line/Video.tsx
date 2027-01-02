// "কিসের লাইন": a live TV report that walks a four-kilometre queue from its tail to its head.
// All timing comes from story/kiser_line/build.py (timing.json). World coordinates are the 1080 x 1920 frame itself (camera FULL).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Face, INK, Look, P, Pose, POSES } from "../dorji/chars";
import { Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { BagMan, Bor, Broker, Chacha, CROWD, First, J, Khala, Kone, LINE, MuchiBox, Person, Potla, PP, Rubina, Sack, Sandal, Shoe, SuitMan } from "./chars";
import { Country, Dots, Hope, Hut, Legs, Palm, PriceTable, Queue, Shop, Umbrella, Web, WeddingGate } from "./set";
import timing from "./timing.json";

const FPS = 60;
export const LINE_FRAMES = timing.total;
const END = timing.total / FPS;
const M = timing.mark;
const HITS = timing.hits;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const pop = (t: number, at: number, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));
const wave = (t: number, f: number, a: number) => Math.sin(t * f) * a;
const hop = (t: number, f: number, a: number) => Math.abs(Math.sin(t * f)) * a;

type Line = { k: string; who: string; a: number; b: number };
const LN = timing.lines as Line[];
const LK: Record<string, Line> = Object.fromEntries(LN.map((l) => [l.k, l]));
const L = (k: string) => LK[k].a;
const LE = (k: string) => LK[k].b;
const mouthOf = (t: number, who: string) => (LN.some((l) => l.who === who && t >= l.a && t < l.b) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);

type Cam = { x: number; y: number; z: number };
type Shot = { cam: Cam; world: React.ReactNode; over?: React.ReactNode };
const FULL: Cam = { x: 540, y: 960, z: 1 };
const push = (t: number, a: number, b: number, k = 0.05, c: Cam = FULL): Cam => ({ ...c, z: c.z * (1 + k * lin(t, a, b)) });
const shake = (t: number, at: number, a = 14): [number, number] => { const k = t > at ? Math.exp(-(t - at) * 6) : 0; return [Math.sin(t * 95) * a * k, Math.cos(t * 80) * a * k]; };

/* ---------- cast ---------- */
type A<C extends React.ComponentType<any>> = Omit<React.ComponentProps<C>, "frame" | "mouth"> & { open?: number };
const Ru = (t: number, { open, ...p }: A<typeof Rubina>) => <Rubina seed={1} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "rubina")} />;
const Ba = (t: number, { open, ...p }: A<typeof BagMan>) => <BagMan seed={2} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "bag")} />;
const Kh = (t: number, { open, ...p }: A<typeof Khala>) => <Khala seed={3} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "khala")} />;
const Su = (t: number, { open, ...p }: A<typeof SuitMan>) => <SuitMan seed={4} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "suit")} />;
const Br = (t: number, { open, ...p }: A<typeof Broker>) => <Broker seed={5} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "broker")} />;
const Bo = (t: number, { open, ...p }: A<typeof Bor>) => <Bor seed={6} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "bor")} />;
const Ko = (t: number, { open, ...p }: A<typeof Kone>) => <Kone seed={7} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "kone")} />;
const Fi = (t: number, { open, ...p }: A<typeof First>) => <First seed={8} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "first")} />;
const Ch = (t: number, { open, ...p }: A<typeof Chacha>) => <Chacha seed={9} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "chacha")} />;
const Cr = (t: number, i: number, p: Omit<PP, "frame"> & { key?: React.Key }) => <Person key={`c${i}-${p.x}`} seed={i + 11} {...p} look={CROWD[i % 8]} frame={t * FPS} />;
/** a walking step: legs swing, body bobs */
const walk = (t: number, f = 7, a = 15) => ({ stride: wave(t, f, a), dy: -hop(t, f, 10) });
const FACES: Face[] = ["flat", "smile", "sleepy", "flat", "smile", "flat", "smile"];
/** people side by side, all facing the head of the queue (screen right) */
const Row: React.FC<{ t: number; x: number; y: number; n: number; s: number; gap?: number; seed?: number; face?: Face; shoes?: [Shoe, Shoe][]; up?: (i: number) => number; gaze?: number }> = ({ t, x, y, n, s, gap = 232, seed = 0, face, shoes, up, gaze = 0.7 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const px = x + i * gap * s, u = up ? up(i) : 0; return px < -260 || px > 1340 ? null : <g key={i} transform={`translate(${px} ${y}) scale(1 ${1 + u}) translate(${-px} ${-y})`}>{Cr(t, (i + seed) % 8, { x: px, y, s, gaze, face: face ?? FACES[(i + seed) % 7], shoes: shoes?.[i % shoes.length] })}</g>; })}</g>
);
const Burst: React.FC<{ a: string; b: string; t: number; cy?: number }> = ({ a, b, t, cy = 1250 }) => <Sunburst a={a} b={b} frame={t * FPS} cy={cy} />;
const Pow: React.FC<{ t: number; at: number; x: number; y: number; s?: number; c?: string }> = ({ t, at, x, y, s = 1, c = "#ffe14a" }) => (t < at || t > at + 0.45 ? null : <g {...J} opacity={1 - lin(t, at + 0.25, at + 0.45)} transform={`translate(${x} ${y}) scale(${s * pop(t, at, 9)})`}>{[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <path key={r} d="M0 -62 V-112" transform={`rotate(${r})`} stroke={c} strokeWidth={17} />)}</g>);
const Heart: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 40 C-70 -8 -44 -56 0 -22 C44 -56 70 -8 0 40Z" fill="#ff5a7a" {...J} strokeWidth={9} />;
/** the first man seen from behind */
const Back: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <Person x={x} y={y} s={s} frame={t * FPS} look={LINE.first} shoes={["bare", "ok"]} seed={8} pose={{ l: [-118, -240], le: [-146, -210], r: [112, -170] }} front={<g {...J}>
    <path d="M-58 -322 Q0 -340 58 -322 L64 -160 H-64Z" fill={LINE.first.top} stroke="none" /><path d="M-40 -326 Q0 -302 40 -326" strokeWidth={6} fill="none" /><path d="M-50 -284 Q0 -272 50 -284" strokeWidth={5} fill="none" opacity={0.5} />
    <g transform="translate(0 -428)"><ellipse rx={105} ry={99} fill={LINE.first.skin} strokeWidth={7} /><path d="M-106 12 C-122 -134 122 -134 106 12 Q98 56 66 62 L48 44 L26 68 L0 46 L-26 68 L-48 44 L-66 62 Q-98 56 -106 12Z" fill={LINE.first.hair} strokeWidth={7} /><path d="M0 -76 q-22 16 -6 34 q20 14 26 -6" stroke="#6b6470" strokeWidth={6} fill="none" /></g>
    <Sandal at={[-132, -226]} s={0.9} r={70} /><circle cx={-118} cy={-240} r={23} fill={LINE.first.skin} strokeWidth={7} /></g>} />
);

/* ---------- hook: one, a hundred, the horizon ---------- */
const snake = (z: number) => 560 - (400 * Math.cos(Math.log(z) * 2.9)) / Math.pow(z, 0.16);
const OVER_HILLS: P[] = [[330, 862], [620, 842], [760, 816], [560, 796], [440, 744], [385, 716], [405, 690]];
const Title: React.FC<{ t: number }> = ({ t }) => {
  const q = (i: number, k: number) => 1 + k * (t >= HITS[i] && t < END - 0.45 ? Math.exp(-(t - HITS[i]) * 7) : 0);
  return <div style={{ position: "absolute", left: 0, top: 84, width: 1080, textAlign: "center", fontWeight: 700, lineHeight: 1.2 }}><div style={{ fontSize: 158, transform: `scale(${q(1, 0.1)})`, ...outlined("#fff", 28) }}>কিসের</div><div style={{ fontSize: 226, marginTop: -34, transform: `scale(${q(2, 0.14)})`, ...outlined("#ffe14a", 30) }}>লাইন</div></div>;
};
const Live: React.FC<{ t: number }> = ({ t }) => <div style={{ position: "absolute", left: 56, top: 590, transform: `scale(${pop(t, 1.6)})`, background: "#e0304e", color: "#fff", border: `8px solid ${INK}`, borderRadius: 20, padding: "0 26px 8px", fontSize: 50, fontWeight: 700 }}><span style={{ display: "inline-block", width: 28, height: 28, borderRadius: 20, background: "#fff", marginRight: 16, opacity: Math.sin(t * 6) > -0.3 ? 1 : 0.2 }} />সরাসরি</div>;
const hook = (t: number): Shot => {
  const k = HITS.reduce((s, h, i) => (t >= h ? s + [0.7, 0.8, 1.2][i] * Math.exp(-(t - h) * 8) : s), 0), n = t >= HITS[2] ? 2 : t >= HITS[1] ? 1 : 0;
  const cam = { x: 540 - (n === 2 ? 95 * (1 - ramp(t, HITS[2], HITS[2] + 0.9)) : 0) + Math.sin(t * 95) * 9 * k, y: 960 + Math.cos(t * 80) * 9 * k, z: (n === 2 ? 1.24 - 0.24 * ramp(t, HITS[2], HITS[2] + 0.9) : 1) + 0.03 * k };
  const man = (x: number, y: number, s: number) => Fi(t, { x, y, s, mended: true, open: 0, pose: POSES.down, face: "flat", gaze: 0 });
  return {
    cam,
    world: n < 2 ? <g><Country h={980} river={false} top={false} /><Hut x={150} y={1120} s={0.8} /><Palm x={960} y={1120} s={0.8} />{n > 0 && <Queue h={980} near={2050} size={1000} at={(z) => 540 + 430 * Math.sin(Math.log(z) * 3.3 + 0.1)} z0={1.45} z1={26} gap={0.3} far={1.05} rigFrom={150} frame={t * FPS} seed={1} />}{man(540, 1850, 1.9)}</g>
      : <g><Country h={800} road={false} top={false} /><Queue h={800} near={1800} size={560} at={snake} z0={1.3} z1={16} far={1.22} gap={0.36} frame={t * FPS} /><Dots pts={OVER_HILLS} r={6} />{man(178, 1690, 1.0)}{t > 1.5 && Ru(t, { x: 790, y: 1900 + 1200 * (1 - pop(t, 1.55, 13)), s: 1.42, face: "shock", gaze: -0.4 })}</g>,
    over: <><AbsoluteFill style={{ background: "#fff", opacity: t >= HITS[1] && t < 5 ? 0.25 * Math.exp(-(t - HITS[n]) * 9) : 0 }} /><Title t={t} />{t > 1.6 && t < END - 0.6 && <Live t={t} />}</>,
  };
};
const whatGiven = (t: number): Shot => ({
  cam: push(t, M.ki, M.keu, 0.1),
  world: <g><Burst a="#2f9fc4" b="#45b1d4" t={t} cy={1200} />{Ru(t, { x: 540, y: 2090, s: 2.35, face: "shock", gaze: 0, tilt: -4 })}</g>,
});
const nobody = (t: number): Shot => {
  const u = pop(t, M.keu + 0.25, 10), sh: Pose = { l: [-112 - 40 * u, -170 - 118 * u], le: [-112 - 14 * u, -235 + 25 * u], r: [112 + 40 * u, -170 - 118 * u], re: [112 + 14 * u, -235 + 25 * u] };
  return { cam: push(t, M.keu, M.intro, 0.05, { x: 540, y: 1000, z: 1 }), world: <g><Country top={false} h={900} river={false} /><Queue h={900} near={1400} size={430} at={(z) => 1150 - 260 / z} z0={1} z1={20} gap={0.3} seed={4} frame={t * FPS} />{[0, 2].map((i) => Cr(t, [7, 1, 4][i], { x: 250 + i * 290, y: 1560, s: 1.35, pose: sh, face: "flat", gaze: 0 }))}{[3, 1, 6].map((c, i) => Cr(t, c, { x: 170 + i * 370, y: 1850, s: 1.6, pose: sh, face: i === 1 ? "sheepish" : "flat", gaze: 0, tilt: [5, -5, 4][i] * u }))}</g> };
};

/* ---------- the tail ---------- */
const intro = (t: number): Shot => {
  const w = walk(t, 7.5), d = (t - M.intro) * 250;
  return {
    cam: push(t, M.intro, M.tail, 0.04),
    world: <g><Country h={900} /><Hut x={980 + d * 0.12 - 200} y={1020} s={0.7} /><Palm x={100 + d * 0.12} y={1030} s={0.75} /><Row t={t} x={-2450 + d} y={1580} n={22} s={0.98} gap={205} />{Ru(t, { x: 540, y: 1900 + w.dy, s: 1.72, stride: w.stride, face: "smile", gaze: -0.1 })}</g>,
    over: <div style={{ position: "absolute", left: 0, top: 1500, width: 1080, transform: `translateX(${-1100 * (1 - ramp(t, M.intro + 0.35, M.intro + 0.8)) - 1100 * ramp(t, M.tail - 0.45, M.tail - 0.1)}px)` }}><div style={{ display: "inline-block", background: "#e0304e", color: "#fff", border: `9px solid ${INK}`, borderLeft: 0, borderRadius: "0 26px 0 0", padding: "0 46px 10px 60px", fontSize: 84, fontWeight: 700, lineHeight: 1.3 }}>রুবিনা</div><div style={{ background: "#fffdf5", color: INK, border: `9px solid ${INK}`, borderLeft: 0, borderRadius: "0 26px 26px 0", width: 800, boxSizing: "border-box", marginTop: -9, padding: "0 46px 12px 60px", fontSize: 60, fontWeight: 700, lineHeight: 1.4 }}>চ্যানেল খবরাখবর</div></div>,
  };
};
const TailSet: React.FC<{ t: number; x?: number }> = ({ t, x = 0 }) => <g><Country h={880} river={false} /><Hut x={170} y={1010} s={0.8} /><Palm x={350} y={1000} s={0.72} /><Queue h={880} near={1800} size={760} at={(z) => 1180 + x - 640 / z} z0={1.45} z1={60} gap={0.3} seed={2} frame={t * FPS} /></g>;
const tail = (t: number): Shot => ({
  cam: push(t, M.tail, M.jani, 0.05),
  world: <g><TailSet t={t} />{Ba(t, { x: 610, y: 1800, s: 1.4, face: "flat", gaze: t > L("R2") + 4.2 ? -0.8 : 0.7, finger: false, pose: { ...POSES.down, l: [-118, -170] } })}{Ru(t, { x: 215, y: 1870, s: 1.3, face: "smile", gaze: 0.9 })}</g>,
});
const dunno = (t: number): Shot => ({
  cam: push(t, M.jani, M.keno, 0.06),
  world: <g><TailSet t={t} />{Ba(t, { x: 500, y: 2140, s: 2.25, face: t > LE("W1") + 0.5 ? "sleepy" : "flat", gaze: -0.7, tilt: -3, finger: false, pose: { ...POSES.down, l: [-112, -260], le: [-150, -210] } })}</g>,
});
const whyStand = (t: number): Shot => ({
  cam: push(t, M.keno, M.char, 0.06),
  world: <g><Country h={980} river={false} /><Palm x={930} y={1150} s={1.1} /><Hut x={170} y={1130} s={1} />{Ru(t, { x: 560, y: 2060, s: 2.2, face: t > LE("R3") ? "shock" : "smile", gaze: 0.6, tilt: 4 })}</g>,
});
const fourThousand = (t: number): Shot => {
  const u = ramp(t, M.char + 0.2, M.boka - 0.3);
  return { cam: { x: 540 + 60 * u, y: 960 - 70 * u, z: 1 + 0.2 * u }, world: <g><Country h={800} road={false} /><Queue h={800} near={1800} size={560} at={snake} z0={1.45} z1={16} far={1.22} gap={0.36} frame={t * FPS} seed={3} /><Dots pts={OVER_HILLS} r={6} />{Ba(t, { x: 300, y: 1900, s: 1.35, face: "flat", gaze: 0.8, pose: { l: [-112, -170], r: [126, -330 + wave(t, 5, 6)], re: [132, -232] } })}</g> };
};
const fools = (t: number): Shot => ({
  cam: push(t, M.boka, M.joto, 0.08),
  world: <g><Burst a="#3fa06a" b="#50b27b" t={t} cy={1200} />{Ba(t, { x: 570, y: 2030, s: 2.05, face: t > LE("W2") - 0.1 ? "sly" : "flat", gaze: -0.2, finger: false, pose: { l: [-134, -262], le: [-130, -205], r: [140, -300], re: [130, -215] } })}</g>,
});
const joined = (t: number): Shot => {
  const a = M.joto, c = (i: number, n: number, x: number) => { const u = ramp(t, a + 0.1 + 0.5 * n, a + 0.45 + 0.5 * n), w = walk(t, 16, 18 * (1 - u)); return Cr(t, i, { x: x - 420 * (1 - u), y: 1790 + w.dy * (1 - u), s: 1.25, stride: u < 1 ? w.stride : 0, face: "smile", gaze: 0.8 }); };
  return { cam: push(t, a, M.khala, 0.04), world: <g><Country h={880} river={false} /><Hut x={200} y={1010} s={0.8} /><Queue h={880} near={1700} size={700} at={(z) => 1260 - 420 / z} z0={1.5} z1={50} gap={0.3} seed={2} frame={t * FPS} />{c(6, 2, 110)}{c(4, 1, 330)}{c(0, 0, 560)}{Ba(t, { x: 830, y: 1800, s: 1.35, open: 0, face: "flat", gaze: 0, finger: false, pose: { ...POSES.down, l: [-118, -170] } })}</g> };
};

/* ---------- rumours ---------- */
const onion = (t: number): Shot => ({
  cam: push(t, M.khala, M.suit, 0.06),
  world: <g><Country h={940} river={false} /><Hut x={900} y={1080} s={0.9} />{t > M.peyaj && <g transform={`translate(640 470) scale(${pop(t, M.peyaj, 10)}) translate(-640 -470)`}><Hope x={640} y={470 + wave(t, 2.4, 8)} s={1.9} kind="onion" tail={-1} /></g>}{Kh(t, { x: 470, y: 2000, s: 2.0, face: "happy", tilt: wave(t, 4, 3) })}</g>,
});
const abroad = (t: number): Shot => ({
  cam: push(t, M.suit, M.bosta, 0.06),
  world: <g><Country h={940} river={false} /><Palm x={960} y={1120} s={1} />{t > M.bidesh && <g transform={`translate(470 470) scale(${pop(t, M.bidesh, 10)}) translate(-470 -470)`}><Hope x={470 + wave(t, 2, 8)} y={470} s={1.9} kind="plane" /></g>}{Su(t, { x: 500, y: 2010, s: 2.0, face: "smile", tilt: t < M.bidesh ? wave(t, 11, 5) : 0, pose: { l: [-150, -330 + wave(t, 9, 14)], le: [-150, -230], r: [122, -168] } })}</g>,
});
const together = (t: number): Shot => {
  const u = ramp(t, M.rakhe - 0.4, M.rakhe), on = t >= M.rakhe, b = on ? -10 * Math.exp(-(t - M.rakhe) * 5) * Math.cos((t - M.rakhe) * 22) : 0, far = u > 0 && t < M.rakhe + 0.6;
  return {
    cam: push(t, M.bosta, M.dalal, 0.05),
    world: <g><Country top={false} h={900} river={false} /><Queue h={900} near={1560} size={480} at={(z) => 1250 - 300 / z} z0={1.0} z1={50} gap={0.32} seed={5} frame={t * FPS} />{Su(t, { x: 690, y: 1830 - b, s: 1.52, face: on ? "shock" : "smile", gaze: t < L("K2") + 1.4 ? -0.5 : 0.5, tilt: on ? 6 : 0 })}
      {Kh(t, { x: 270, y: 1830, s: 1.5, face: t < L("K2") - 0.1 ? "sly" : "happy", gaze: 0.8, sack: u === 0, pose: u === 0 ? undefined : far ? { l: [-112, -170], r: [150, -300], re: [130, -230] } : POSES.hips })}
      {u > 0 && <Sack at={[270 + 632 * u, 1545 - 125 * u - Math.sin(Math.PI * u) * 260 - b]} s={1.42} r={on ? 5 : 20 * Math.sin(Math.PI * u)} />}<Pow t={t} at={M.rakhe} x={900} y={1400} s={1.8} /></g>,
  };
};

/* ---------- the broker ---------- */
const stall = (t: number): Shot => ({
  cam: push(t, M.dalal, M.lej, 0.06),
  world: <g><Country h={900} river={false} /><Queue h={900} near={1520} size={470} at={(z) => -40 + 760 * (1 - 1 / z) * 1.5} z0={1} z1={40} gap={0.33} seed={1} frame={t * FPS} /><Umbrella x={570} y={800} s={1.12} />{Br(t, { x: 570, y: 1690, s: 1.5, gaze: -0.5, pose: { l: [-150, -300 + wave(t, 5, 9)], le: [-140, -210], r: [66, -270], re: [150, -220] } })}<PriceTable x={580} y={1850} s={1.2} /></g>,
});
const haggle = (a: number, b: number) => (t: number): Shot => ({
  cam: push(t, a, b, 0.05),
  world: <g><Country h={900} river={false} /><Umbrella x={740} y={830} s={1.0} />{Br(t, { x: 740, y: 1690, s: 1.35, face: "sly", gaze: -0.8 })}<PriceTable x={745} y={1840} s={1.0} />{Ru(t, { x: 225, y: 1890, s: 1.5, face: t < M.free ? "shock" : "smile", gaze: 0.8, tilt: t < M.free ? wave(t, 9, 3) : 3, pose: { l: [-112, -170], r: [100, -296], re: [150, -214] } })}</g>,
});
const sip = (t: number): Shot => {
  const u = ramp(t, LE("D2") + 0.15, LE("D2") + 0.4) * (1 - ramp(t, LE("D2") + 0.95, LE("D2") + 1.2));
  return { cam: push(t, M.free, M.mathay, 0.06), world: <g><Country h={980} river={false} /><Umbrella x={540} y={660} s={1.4} />{Br(t, { x: 540, y: 2080, s: 2.2, face: u > 0.5 ? "sleepy" : "sly", gaze: -0.3, tilt: -4 * u, pose: { l: [-150, -290], le: [-140, -210], r: [66 - 36 * u, -270 - 74 * u], re: [150, -220] } })}</g> };
};
const ifKnew = (t: number): Shot => t < M.nijei ? {
  cam: push(t, M.janle, M.nijei, 0.05), world: <g><Country h={980} river={false} /><Umbrella x={540} y={660} s={1.4} />{Br(t, { x: 540, y: 2080, s: 2.2, face: "flat", gaze: -0.5, tilt: wave(t, 5, 3) })}</g>,
} : { cam: push(t, M.nijei, M.dekha, 0.08), world: <g><Burst a="#3566b8" b="#4576c8" t={t} cy={1200} />{Br(t, { x: 540, y: 2080, s: 2.2, face: t > LE("D3") ? "sly" : "flat", gaze: 0, pose: { l: [-150, -290], le: [-140, -210], r: [150, -300 + wave(t, 7, 8)], re: [150, -220] } })}</g> };

/* ---------- the middle ---------- */
const met = (t: number): Shot => {
  const a = M.dekha, look = t > a + 1.0, b: Look = { ...LINE.bor, top: "#5fb0e8", trim: "#fff", outfit: "panjabi" }, k: Look = { ...LINE.kone, saree: { cloth: "#8a5ad0", border: "#ffe08a" }, top: "#f0a83c" };
  return {
    cam: push(t, a, M.biye, 0.07),
    world: <g><Country h={900} river={false} /><Hut x={880} y={1020} s={0.8} c="#9fc9e8" /><Row t={t} x={-90} y={1700} n={1} s={1.15} seed={6} /><Row t={t} x={1110} y={1700} n={1} s={1.15} />
      <Person look={k} x={330} y={1810} s={1.5} seed={7} frame={t * FPS} face={look ? "sheepish" : "flat"} gaze={look ? 0.9 : -0.2} tilt={look ? 4 : 0} shoes={["ok", "ok"]} strap="#ffcf3a" /><Person look={b} x={750} y={1810} s={1.5} seed={6} frame={t * FPS} face={t > L("G1") + 0.6 ? "happy" : "flat"} mouth={mouthOf(t, "bor")} gaze={t > L("G1") + 1.8 ? -0.9 : 0.5} strap="#d8a02c" pose={{ l: [t > L("G1") + 1.8 ? -140 : -112, t > L("G1") + 1.8 ? -270 : -170], r: [112, -170] }} />
      {[0, 1, 2].map((i) => { const at = a + 1.6 + i * 0.75, u = lin(t, at, at + 2.6); return u > 0 && u < 1 ? <g key={i} opacity={1 - lin(u, 0.75, 1)}><Heart x={540 + wave(t + i, 3, 40) + (i - 1) * 60} y={1020 - 560 * u} s={(1 + i * 0.3) * Math.min(1, u * 6)} /></g> : null; })}</g>,
  };
};
const wedding = (t: number): Shot => {
  const u = pop(t, M.biye, 12);
  return { cam: push(t, M.biye, M.kone, 0.05), world: <g><Country top={false} h={900} river={false} /><Hut x={900} y={1020} s={0.8} c="#9fc9e8" />{Array.from({ length: 22 }, (_, i) => { const q = ((t - M.biye) * 0.42 + i * 0.137) % 1; return <path key={i} transform={`translate(${40 + (i * 397) % 1000 + wave(t + i, 2, 24)} ${560 + q * 1300}) rotate(${t * 160 + i * 50})`} d="M-15 0 Q0 -18 15 0 Q0 12 -15 0Z" fill={["#ff5a7a", "#ffcf3a", "#fff"][i % 3]} stroke={INK} strokeWidth={5} />; })}{Cr(t, 6, { x: 40, y: 1700, s: 1.12, face: "happy" })}{Cr(t, 0, { x: 1050, y: 1700, s: 1.12, face: "happy" })}<g transform={`translate(0 ${1760 * (1 - u)}) scale(1 ${u})`}><WeddingGate x={545} y={1760} w={860} h={1210} /></g>{Ko(t, { x: 350, y: 1810, s: 1.5, face: "happy", gaze: 0.9 })}{Bo(t, { x: 745, y: 1810, s: 1.46, face: "sheepish", gaze: -0.8 })}</g> };
};
/** camera runs back along the queue from the bride to the match-maker, eight people behind */
const matchmaker = (t: number): Shot => {
  const u = ramp(t, M.pan0, M.pan1), g = 300, x0 = 540 + u * g * 8, up = pop(t, M.pan1 - 0.1, 10);
  return {
    cam: push(t, M.kone, M.choto, 0.03),
    world: <g><Country h={900} river={false} /><Hut x={-700 + x0 * 0.35 + 300} y={1020} s={0.8} /><Palm x={x0 * 0.35 - 100} y={1030} s={0.8} />
      {[1, 2, 3, 4, 5, 6, 7].map((i) => { const x = x0 - i * g; return x > -250 && x < 1330 ? Cr(t, (i * 3) % 8, { x, y: 1800, s: 1.35, face: FACES[i % 7], gaze: 0.6 }) : null; })}
      {x0 < 1400 && Ko(t, { x: x0, y: 1900, s: 1.85, face: "happy", gaze: -0.5, pose: t > L("B1") + 0.3 ? { l: [-140, -250 + wave(t, 8, 8)], le: [-140, -205], r: [46, -222], re: [130, -220] } : undefined })}
      {x0 - 8 * g > -300 && <Person look={{ ...CROWD[3], top: "#f3ead2", trim: "#8a5a2c", outfit: "panjabi", glasses: true }} x={x0 - 8 * g} y={1870} s={1.75} seed={21} frame={t * FPS} face="happy" mouth={t > M.pan1 + 0.25 ? 0.5 * hop(t, 9, 1) : 0} pose={{ l: [-130, -250], le: [-150, -200], r: [112 + 50 * up, -170 - 230 * up], re: [150, -270] }} front={<g {...J} transform="translate(-130 -250)"><path d="M0 20 V-330" strokeWidth={17} /><path d="M-210 -300 Q-170 -430 0 -440 Q170 -430 210 -300 Q140 -330 105 -300 Q52 -330 0 -300 Q-52 -330 -105 -300 Q-140 -330 -210 -300Z" fill="#3a3d4e" strokeWidth={9} /><circle r={24} fill={CROWD[3].skin} strokeWidth={7} /></g>} />}</g>,
  };
};

/* ---------- the little queue ---------- */
const TAPE = "#ffd034";
const littleLine = (t: number): Shot => ({
  cam: push(t, M.choto, M.fita, 0.05),
  world: <g><Country h={860} river={false} /><Queue h={860} near={1300} size={330} at={(z) => 1180 - 1240 * (1 - 1 / z)} z0={1} z1={30} gap={0.33} seed={3} frame={t * FPS} rigFrom={400} />{[5, 2, 7, 1].map((c, i) => Cr(t, c, { x: 90 + i * 168, y: 1640 + i * 20, s: 0.94 + i * 0.03, face: FACES[i], gaze: 0.5 }))}{Ru(t, { x: 862, y: 1900, s: 1.4, face: "smile", gaze: -0.9, pose: { l: [-112, -170], r: [62, -296], re: [150, -214] } })}</g>,
});
const measurer = (t: number): Shot => {
  const u = ramp(t, M.fita + 0.1, M.fita + 0.9), y = 2040 - 262 * 2.1;
  return { cam: push(t, M.fita, M.lomba, 0.05), world: <g><Country h={940} river={false} /><Hut x={170} y={1080} s={0.9} />{Cr(t, 1, { x: 150, y: 1760, s: 1.35, face: "smile" })}{Cr(t, 5, { x: 560, y: 2040, s: 2.1, mouth: mouthOf(t, "one"), face: "flat", gaze: 0.5, pose: { l: [-50, -262], le: [-140, -210], r: [120, -262], re: [150, -210] } })}
    <path d={`M${560 - 130} ${y} Q600 ${y + 50} ${560 + 282 + 300 * u} ${y - 10 * u}`} stroke={INK} strokeWidth={50} fill="none" /><path d={`M${560 - 130} ${y} Q600 ${y + 50} ${560 + 282 + 300 * u} ${y - 10 * u}`} stroke={TAPE} strokeWidth={34} fill="none" /><path d={`M${560 - 130} ${y} Q600 ${y + 50} ${560 + 282 + 300 * u} ${y - 10 * u}`} stroke={INK} strokeWidth={22} strokeDasharray="5 23" fill="none" /><circle cx={560 - 128} cy={y} r={54} fill="#e0304e" stroke={INK} strokeWidth={10} /><circle cx={560 - 128} cy={y} r={17} fill="#fff" stroke={INK} strokeWidth={7} /></g> };
};
const tapeRuns = (t: number): Shot => {
  const u = ramp(t, M.lomba - 0.1, M.lomba + 1.5), d = "M360 1478 C620 1540 1010 1500 900 1290 C800 1130 260 1120 300 1000 C340 910 900 940 800 860";
  return { cam: push(t, M.lomba, M.pa, 0.05), world: <g><Country h={800} road={false} river={false} /><Queue h={800} near={1880} size={620} at={(z) => 620 + 420 * Math.cos(Math.log(z) * 2.9 + 0.5) / Math.pow(z, 0.16)} z0={1.5} z1={16} far={1.22} gap={0.36} frame={t * FPS} seed={6} />
    {[[INK, 34, 0], [TAPE, 21, 0]].map(([c, w], i) => <path key={i} d={d} pathLength={100} stroke={c as string} strokeWidth={w as number} fill="none" strokeDasharray={`${u * 100} 200`} />)}<path d={d} stroke={INK} strokeWidth={14} strokeDasharray="4 18" fill="none" opacity={u > 0.98 ? 1 : 0} />{Cr(t, 5, { x: 270, y: 1880, s: 1.5, mouth: mouthOf(t, "one"), face: t > LE("E1") ? "happy" : "flat", gaze: 0.7, pose: { l: [-112, -170], r: [62, -268], re: [140, -210] } })}</g> };
};
/** Rubina's own sandal gives up too */
const strap = (t: number): Shot => {
  const torn = t >= M.pot, pin = t >= M.pin, [sx, sy] = shake(t, M.pot, 16);
  return { cam: { x: 540 + sx, y: 960 + sy, z: 1 + 0.06 * lin(t, M.pa, M.khora) }, world: <g><Country h={640} river={false} /><Palm x={980} y={900} s={0.8} /><Hut x={90} y={900} s={0.7} /><rect x={-60} y={1060} width={1200} height={1100} fill="#ecd0a0" stroke={INK} strokeWidth={9} /><Legs at={[480, 1340 - (t < M.pot ? hop(t, 6, 16) : 0)]} s={1.85} look={LINE.rubina} len={760} shoes={["ok", pin ? "pin" : torn ? "torn" : "ok"]} strap="#3f6fe0" /><Pow t={t} at={M.pot} x={840} y={1180} s={1.7} c="#ffe14a" />{pin && <Sparkle x={790} y={1180} s={2.2 * hop(t - M.pin + 0.3, 3.2, 1)} c="#fff" />}</g> };
};
const limps = (t: number): Shot => {
  const u = t - M.khora, st = Math.sin(u * 6.2), d = u * 190;
  return { cam: push(t, M.khora, M.matha, 0.04), world: <g><Country sky="dusk" h={900} river={false} /><Palm x={860 - d * 0.1} y={1040} s={0.9} /><Row t={t} x={-120 - d} y={1560} n={10} s={0.98} gap={215} seed={3} gaze={-0.3} />{Ru(t, { x: 540, y: 1880 - Math.max(0, st) * 26, s: 1.72, stride: st * 15, tilt: st * 7, face: "sheepish", gaze: 0.6, shoes: ["ok", "pin"] })}</g> };
};

/* ---------- the head of the queue ---------- */
const whisper = (t: number): Shot => ({
  cam: push(t, M.matha, M.dorja, 0.07),
  world: <g><Country sky="dusk" h={1000} river={false} /><Shop x={800} y={1440} /><Back x={790} y={1660} s={0.95} t={t} />{Ru(t, { x: 330, y: 2120, s: 2.05, face: "shock", gaze: 0.5, tilt: 5, pose: { l: [-112, -170], r: [84, -270], re: [155, -205] } })}</g>,
});
const shutDoor = (t: number): Shot => {
  const u = ramp(t, M.dorja, M.bhai - 0.3);
  return { cam: { x: 540, y: 1000 + 60 * u, z: 1 + 0.16 * u }, world: <g><Country sky="dusk" h={1060} river={false} /><Shop x={540} y={1640} /><Back x={268} y={1850} s={1.15} t={t} /></g> };
};
const askFirst = (t: number): Shot => {
  const u = lin(t, M.ghore - 0.16, M.ghore + 0.16), k = Math.abs(Math.cos(Math.PI * u)) * 0.94 + 0.06, x = 730;
  return { cam: push(t, M.bhai, L("F1") - 0.1, 0.07), world: <g><Country sky="dusk" h={1060} river={false} /><Shop x={600} y={1560} /><g transform={`translate(${x} 0) scale(${k} 1) translate(${-x} 0)`}>{u < 0.5 ? <Back x={x} y={1860} s={1.6} t={t} /> : Fi(t, { x, y: 1860, s: 1.6, face: "sheepish", gaze: -0.6 })}</g>{Ru(t, { x: 225, y: 1880, s: 1.45, face: t > LE("R8") + 0.1 ? "shock" : "smile", gaze: 0.9, shoes: ["ok", "pin"], pose: { l: [-112, -170], r: [130, -330], re: [150, -230] } })}</g> };
};
const ShopNear: React.FC = () => <g><Country sky="dusk" h={1100} river={false} /><Shop x={640} y={1900} /></g>;
const dontKnow = (t: number): Shot => ({
  cam: push(t, L("F1") - 0.1, M.age, 0.05),
  world: <g><ShopNear />{Fi(t, { x: 480, y: 2090, s: 2.15, face: "sheepish", gaze: -0.5, pose: { l: [-150, -290], le: [-140, -210], r: [118, -262], re: [146, -200] } })}</g>,
});

/* ---------- three days ago ---------- */
const DayShop: React.FC<{ s?: number; x?: number }> = ({ x = 700, s = 0.86 }) => <g><Country h={980} river={false} /><Palm x={110} y={1120} s={0.9} /><g transform={`translate(${x} 1560) scale(${s})`}><Shop x={0} y={0} /></g></g>;
const alone = (t: number): Shot => {
  const b = t > M.age + 0.55, u = ramp(t, M.ek, M.ek + 0.7), w = walk(t, 13, 16);
  return { cam: push(t, M.age, M.gona, 0.05), world: <g><DayShop />{u > 0 && Cr(t, 2, { x: -160 + 360 * u, y: 1800 + (u < 1 ? w.dy : 0), s: 1.3, stride: u < 1 ? w.stride : 0, face: "smile", gaze: 0.9 })}{Fi(t, { x: 610, y: 1860, s: 1.55, open: mouthOf(t, "first"), face: b ? "sad" : "smile", gaze: 0.5, tilt: b ? 9 : 0, lift: b ? 0.5 : 0, pose: b ? undefined : POSES.down, mended: !b })}<Pow t={t} at={M.age + 0.55} x={690} y={1800} s={1.3} c="#fff" /></g> };
};
const growing = (t: number): Shot => {
  const n = t < M.gona + 0.1 ? 1 : Math.min(60, Math.round(1 + 10 * lin(t, M.gona + 0.1, M.gona + 1.2) + 50 * lin(t, M.gona + 1.2, M.chollish)));
  return { cam: push(t, M.gona, M.chollish, 0.04), world: <g><Country h={880} river={false} /><Hut x={170} y={1010} s={0.8} /><Queue h={880} near={1800} size={700} at={(z) => 540 + 380 * Math.sin(Math.log(z) * 2.6 + 0.9)} z0={1.25} z1={40} gap={0.33} far={1.05} seed={2} max={n} frame={t * FPS} face="smile" rigFrom={150} />{Fi(t, { x: 540, y: 1880, s: 1.5, face: t > L("F2") + 0.2 ? "flat" : "smile", gaze: t > L("F2") + 0.2 ? 0.9 : 0 })}</g> };
};
const forty = (t: number): Shot => ({
  cam: push(t, M.chollish, M.gele, 0.07),
  world: <g><Country top={false} sun={false} h={720} river={false} road={false} />{[0, 1, 2, 3].map((r) => <g key={r}>{Array.from({ length: 6 - (r >> 1) }, (_, i) => Cr(t, (i * 3 + r * 5) % 8, { x: (r % 2 ? 40 : 130) + i * (190 + r * 18), y: 1130 + r * 150, s: 0.7 + r * 0.14, face: "smile", gaze: 0 }))}</g>)}{Fi(t, { x: 540, y: 2010, s: 1.95, face: "shock", gaze: wave(t, 8, 0.9), pose: { l: [-150, -330], le: [-160, -240], r: [118, -262], re: [146, -200] } })}</g>,
});
const whyNotGo = (t: number): Shot => ({
  cam: push(t, M.gele, M.chechalo, 0.06),
  world: <g><Country sky="dusk" h={1000} river={false} /><Palm x={940} y={1180} s={1.1} />{Ru(t, { x: 540, y: 2080, s: 2.2, face: "shock", gaze: 0.6, tilt: -4 })}</g>,
});
const NEAR = { r: { l: [-112, -170] as P, r: [146, -286] as P, re: [134, -206] as P }, l: { r: [112, -170] as P, l: [-146, -286] as P, le: [-134, -206] as P } };
const dontBreak = (t: number): Shot => {
  const u = pop(t, M.angul, 10), on = t > M.angul, back = ramp(t, M.fere + 0.1, M.fere + 0.4), m = on && t < M.fere ? 0.35 + 0.6 * hop(t, 11, 1) : 0, f: Face = t > M.fere + 0.3 ? "happy" : on ? "glare" : "flat", step = ramp(t, M.chechalo + 0.3, M.chechalo + 0.8) * (1 - back);
  const arm = (p: Pose, d: "l" | "r"): Pose => { const q = POSES.down, k = Math.max(0, u - back); const mx = (a: P, b: P): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; return d === "r" ? { l: q.l as P, r: mx(q.r as P, p.r), re: mx([118, -236], p.re!) } : { r: q.r as P, l: mx(q.l as P, p.l), le: mx([-118, -236], p.le!) }; };
  const pt = on && back < 0.5, [sx, sy] = shake(t, M.angul, 14);
  return {
    cam: { x: 540 + sx, y: 1000 + sy, z: 1 + 0.05 * lin(t, M.chechalo, M.mone) },
    world: <g><Country top={false} sun={false} h={800} road={false} river={false} />
      {[0, 4, 2, 1, 3].map((i) => <Person key={`a${i}`} look={CROWD[(i * 3 + 1) % 8]} x={90 + i * 225} y={1290} s={0.95} seed={i} frame={t * FPS} face={f} mouth={m} {...(i === 1 ? { point: pt ? "r" as const : undefined, pose: arm(NEAR.r, "r") } : i === 3 ? { point: pt ? "l" as const : undefined, pose: arm(NEAR.l, "l") } : { pose: POSES.down })} />)}
      <Person look={CROWD[2]} x={110} y={1600} s={1.28} seed={7} frame={t * FPS} face={f} mouth={m} point={pt ? "r" : undefined} pose={arm(NEAR.r, "r")} /><Person look={CROWD[3]} x={970} y={1600} s={1.28} seed={9} frame={t * FPS} face={f} mouth={m} point={pt ? "l" : undefined} pose={arm(NEAR.l, "l")} />
      {Fi(t, { x: 540 + 70 * step, y: 1840, s: 1.62, open: on ? 0 : undefined, face: back > 0.5 ? "sheepish" : on ? "shock" : "flat", gaze: on ? wave(t, 9, 0.8) : 0.6, lift: step * 0.6, pose: on && back < 0.5 ? { l: [-96, -250], le: [-150, -200], r: [118, -262], re: [150, -200] } : undefined })}</g>,
  };
};

/* ---------- something is inside ---------- */
const believes = (t: number): Shot => ({
  cam: push(t, M.mone, M.bhetor, 0.08),
  world: <g><ShopNear />{Fi(t, { x: 440, y: 2110, s: 2.2, face: "flat", gaze: t > L("F4") + 1.2 ? 0.9 : -0.4, tilt: 4 })}</g>,
});
const glow = (t: number): Shot => {
  const o = 0.7 + 0.3 * Math.sin(t * 5);
  return { cam: push(t, M.bhetor, M.kyach, 0.16, { x: 540, y: 1180, z: 1.15 }), world: <g><Country sky="dusk" h={1060} river={false} /><Shop x={540} y={1640} /><g opacity={o} stroke="#ffe14a" fill="none" strokeLinecap="round"><path d="M540 1090 V1630 M372 1636 H708" strokeWidth={34} opacity={0.4} /><path d="M540 1090 V1630 M372 1636 H708" strokeWidth={13} /></g>{Fi(t, { x: 262, y: 1850, s: 1.0, face: "shock", gaze: 0.9 })}{Ru(t, { x: 830, y: 1850, s: 1.0, face: "shock", gaze: -0.9, shoes: ["ok", "pin"] })}</g> };
};
const opens = (t: number): Shot => {
  const u = ramp(t, M.kyach + 0.05, M.gola);
  return { cam: push(t, M.kyach, M.gola, 0.1, { x: 540, y: 1190, z: 1.35 }), world: <g><Country sky="dusk" h={1060} river={false} /><Shop x={540} y={1640} open={Math.max(0.001, u)} /></g> };
};
const necks = (t: number): Shot => {
  const u = pop(t, M.gola + 0.1, 9);
  return { cam: push(t, M.gola, M.ber, 0.06), world: <g><Country sky="dusk" h={820} river={false} /><Row t={t} x={60} y={1380} n={7} s={0.9} gap={215} seed={3} face="shock" up={(i) => 0.13 * u * (0.8 + 0.2 * (i % 3))} /><Row t={t} x={-10} y={1830} n={5} s={1.45} gap={200} seed={0} face="shock" up={(i) => 0.15 * u * (0.8 + 0.2 * ((i + 1) % 3))} /></g> };
};
const SHOES3: [Shoe, Shoe][] = [["torn", "ok"], ["bare", "string"], ["pin", "torn"], ["bare", "bare"]];
const DoorSet: React.FC<{ t: number; web?: boolean; children?: React.ReactNode }> = ({ web = true, children }) => <g><Country sky="dusk" h={1060} river={false} /><Shop x={540} y={1600} open={1} web={web}>{children}</Shop></g>;
const comesOut = (t: number): Shot => {
  const u = ramp(t, M.ber, M.ber + 0.7);
  return { cam: push(t, M.ber, M.agun, 0.1, { x: 540, y: 1040, z: 1.04 }), world: <g><DoorSet t={t}>{Ch(t, { x: 70 - 78 * u, y: -40 + 36 * u, s: 0.72 + 0.2 * u, face: t > L("C1") - 0.25 ? "shock" : "flat", gaze: 0.2 })}</DoorSet>{Fi(t, { x: 222, y: 1860, s: 1.08, face: "shock", gaze: 0.9 })}{Ru(t, { x: 862, y: 1860, s: 1.08, face: "shock", gaze: -0.9, shoes: ["ok", "pin"] })}</g> };
};
/** inside the shop: bare shelves, the back door standing open */
const Inside: React.FC<{ door?: number }> = ({ door = 850 }) => <g {...J}><rect x={-100} y={-100} width={1300} height={2200} fill="#7d5240" strokeWidth={0} />{[130, 330, 530, 730, 930].map((x) => <path key={x} d={`M${x} -100 V1560`} stroke="#68422f" strokeWidth={9} />)}<rect x={-100} y={1560} width={1300} height={600} fill="#9a6a4c" strokeWidth={10} /><path d={`M${door - 130} 1560 V880 H${door + 130} V1560Z`} fill="#ffc98a" strokeWidth={12} /><path d={`M${door - 130} 1380 Q${door} 1300 ${door + 130} 1380 V1560 H${door - 130}Z`} fill="#a7794f" strokeWidth={8} /><path d={`M${door + 130} 880 L${door + 214} 930 V1640 L${door + 130} 1560Z`} fill="#5f8f86" strokeWidth={10} /><path d="M60 800 H520 M60 1060 H520" strokeWidth={44} /><path d="M60 800 H520 M60 1060 H520" stroke="#b5794a" strokeWidth={26} /><path d="M150 520 H350 V700 H150Z" fill="#94644c" stroke="none" /><path d="M250 506 v10" strokeWidth={12} /><path d="M610 -100 V560" strokeWidth={9} /><path d="M588 560 H632 V590 H588Z" fill="#3a3d4e" strokeWidth={8} /><circle cx={610} cy={622} r={34} fill="#ffe9a8" strokeWidth={8} /><Web x={0} y={0} s={1.5} /><g transform="translate(150 780) rotate(-4)"><path d="M-50 0 Q-60 -40 -10 -40 Q50 -36 70 -4Z" fill="#6b4630" strokeWidth={8} /></g></g>;
const fire = (t: number): Shot => ({
  cam: push(t, M.agun, M.bhir, 0.08),
  world: <g><Inside door={870} />{Ch(t, { x: 480, y: 2090, s: 2.15, face: "shock", gaze: wave(t, 7, 0.9) })}</g>,
});
const stare = (t: number): Shot => ({
  cam: push(t, M.bhir, M.bhetore, 0.05),
  world: <g><Country sky="dusk" h={800} road={false} river={false} /><Queue h={800} near={1900} size={700} at={(z) => 560 - (380 * Math.cos(Math.log(z) * 2.9 + 0.3)) / Math.pow(z, 0.16)} z0={1.05} z1={16} far={1.2} gap={0.36} frame={t * FPS} face="shock" gaze={0} /><Dots pts={OVER_HILLS} r={6} /></g>,
});
const whatInside = (t: number): Shot => ({
  cam: push(t, M.bhetore, M.kichu, 0.06),
  world: <g><DoorSet t={t} /><g>{Ch(t, { x: 700, y: 1830, s: 1.5, face: t > LE("R10") - 0.3 ? "smile" : "shock", gaze: -0.8 })}</g>{Ru(t, { x: 260, y: 1870, s: 1.5, face: "shock", gaze: 0.9, shoes: ["ok", "pin"], pose: { l: [-112, -170], r: [140, -350], re: [150, -240] } })}</g>,
});
const nothing = (t: number): Shot => ({
  cam: push(t, M.kichu, M.selai, 0.05),
  world: <g><Inside />{Ch(t, { x: 470, y: 2080, s: 2.1, face: "smile", gaze: -0.4, tilt: wave(t, 5, 5) })}</g>,
});
const signFalls = (t: number): Shot => {
  const a = M.selai + 0.3, u = lin(t, a, a + 0.9), off = t > a + 0.05;
  return { cam: push(t, M.selai, M.bochor, 0.08, { x: 540, y: 1060, z: 1.5 }), world: <g><DoorSet t={t} web={!off}>{Ch(t, { x: -8, y: -4, s: 0.92, face: "sad", gaze: 0 })}</DoorSet>{off && u < 1 && <g opacity={1 - u * 0.6} transform={`translate(0 ${u * u * 760}) rotate(${u * 16} 540 940)`}><Web x={300} y={884} s={1.5} /><Web x={786} y={884} s={1.5} r={90} /></g>}{off && Array.from({ length: 16 }, (_, i) => { const q = Math.min(1, u * (0.7 + (i % 4) * 0.15)); return <circle key={i} cx={320 + i * 30 + wave(i, 7, 20)} cy={1010 + q * q * (380 + (i % 5) * 60)} r={9 + (i % 3) * 5} fill="#cbb89a" opacity={0.8 * (1 - q)} />; })}</g> };
};
const oneYear = (t: number): Shot => ({
  cam: push(t, M.bochor, M.aj, 0.06),
  world: <g><Inside />{Ch(t, { x: 470, y: 2080, s: 2.1, face: "sad", gaze: 0.2, tilt: -4 })}</g>,
});
const closing = (t: number): Shot => ({
  cam: push(t, M.aj, M.chup, 0.08, { x: 540, y: 1000, z: 1.02 }),
  world: <g><DoorSet t={t} web={false}>{Ch(t, { x: -8, y: -4, s: 0.92, face: t > LE("C2") - 0.3 ? "sad" : "flat", gaze: -0.4 })}</DoorSet>{Fi(t, { x: 222, y: 1860, s: 1.08, face: "sad", gaze: 0.9 })}{Ru(t, { x: 862, y: 1860, s: 1.08, face: "sad", gaze: -0.9, shoes: ["ok", "pin"], pose: { l: [-112, -170], r: [112, -200] } })}</g>,
});

/* ---------- nobody speaks: the feet ---------- */
const FEET: [Look, Shoe, Shoe, string][] = [[LINE.first, "ok", "bare", "#c9442e"], [LINE.kone, "ok", "string", "#ffcf3a"], [CROWD[0], "torn", "ok", "#2f9e63"], [LINE.rubina, "ok", "pin", "#3f6fe0"], [LINE.khala, "bare", "torn", "#8a4fd0"], [LINE.bag, "bare", "bare", "#c9442e"], [CROWD[5], "string", "pin", "#ffcf3a"]];
const feet = (t: number): Shot => {
  const u = interpolate(t, [M.chup, M.chup + 0.55, M.digonto + 0.2], [0, 0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }), x = 400 - u * 2350;
  return { cam: FULL, world: <g><rect x={-60} y={-60} width={1200} height={1400} fill="#e99a66" /><path d="M-60 980 Q260 900 560 970 Q860 1030 1140 940 V1300 H-60Z" fill="#8a5f48" stroke={INK} strokeWidth={9} /><rect x={-60} y={1130} width={1200} height={1000} fill="#c98a64" stroke={INK} strokeWidth={9} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${x - 300 + i * 290} ${1590 + (i % 3) * 90} h${60 + (i % 4) * 20}`} stroke="#a86a4a" strokeWidth={10} strokeLinecap="round" />)}{FEET.map(([look, a, b, c], k) => { const px = x + k * 560; return px > -480 && px < 1560 ? <Legs key={k} at={[px, 1370]} s={1.55} len={1000} look={look} shoes={[a, b]} strap={c} /> : null; })}</g> };
};
const horizon = (t: number): Shot => ({
  cam: { x: 540, y: 1000 - 90 * ramp(t, M.digonto, M.potla), z: 1.1 },
  world: <g><Country sky="dusk" h={860} river={false} /><Queue h={860} near={2000} size={1500} at={(z) => 150 + 1000 * (1 - 1 / z)} z0={1.0} z1={50} gap={0.27} rigFrom={120} seed={1} frame={t * FPS} face="sad" /></g>,
});

/* ---------- one at a time ---------- */
const putsDown = (t: number): Shot => {
  const u = ramp(t, M.potla + 0.25, M.potla + 0.75);
  return { cam: push(t, M.potla, M.ekjon, 0.05), world: <g><DoorSet t={t} web={false} />{Ch(t, { x: 480, y: 1870, s: 1.45, face: "sad", gaze: 0.3, potla: false, tilt: 5 * u, pose: { l: [-112, -170], r: [84 + 50 * u, -330 + 160 * u], re: [150, -240] } })}<Potla at={[480 + 1.45 * (128 + 50 * u), 1870 - 1.45 * (396 - 346 * u)]} s={1.22} r={10 * (1 - u)} /></g> };
};
const oneByOne = (t: number): Shot => {
  const u = ramp(t, M.ekjon + 0.1, M.ekjon + 0.5), d = lin(t, L("C3") + 0.5, L("C3") + 2.6);
  return { cam: push(t, M.ekjon, M.shui, 0.06), world: <g><Inside />{Ch(t, { x: 500, y: 2110, s: 2.25, face: t > LE("C3") ? "smile" : "sad", gaze: -0.2, potla: false, pose: { l: [-112, -170], r: [112 + 26 * u, -170 - 100 * u], re: [140, -220] } })}{d > 0 && d < 1 && <path transform={`translate(${404 + 6 * d} ${1215 + 150 * d}) scale(1.5)`} d="M0 -24 Q17 2 0 13 Q-17 2 0 -24Z" fill="#4aaef0" stroke={INK} strokeWidth={6} />}</g> };
};
const stitching = (t: number): Shot => {
  const a = M.shui, n = Math.floor(lin(t, a + 0.25, a + 1.5) * 6.01), q = ((t - a) * 4) % 1, w = ramp(t, a, a + 0.3);
  return { cam: push(t, a, M.lain, 0.07), world: <g><rect x={-60} y={-60} width={1200} height={2100} fill="#e9a869" /><Sparkle x={200} y={520} s={2 * hop(t, 3, 1)} c="#fff" /><Sparkle x={900} y={700} s={2 * hop(t + 0.5, 3, 1)} c="#fff" /><path d="M-60 1420 H1140 V2000 H-60Z" fill="#9a6a4c" stroke={INK} strokeWidth={12} /><path d="M-60 1540 H1140" stroke="#7d5240" strokeWidth={10} /><ellipse cx={540} cy={1300} rx={440} ry={50} fill="#000" opacity={0.15} /><g transform="translate(540 1080) scale(7)" {...J}><path d="M-62 4 Q-66 -26 -36 -28 Q0 -22 30 -28 Q68 -30 66 2 Q64 30 28 26 Q0 20 -34 28 Q-62 30 -62 4Z" fill="#6b4630" strokeWidth={2.4} /><path d="M-54 4 Q-56 -19 -34 -21 Q0 -15 30 -21 Q58 -22 57 2 Q56 22 28 19 Q0 13 -34 21 Q-54 22 -54 4Z" fill="#a87850" strokeWidth={1.4} />
      {[`M44 0 Q20 -22 -16 -19`, `M44 0 Q${24 + 4 * (1 - w)} ${20 + 14 * (1 - w)} ${-16 + 22 * (1 - w)} ${16 + 20 * (1 - w)}`].map((d) => <g key={d}><path d={d} strokeWidth={12} fill="none" /><path d={d} stroke="#c9442e" strokeWidth={8} fill="none" /></g>)}<circle cx={44} cy={0} r={5} fill="#8a2a1c" strokeWidth={1.8} />
      {Array.from({ length: n }, (_, i) => <path key={i} d={`M${-17 + i * 4.2} ${11 + i * 0.5} l3 9`} stroke="#fff3d0" strokeWidth={1.9} />)}
      {n < 6 && <g transform={`translate(${-15 + n * 4.2} ${14 - 9 * hop(q, Math.PI, 1)}) rotate(28)`}><path d="M0 0 V-46" strokeWidth={4.6} /><path d="M0 0 V-46" stroke="#e4ebf6" strokeWidth={2.2} /><path d="M0 -46 q14 -8 6 -26 q-8 -16 10 -26" stroke="#fff3d0" strokeWidth={1.9} fill="none" /></g>}</g></g> };
};
const workshop = (t: number): Shot => {
  const h = hop(t, 12, 1);
  return { cam: push(t, M.lain, M.bari, 0.05), world: <g><DoorSet t={t} web={false} />{[[930, 1600, 4], [1060, 1640, 6]].map(([x, y, i]) => Cr(t, i, { x, y, s: 1.05, face: "happy", gaze: -0.8, shoes: ["ok", "bare"] }))}{Kh(t, { x: 830, y: 1780, s: 1.2, face: "happy", gaze: -0.8, sack: false, shoes: ["ok", "bare"], pose: { l: [-150, -300], le: [-150, -220], r: [112, -170] }, front: <Sandal at={[-166, -336]} s={0.85} r={-80} c="#8a5a2c" /> })}
    {Ch(t, { x: 360, y: 1960, s: 1.6, face: "happy", potla: false, pose: { l: [-50, -240], le: [-140, -220], r: [104, -236 - 54 * h], re: [150, -220] }, front: <g {...J}><Sandal at={[-10, -212]} s={0.8} c="#2f9e63" torn={false} /><g transform={`translate(104 ${-236 - 54 * h}) rotate(${-84 + 34 * h})`}><path d="M0 20 V-96" strokeWidth={28} /><path d="M0 20 V-96" stroke="#c98a4c" strokeWidth={14} /><path d="M-46 -128 H46 V-82 H-46Z" fill="#8d97a8" strokeWidth={8} /><circle r={22} fill={LINE.chacha.skin} strokeWidth={7} /></g></g> })}<MuchiBox at={[360, 1800]} s={2.1} /></g> };
};

/* ---------- the last jab ---------- */
const goHome = (t: number): Shot => {
  const stop = t > M.thame, w = walk(t, 14, 14);
  return { cam: push(t, M.bari, M.thame + 0.9, 0.05), world: <g><Country sky="dusk" h={900} river={false} /><Queue h={900} near={1480} size={430} at={(z) => 1200 - 1300 * (1 - 1 / z)} z0={1} z1={30} gap={0.33} seed={4} frame={t * FPS} />{Ru(t, { x: 235, y: 1880, s: 1.45, face: "smile", gaze: 0.9, shoes: ["ok", "pin"] })}{Fi(t, { x: 740, y: 1870 + (stop ? 0 : 1.6 * w.dy), s: 1.6, mended: true, face: stop ? "flat" : "happy", gaze: stop ? 0.9 : 0, stride: stop ? 0 : w.stride, pose: stop ? POSES.down : { l: [-130, -250 + wave(t, 14, 30)], r: [130, -250 - wave(t, 14, 30)] } })}</g> };
};
const narrows = (t: number): Shot => ({
  cam: push(t, M.thame + 0.9, M.haata, 0.12),
  world: <g><Burst a="#c8612f" b="#d8713d" t={t} cy={1200} />{Fi(t, { x: 540, y: 2120, s: 2.3, mended: true, face: t > L("F5") ? "sly" : "flat", gaze: 0.5, pose: t > L("F5") + 0.9 ? { l: [-112, -170], r: [170, -400 + wave(t, 7, 8)], re: [155, -280] } : POSES.down })}</g>,
});
/** he marches past everybody, back to the tail, and stands */
const backToTail = (t: number): Shot => {
  const stop = LE("F5") + 0.4, u = interpolate(t, [M.haata, stop], [0, 1], clamp), w = walk(t, 16, 20), d = 2200 * u, on = t > stop;
  return { cam: push(t, M.haata, M.loop, 0.03), world: <g><Country sky="dusk" h={900} river={false} /><Hut x={-300 + d * 0.2} y={1020} s={0.8} /><Palm x={700 + d * 0.2} y={1040} s={0.9} /><Row t={t} x={-1390 + d} y={1560} n={13} s={1.02} gap={212} seed={5} gaze={on ? -0.6 : 0.5} shoes={SHOES3} face={on ? "smile" : undefined} />
    {Fi(t, { x: 540, y: (on ? 1780 : 1850) + (on ? 0 : w.dy * 1.5), s: 1.62, mended: true, stride: on ? 0 : w.stride, face: on ? "happy" : "smile", gaze: on ? 0.9 : -0.7, lift: 0, pose: on ? POSES.down : { l: [-120, -230 + wave(t, 16, 40)], r: [120, -230 - wave(t, 16, 40)] } })}</g> };
};

/* ---------- again ---------- */
const AV: React.FC<{ id: string; x: number; y: number; r: number; bg: string; s: number; children: React.ReactNode }> = ({ id, x, y, r, bg, s, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} /><g clipPath={`url(#${id})`}>{children}</g><circle r={r} fill="none" stroke={INK} strokeWidth={10} /></g>;
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return hook(0); // back to the first frame: the loop
  const a = M.loop;
  return {
    cam: FULL,
    world: <g><Burst a="#1f6a78" b="#2a7a88" t={t} cy={1000} /><AV id="lo" x={540} y={960} r={280} bg="#ffd98a" s={pop(t, a + 0.1, 10)}>{Fi(t, { x: 0, y: 860, s: 1.95, mended: true, open: 0, pose: POSES.down, face: "sly" })}</AV><AV id="lr" x={280} y={1420 + wave(t, 2, 6)} r={185} bg="#bfe6f5" s={pop(t, a + 0.25, 10)}>{Ru(t, { x: 0, y: 590, s: 1.32, open: 0, face: "happy" })}</AV><AV id="lc" x={800} y={1420 + wave(t + 1, 2, 6)} r={185} bg="#d5efc0" s={pop(t, a + 0.37, 10)}>{Ch(t, { x: 0, y: 580, s: 1.3, open: 0, potla: false, face: "happy" })}</AV></g>,
    over: (
      <>
        <div style={{ position: "absolute", top: 150, width: 1080, textAlign: "center", fontSize: 112, fontWeight: 700, lineHeight: 1.24, transform: `rotate(-2deg) scale(${pop(t, a, 9)})`, ...outlined("#fff", 24) }}>আপনি <span style={outlined("#ffd62e", 24)}>কিসের লাইনে</span><br />দাঁড়িয়ে আছেন?</div>
        <div style={{ position: "absolute", top: 1660, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 72, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে লিখুন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [M.ki, whatGiven], [M.keu, nobody], [M.intro, intro], [M.tail, tail], [M.jani, dunno], [M.keno, whyStand], [M.char, fourThousand], [M.boka, fools], [M.joto, joined],
  [M.khala, onion], [M.suit, abroad], [M.bosta, together], [M.dalal, stall], [M.lej, haggle(M.lej, M.free)], [M.free, sip], [M.mathay, haggle(M.mathay, M.janle)], [M.janle, ifKnew],
  [M.dekha, met], [M.biye, wedding], [M.kone, matchmaker], [M.choto, littleLine], [M.fita, measurer], [M.lomba, tapeRuns], [M.pa, strap], [M.khora, limps],
  [M.matha, whisper], [M.dorja, shutDoor], [M.bhai, askFirst], [L("F1") - 0.1, dontKnow], [M.age, alone], [M.gona, growing], [M.chollish, forty], [M.gele, whyNotGo], [M.chechalo, dontBreak],
  [M.mone, believes], [M.bhetor, glow], [M.kyach, opens], [M.gola, necks], [M.ber, comesOut], [M.agun, fire], [M.bhir, stare], [M.bhetore, whatInside],
  [M.kichu, nothing], [M.selai, signFalls], [M.bochor, oneYear], [M.aj, closing], [M.chup, feet], [M.digonto, horizon], [M.potla, putsDown], [M.ekjon, oneByOne],
  [M.shui, stitching], [M.lain, workshop], [M.bari, goHome], [M.thame + 0.9, narrows], [M.haata, backToTail], [M.loop, endCard],
];

/* ---------- overlay text ---------- */
function outlined(fill: string, stroke: number): React.CSSProperties {
  return { color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" };
}
const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const s = pop(t, w.a - 0.03, w.soft ? 14 : 9), sh = Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  return (
    <div style={{ position: "absolute", top: 330, left: 10, width: 1060, textAlign: "center", whiteSpace: "pre-line", fontSize: w.size, lineHeight: 1.18, fontWeight: 700, transform: `translate(${sh}px, -50%) rotate(-3deg) scale(${interpolate(s, [0, 1], [1.3, 1])})`, ...outlined("#fff", 26) }}>
      {w.text.split(/(\*[^*]+\*)/).map((p, i) => <span key={i} style={p.startsWith("*") ? outlined("#ffd62e", 26) : undefined}>{p.replace(/\*/g, "")}</span>)}
    </div>
  );
};
const Sign: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.sign.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const k = Math.min(pop(t, w.a, 13), 1 - ramp(t, w.b - 0.3, w.b));
  return <div style={{ position: "absolute", top: 190, left: 540, transform: `translateX(-50%) translateY(${(1 - k) * -460}px)`, background: "#fffdf5", color: INK, border: `9px solid ${INK}`, borderRadius: 30, padding: "4px 52px 18px", fontSize: 92, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0004" }}>{w.text}</div>;
};

export const LineVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const idx = SHOTS.reduce((best, [a], i) => (t >= a ? i : best), 0);
  const [a0, make] = SHOTS[idx];
  const { cam, world, over } = make(t);
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#1a2048" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 960) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{world}</g>
      </svg>
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #1a1a3040" }} />
      {over}
      <BigWords t={t} />
      <Sign t={t} />
      {a0 > 0 && t - a0 < 0.08 && <AbsoluteFill style={{ background: "#fff", opacity: 0.18 * (1 - (t - a0) / 0.08) }} />}
      <Audio src={staticFile("line/mix.wav")} />
    </AbsoluteFill>
  );
};
