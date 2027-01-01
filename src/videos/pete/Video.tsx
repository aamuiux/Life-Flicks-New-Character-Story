// "পেটে কে কথা বলে": one night in the heron doctor's room; the owl's belly talks, because it is full of the words he swallowed.
// All timing comes from story/pete_kotha/build.py (timing.json). World coordinates are the 1080 x 1920 frame itself (camera FULL).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { INK, P } from "../dorji/chars";
import { Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Animal, AnimalProps, J } from "../apon/chars";
import { Sky } from "../apon/set";
import { Tortoise } from "../moja/chars";
import { Frog, Heron, Knock, LeafCone, Owl, owlAt, PalProps, Parrot, PriceTag, SareeHen, Stool, Suitcase, Word } from "./chars";
import { Bed, Board, Clinic, Desert, Poster, Round, Village } from "./set";
import timing from "./timing.json";

const FPS = 60;
export const PETE_FRAMES = timing.total;
const END = timing.total / FPS;
const { kn: KN, ...M } = timing.mark;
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
const push = (c: Cam, t: number, a: number, b: number, k = 0.05): Cam => ({ ...c, z: c.z * (1 + k * lin(t, a, b)) });
const shake = (t: number, at: number, a = 14): [number, number] => { const k = t > at ? Math.exp(-(t - at) * 6) : 0; return [Math.sin(t * 95) * a * k, Math.cos(t * 80) * a * k]; };

/* ---------- cast ---------- */
type Pal = Omit<PalProps, "frame" | "mouth"> & { open?: number };
/** knocks from inside: one bump per drum in the sound, plus a quiver while the belly speaks */
const ANG = [62, 112, -70, 96, -108, 48];
const bumps = (t: number, hits: number[] = KN, k = 1): Knock[] => [
  ...hits.map((h, i) => ({ a: ANG[i % 6], h: t < h || t > h + 0.6 ? 0 : 64 * k * Math.exp(-(t - h) * 4.5) * Math.min(1, (t - h) * 30) })),
  ...[58, -64, 118].map((a, i) => ({ a, h: mouthOf(t, "belly") * (26 + 22 * Math.sin(t * 19 + i * 2)) })),
].filter((b) => b.h > 2);
const Ow = (t: number, { open, ...p }: Pal & { fat?: number; knocks?: Knock[]; words?: number; big?: boolean; feet?: boolean; over?: boolean }) => <Owl seed={1} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "owl")} />;
const Do = (t: number, { open, ...p }: Pal & { pop?: boolean; hold?: boolean; over?: boolean }) => <Heron seed={2} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "doctor")} />;
const Fr = (t: number, { open, ...p }: Pal & { gola?: number; bucket?: boolean; over?: boolean }) => <Frog seed={3} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "frog")} />;
const An = (t: number, p: Omit<AnimalProps, "frame">) => <Animal {...p} frame={t * FPS} />;
const YELL = (t: number): { l: P; r: P } => ({ l: [-152, -290 + wave(t, 17, 14)], r: [152, -290 - wave(t, 17, 14)] });
const Burst: React.FC<{ a: string; b: string; t: number; cy?: number }> = ({ a, b, t, cy = 1250 }) => <Sunburst a={a} b={b} frame={t * FPS} cy={cy} />;
const Veil: React.FC<{ c?: string; o: number }> = ({ c = "#0b0f38", o }) => (o > 0.01 ? <rect x={-700} y={-700} width={2500} height={3400} fill={c} opacity={o} /> : null);
const Pow: React.FC<{ t: number; at: number; x: number; y: number; s?: number; c?: string }> = ({ t, at, x, y, s = 1, c = "#ffe14a" }) => (t < at || t > at + 0.45 ? null : <g {...J} opacity={1 - lin(t, at + 0.25, at + 0.45)} transform={`translate(${x} ${y}) scale(${s * pop(t, at, 9)})`}>{[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <path key={r} d="M0 -62 V-112" transform={`rotate(${r})`} stroke={c} strokeWidth={17} />)}</g>);
/** squash or stretch something around its feet */
const Sq: React.FC<{ x: number; y: number; k: number; children: React.ReactNode }> = ({ x, y, k, children }) => <g transform={`translate(${x} ${y}) scale(${1 + k * 0.6} ${1 - k}) translate(${-x} ${-y})`}>{children}</g>;
const jolt = (t: number, at: number, a = 0.14, f = 20) => (t < at ? 0 : a * Math.exp(-(t - at) * 5) * Math.cos((t - at) * f));

/* what each word is about, as a picture */
const ITag = <PriceTag at={[0, -66]} s={0.84} />;
const IArrow = <path d="M70 0 H-50 M-14 -38 L-56 0 L-14 38" stroke="#e23d3d" strokeWidth={24} fill="none" />;
const ILeaf = <><path d="M-70 26 Q-50 -52 62 -46 Q70 40 -70 26Z" fill="#4fae5b" strokeWidth={8} /><path d="M-62 24 Q-10 0 46 -34" strokeWidth={6} fill="none" /></>;
const ISalt = <><path d="M-34 56 L-26 -24 H26 L34 56Z" fill="#bfe6f5" strokeWidth={8} /><path d="M-28 -24 Q0 -62 28 -24Z" fill="#8a8fa3" strokeWidth={8} /><path d="M-30 22 H30 L34 56 H-34Z" fill="#fff" strokeWidth={5} /></>;
const ICoin = <><circle r={50} fill="#ffcf3a" strokeWidth={9} /><text y={25} fontSize={74} textAnchor="middle" fontFamily={HIND} fontWeight={700} fill={INK} stroke="none">?</text></>;
const IEar = <><path d="M-30 34 Q-58 -66 6 -64 Q58 -60 40 -8 Q24 14 16 38 Q-4 66 -30 34Z" fill="#f4c19a" strokeWidth={9} /><path d="M-16 2 Q-24 -36 6 -36 Q28 -32 14 -6 Q2 6 4 22" strokeWidth={8} fill="none" /><path d="M-66 62 L66 -66" stroke="#e23d3d" strokeWidth={17} /></>;
/** a word leaves the beak, grows, and flies off */
const Flying: React.FC<{ t: number; at: number; from: P; to: P; d?: number; s?: number; icon: React.ReactNode; c?: string; w?: number }> = ({ t, at, from, to, d = 1, s = 1.2, icon, c, w = 230 }) => {
  if (t < at) return null;
  const u = ramp(t, at, at + d), x = from[0] + (to[0] - from[0]) * u, y = from[1] + (to[1] - from[1]) * u - Math.sin(Math.PI * u) * 90 + wave(t, 5, 8);
  return <Word at={[x, y]} s={s * (0.25 + 0.75 * Math.min(1, u * 1.8))} r={wave(t, 6, 5)} c={c} w={w} icon={icon} gaze={to[0] > from[0] ? 0.8 : -0.8} frame={t * FPS * 2} />;
};

/* ---------- hook: knock, knock, knock ---------- */
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const q = (i: number, k: number) => 1 + k * (t >= HITS[i] && t < END - 0.45 ? Math.exp(-(t - HITS[i]) * 7) : 0);
  const w = (i: number, k: number, c: string, s: string) => <span style={{ display: "inline-block", transform: `scale(${q(i, k)})`, ...outlined(c, 28) }}>{s}</span>;
  return <div style={{ position: "absolute", left: 0, top: 70, width: 1080, textAlign: "center", fontWeight: 700, lineHeight: 1.2 }}><div style={{ fontSize: 150 }}>{w(0, 0.14, "#fff", "পেটে")} {w(1, 0.14, "#fff", "কে")}</div><div style={{ fontSize: 190, marginTop: -22 }}>{w(2, 0.08, "#ffe14a", "কথা বলে")}</div></div>;
};
const Rays: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => <g stroke="#ffe14a" strokeWidth={18} strokeLinecap="round" opacity={o}><path d={`M${x} ${y - 90} l54 -40 M${x + 20} ${y} h60 M${x} ${y + 90} l52 36`} /></g>;
const hook = (t: number): Shot => {
  const k = HITS.reduce((s, h, i) => (t >= h ? s + [0.7, 0.8, 1.2][i] * Math.exp(-(t - h) * 8) : s), 0), up = t > 1.35;
  return {
    cam: { x: 540 + Math.sin(t * 95) * 9 * k, y: 960 + Math.cos(t * 80) * 9 * k, z: 1 + 0.04 * k },
    world: <g><Clinic shelf={null} window={[900, 770]} ws={0.8} lamp={[150, 830]} cord={false} dark={0.14} /><Bed at={[560, 1560]} w={900} />{Ow(t, { x: 600, y: 1575, s: 1.28, fat: 1, open: 0, face: "shock", gaze: -0.5, gazeY: 0.6, words: 5, feet: false, knocks: bumps(t + 0.02, [HITS[0] - 0.06, HITS[1], HITS[2]], 1.2) })}<Rays x={965} y={1190} o={Math.min(1, k * 1.6)} />
      {Fr(t, { x: 205, y: 1850 - (up ? hop(t - 1.35, 9, 40) : 0), s: 1.2, face: "shock", gaze: 0.7, gazeY: -0.3, tilt: up ? 0 : 9, ...(up ? YELL(t) : { l: [-120, -130] as P, r: [150, -240] as P }) })}</g>,
    over: <><AbsoluteFill style={{ background: "#fff", opacity: t >= HITS[2] && t < 5 ? 0.3 * Math.exp(-(t - HITS[2]) * 9) : 0 }} /><HookTitle t={t} /></>,
  };
};
const listen = (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.0 }, t, M.listen, M.belly1, 0.05),
  world: <g><Clinic shelf={null} window={null} lamp={[130, 700]} cord={false} dark={0.1} /><Bed at={[820, 1700]} w={1000} />{Ow(t, { x: 890, y: 1715, s: 1.5, fat: 1, open: 0, face: "shock", gaze: -0.8, gazeY: 0.5, words: 5, feet: false, knocks: bumps(t) })}{Fr(t, { x: 330, y: 1860, s: 1.75, face: "shock", gaze: -0.5, l: [-130, -300 + wave(t, 15, 12)], r: [165, -190] })}</g>,
  over: <HookTitle t={99} />,
});
const belly = (a: number, b: number, words: number) => (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.0 }, t, a, b, 0.09),
  world: <g><Clinic shelf={null} window={null} lamp={[105, 560]} cord={false} dark={0.3} />{Ow(t, { x: 540, y: 2100, s: 2.4, fat: 1, open: 0, words, feet: false, knocks: bumps(t) })}</g>,
});

/* ---------- the examination ---------- */
const exam = (t: number): Shot => ({
  cam: push({ x: 540, y: 1010, z: 1.0 }, t, M.exam, M.khaini, 0.05),
  world: <g><Clinic window={null} shelf={[820, 560]} lamp={[140, 560]} cord={false} /><Bed at={[720, 1640]} w={760} />{Ow(t, { x: 760, y: 1655, s: 1.02, fat: 1, face: "sad", gaze: -0.7, gazeY: -0.4, words: 5, feet: false, knocks: bumps(t) })}{Do(t, { x: 250, y: 1800, s: 1.3, face: "flat", gaze: 0.9, tilt: wave(t, 2.5, 3), r: [150 + 88 * ramp(t, M.exam, M.exam + 0.4), -396] })}{Fr(t, { x: 930, y: 1890, s: 0.72, face: "shock", gaze: -0.6, gazeY: -0.6 })}</g>,
});
const weak = (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.0 }, t, M.khaini, M.hum, 0.06),
  world: <g><Clinic window={[190, 620]} ws={0.8} shelf={null} lamp={[900, 560]} /><Bed at={[540, 1820]} w={1100} />{Ow(t, { x: 540, y: 1840, s: 1.62, fat: 1, face: "sad", gaze: -0.5, tilt: wave(t, 2, 3), words: 5, feet: false, knocks: bumps(t) })}</g>,
});
const khichuri = (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.0 }, t, M.hum, M.khanni, 0.07),
  world: <g><Clinic window={null} shelf={[850, 1180]} lamp={[930, 640]} /><g />{Do(t, { x: 380, y: 2150, s: 2.1, face: "flat", gaze: t > M.khichuri ? 0.3 : 0.9, gazeY: -0.3, tilt: t > M.khichuri ? 0 : -6 + wave(t, 3, 3), r: [30, -500], over: true })}</g>,
});
const notEaten = (t: number): Shot => ({
  cam: push({ x: 540, y: 1010, z: 1.0 }, t, M.khanni, M.taito, 0.1),
  world: <g><Burst a="#e8853a" b="#f0964c" t={t} cy={1200} />{Fr(t, { x: 540, y: 1740 - hop(t, 9, 22), s: 2.3, face: "shock", gaze: -0.4, ...YELL(t) })}</g>,
});
const calmDoc = (t: number): Shot => {
  const fed = t > LE("D3") + 0.25;
  return { cam: push({ x: 540, y: 1000, z: 1.02 }, t, M.taito, M.poster, 0.05), world: <g><Clinic window={[880, 640]} ws={0.8} shelf={null} lamp={[560, 420]} />{Do(t, { x: 330, y: 1820, s: 1.55, face: "flat", gaze: 0.8, gazeY: 0.3, r: [150, -262] })}{Fr(t, { x: 820, y: 1830, s: 1.15, open: 0, face: fed ? "flat" : "shock", gaze: fed ? 0 : -0.8, gazeY: fed ? 0 : -0.7, l: [-130, -96], r: fed ? [60, -300] : [130, -96], over: true })}</g> };
};

/* ---------- the lost parrot ---------- */
const lost = (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.0 }, t, M.poster, M.belly2, 0.05),
  world: <g><Clinic window={null} shelf={null} lamp={[150, 560]} dark={0.1} /><Poster at={[700, 760]} s={1.65} r={3 + wave(t, 2, 1)} />{Fr(t, { x: 350, y: 1820, s: 1.7, face: "shock", gaze: 0.8, gazeY: -0.6, r: [150, -400], l: [-130, -110] })}</g>,
});
/** what the frog believes is in there */
const inside = (t: number): Shot => {
  const u = ramp(t, M.tota - 0.15, M.tota + 0.35), sh = t > M.tota ? wave(t, 34, 4) : 0;
  return {
    cam: push({ x: 540, y: 960, z: 1.0 }, t, M.shunlen, M.balti, 0.06),
    world: <g><Clinic window={null} shelf={null} lamp={[130, 520]} cord={false} dark={0.28} />{Ow(t, { x: 620, y: 1500, s: 1.35, fat: 1, open: 0, face: "shock", gaze: -0.3, gazeY: 0.9, words: u > 0.5 ? 0 : 5, feet: false, knocks: bumps(t) })}
      {u > 0 && <g opacity={u}><clipPath id="pbel"><ellipse cx={620} cy={1160} rx={262} ry={238} /></clipPath><g clipPath="url(#pbel)"><rect x={340} y={900} width={560} height={540} fill="#3b2a5c" /><Parrot x={620 + sh} y={1440} s={1.0} frame={t * FPS} face="shock" mouth={0.6} gaze={wave(t, 6, 1)} l={[-150, -270 + wave(t, 20, 20)]} r={[150, -270 - wave(t, 20, 20)]} /></g><ellipse cx={620} cy={1160} rx={262} ry={238} fill="none" stroke="#ffe14a" strokeWidth={12} strokeDasharray="34 24" /></g>}
      {Fr(t, { x: 250, y: 1880, s: 1.15, face: "shock", gaze: 0.6, gazeY: -0.6, ...YELL(t) })}</g>,
  };
};
const arrives = (t: number): Shot => {
  const b = t > M.balti - 0.02, u = ramp(t, M.ase, M.ase + 0.55);
  return {
    cam: push({ x: 540, y: 960, z: 1.0 }, t, M.balti, M.khushi, 0.05),
    world: <g><Clinic window={[330, 830]} ws={1.3} shelf={null} lamp={[640, 560]} cord={false} outside={t > M.ase && <Parrot x={10} y={270 + 420 * (1 - u)} s={0.98} frame={t * FPS} face="happy" mouth={mouthOf(t, "parrot")} l={[-150, -270 + wave(t, 12, 20)]} r={[120, -140]} />} /><Poster at={[850, 890]} s={1.1} r={4} />{b && <Sq x={520} y={1850} k={jolt(t, M.balti)}>{Fr(t, { x: 520, y: 1850, s: 1.4, bucket: true, open: 0, face: "shock", l: [-120, -130], r: [120, -130], tilt: t > L("T1") ? -8 : 0 })}</Sq>}<Pow t={t} at={M.balti} x={760} y={1330} s={1.3} /></g>,
  };
};
const fan = (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.0 }, t, M.khushi, M.thabra0, 0.06),
  world: <g><Burst a="#f2b93c" b="#f7c653" t={t} cy={900} /><Poster at={[330, 860]} s={1.5} r={-5} /><Parrot x={750} y={1750 - hop(t, 8, 26)} s={1.9} frame={t * FPS} face="happy" mouth={0.5 * hop(t, 9, 1)} l={[-170, -260]} r={[150, -250 + wave(t, 14, 16)]} /></g>,
});

/* ---------- the first word comes out ---------- */
const slapShot = (t: number): Shot => {
  const w = ramp(t, M.thabra0, M.thabra - 0.2) - 1.0 * ramp(t, M.thabra - 0.14, M.thabra), hit = t >= M.thabra, [sx, sy] = shake(t, M.thabra, 16), j = jolt(t, M.thabra, 50, 16);
  return {
    cam: { x: 540 + sx, y: 980 + sy, z: 1.02 },
    world: <g><Clinic window={[900, 620]} ws={0.7} shelf={null} lamp={[560, 400]} /><Bed at={[740, 1660]} w={760} />{Ow(t, { x: 770 + Math.abs(j) + (hit ? 20 : 0), y: 1675, s: 1.08, fat: 1, open: 0, face: hit ? "shock" : "sad", gaze: hit ? 0 : -0.7, words: 5, feet: false, lean: hit ? 5 * Math.exp(-(t - M.thabra) * 3) : 0, knocks: bumps(t, [M.thabra, M.thabra + 0.25, M.thabra + 0.5], 0.9) })}{Do(t, { x: 240, y: 1820, s: 1.3, open: 0, hold: false, over: true, face: "flat", gaze: 0.9, r: [hit ? 262 : 240 - 150 * w, hit ? -500 : -470 - 190 * w] })}<Pow t={t} at={M.thabra} x={610} y={1110} s={1.5} /></g>,
  };
};
const burp1 = (t: number): Shot => {
  const o = t > M.dhekur1 && t < L("O2") ? 1 : t > M.dhekur1 - 0.3 && t <= M.dhekur1 ? 0.5 : undefined, j = jolt(t, M.dhekur1, 0.08);
  return {
    cam: push({ x: 540, y: 960, z: 1.0 }, t, M.dhekur1, M.murgi, 0.04),
    world: <g><Burst a="#3c8fa8" b="#4ba3bb" t={t} cy={1200} /><Sq x={330} y={1820} k={j}>{Ow(t, { x: 390, y: 1840, s: 1.45, fat: 1 - 0.18 * ramp(t, M.dhekur1, M.dhekur1 + 0.4), open: o, face: "shock", gaze: 0.8, gazeY: -0.5, words: 4, knocks: [] })}</Sq><Flying t={t} at={M.dhekur1} from={[420, 1120]} to={[800 + 560 * ramp(t, LE("O2") - 0.1, M.murgi), 830 - 330 * ramp(t, LE("O2") - 0.1, M.murgi)]} d={1.1} s={1.6} icon={ITag} /></g>,
  };
};
const hen = (t: number): Shot => {
  const see = t > LE("M1") - 0.9;
  return { cam: push({ x: 540, y: 1000, z: 1.0 }, t, M.murgi, M.lajuk, 0.06), world: <g><rect x={-400} y={-400} width={1900} height={2700} fill="#6b4030" /><g stroke="#4c2c20" strokeWidth={10} fill="none">{[60, 190, 900, 1020].map((x, i) => <path key={x} d={`M${x} -100 Q${x + (i % 2 ? 40 : -40)} 900 ${x} 2100`} />)}</g><Round at={[540, 1160]} s={2.4} id="hen" lit><SareeHen x={-14} y={258} s={0.98} seed={4} frame={t * FPS} mouth={mouthOf(t, "hen")} face={see ? "sad" : "shock"} gaze={see ? 0.9 : -0.7} gazeY={see ? -0.3 : 0} tag={1} /></Round></g> };
};

/* ---------- why he swallowed it ---------- */
const shy = (t: number): Shot => { const a = owlAt(0.8); return { cam: push({ x: 540, y: 960, z: 1.0 }, t, M.lajuk, M.bhab, 0.06), world: <g><Clinic window={[180, 560]} ws={0.8} shelf={null} lamp={[880, 520]} /><Bed at={[540, 1840]} w={1100} />{Ow(t, { x: 540, y: 1860, s: 1.72, fat: 0.8, face: "sad", gaze: 0.7, gazeY: 0.7, tilt: 7, words: 4, feet: false, over: true, l: [-96, a.hy + 110], r: [150, a.hy + 120] })}</g> }; };
const Yard: React.FC = () => <g><Sky time="day" h={900} /><rect x={-300} y={900} width={1700} height={1400} fill="#cfe08a" /><path d="M-300 900 H1400" stroke={INK} strokeWidth={9} /></g>;
const thatDay = (t: number): Shot => ({
  cam: push({ x: 540, y: 1000, z: 1.0 }, t, M.bhab, M.gile, 0.05),
  world: <g><Yard /><SareeHen x={760 - 130 * lin(t, M.bhab, M.gile)} y={1720 - hop(t, 7, 12)} s={1.6} seed={4} frame={t * FPS} face="happy" stride={10} tag={1.15} />{Ow(t, { x: 245, y: 1740, s: 1.2, fat: 0, open: t < M.bhab + 1 ? 0.7 : 0, face: t < M.bhab + 1 ? "shock" : "sad", gaze: 0.9, gazeY: t < M.bhab + 1 ? 0 : 0.6 })}</g>,
});
const gulped = (t: number): Shot => {
  const g = LE("O3") + 0.1, u = ramp(t, M.gile + 0.2, g), k = jolt(t, g, 0.07);
  return { cam: push({ x: 540, y: 1000, z: 1.0 }, t, M.gile, M.gilen, 0.05), world: <g><Yard /><Sq x={540} y={1850} k={k}>{Ow(t, { x: 540, y: 1850, s: 2.2, fat: 0.28 * ramp(t, g, g + 0.3), open: t < g - 0.05 ? 0.9 : 0, face: t < g ? "shock" : "sad", gaze: 0, gazeY: t < g ? 0.4 : 0.9, words: t > g + 0.1 ? 1 : 0 })}</Sq>{t < g && <Word at={[540 + 300 * (1 - u), 1215 - 130 * Math.sin(Math.PI * u) - 260 * (1 - u)]} s={1.15 - 0.95 * u} r={-20 * u} icon={ITag} w={230} gaze={-0.9} frame={t * 120} />}</g> };
};
const shoutsIt = (t: number): Shot => ({
  cam: push({ x: 540, y: 1000, z: 1.0 }, t, M.gilen, M.board, 0.06),
  world: <g><Clinic window={null} shelf={[240, 480]} lamp={[640, 400]} />{Do(t, { x: 300, y: 1840, s: 1.6, open: 0, face: "flat", gaze: 0.9, gazeY: 0.5 })}{Fr(t, { x: 800, y: 1840 - hop(t, 9, 20), s: 1.35, face: "shock", gaze: -0.8, gazeY: -0.6, l: [-70, -330], r: [160, -250 + wave(t, 15, 20)] })}</g>,
});
const teaches = (t: number): Shot => {
  const n = t > M.pet + 0.1 ? 2 : t > M.batash + 0.1 ? 1 : 0, r: P = n === 2 ? [180, -440] : n === 1 ? [190, -590] : [150, -420];
  return { cam: push({ x: 540, y: 960, z: 1.0 }, t, M.board, M.laf0, 0.05), world: <g><Clinic window={null} shelf={null} lamp={[120, 340]} cord={false} /><Board at={[672, 700]} s={1.12} n={n} />{Do(t, { x: 270, y: 1850, s: 1.4, hold: false, over: true, face: "flat", gaze: t > M.soja ? 0 : 0.8, r, tilt: t > M.soja ? 0 : -3 })}{Ow(t, { x: 800, y: 1840, s: 1.05, fat: 0.8, open: 0, face: n === 2 ? "shock" : "flat", gaze: -0.4, gazeY: n === 2 ? 0.9 : -0.9, words: 4, knocks: [] })}</g> };
};

/* ---------- everything comes out ---------- */
const jump = (t: number): Shot => {
  const a = M.laf - 0.55, u = lin(t, a, M.laf), on = t >= M.laf, s = jolt(t, M.laf, 0.2, 13), [sx, sy] = shake(t, M.laf, 18), fx = 130 + 260 * u, fy = on ? 1180 + hop(t - M.laf, 7, 60) * -1 : 1860 - 680 * u - Math.sin(Math.PI * u) * 330;
  return {
    cam: { x: 540 + sx, y: 960 + sy, z: 1.0 },
    world: <g><Clinic window={[900, 600]} ws={0.7} shelf={null} lamp={[150, 520]} cord={false} /><Bed at={[620, 1690]} w={900} /><Sq x={640} y={1700} k={s}>{Ow(t, { x: 660, y: 1705, s: 1.3, fat: 0.82, open: t > M.dhekur2 - 0.5 ? 1 : on ? 0.5 : 0, face: on ? "shock" : "flat", gaze: -0.8, gazeY: on ? 0.5 : 0, words: 4, feet: false, knocks: bumps(t, [M.laf + 0.1, M.laf + 0.4, M.laf + 0.7], 1) })}</Sq>{Fr(t, { x: fx, y: fy, s: 1.0, open: 0.4, face: "angry", gaze: 0.5, l: [-150, on ? -110 : -300], r: [150, on ? -110 : -300] })}<Pow t={t} at={M.laf} x={470} y={1180} s={1.8} /></g>,
  };
};
const spray = (t: number): Shot => {
  const a = M.dhekur2, from: P = [540, 1180];
  return {
    cam: push({ x: 540, y: 960, z: 1.0 }, t, a, M.para, 0.06),
    world: <g><Burst a="#8a4fb0" b="#995fbf" t={t} cy={1180} />{Ow(t, { x: 540 + wave(t, 44, 5), y: 1930, s: 1.45, fat: 0.82 - 0.3 * lin(t, a, M.para), open: Math.max(0.7, mouthOf(t, "owl")), face: "shock", gaze: 0, gazeY: -0.3, words: 3, l: [-330, -430 + wave(t, 19, 20)], r: [330, -430 - wave(t, 19, 20)] })}
      <Flying t={t} at={a + 0.05} from={from} to={[225, 760]} d={0.9} s={1.15} icon={IArrow} /><Flying t={t} at={a + 0.45} from={from} to={[845, 690]} d={0.9} s={1.15} icon={ILeaf} c="#ffe9a8" /><Flying t={t} at={a + 0.9} from={from} to={[530, 470]} d={0.9} s={1.15} icon={ISalt} c="#ffd9d2" /><Flying t={t} at={a + 1.4} from={from} to={[200, 320]} d={0.9} s={1.0} icon={ITag} c="#d5efc0" /><Flying t={t} at={a + 1.75} from={from} to={[900, 290]} d={0.9} s={1.0} icon={ICoin} /></g>,
  };
};
const village = (t: number): Shot => {
  const a = M.para, f = (k: AnimalProps["kind"], i: number, y = 250, s = 1) => <Animal key={i} kind={k} x={0} y={y} s={s} seed={i} frame={t * FPS} face="shock" gaze={i < 3 ? 0.9 : -0.9} />;
  return { cam: push({ x: 530, y: 1080, z: 1.0 }, t, a, M.moru, 0.08), world: <g><Village lit={[0, 3, 1, 4, 2, 5].map((o) => t > a + 0.05 + 0.17 * o)} faces={[f("duck", 0), f("rabbit", 1), f("goat", 2), f("quail", 3, 170), f("hen", 4), f("chick", 5, 130)]} /><Flying t={t + 0.4} at={a} from={[520, 1900]} to={[520, 300]} d={1.5} s={1.0} icon={IArrow} /><Flying t={t + 0.2} at={a} from={[480, 1950]} to={[590, 700]} d={1.5} s={0.85} icon={ILeaf} c="#ffe9a8" /><Flying t={t} at={a} from={[540, 2000]} to={[500, 1100]} d={1.4} s={0.85} icon={ISalt} c="#ffd9d2" /></g> };
};
const desert = (t: number): Shot => {
  const stop = t > M.moru + 0.85, x = 300 + 130 * lin(t, M.moru, M.moru + 0.85);
  return { cam: push({ x: 540, y: 960, z: 1.0 }, t, M.moru, M.shak, 0.06), world: <g><Desert /><Tortoise x={x} y={1800 - (stop ? 0 : hop(t, 5, 12))} s={1.6} keyless frame={t * FPS} seed={6} stride={stop ? 0 : 14} face={stop ? "shock" : "smile"} mouth={mouthOf(t, "tortoise")} gaze={0.8} gazeY={stop ? -0.6 : 0} r={[170, -130]} front={<Suitcase at={[186, -118]} s={1} />} /><Flying t={t} at={M.moru + 0.1} from={[1300, 600]} to={[800, 930]} d={0.8} s={1.3} icon={IArrow} /></g> };
};
const spinach = (t: number): Shot => ({
  cam: push({ x: 540, y: 1000, z: 1.0 }, t, M.shak, M.chini, 0.07),
  world: <g><Burst a="#4f9fd0" b="#60aedb" t={t} cy={1100} />{An(t, { kind: "rabbit", x: 540, y: 2010, s: 2.1, seed: 2, face: t > L("O5") + 0.7 ? "shock" : "happy", mouth: 0.75, gaze: -0.5, gazeY: 0.5 })}<g transform="translate(556 1376) scale(.8)" {...J}><path d="M-34 4 Q-26 -30 24 -26 Q30 14 -34 4Z" fill="#2f9a45" strokeWidth={8} /></g><Flying t={t} at={M.shak} from={[1250, 500]} to={[880, 800]} d={0.7} s={1.0} icon={ILeaf} c="#ffe9a8" /></g>,
});
const tea = (t: number): Shot => {
  const sp = lin(t, M.phu, M.phu + 1.1), spit = t > M.phu;
  return {
    cam: push({ x: 540, y: 1000, z: 1.0 }, t, M.chini, M.gola0, 0.05),
    world: <g><Burst a="#e0675a" b="#e97a6c" t={t} cy={1100} />{An(t, { kind: "duck", x: 430, y: 1960, s: 2.0, seed: 3, face: spit ? "shock" : t > M.chini + 0.5 ? "shock" : "happy", mouth: spit && sp < 1 ? 1 : 0, gaze: spit ? 0.6 : 0.8, gazeY: 0.3, r: spit ? [150, -130] : [70, -260] })}
      {spit && sp < 1 && Array.from({ length: 26 }, (_, i) => { const d = (i % 9) / 9 * 0.35, u = Math.max(0, Math.min(1, sp * 1.5 - d)); return u > 0 && u < 1 ? <circle key={i} cx={450 + u * (430 + (i % 5) * 60)} cy={1240 - Math.sin(Math.PI * u) * (180 + (i % 7) * 55) + u * 260} r={12 + (i % 4) * 6} fill="#c9783a" stroke={INK} strokeWidth={6} /> : null; })}
      <g transform={`translate(${spit ? 745 : 590} ${spit ? 1700 : 1400})`} {...J}><path d="M-70 -46 L-54 56 Q0 74 54 56 L70 -46Z" fill="#fffaf0" strokeWidth={10} /><path d="M66 -24 Q112 -20 96 16 Q84 40 58 30" fill="none" strokeWidth={12} /><ellipse cy={-46} rx={70} ry={17} fill="#a85a28" strokeWidth={9} /><path d="M-60 8 Q0 26 60 8" stroke="#e23d3d" strokeWidth={10} fill="none" /></g>
      <Flying t={t} at={M.chini - 0.4} from={[1250, 500]} to={[840, 830]} d={0.7} s={1.1} icon={ISalt} c="#ffd9d2" /></g>,
  };
};

/* ---------- one is stuck ---------- */
const stuck = (t: number): Shot => ({
  cam: push({ x: 540, y: 980, z: 1.0 }, t, M.gola0, M.na, 0.07),
  world: <g><Clinic window={null} shelf={null} lamp={[900, 540]} dark={0.12} /><Bed at={[660, 1690]} w={820} />{Ow(t, { x: 690, y: 1705, s: 1.35, fat: 0.55 + 0.1 * lin(t, M.gola0, M.na), open: 0, face: t > M.boro ? "sad" : "shock", gaze: t > M.boro ? 0.8 : -0.4, gazeY: 0.5, big: true, feet: false, knocks: bumps(t) })}{Fr(t, { x: 230, y: 1860, s: 1.3, face: "shock", gaze: 0.9, gazeY: -0.3, l: [-130, -110], r: [170, -290 + wave(t, 15, 10)] })}</g>,
});
const never = (t: number): Shot => { const a = owlAt(0.66); return { cam: push({ x: 540, y: 960, z: 1.0 }, t, M.na, M.ure, 0.08), world: <g><Burst a="#3b4a9c" b="#4555a8" t={t} cy={1150} />{Ow(t, { x: 540 + wave(t, 40, 4), y: 1830, s: 2.1, fat: 0.66, face: "shock", gaze: wave(t, 7, 0.8), big: true, over: true, tilt: wave(t, 11, 5), l: [-64, a.hy + 78], r: [64, a.hy + 78], knocks: [] })}</g> }; };
/** the owl's height while he floats up to the ceiling (feet, world) */
const floatY = (t: number) => 1700 - 650 * ramp(t, M.ure + 0.25, M.ure + 1.55) + (t > M.ure + 1.55 ? wave(t, 2.4, 9) - 26 * Math.exp(-(t - M.ure - 1.55) * 5) * Math.sin((t - M.ure - 1.55) * 16) : 0);
const Aloft = (t: number, point: boolean) => {
  const y = floatY(t), fat = 0.66 + 0.34 * ramp(t, M.ure, M.ure + 1.0), a = owlAt(fat), hang = y < 1450, k = 1 - ramp(y, 1450, 1560);
  return (
    <g><Clinic lamp={[110, 760]} cord={false} window={[900, 1240]} ws={0.75} shelf={null} floor={1660} /><rect x={-900} y={-1300} width={2900} height={1490} fill="#4a2a20" stroke={INK} strokeWidth={10} /><path d="M-900 110 H2000 M-900 -60 H2000" stroke="#33190f" strokeWidth={8} />
      <Bed at={[570, 1700]} w={720} />{Ow(t, { x: 560, y, s: 1.2, fat, open: point ? undefined : 0, face: "shock", gaze: point ? -0.9 : wave(t, 5, 0.8), gazeY: 0.9, big: true, over: true, l: point ? [-300, a.by + 190] : [-64, a.hy + 74], r: [64, a.hy + 74], knocks: bumps(t) })}
      {Fr(t, { x: 565 + (hang ? wave(t, 3, 12) : 0), y: hang ? y + 420 : 1870, s: 0.95, face: "shock", gazeY: -0.9, l: [-112, -110 - 325 * k], r: [102, -110 - 325 * k], lean: hang ? wave(t, 3, 5) : 0, stride: hang ? 24 : 0 })}{Do(t, { x: 165, y: 1890, s: 0.88, open: 0, face: "flat", gaze: 0.6, gazeY: -0.9 })}</g>
  );
};
const rises = (t: number): Shot => { const [sx, sy] = shake(t, M.ure + 1.55, 14); return { cam: { x: 540 + sx, y: 960 + sy, z: 1.0 }, world: Aloft(t, false) }; };
const whose = (t: number): Shot => ({ cam: push({ x: 600, y: 1230, z: 1.36 }, t, M.kar, M.onar, 0.05), world: Aloft(t, false) });
const his = (t: number): Shot => ({ cam: push({ x: 520, y: 430, z: 1.35 }, t, M.onar, M.buk, 0.06), world: Aloft(t, true) });
const mine = (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.0 }, t, M.buk, M.bolle, 0.06),
  world: <g><Clinic window={null} shelf={[860, 1230]} lamp={[900, 560]} />{Do(t, { x: 370, y: 2130, s: 2.0, hold: false, over: true, face: t > M.bole ? "flat" : "shock", gaze: 0.6, gazeY: -0.8, r: [30, -290], l: [-136, -230] })}</g>,
});
const biggest = (t: number): Shot => {
  const d = M.dhekur3, big = jolt(t, d, 0.1), [sx, sy] = shake(t, d, 20);
  return {
    cam: { x: 540 + sx, y: 960 + sy, z: 1.0 + 0.05 * lin(t, d, M.nol) },
    world: <g><Burst a="#c23b4e" b="#d14b5e" t={t} cy={1180} /><Sq x={420} y={1850} k={big}>{Ow(t, { x: 400, y: 1850, s: 1.4, fat: 1 - 0.95 * ramp(t, d, d + 1.1), open: t < L("O8") ? (t > d - 0.5 ? 1 : 0.2) : undefined, face: "shock", gaze: 0.7, gazeY: -0.3, big: t < d, l: [-300 + 120 * ramp(t, d, d + 1.1), -260], r: [300 - 120 * ramp(t, d, d + 1.1), -260], knocks: [] })}</Sq>{t > d && <Flying t={t} at={d} from={[480, 1060]} to={[735, 800]} d={0.9} s={1.65} icon={IEar} c="#ffe9a8" />}</g>,
  };
};
const tips = (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.0 }, t, M.nol, M.ki, 0.14),
  world: <g><Clinic window={null} shelf={null} lamp={[130, 330]} dark={0.2} />{Do(t, { x: 720, y: 2180, s: 3.5, hold: false, open: 0 })}<g opacity={0.5 + 0.5 * Math.sin(t * 7)} fill="none" stroke="#ffe14a" strokeWidth={13} strokeDasharray="30 22">{[398, 629].map((x) => <circle key={x} cx={x} cy={1116} r={92} />)}</g></g>,
});
const whatSaid = (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.0 }, t, M.ki, M.chup, 0.05),
  world: <g><Clinic window={[880, 560]} ws={0.8} shelf={null} lamp={[560, 330]} />{Do(t, { x: 360, y: 2100, s: 2.0, hold: false, over: true, face: "shock", gaze: 0.9, gazeY: 0.3, tilt: 10, lean: 3, l: [-62, -615] })}</g>,
});
const silence = (t: number): Shot => ({
  cam: push({ x: 540, y: 1040, z: 1.02 }, t, M.chup, M.jani, 0.06),
  world: <g><Clinic window={[900, 800]} ws={0.8} shelf={[250, 560]} lamp={[560, 520]} floor={1560} dark={0.12} />{Do(t, { x: 300, y: 1830, s: 1.45, open: 0, hold: false, face: "flat", gaze: 0.8, gazeY: 0.5 })}{Ow(t, { x: 860, y: 1800, s: 1.05, fat: 0.05, open: 0, face: "sad", gaze: -0.7, gazeY: 0.5 })}{Fr(t, { x: 610, y: 1870, s: 0.85, open: 0, face: "sad", gaze: 0, gazeY: 0.9, gola: 0.35, tilt: 5 })}</g>,
});
const confess = (t: number): Shot => {
  const p = t > M.botam, u = lin(t, M.botam, M.botam + 0.7);
  return {
    cam: push({ x: 540, y: 960, z: 1.0 }, t, M.jani, M.ke, 0.06),
    world: <g><Clinic window={null} shelf={null} lamp={[880, 520]} dark={0.22} />{Do(t, { x: 430, y: 2010, s: 1.8, hold: false, pop: p, face: "sad", gaze: t > M.lojja ? 0.2 : 0.5, gazeY: 0.9, tilt: 9 })}{p && u < 1 && <g transform={`translate(${430 + 560 * u} ${1580 - 420 * Math.sin(Math.PI * u * 0.8) + 250 * u}) rotate(${u * 700})`} {...J}><circle r={27} fill="#3f8fd0" strokeWidth={9} /><path d="M-8 0 h1 M8 0 h1" strokeWidth={9} /></g>}<Pow t={t} at={M.botam} x={430} y={1580} s={0.9} /></g>,
  };
};
const empty = (t: number): Shot => ({
  cam: push({ x: 540, y: 980, z: 1.0 }, t, M.ke - 0.1, M.pata, 0.05),
  world: <g><Clinic window={[220, 640]} ws={0.9} shelf={null} lamp={[640, 430]} floor={1500} dark={0.28} /><Bed at={[370, 1560]} w={600} /><g {...J} fill="none" opacity={0.8}><path d="M100 1740 Q170 1660 240 1740 M100 1740 L170 1640 L240 1740 M170 1640 V1720" stroke="#fff" strokeWidth={6} /></g>{Do(t, { x: 800, y: 1830, s: 1.4, flip: true, hold: false, pop: true, face: "sad", gaze: 0.8, gazeY: 0.7, tilt: 10 })}</g>,
});

/* ---------- the leaf cone ---------- */
const rolls = (t: number): Shot => ({
  cam: push({ x: 540, y: 1000, z: 1.0 }, t, M.pata, M.chonga, 0.05),
  world: <g><Clinic window={[210, 620]} ws={0.8} shelf={null} lamp={[860, 480]} dark={0.16} />{Ow(t, { x: 540, y: 1850, s: 2.0, fat: 0, open: 0, face: "smile", gaze: 0, gazeY: 0.9, over: true, l: [-60, -130], r: [90, -150] })}<LeafCone at={[440, 1620]} s={0.5 + 0.9 * pop(t, M.pata + 0.15, 10)} r={-18 + 30 * ramp(t, M.pata + 0.2, M.pata + 1.0)} /></g>,
});
const spoken = (t: number): Shot => {
  const h = t > M.hashi;
  return {
    cam: push({ x: 540, y: 1000, z: 1.0 }, t, M.chonga, M.phule, 0.08),
    world: <g><Clinic lamp={[700, 420]} window={[860, 760]} ws={0.8} shelf={null} dark={0.2} floor={1560} />{Do(t, { x: 412, y: 1840, s: 1.4, flip: true, pop: true, hold: false, open: 0, face: h ? "happy" : "shock", gaze: -0.9, gazeY: 0.3, tilt: h ? -4 : 0 })}<Stool at={[880, 1560]} s={1.1} />{Ow(t, { x: 880, y: 1565, s: 1.2, fat: 0, face: h ? "happy" : "smile", gaze: -0.9, gazeY: -0.4, over: true, l: [-165, -250] })}<LeafCone at={[503, 935]} s={1.15} r={38} />{h && [[190, 620], [600, 640], [250, 1120]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={1.8 * hop(t + i * 0.4, 3, 1)} c="#ffe9a8" />)}</g>,
  };
};

/* ---------- the last jab ---------- */
const swells = (t: number): Shot => {
  const g = 0.3 + 0.7 * ramp(t, M.phule, M.betaal);
  return { cam: push({ x: 540, y: 1000, z: 1.0 }, t, M.phule, M.betaal, 0.06), world: <g><Clinic window={[880, 560]} ws={0.75} shelf={null} lamp={[300, 460]} floor={1560} />{Ow(t, { x: 285, y: 1810, s: 1.3, fat: 0, face: "flat", gaze: 0.9, gazeY: 0.2, tilt: 7 })}{Fr(t, { x: 740, y: 1840, s: 1.6, open: 0, face: "shock", gaze: -0.6 + 0.3 * Math.sin(t * 5), gola: g + (t > LE("O10") ? wave(t, 20, 0.03) : 0) })}</g> };
};
const salary = (t: number): Shot => {
  const d = M.dhekur4, o = t > d - 0.5 && t < L("B8") ? 1 : undefined;
  return { cam: push({ x: 540, y: 960, z: 1.0 }, t, M.betaal, M.namay, 0.07), world: <g><Burst a="#e8a53a" b="#f0b54e" t={t} cy={1200} />{Fr(t, { x: 540 + (t < d ? wave(t, 42, 5) : 0), y: 1830, s: 1.95, open: o, face: t < d ? "shock" : "angry", gaze: -0.5, gola: 1 - 0.94 * ramp(t, d - 0.1, d + 0.5), ...(t > d ? YELL(t) : {}) })}<Flying t={t} at={d} from={[560, 1260]} to={[830, 740]} d={0.9} s={1.3} icon={ICoin} /></g> };
};
const deaf = (t: number): Shot => {
  const u = ramp(t, M.namay + 0.1, M.namay + 0.9), e = t > LE("D8") + 0.1;
  return { cam: push({ x: 540, y: 960, z: 1.0 }, t, M.namay, M.loop, 0.06), world: <g><Clinic window={null} shelf={[880, 620]} lamp={[130, 620]} cord={false} floor={1620} />{Do(t, { x: 340, y: 2060, s: 1.85, hold: false, over: true, pop: true, face: e ? "happy" : "flat", gaze: -0.9 + 1.2 * u, gazeY: -0.7 * u, r: [70 + 90 * u, -560 + 330 * u] })}<LeafCone at={[440 + 170 * u, 920 + 660 * u]} s={1.0} r={38 - 70 * u} />{Fr(t, { x: 905, y: 1880, s: 0.85, open: 0, face: "flat", gaze: -0.3, gola: 0.12 + 0.35 * ramp(t, M.shunte + 0.3, M.loop) })}</g> };
};

/* ---------- again ---------- */
const AV: React.FC<{ id: string; x: number; y: number; r: number; bg: string; s: number; children: React.ReactNode }> = ({ id, x, y, r, bg, s, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} /><g clipPath={`url(#${id})`}>{children}</g><circle r={r} fill="none" stroke={INK} strokeWidth={10} /></g>;
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return hook(0); // back to the first frame: the loop
  const a = M.loop, g = 0.15 + 0.85 * ramp(t, a + 2.2, a + 3.4), [sx, sy] = shake(t, a + 3.4, 14);
  return {
    cam: { x: 540 + sx, y: 960 + sy, z: 1 },
    world: <g><Burst a="#1f6a78" b="#2a7a88" t={t} cy={1000} /><AV id="po" x={540} y={930} r={280} bg="#ffd98a" s={pop(t, a + 0.1, 10)}>{Ow(t, { x: 0, y: 400, s: 1.22, fat: 0, open: 0, face: "happy" })}</AV><AV id="pd" x={290} y={1400 + wave(t, 2, 6)} r={185} bg="#d5efc0" s={pop(t, a + 0.25, 10)}>{Do(t, { x: -50, y: 800, s: 1.25, hold: false, open: 0, face: "flat", gaze: 0.9 })}</AV><AV id="pf" x={790} y={1400 + wave(t + 1, 2, 6)} r={185} bg="#bfe6f5" s={pop(t, a + 0.37, 10)}>{Fr(t, { x: 0, y: 245, s: 1.0, open: 0, face: "shock", gaze: -0.8, gola: g })}</AV></g>,
    over: (
      <>
        <div style={{ position: "absolute", top: 170, width: 1080, textAlign: "center", fontSize: 108, fontWeight: 700, lineHeight: 1.24, transform: `rotate(-2deg) scale(${pop(t, a, 9)})`, ...outlined("#fff", 24) }}>কোন <span style={outlined("#ffd62e", 24)}>কথাটা</span><br />গিলে বসে আছেন?</div>
        <div style={{ position: "absolute", top: 1650, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 72, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে লিখুন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [M.listen - 0.1, listen], [M.belly1, belly(M.belly1, M.exam, 5)], [M.exam, exam], [M.khaini, weak], [M.hum, khichuri], [M.khanni, notEaten], [M.taito, calmDoc],
  [M.poster, lost], [M.belly2, belly(M.belly2, M.shunlen, 5)], [M.shunlen, inside], [M.balti - 0.05, arrives], [M.khushi, fan],
  [M.thabra0, slapShot], [M.dhekur1 - 0.3, burp1], [M.murgi, hen], [M.lajuk, shy], [M.bhab - 0.1, thatDay], [M.gile - 0.1, gulped], [M.gilen, shoutsIt], [M.board, teaches],
  [M.laf0, jump], [M.dhekur2, spray], [M.para, village], [M.moru, desert], [M.shak, spinach], [M.chini - 0.4, tea],
  [M.gola0, stuck], [M.na, never], [M.ure, rises], [M.kar, whose], [M.onar, his], [M.buk, mine], [M.bolle, biggest], [M.nol, tips], [M.ki, whatSaid], [M.chup, silence],
  [M.jani, confess], [M.ke - 0.1, empty], [M.pata, rolls], [M.chonga, spoken], [M.phule, swells], [M.betaal, salary], [M.namay, deaf], [M.loop, endCard],
];

/* ---------- overlay text ---------- */
function outlined(fill: string, stroke: number): React.CSSProperties {
  return { color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" };
}
const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const up = 60;
  const s = pop(t, w.a - 0.03, w.soft ? 14 : 9), shake = Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 130 - up, width: 1080, height: 520, opacity: 0.55, background: "radial-gradient(ellipse 60% 50% at 50% 50%, #0b0f2499 0%, #0b0f2444 55%, transparent 80%)" }} />
      <div style={{ position: "absolute", top: 375 - up, left: 10, width: 1060, textAlign: "center", whiteSpace: "pre-line", fontSize: w.size, lineHeight: 1.18, fontWeight: 700, transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${interpolate(s, [0, 1], [1.3, 1])})`, ...outlined("#fff", 26) }}>
        {w.text.split(/(\*[^*]+\*)/).map((p, i) => <span key={i} style={p.startsWith("*") ? outlined("#ffd62e", 26) : undefined}>{p.replace(/\*/g, "")}</span>)}
      </div>
    </>
  );
};
/** when we are, once per scene */
const Sign: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.sign.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const k = Math.min(pop(t, w.a, 13), 1 - ramp(t, w.b - 0.3, w.b));
  return <div style={{ position: "absolute", top: 150, left: 540, transform: `translateX(-50%) translateY(${(1 - k) * -420}px)`, background: "#fffdf5", color: INK, border: `9px solid ${INK}`, borderRadius: 30, padding: "4px 52px 18px", fontSize: 88, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0004" }}>{w.text}</div>;
};

export const PeteVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const idx = SHOTS.reduce((best, [a], i) => (t >= a ? i : best), 0);
  const [a0, make] = SHOTS[idx];
  const { cam, world, over } = make(t);
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#1a2048" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 ${960}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{world}</g>
      </svg>
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #1a1a3040" }} />
      {over}
      <BigWords t={t} />
      <Sign t={t} />
      {a0 > 0 && t - a0 < 0.08 && <AbsoluteFill style={{ background: "#fff", opacity: 0.18 * (1 - (t - a0) / 0.08) }} />}
      <Audio src={staticFile("pete/mix.wav")} />
    </AbsoluteFill>
  );
};
