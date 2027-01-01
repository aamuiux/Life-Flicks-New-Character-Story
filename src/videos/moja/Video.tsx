// "আমি তো মজা করলাম": every joke of the porcupine shoots one quill into somebody, until he has none left.
// All timing comes from story/moja_korlam/build.py (timing.json). World coordinates are the 1080 x 1920 frame itself (camera FULL).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, INK, LOOKS, P } from "../dorji/chars";
import { Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Animal, AnimalProps, FoxShadow, J } from "../apon/chars";
import { Lamp, Sky } from "../apon/set";
import { InRabbit, InRooster, InTortoise, PalProps, Patches, Porcupine, Quill, QuillShadow, Rooster, Stuck, Tortoise } from "./chars";
import { CottonSun, Home, Mirror } from "./set";
import timing from "./timing.json";

const FPS = 60;
export const MOJA_FRAMES = timing.total;
const END = timing.total / FPS;
const { jh: JH, ...M } = timing.mark;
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
type An = Omit<AnimalProps, "kind" | "frame" | "mouth"> & { open?: number };
type Pal = Omit<PalProps, "frame" | "mouth"> & { open?: number };
const Ra = (t: number, { open, n = 0, ...p }: An & { n?: number }) => <Animal seed={2} {...p} kind="rabbit" frame={t * FPS} mouth={open ?? mouthOf(t, "rabbit")} front={<>{n > 0 && <InRabbit n={n} />}{p.front}</>} />;
const Go = (t: number, { open, ...p }: An) => <Animal seed={3} {...p} kind="goat" frame={t * FPS} mouth={open ?? mouthOf(t, "goat")} />;
const Fo = (t: number, { open, ...p }: An) => <Animal seed={1} hurt {...p} kind="fox" frame={t * FPS} mouth={open ?? mouthOf(t, "fox")} />;
const Po = (t: number, { open, ...p }: Pal & { q?: number; puff?: number; over?: boolean }) => <Porcupine seed={4} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "porcupine")} />;
const Ro = (t: number, { open, n = 0, ...p }: Pal & { n?: number }) => <Rooster seed={5} {...p} frame={t * FPS} mouth={open ?? 0} front={<>{n > 0 && <InRooster n={n} />}{p.front}</>} />;
const To = (t: number, { open, n = 0, ...p }: Pal & { n?: number; hide?: number }) => <Tortoise seed={6} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, "tortoise")} front={<>{n > 0 && <InTortoise n={n} />}{p.front}</>} />;
/** a clock that keeps the eyes shut: asleep */
const asleep = (seed: number) => ((205 - seed * 61) % 210 + 210) % 210 / FPS;
const ha = (t: number, k = 0) => 0.25 + 0.6 * hop(t + k, 10, 1);
const BEG = { l: [-50, -190] as P, r: [50, -190] as P };
const UPP = { l: [-150, -330] as P, r: [150, -330] as P };
const Burst: React.FC<{ a: string; b: string; t: number; cy?: number }> = ({ a, b, t, cy = 1250 }) => <Sunburst a={a} b={b} frame={t * FPS} cy={cy} />;
const Veil: React.FC<{ c?: string; o: number }> = ({ c = "#0b0f38", o }) => (o > 0.01 ? <rect x={-700} y={-700} width={2500} height={3400} fill={c} opacity={o} /> : null);
const Zs: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g {...J} fill="none">{[0, 1, 2].map((i) => { const u = (t * 0.45 + i / 3) % 1; return <path key={i} d="M-16 -18 H16 L-16 18 H16" transform={`translate(${x + 70 * u} ${y - 150 * u}) scale(${0.6 + 0.8 * u})`} stroke="#fff" strokeWidth={9} opacity={Math.sin(Math.PI * u)} />; })}</g>;
const Sweat: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g {...J}>{[0, 1, 2].map((i) => { const u = (t * 0.9 + i / 3) % 1; return <path key={i} d="M0 -20 q-15 24 0 34 q15 -10 0 -34Z" transform={`translate(${x + (i - 1) * 46} ${y + u * 90}) scale(1.3)`} fill="#8fd6ff" strokeWidth={5} opacity={1 - u * u} />; })}</g>;
const Puff: React.FC<{ x: number; y: number; u: number; s?: number; c?: string }> = ({ x, y, u, s = 1, c = "#dfe4f4" }) => (u <= 0 || u >= 1 ? null : <g opacity={1 - u}>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={x + Math.cos(i * 1.05) * 130 * u * s} cy={y + Math.sin(i * 1.05) * 80 * u * s} r={(34 + (i % 3) * 10) * (0.5 + u * 0.7) * s} fill={c} stroke={INK} strokeWidth={6} />)}</g>);
/** what somebody pictures in their head */
const Bubble: React.FC<{ id: string; x: number; y: number; r: number; s: number; bg: string; to: P; children: React.ReactNode }> = ({ id, x, y, r, s, bg, to, children }) => (
  <g>{s > 0.05 && [0.42, 0.7, 0.9].map((u, i) => <circle key={u} cx={x + (to[0] - x) * (0.52 + u * 0.48)} cy={y + (to[1] - y) * (0.52 + u * 0.48)} r={(34 - i * 9) * Math.min(1, s)} fill="#fffdf6" stroke={INK} strokeWidth={8} />)}
    <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={r + 20} fill="#fffdf6" stroke={INK} strokeWidth={10} /><clipPath id={id}><circle r={r} /></clipPath><g clipPath={`url(#${id})`}><rect x={-r} y={-r} width={2 * r} height={2 * r} fill={bg} />{children}</g></g></g>
);
/** a quill in the air, tip first */
const Fly: React.FC<{ t: number; at: number; from: P; to: P; d?: number; L?: number; w?: number }> = ({ t, at, from, to, d = 0.3, L: len = 130, w = 16 }) => {
  const u = lin(t, at - d, at); if (u <= 0 || u >= 1) return null;
  const a = (Math.atan2(to[0] - from[0], from[1] - to[1]) * 180) / Math.PI, x = from[0] + (to[0] - from[0]) * u, y = from[1] + (to[1] - from[1]) * u - Math.sin(Math.PI * u) * 40;
  return <g>{[0.1, 0.2].map((k) => <path key={k} d={`M${x - (to[0] - from[0]) * k} ${y - (to[1] - from[1]) * k} L${x} ${y}`} stroke="#fff" strokeWidth={10} opacity={0.5} strokeLinecap="round" />)}<Quill x={x} y={y} r={a} L={len} w={w} /></g>;
};
const Pow: React.FC<{ t: number; at: number; x: number; y: number; s?: number; c?: string }> = ({ t, at, x, y, s = 1, c = "#ffe14a" }) => (t < at || t > at + 0.45 ? null : <g {...J} opacity={1 - lin(t, at + 0.25, at + 0.45)} transform={`translate(${x} ${y}) scale(${s * pop(t, at, 9)})`}>{[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <path key={r} d="M0 -62 V-112" transform={`rotate(${r})`} stroke={c} strokeWidth={17} />)}</g>);
const Room: React.FC = () => (
  <g><defs><linearGradient id="mroom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2a66" /><stop offset="1" stopColor="#4f4c96" /></linearGradient></defs><rect x={-400} y={-400} width={1900} height={2700} fill="url(#mroom)" /><rect x={-400} y={1500} width={1900} height={900} fill="#3b2f5c" /><path d="M-400 1500 H1500" stroke={INK} strokeWidth={9} />
    <g {...J}><rect x={110} y={250} width={360} height={430} rx={14} fill="#18204f" strokeWidth={34} /><rect x={110} y={250} width={360} height={430} rx={14} fill="none" stroke="#a8683a" strokeWidth={18} /><path d="M370 330 A62 62 0 1 1 318 412 A56 56 0 0 0 370 330Z" fill="#fff3c4" stroke="none" /><path d="M290 250 V680 M110 465 H470" strokeWidth={26} /><path d="M290 250 V680 M110 465 H470" stroke="#a8683a" strokeWidth={12} /></g></g>
);

/* ---------- hook ---------- */
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const q = (i: number, k: number) => 1 + k * (t >= HITS[i] && t < END - 0.45 ? Math.exp(-(t - HITS[i]) * 7) : 0);
  const w = (i: number, k: number, c: string, s: string) => <span style={{ display: "inline-block", transform: `scale(${q(i, k)})`, ...outlined(c, 28) }}>{s}</span>;
  return <div style={{ position: "absolute", left: 0, top: 70, width: 1080, textAlign: "center", fontWeight: 700, lineHeight: 1.2 }}><div style={{ fontSize: 150 }}>{w(0, 0.12, "#fff", "আমি")} {w(1, 0.12, "#fff", "তো")}</div><div style={{ fontSize: 184, marginTop: -22 }}>{w(2, 0.07, "#ffe14a", "মজা করলাম")}</div></div>;
};
const hook = (t: number): Shot => {
  const k = HITS.reduce((s, h, i) => (t >= h ? s + [0.6, 0.7, 1.2][i] * Math.exp(-(t - h) * 9) : s), 0), sh = wave(t, 42, 3);
  return {
    cam: { x: 540 + Math.sin(t * 95) * 9 * k, y: 960 + Math.cos(t * 80) * 9 * k, z: 1 + 0.05 * k },
    world: <g><Home time="night" gx={540} open={1} /><Lamp x={960} y={960} s={1.1} />{Go(t, { x: 540, y: 1400, s: 0.92, open: 0, face: "flat" })}{Ra(t, { x: 190, y: 1560, s: 1.0, open: 0, face: "sad", gaze: 0.6, n: 5 })}{Ro(t, { x: 870, y: 1590, s: 0.98, face: "sad", gaze: -0.6, n: 5 })}{To(t, { x: 205, y: 1890, s: 0.72, open: 0, face: "sad", gaze: 0.7, n: 5 })}{Po(t, { x: 570 + sh, y: 1870, s: 1.22, q: 0, open: 0, face: "shock", ...BEG })}</g>,
    over: <><AbsoluteFill style={{ background: "#fff", opacity: t >= HITS[2] && t < 5 ? 0.35 * Math.exp(-(t - HITS[2]) * 9) : 0 }} /><HookTitle t={t} /></>,
  };
};
const victim = (i: number, a: number, b: number) => (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.02 }, t, a, b, 0.06),
  world: <g><Home time="night" gx={[860, 220, 860][i]} /><Veil o={0.18} />{i === 0 ? Ra(t, { x: 540, y: 1990, s: 2.05, open: 0, face: "sad", gaze: wave(t, 2, 0.8), n: 5 }) : i === 1 ? Ro(t, { x: 530, y: 1990, s: 2.15, face: "sad", gaze: wave(t, 2, 0.8), n: 5 }) : To(t, { x: 540, y: 1960, s: 2.3, open: 0, face: "sad", gaze: wave(t, 2, 0.8), n: 5 })}</g>,
  over: <HookTitle t={99} />,
});
const naked = (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.01 }, t, M.shudhu, M.age, 0.07),
  world: <g><Home time="night" gx={900} open={1} /><Lamp x={110} y={980} s={1.2} />{Go(t, { x: 915, y: 1420, s: 0.9, open: 0, face: "flat", gaze: -0.8 })}{Po(t, { x: 430 + wave(t, 40, 3), y: 1950, s: 2.15, q: 0, open: 0, face: t > LE("N1") ? "sad" : "shock", gaze: wave(t, 3, 0.8), ...BEG })}<Sparkle x={330} y={985} s={2.2 * pop(t, M.shudhu + 0.9, 8) * (0.8 + 0.2 * Math.sin(t * 9))} c="#fff" /></g>,
});

/* ---------- before ---------- */
const before = (t: number): Shot => ({
  cam: push({ x: 540, y: 990, z: 1.03 }, t, M.age, M.shunto, 0.06),
  world: <g><Home gx={760} gs={1.3} open={1} through={<Animal kind="fox" seed={1} hurt x={260 - 230 * ramp(t, M.age + 0.5, M.age + 1.8)} y={-4} s={0.72} face={t > L("N2") + 1.3 ? "sad" : "sly"} gaze={-0.9} frame={t * FPS} />} />
    {Ra(t, { x: 200, y: 1640, s: 1.05, face: t > M.age + 1.9 ? "angry" : "smile", gaze: 0.9 })}{Ro(t, { x: 500, y: 1740, s: 1.05, face: t > M.age + 2.1 ? "angry" : "smile", gaze: 0.7 })}{To(t, { x: 830, y: 1830, s: 1.0, face: "smile", gaze: -0.3, gazeY: -0.6 })}</g>,
});
const hears = (t: number): Shot => {
  const k = pop(t, M.shunto + 0.25, 7);
  return { cam: push({ x: 540, y: 960, z: 1.03 }, t, M.shunto, M.dakto, 0.06), world: <g><Home gx={200} />{Ra(t, { x: 540, y: 1960, s: 1.95, ear: 40 - 32 * k + wave(t, 24, 1.5), face: k > 0.3 ? "shock" : "flat", gaze: 0.9 })}<g {...J} fill="none">{[0, 1, 2].map((i) => <path key={i} d={`M0 ${-60 - i * 34} A${70 + i * 42} ${70 + i * 42} 0 0 0 0 ${60 + i * 34}`} transform={`translate(${1010 - i * 62} 900)`} stroke="#fff" strokeWidth={15} opacity={((t * 2.4 - i / 3) % 1 + 1) % 1} />)}</g></g> };
};
const Notes: React.FC<{ t: number; at: number; x: number; y: number }> = ({ t, at, x, y }) => <g {...J}>{[-1, 1, -0.72, 0.78].map((d, i) => { const u = (t - at) * 0.9 - i * 0.12; return u <= 0 || u >= 1 ? null : <g key={i} transform={`translate(${x + d * (190 + 260 * u)} ${y - 380 * u}) scale(2) rotate(${d * 16})`} strokeWidth={6} opacity={1 - u * u}><path d="M10 14 V-50 Q16 -30 36 -26" fill="none" strokeWidth={9} /><ellipse cx={-4} cy={16} rx={17} ry={13} fill={["#ffe14a", "#fff", "#ff8fb0", "#8fe0ff"][i]} /></g>; })}</g>;
const crows = (t: number): Shot => { const k = ramp(t, M.dakto + 0.4, M.dakto + 0.62); return { cam: push({ x: 540, y: 960, z: 1.02 }, t, M.dakto, M.lagato, 0.08), world: <g><Burst a="#ffb84a" b="#ffc765" t={t} cy={1000} />{Ro(t, { x: 510, y: 1930, s: 2.0, open: k * (0.8 + 0.2 * hop(t, 20, 1)), face: "happy", tilt: -10 * k, l: [-190, -270 + wave(t, 18, 16)], r: [190, -270 - wave(t, 18, 16)] })}<Notes t={t} at={M.dakto + 0.62} x={520} y={900} /></g> }; };
const shuts = (t: number): Shot => {
  const u = ramp(t, M.lagato + 0.1, M.lagato + 0.95), [sx, sy] = shake(t, M.lagato + 0.95, 12);
  return { cam: { x: 540 + sx, y: 980 + sy, z: 1.04 }, world: <g><Home gx={700} gs={1.5} open={1 - u} through={<Animal kind="fox" seed={1} hurt x={20} y={-4} s={0.76} face="shock" mouth={0.5} frame={t * FPS} />} />{To(t, { x: 330 + 120 * u, y: 1700, s: 1.45, face: t > M.lagato + 1 ? "happy" : "smile", gaze: 0.9, lean: 10 * (1 - Math.abs(2 * u - 1)), stride: u < 1 ? 14 : 0, r: [150, -250] })}<Pow t={t} at={M.lagato + 0.95} x={700} y={960} s={1.3} /></g> };
};
const gloomy = (t: number): Shot => ({ cam: { x: 540, y: 960, z: 1.03 }, world: <g><Home time="dusk" gx={760} gs={1.2} />{Fo(t, { x: 640 - 620 * lin(t, M.gone, M.mojaru), y: 1760 - hop(t, 8, 12), s: 1.6, face: "sad", gaze: -0.8, gazeY: 0.6, stride: 14, l: [-90, -130], r: [90, -130] })}</g> });
const proud = (t: number): Shot => { const k = pop(t, M.mojaru, 10); return { cam: push({ x: 540, y: 980, z: 1.0 }, t, M.mojaru, M.j1, 0.07), world: <g><Burst a="#3fb0a0" b="#4fc0b0" t={t} cy={1250} />{Po(t, { x: 540, y: 1660 - hop(t, 5, 22), s: 1.84 * (0.85 + 0.15 * k), q: 1, face: "happy", open: ha(t), l: [-150, -290 + wave(t, 8, 14)], r: [150, -270 - wave(t, 8, 14)] })}{[[200, 900], [880, 860], [540, 640], [970, 1400], [110, 1420]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={1.9 * hop(t + i * 0.37, 3, 1)} c="#fff" />)}</g> }; };

/* ---------- the three jokes ---------- */
type V = { x: number; y: number; s: number; n?: number; face?: PalProps["face"]; gaze?: number; open?: number; l?: P; r?: P; lean?: number; tilt?: number };
const WHO3 = [Ra, Ro, To] as ((t: number, p: V) => React.ReactNode)[];
const two = (i: number, a: number, b: number) => (t: number): Shot => ({
  cam: push({ x: 540, y: 1000, z: 1.03 }, t, a, b, 0.05),
  world: <g><Home gx={[560, 850, 850][i]} />{WHO3[i](t, { x: 860, y: 1800, s: [1.28, 1.28, 1.25][i], open: 0, face: "smile", gaze: -0.9 })}{Po(t, { x: 320, y: 1790, s: 1.22, q: 1 - i * 0.05, face: "sly", gaze: 0.9, tilt: 5, r: [140, -290 + wave(t, 7, 16)] })}
    {i === 0 && <Bubble id="kite" x={540} y={800} r={232} s={pop(t, M.jhor - 0.05, 10)} bg="#8fdcf7" to={[350, 1180]}><path d="M-220 -40 h90 q30 0 24 -26 M90 130 h100 q30 0 24 -26" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" /><path d={`M${20 + wave(t, 5, 20)} 60 Q-60 180 -130 260`} stroke={INK} strokeWidth={6} fill="none" /><g transform={`translate(${wave(t, 5, 22)} ${wave(t, 7, 14)}) rotate(${wave(t, 6, 13)})`}><Animal kind="rabbit" seed={2} x={0} y={150} s={0.62} ear={82 + wave(t, 16, 8)} face="shock" mouth={0.8} frame={t * FPS} l={[-170, -270]} r={[170, -270]} /></g></Bubble>}</g>,
});
const laughsAt = (i: number, a: number, b: number) => (t: number): Shot => { const [c, d] = [["#2f8fd0", "#3f9fdf"], ["#7a4fc0", "#8a60d0"], ["#d8632f", "#e6763f"]][i]; return { cam: push({ x: 540, y: 980, z: 1.0 }, t, a, b, 0.09), world: <g><Burst a={c} b={d} t={t} cy={1180} />{Po(t, { x: 540, y: 1660 - hop(t, 9, 16), s: 1.84, q: 1 - i * 0.05, face: "happy", tilt: wave(t, 9, 5), l: [-70, -150], r: [150, -290 + wave(t, 10, 14)] })}</g> }; };
const HITP: P[] = [[-92, -236], [-112, -244], [-124, -284]];
const struck = (i: number, at: number) => (t: number): Shot => {
  const hit = t > at, s = [1.28, 1.28, 1.25][i], [sx, sy] = shake(t, at, 12), to: P = [860 + HITP[i][0] * s - 20, 1800 + HITP[i][1] * s], o = [[1, 2], [0, 2], [0, 1]][i];
  return { cam: { x: 540 + sx, y: 1000 + sy, z: 1.05 + 0.04 * ramp(t, at, at + 0.9) }, world: <g><Home gx={[560, 850, 850][i]} />
    {o.map((k, j) => <React.Fragment key={k}>{WHO3[k](t, { x: [90, 560][j], y: 1400, s: 0.62, n: k < i ? 1 : 0, open: k < 2 || t > at ? ha(t, j * 0.3) : 0, face: "happy" })}</React.Fragment>)}
    {WHO3[i](t, { x: 860 + (hit ? 14 * Math.exp(-(t - at) * 4) : 0), y: 1800, s, n: hit ? 1 : 0, open: hit && t < at + 0.45 ? 0.6 : 0, face: !hit ? "smile" : t < at + 0.55 ? "shock" : "sad", gaze: hit && t > at + 0.55 ? -0.2 : -0.9 })}
    {Po(t, { x: 320, y: 1790, s: 1.22, q: 1 - (i + (hit ? 1 : 0)) * 0.05, open: ha(t), face: "happy", tilt: wave(t, 9, 4) })}<Fly t={t} at={at} from={[520, 1390]} to={to} /><Pow t={t} at={at} x={to[0] + 10} y={to[1]} /></g> };
};
const deafSun = (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.0 }, t, M.surjo, M.hasi2, 0.05),
  world: <g><Burst a="#ffb84a" b="#ffc765" t={t} cy={830} /><rect x={-300} y={1480} width={1700} height={900} fill="#cfe08a" /><path d="M-300 1480 H1400" stroke={INK} strokeWidth={9} /><g transform={`rotate(${wave(t, 3, 3)} 540 840)`}><CottonSun at={[540, 840]} s={1.35} turn={t * 12} cotton={[pop(t, M.surjo + 0.35, 9), pop(t, M.surjo + 0.6, 9)]} /></g>{Ro(t, { x: 530, y: 1870, s: 0.95, face: "happy", open: hop(t, 9, 1), l: [-180, -250 + wave(t, 18, 14)], r: [180, -250 - wave(t, 18, 14)] })}</g>,
});
const tillDawn = (t: number): Shot => {
  const day = ramp(t, M.sokal - 0.25, M.sokal + 0.25), u = lin(t, M.lagate, M.hasi3), open = 0.95 - 0.35 * u;
  return { cam: push({ x: 540, y: 980, z: 1.02 }, t, M.lagate, M.hasi3, 0.05), world: <g><Home time="night" gx={740} gs={1.3} open={open} /><g opacity={day}><Home gx={740} gs={1.3} open={open} /></g>{To(t, { x: 380 + 40 * u, y: 1730, s: 1.5, open: 0, face: day > 0.5 ? "shock" : "flat", gaze: 0.9, lean: 9, stride: 10, r: [150, -240] })}{day > 0.5 && <Sweat x={430} y={1040} t={t} />}</g> };
};

/* ---------- the one who asks ---------- */
const asks = (t: number): Shot => {
  const q = t > L("G1") + 0.3;
  return { cam: push({ x: 540, y: 1000, z: 1.02 }, t, M.goat, M.bujhis, 0.07), world: <g><Home gx={200} />{WHO3.map((W, i) => <React.Fragment key={i}>{W(t, { x: [330, 480, 620][i], y: 1390, s: 0.55, n: 1, open: q ? 0 : ha(t, i * 0.2), face: q ? "shock" : "happy", gaze: 0.8 })}</React.Fragment>)}{Go(t, { x: 800, y: 1830, s: 1.62, face: "flat", gaze: -0.9, l: [-118, -150], r: [118, -150] })}{Po(t, { x: 245, y: 1800, s: 0.98, q: 0.85, open: q ? 0 : ha(t), face: q ? "shock" : "happy", gaze: 0.9 })}</g> };
};
const offended = (t: number): Shot => ({ cam: push({ x: 540, y: 980, z: 1.0 }, t, M.bujhis, M.bounce - 0.35, 0.08), world: <g><Burst a="#c8362e" b="#d8473c" t={t} cy={1250} />{Po(t, { x: 540 + wave(t, 45, 4), y: 1680, s: 1.84, q: 0.85, puff: pop(t, M.bujhis + 0.1, 9), face: "angry", gaze: 0.7, r: [165, -260 + wave(t, 14, 12)] })}</g> });
const clank = (t: number): Shot => {
  const u = t - M.bounce, horn: P = [612, 1000];
  return { cam: { x: 540, y: 1000, z: 1.02 }, world: <g><Home gx={200} />{Go(t, { x: 795, y: 1850, s: 1.58, open: 0, face: "flat", gaze: u > 0 ? -0.9 : 0, gazeY: u > 0.15 ? 0.3 : 0, l: [-118, -150], r: [118, -150] })}{Po(t, { x: 230, y: 1810, s: 0.95, q: 0.8, open: 0, face: u > 0 ? "shock" : "angry", gaze: 0.9, gazeY: u > 0 ? -0.5 : 0 })}<Fly t={t} at={M.bounce} from={[380, 1480]} to={horn} L={170} w={20} />{u > 0 && <Quill x={horn[0] - 150 * u} y={Math.min(1840, horn[1] - 420 * u + 1500 * u * u)} r={40 + u * 900} L={170} w={20} />}<Pow t={t} at={M.bounce} x={horn[0]} y={horn[1]} s={1.3} /></g> };
};
const forced = (t: number): Shot => {
  const ow = t > M.kata + 0.1 && t < M.kata + 0.75, end = t > LE("N4") + 0.85, f = ow ? "shock" : end ? "sad" : "happy", o = ow ? 0.5 : end ? 0 : undefined;
  return { cam: push({ x: 540, y: 1000, z: 1.02 }, t, M.hasto, M.raat, 0.08), world: <g><Home gx={540} />{Ro(t, { x: 545, y: 1600, s: 1.12, n: 2, open: o ?? ha(t, 0.1), face: f, tilt: wave(t, 8, 3) })}{Ra(t, { x: 215, y: 1790, s: 1.25, n: 2, open: o ?? ha(t), face: f, tilt: wave(t, 9, 3) })}{To(t, { x: 845, y: 1800, s: 1.3, n: 2, open: o ?? ha(t, 0.2), face: f, tilt: wave(t, 7, 3) })}{!end && [[300, 1290], [640, 1100], [930, 1200]].map(([x, y]) => <Sweat key={x} x={x} y={y} t={t + x} />)}</g> };
};

/* ---------- that night ---------- */
const ties = (t: number): Shot => {
  const at = L("N5") + 1.75, d = ramp(t, at - 0.8, at), tied = t > at, e = { tied, ear: 11 + 122 * d, face: "sad" as const, open: 0 };
  return { cam: push({ x: 540, y: 980, z: 1.02 }, t, M.raat, M.morog2, 0.08), world: <g><Room /><Lamp x={800} y={430 + wave(t, 2, 4)} s={1.5} /><Mirror at={[780, 1560]} s={1.25}>{Ra(t, { x: 0, y: -20, s: 1.02, gaze: -0.4, ...e })}</Mirror>{Ra(t, { x: 300, y: 1800, s: 1.65, gaze: 0.9, n: 2, l: d > 0 && !tied ? [-120, -310] : [-70, -250], r: d > 0 && !tied ? [120, -310] : [70, -250], ...e })}</g> };
};
const mute = (t: number): Shot => ({ cam: push({ x: 540, y: 980, z: 1.03 }, t, M.morog2, M.koch2, 0.07), world: <g><Home time="night" gx={170} /><Lamp x={960} y={960} s={1.2} />{Ro(t, { x: 520, y: 1900, s: 1.95, n: 3, face: "sad", gaze: wave(t, 1.5, 0.5), gazeY: 0.6, l: [-14, -342 + wave(t, 3, 3)], r: [14, -330 - wave(t, 3, 3)] })}<Veil o={0.14} /></g> });
const hides = (t: number): Shot => {
  const h = ramp(t, M.koch2, M.koch2 + 0.5), k = ramp(t, M.khola - 0.2, M.khola + 0.7);
  return { cam: { x: 540 + 40 * k, y: 1000 - 20 * k, z: 1.03 + 0.1 * k }, world: <g><Home time="night" gx={790} gs={1.25} open={0.45 + 0.35 * h + wave(t, 2.4, 0.16)} />{To(t, { x: 300, y: 1780 + 30 * h, s: 1.45, hide: h, n: 3, open: 0, face: "sad", gaze: 0.8 })}<Veil o={0.14} /></g> };
};
const QN = (t: number) => JH.filter((h) => t >= h).length;
const QLEFT = (t: number) => (t > M.nyara ? 0 : 0.8 - (0.78 * QN(t)) / JH.length);
const raining = (t: number): Shot => {
  const n = QN(t), cols = [["#2f8fd0", "#3f9fdf"], ["#7a4fc0", "#8a60d0"], ["#d8632f", "#e6763f"]][n % 3], last = n ? t - JH[n - 1] : 9, cnt = (i: number) => 2 + Math.floor((n + 2 - i) / 3);
  return { cam: { x: 540, y: 960, z: 1.01 + 0.02 * Math.exp(-last * 8) }, world: <g><Burst a={cols[0]} b={cols[1]} t={t} cy={950} />{Po(t, { x: 540, y: 1230 - hop(t, 9, 14), s: 1.36, q: QLEFT(t), open: ha(t), face: "happy", tilt: wave(t, 9, 6), l: [-150, -270 + wave(t, 11, 16)], r: [150, -270 - wave(t, 11, 16)] })}
    {WHO3.map((W, i) => <React.Fragment key={i}>{W(t, { x: [185, 540, 895][i], y: 1870, s: [0.86, 0.84, 0.9][i], n: Math.min(5, cnt(i)), open: 0, face: n && (n - 1) % 3 === i && last < 0.4 ? "shock" : "sad" })}</React.Fragment>)}{JH.map((h, i) => <Fly key={h} t={t} at={h} from={[[330, 540, 750][i % 3], 950]} to={[[185, 540, 895][i % 3], 1560]} />)}{JH.map((h, i) => <Pow key={h} t={t} at={h} x={[185, 540, 895][i % 3]} y={1600} s={0.9} />)}</g> };
};
const unaware = (t: number): Shot => {
  const b = t > M.nyara, q = QLEFT(t), p = { q, face: "happy" as const, open: ha(t) };
  return { cam: push({ x: 540, y: 990, z: 1.01 }, t, M.ter, M.sheyal, 0.07), world: <g><rect x={-400} y={-400} width={1900} height={2700} fill="#ffdf9e" /><path d="M0 -400 V1500 M180 -400 V1500 M360 -400 V1500 M540 -400 V1500 M720 -400 V1500 M900 -400 V1500 M1080 -400 V1500" stroke="#f8cf82" strokeWidth={36} /><rect x={-400} y={1500} width={1900} height={900} fill="#c98a4a" /><path d="M-400 1500 H1500" stroke={INK} strokeWidth={9} />
    <Mirror at={[815, 1580]} s={1.35}><g transform="scale(-1 1)">{Po(t, { x: 0, y: -20, s: 0.96, ...p })}</g></Mirror>{Po(t, { x: 330, y: 1800, s: 1.42, gaze: -0.9, tilt: wave(t, 9, 5), ...p })}{JH.slice(-2).concat(M.nyara).map((h, i) => <Fly key={h} t={t} at={h + 0.28} from={[300 + i * 60, 1300]} to={[i % 2 ? 760 : -60, 560]} L={170} w={19} />)}<Pow t={t} at={M.nyara + 0.02} x={330} y={1130} s={1.6} c="#fff" />{b && <><Sparkle x={250} y={1170} s={1.8 * hop(t, 5, 1)} c="#fff" /><Sparkle x={760} y={1050} s={1.3 * hop(t + 0.3, 5, 1)} c="#fff" /></>}</g> };
};

/* ---------- the fox ---------- */
const comes = (t: number): Shot => {
  const near = t > M.dorja - 0.1, u = ramp(t, M.dorja + 0.5, M.kamor1 - 0.3);
  return { cam: near ? push({ x: 540, y: 1030, z: 1.08 }, t, M.dorja, M.kamor1, 0.08) : push({ x: 540, y: 980, z: 1.0 }, t, M.sheyal, M.dorja, 0.12), world: <g><Home time="night" gx={540} gs={1.35} open={0.75 + 0.25 * ramp(t, M.dorja, M.dorja + 0.6)} through={!near ? <FoxShadow x={0} y={-130 - 50 * ramp(t, M.sheyal, M.dorja)} s={0.72 + 0.35 * ramp(t, M.sheyal, M.dorja)} fill="#05040f" /> : undefined} />
    {near && Fo(t, { x: 540, y: 1310 + 130 * u - hop(t, 7, 8) * (u > 0 && u < 1 ? 1 : 0), s: 0.86 + 0.34 * u, open: 0, face: "sly", gaze: wave(t, 2.2, 0.9), stride: 10, l: [-50, -200], r: [50, -200] })}{Ra(asleep(2), { x: 170, y: 1690, s: 0.95, n: 5, tied: true, open: 0, face: "flat" })}{Ro(asleep(5), { x: 915, y: 1690, s: 0.95, n: 5, face: "flat" })}{To(t, { x: 200, y: 1880, s: 0.8, n: 5, hide: 1, open: 0 })}<Zs x={270} y={1260} t={t} /><Zs x={960} y={1150} t={t + 0.4} /><Veil o={0.16} /></g> };
};
const bites = (i: 0 | 1, a: number, at: number, b: number) => (t: number): Shot => {
  const hit = t > at, go = ramp(t, a + 0.05, at), [sx, sy] = shake(t, at, 16), rec = hit ? Math.min(1, (t - at) * 6) : 0, tip: P = i ? [622, 1390] : [620, 1440];
  return { cam: { x: 540 + sx, y: 1010 + sy, z: 1.03 + 0.05 * lin(t, a, b) }, world: <g><Home time="night" gx={250} open={1} />{i ? Ro(asleep(5), { x: 810, y: 1800, s: 1.42, n: 5, face: "flat" }) : Ra(asleep(2), { x: 800, y: 1800, s: 1.42, n: 5, tied: true, open: 0, face: "flat" })}<Zs x={930} y={i ? 980 : 1130} t={t} />
    {Fo(t, { x: 290 + 110 * go - 120 * rec, y: 1800, s: 1.45, face: hit ? "shock" : "sly", open: hit ? undefined : 0.8 * go, gaze: 0.9, lean: 12 * go - 20 * rec, l: hit ? [-40, -330] : [-150, -250], r: hit ? [30, -325] : [150, -250], ...(hit ? { over: "r" as const } : {}) })}<Pow t={t} at={at} x={tip[0] - 90} y={tip[1]} s={1.4} c="#ff6a5a" /><Veil o={0.1} /></g> };
};
const finds = (t: number): Shot => ({ cam: push({ x: 560, y: 1010, z: 1.03 }, t, M.alu, M.chila, 0.07), world: <g><Home time="night" gx={250} open={1} />{Po(asleep(4), { x: 770, y: 1810, s: 1.6, q: 0, open: 0, face: "flat", l: [-90, -130], r: [90, -130] })}<Zs x={900} y={1060} t={t} />{Fo(t, { x: 290, y: 1800, s: 1.45, face: "shock", gaze: 0.9, l: [-60, -210], r: [60, -210] })}<Veil o={0.1} /><Sparkle x={690} y={1110} s={2.6 * hop(t - M.alu, 4, 1)} c="#fff" /><Sparkle x={850} y={1100} s={1.5 * hop(t - M.alu + 0.4, 4, 1)} c="#fff" /></g> });
const yum = (t: number): Shot => ({ cam: push({ x: 540, y: 970, z: 1.0 }, t, M.chila, M.phola, 0.08), world: <g><Burst a="#b03a68" b="#c04a78" t={t} cy={1200} />{Fo(t, { x: 540, y: 1940, s: 2.15, face: "happy", tilt: wave(t, 6, 4), l: [-44, -200 + wave(t, 14, 8)], r: [44, -200 - wave(t, 14, 8)] })}</g> });
const puffs = (t: number): Shot => {
  const k = ramp(t, M.phola, L("S5") - 0.1), look = t > L("S5") + 0.25;
  return { cam: push({ x: 560, y: 1000, z: 1.03 }, t, M.phola, M.bachao, 0.06), world: <g><Home time="night" gx={250} open={1} />{Fo(t, { x: 250, y: 1760, s: 1.2, open: 0, face: "sly", gaze: 0.9, l: [-50, -200], r: [50, -200] })}{Po(t, { x: 720 + (look ? 0 : wave(t, 60, 5 * k)), y: 1830, s: 1.72 * (1 + (look ? 0 : 0.07 * k)), q: 0, face: look ? "shock" : "angry", gaze: look ? 0.95 : -0.8, gazeY: look ? 0.5 : 0, tilt: look ? 12 : 0, l: look ? [-60, -180] : [-160, -200], r: look ? [150, -150] : [160, -200] })}<Veil o={0.08} /></g> };
};
const help = (t: number): Shot => { const [sx, sy] = shake(t, M.bachao, 14); return { cam: { x: 540 + sx, y: 970 + sy, z: 1.0 + 0.08 * lin(t, M.bachao, M.kaan) }, world: <g><Burst a="#22265e" b="#2c3170" t={t} cy={1000} /><FoxShadow x={540} y={1130 - 40 * lin(t, M.bachao, M.kaan)} s={2.1 + 0.25 * lin(t, M.bachao, M.kaan)} fill="#0c0a24" />{Po(t, { x: 540 + wave(t, 45, 4), y: 1940, s: 1.6, q: 0, face: "shock", open: t < LE("S5") ? undefined : 0.5, ...UPP })}</g> }; };

/* ---------- his own quills ---------- */
const springs = (t: number): Shot => {
  const free = t > M.chhire, k = pop(t, M.chhire, 6), f = lin(t, M.chhire, M.chhire + 0.8), [sx, sy] = shake(t, M.chhire, 12);
  return { cam: { x: 540 + sx, y: 960 + sy, z: 1.0 + 0.07 * lin(t, M.kaan, M.dak) }, world: <g>{free ? <Burst a="#4a3fa8" b="#5a4fb8" t={t} cy={1000} /> : <Room />}<Pow t={t} at={M.chhire} x={540} y={1010} s={4.2} />{Ra(free ? t : t + 0.01, { x: 540, y: 1950, s: 1.95, n: 5, open: 0, tied: !free, ear: 134 - 126 * k + (free ? wave(t, 30, 2) : 0), face: free ? (t > M.jar + 1.2 ? "angry" : "shock") : "flat", gaze: free ? 0.8 : 0 })}{free && f < 1 && [-1, 1].map((d) => <path key={d} d="M-90 0 Q0 -60 90 0 L70 44 Q0 -6 -70 44Z" transform={`translate(${540 + d * 460 * f} ${1130 - 500 * f + 700 * f * f}) rotate(${d * 300 * f}) scale(1.5)`} fill="#f2b632" {...J} strokeWidth={7} />)}</g> };
};
const alarm = (t: number): Shot => ({ cam: { x: 540, y: 960, z: 1.03 + 0.05 * lin(t, M.dak, M.ghire) }, world: <g><Burst a="#e0902a" b="#f0a43c" t={t * 2} cy={1000} />{Ro(t, { x: 510, y: 1930, s: 2.0, n: 5, face: "angry", open: 0.75 + 0.25 * hop(t, 20, 1), tilt: -10, l: [-190, -280 + wave(t, 22, 18)], r: [190, -280 - wave(t, 22, 18)] })}<Notes t={t} at={M.dak} x={520} y={900} /></g> });
const ring = (t: number): Shot => {
  const u = (i: number) => ramp(t, M.ghire + 0.05 + i * 0.15, M.ghire + 0.75 + i * 0.15), close = t > M.charidike - 0.1, glint = (i: number) => 2 * Math.sin(Math.PI * lin(t, M.charidike + 0.1 * i, M.charidike + 0.5 + 0.1 * i));
  return { cam: close ? push({ x: 540, y: 1090, z: 1.06 }, t, M.charidike, M.palay, 0.08) : { x: 540, y: 990, z: 1.03 }, world: <g><Home time="night" gx={810} open={1} /><Lamp x={120} y={960} s={1.2} />{Fo(t, { x: 805, y: 1385, s: 1.12, open: 0.5, face: "shock", gaze: close ? wave(t, 7, 0.9) : -0.8, l: [-150, -380], r: [150, -380] })}
    {Po(t, { x: 515 + wave(t, 40, 2), y: 1700, s: 1.02, q: 0, open: 0, face: close ? "sad" : "shock", gaze: close ? -0.6 : 0.8, ...BEG })}{Ra(t, { x: 190 - 600 * (1 - u(0)), y: 1800 - hop(t, 11, 20) * (u(0) < 1 ? 1 : 0), s: 1.05, n: 5, open: 0, face: "angry", gaze: 0.9 })}{Ro(t, { x: 865 + 600 * (1 - u(1)), y: 1880, s: 0.9, n: 5, open: 0.5 * hop(t, 9, 1), face: "angry", gaze: -0.4 })}{To(t, { x: 520, y: 1900 + 560 * (1 - u(2)), s: 0.72, n: 5, open: 0, face: "angry", gaze: 0.8 })}
    {[[90, 1540], [320, 1560], [410, 1690], [640, 1700], [745, 1640], [1000, 1640]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={glint(i)} c="#fff" />)}</g> };
};
const MOUTHFUL = <><Stuck at={[-26, -290]} r={-100} L={120} /><Stuck at={[26, -290]} r={100} L={120} /><Stuck at={[0, -276]} r={180} L={90} /></>;
const flees = (t: number): Shot => { const u = ramp(t, M.palay + 0.45, M.pore + 0.1), [sx, sy] = shake(t, M.palay + 0.15, 16); return { cam: { x: 540 + sx, y: 980 + sy, z: 1.03 }, world: <g><Burst a="#2c3170" b="#373d85" t={t} cy={1100} />{Fo(t, { x: 480 + 900 * u, y: 1850 - hop(t, 12, 40), s: 1.9, open: 0.9, face: "shock", gaze: u > 0 ? 0.9 : 0, lean: 10 * u, stride: 30, l: [-150, -400], r: [150, -400], front: t > M.palay + 0.15 ? MOUTHFUL : null })}<Pow t={t} at={M.palay + 0.15} x={480} y={1280} s={2.2} c="#ff6a5a" /></g> }; };
const atLast = (t: number): Shot => {
  const w = ramp(t, M.pore, L("K1") + 0.3), u = ramp(t, L("K1") + 0.2, M.lagano), [sx, sy] = shake(t, M.lagano, 8), done = t > M.lagano;
  return { cam: { x: 540 + sx, y: 990 + sy, z: 1.04 }, world: <g><Home time="night" gx={750} gs={1.35} open={1 - u} /><Lamp x={130} y={930} s={1.3} />{To(t, { x: 120 + 200 * w + 120 * u, y: 1740, s: 1.5, n: 5, face: done ? "happy" : "smile", gaze: 0.8, stride: done ? 0 : 8, lean: 7 * u * (done ? 0 : 1), r: [150, -240] })}</g> };
};

/* ---------- why? ---------- */
const why = (t: number): Shot => {
  const a = t > M.emni && t < M.moja - 0.1;
  return { cam: a ? push({ x: 530, y: 1060, z: 1.08 }, t, M.emni, M.moja, 0.05) : push({ x: 540, y: 1000, z: t > M.moja - 0.1 ? 1.03 : 1.08 }, t, t > M.moja - 0.1 ? M.moja : M.keno, t > M.moja - 0.1 ? M.bidhe : M.emni, 0.05), world: <g><Home time="night" gx={560} /><Lamp x={560} y={690 + wave(t, 2, 4)} s={1.3} />{Po(t, { x: 800, y: 1800, s: 1.48, q: 0, face: "sad", gaze: t > L("S6") - 0.2 ? -0.8 : 0, gazeY: t > L("S6") - 0.2 ? 0 : 0.9, tilt: t > L("S6") - 0.2 ? 0 : 7, ...BEG })}{Ra(t, { x: 270, y: 1800, s: 1.5, n: 4, face: t > LE("R1") ? "happy" : "smile", gaze: 0.9, tilt: t > M.moja ? 5 : 0, r: t > M.moja - 0.1 ? [150, -270 + wave(t, 5, 8)] : [122, -150] })}</g> };
};
const pierced = (t: number): Shot => {
  const at = L("N9") + 1.55, u = ramp(t, at - 1.1, at), x = 540, y = 1500, in_ = t > at;
  return { cam: push({ x: 540, y: 980, z: 1.0 }, t, M.bidhe, M.tullo, 0.09), world: <g><rect x={-400} y={-400} width={1900} height={2900} fill="#2d3474" /><circle cx={540} cy={1200} r={760} fill="#39418a" /><circle cx={540} cy={1200} r={500} fill="#454e9c" />{Po(t, { x: 540, y: 1900, s: 2.05, q: 0, open: 0, face: in_ ? "sad" : "flat", gaze: 0, gazeY: in_ ? 0.9 : 0, tilt: in_ ? 5 : 0, l: [-110, -140], r: in_ && t > at + 0.5 ? [50, -190] : [110, -140] })}
    {!in_ && u > 0 && <g opacity={0.85}><Quill x={1120 - (1120 - x - 150) * u} y={760 + (y - 760 - 80) * u} r={-142} L={230} w={26} /></g>}{in_ && <g transform={`translate(${x} ${y}) scale(2)`}><Stuck at={[18, 6]} r={42} L={100} /></g>}<Pow t={t} at={at} x={x + 30} y={y} s={1.5} c="#fff" /></g> };
};
const PATCH: P[][] = [[[-70, -214], [72, -190], [-40, -120]], [[-64, -170], [58, -150], [10, -110]], [[-130, -240], [128, -250], [0, -130]]];
const heals = (t: number): Shot => {
  const at = [0, 1, 2].map((i) => M.tullo + 0.6 + 0.85 * i), X = [195, 540, 885], k = at.filter((a) => t > a + 0.3).length, px = X[0] + 80 + 330 * (ramp(t, at[0] + 0.3, at[0] + 0.7) + ramp(t, at[1] + 0.3, at[1] + 0.7));
  return { cam: push({ x: 540, y: 1010, z: 1.03 }, t, M.tullo, M.hajir, 0.05), world: <g><Home time="dusk" gx={540} />{WHO3.map((W, i) => { const off = t > at[i]; return <React.Fragment key={i}>{W(t, { x: X[i], y: 1560, s: [1.0, 0.98, 1.05][i], n: off ? 0 : 5, open: 0, face: off ? "happy" : "flat", ...(off ? { front: <Patches at={PATCH[i]} /> } : {}) } as V)}</React.Fragment>; })}
    {at.map((a, i) => { const u = lin(t, a, a + 0.6); return u > 0 && u < 1 ? <g key={i} opacity={1 - u * u}>{[-1, 0, 1].map((d) => <Quill key={d} x={X[i] + d * 130 * (0.4 + u)} y={1330 - 320 * u} r={d * 50 + u * 200} />)}</g> : null; })}
    {Po(t, { x: Math.min(px, 860), y: 1890, s: 0.95, q: 0, open: 0, face: k > 2 ? "smile" : "sad", gaze: -0.3, gazeY: -0.8, l: [-60, -330 + wave(t, 9, 14)], r: [60, -330 - wave(t, 9, 14)] })}</g> };
};
const potato = (t: number): Shot => ({ cam: push({ x: 540, y: 970, z: 1.0 }, t, M.hajir, M.shobai, 0.08), world: <g><Burst a="#f0b429" b="#f7c445" t={t} cy={1200} />{Po(t, { x: 540, y: 1900 - hop(t, 7, 18), s: 2.0, q: 0, over: true, face: "happy", tilt: wave(t, 6, 5), l: [-160, -260], r: [128, -436 + wave(t, 14, 8)] })}{[[330, 900], [770, 880], [540, 760], [200, 1180], [900, 1200]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={2.2 * hop(t + i * 0.31, 4, 1)} c="#fff" />)}</g> });
const allLaugh = (t: number): Shot => {
  const c = t > M.ektao - 0.1 && t < M.ektao + 1.2, r = (k: number, a = 5) => wave(t + k, 9, a);
  return { cam: push({ x: 540, y: 1010, z: 1.02 }, t, M.shobai, M.jibon, 0.06), world: <g><Home gx={540} />{Go(t, { x: 870, y: 1500, s: 1.02, open: ha(t, 0.1), face: "happy", tilt: r(0.1), l: [-50, -170], r: [50, -170] })}{Ro(t, { x: 200, y: 1510, s: 1.0, open: ha(t, 0.3), face: "happy", tilt: r(0.3), front: <Patches at={PATCH[1]} /> })}{Po(t, { x: 540, y: 1670 - hop(t, 8, 14), s: 1.25, q: 0, open: ha(t), face: c ? "smile" : "happy", gaze: c ? 0.9 : 0, tilt: c ? 9 : r(0), l: [-150, -270], r: [150, -270] })}{Ra(t, { x: 235, y: 1880, s: 1.08, open: ha(t, 0.2), face: "happy", tilt: r(0.2), l: [-40, -160], r: [40, -160], front: <Patches at={PATCH[0]} /> })}{To(t, { x: 840, y: 1880, s: 1.12, open: ha(t, 0.4), face: "happy", tilt: r(0.4), front: <Patches at={PATCH[2]} /> })}</g> };
};

/* ---------- our own lives ---------- */
const WALL: React.FC<{ c: [string, string] }> = ({ c }) => <g><defs><radialGradient id={`ml${c[0].slice(1)}`}><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></radialGradient></defs><rect x={-300} y={-300} width={1700} height={2600} fill={`url(#ml${c[0].slice(1)})`} /></g>;
const TABLE = <g {...J}><rect x={-160} y={1560} width={1400} height={60} fill="#fff6e0" strokeWidth={10} /><path d="M-160 1620 H1240 V2200 H-160Z" fill="#e0574a" strokeWidth={10} /><path d="M-160 1700 H1240" stroke="#ffd45e" strokeWidth={16} />{[260, 780].map((x) => <g key={x}><ellipse cx={x} cy={1560} rx={150} ry={34} fill="#fff" strokeWidth={9} /><path d={`M${x - 92} 1556 Q${x} 1440 ${x + 92} 1556Z`} fill="#ffe9a8" strokeWidth={8} /><path d={`M${x - 34} 1520 q26 -36 60 -10 q20 30 -14 38 q-44 6 -46 -28Z`} fill="#b8612c" strokeWidth={7} /></g>)}</g>;
type Hu = Omit<React.ComponentProps<typeof Char>, "look" | "frame">;
const LOOK = { me: LOOKS.extra1, uncle: LOOKS.cust3, good: LOOKS.cust1 };
const H = (t: number, who: keyof typeof LOOK, p: Hu) => <Char seed={{ me: 1, uncle: 2, good: 3 }[who]} {...p} look={LOOK[who]} frame={t * FPS} />;
const dinner = (t: number): Shot => {
  const hit = t > M.t4, [sx, sy] = shake(t, M.t4, 12), eye = t > M.amader;
  return { cam: eye ? push({ x: 548, y: 1030, z: 1.04 }, t, M.amader, M.bolben, 0.03) : { x: 540 + sx, y: 1000 + sy, z: 1.03 + 0.03 * lin(t, M.jibon, M.t4) }, world: <g><WALL c={["#f0a860", "#a8522e"]} /><QuillShadow x={770 + wave(t, 1.4, 6)} y={1000} s={1.75} fill="#5a2418" eyes={eye} />{H(t, "me", { x: 250 - (hit ? 12 * Math.exp(-(t - M.t4) * 5) : 0), y: 1760, s: 1.7, face: !hit ? (t > L("U1") + 1.2 ? "shock" : "smile") : t < M.t4 + 0.4 ? "shock" : "sad", gaze: 0.8 })}{H(t, "uncle", { x: 780, y: 1760, s: 1.72, face: "happy", mouth: t > LE("U1") ? 0.4 * hop(t, 10, 1) : mouthOf(t, "uncle"), gaze: -1, tilt: t > M.hasi4 ? wave(t, 9, 4) : 0, pose: { l: [-170, -320 + wave(t, 6, 8)], le: [-165, -240], r: [120, -170] } })}
    {hit && <g transform="translate(312 1360) scale(1.7)"><Stuck at={[0, 0]} r={58} L={92} /></g>}<Fly t={t} at={M.t4} from={[640, 1010]} to={[350, 1340]} L={170} w={20} /><Pow t={t} at={M.t4} x={320} y={1350} s={1.3} />{TABLE}</g> };
};
const calm = (t: number): Shot => ({ cam: push({ x: 540, y: 1000, z: 1.03 }, t, M.bolben, M.shotti, 0.06), world: <g><WALL c={["#7fc4e8", "#2f6fa8"]} />{H(t, "me", { x: 540, y: 1900, s: 2.25, face: t > M.kothay ? "smile" : "flat", gaze: 0.5, mouth: t > M.kothay ? mouthOf(t, "narrator") * 0.8 : 0, pose: t > M.kothay - 0.1 ? { l: [-112, -170], r: [150, -300], re: [162, -230] } : { l: [-112, -170], r: [112, -170] } })}</g> });
const sorry = (t: number): Shot => { const s = t > M.shotti + 1.6; return { cam: push({ x: 540, y: 1000, z: 1.03 }, t, M.shotti, M.jesojaru, 0.05), world: <g><WALL c={["#a8e08a", "#4c9a52"]} />{H(t, "me", { x: 260, y: 1760, s: 1.7, face: s ? "happy" : "flat", gaze: 0.8 })}{H(t, "good", { x: 790, y: 1760, s: 1.7, face: s ? "sheepish" : "shock", gaze: -0.9, tilt: s ? -6 : 0, mouth: s ? mouthOf(t, "narrator") * 0.7 : 0, pose: s ? { l: [-170, -330], le: [-160, -250], r: [40, -250], re: [140, -220] } : { l: [-112, -170], r: [112, -170] } })}{TABLE}</g> }; };
const exposed = (t: number): Shot => { const g = pop(t, M.jesojaru + 0.3, 9), say = t > M.tui - 0.05; return { cam: push({ x: 540, y: 1000, z: 1.03 }, t, M.jesojaru, M.loop, 0.07), world: <g><WALL c={["#a070c8", "#43246b"]} /><QuillShadow x={540} y={1085} s={1.7 + 0.4 * g} fill="#25103f" />{H(t, "uncle", { x: 540 + (say ? wave(t, 40, 3) : 0), y: 1990, s: 1.8, face: say ? "angry" : "sheepish", gaze: say ? -0.6 : wave(t, 3, 0.9), mouth: say ? mouthOf(t, "narrator") : 0, pose: say ? { l: [-170, -350 + wave(t, 13, 12)], le: [-165, -260], r: [112, -170] } : { l: [-112, -170], r: [70, -420], re: [160, -300] } })}{!say && <Sweat x={745} y={1210} t={t} />}</g> }; };

/* ---------- again ---------- */
const AV: React.FC<{ id: string; x: number; y: number; r: number; bg: string; s: number; children: React.ReactNode }> = ({ id, x, y, r, bg, s, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} /><g clipPath={`url(#${id})`}>{children}</g><circle r={r} fill="none" stroke={INK} strokeWidth={10} /></g>;
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return hook(0); // back to the first frame: the loop
  const a = M.loop, h = a + 3.1, [sx, sy] = shake(t, h, 18), k = pop(t, h, 9);
  return {
    cam: { x: 540 + sx, y: 960 + sy, z: 1 },
    world: <g><Burst a="#1f6a78" b="#2a7a88" t={t} cy={1000} /><AV id="mp" x={540} y={930} r={280} bg="#ffd98a" s={pop(t, a + 0.1, 10)}>{Po(t, { x: 0, y: 500, s: 1.35, q: 0, over: true, open: 0, face: "happy", r: [128, -436 + wave(t, 9, 6)] })}</AV><AV id="mr" x={290} y={1400 + wave(t, 2, 6)} r={185} bg="#d5efc0" s={pop(t, a + 0.25, 10)}>{Ra(t, { x: 0, y: 440, s: 1.0, open: 0, face: "smile", gaze: 0.9 })}</AV><AV id="mo" x={790} y={1400 + wave(t + 1, 2, 6)} r={185} bg="#bfe6f5" s={pop(t, a + 0.37, 10)}>{Ro(t, { x: 0, y: 440, s: 1.04, face: "smile", gaze: -0.9 })}</AV>
      {t > h && <g {...J} transform={`translate(905 690) scale(${0.6 + 0.4 * k})`}><path d="M0 0 L-90 -40 L-130 -110 M0 0 L-60 80 L-140 100 M0 0 L50 90 M0 0 L120 -20 L150 30" stroke="#fff" strokeWidth={10} fill="none" /><g transform="scale(3)"><Stuck at={[0, 0]} r={34 + 8 * Math.sin((t - h) * 40) * Math.exp(-(t - h) * 6)} L={100} /></g></g>}</g>,
    over: (
      <>
        <div style={{ position: "absolute", top: 170, width: 1080, textAlign: "center", fontSize: 112, fontWeight: 700, lineHeight: 1.24, transform: `rotate(-2deg) scale(${pop(t, a, 9)})`, ...outlined("#fff", 24) }}>কোন <span style={outlined("#ffd62e", 24)}>“মজা”</span>টা<br />আজও বিঁধে আছে?</div>
        <div style={{ position: "absolute", top: 1650, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 72, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে লিখুন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [M.khor, victim(0, M.khor, M.morog)], [M.morog - 0.1, victim(1, M.morog, M.koch)], [M.koch - 0.1, victim(2, M.koch, M.shudhu)], [M.shudhu - 0.1, naked],
  [M.age, before], [M.shunto - 0.1, hears], [M.dakto - 0.1, crows], [M.lagato - 0.1, shuts], [M.gone, gloomy], [M.mojaru, proud],
  [M.j1, two(0, M.j1, M.hasi1)], [M.hasi1 - 0.1, laughsAt(0, M.hasi1, M.t1)], [M.t1 - 0.45, struck(0, M.t1)],
  [M.j2, two(1, M.j2, M.surjo)], [M.surjo - 0.1, deafSun], [M.hasi2 - 0.1, laughsAt(1, M.hasi2, M.t2)], [M.t2 - 0.45, struck(1, M.t2)],
  [M.j3, two(2, M.j3, M.lagate)], [M.lagate - 0.1, tillDawn], [M.hasi3 + 0.4, laughsAt(2, M.hasi3, M.t3)], [M.t3 - 0.45, struck(2, M.t3)],
  [M.goat, asks], [M.bujhis, offended], [M.bounce - 0.35, clank], [M.hasto, forced],
  [M.raat, ties], [M.morog2 - 0.1, mute], [M.koch2 - 0.1, hides], [M.jhora, raining], [M.ter - 0.1, unaware],
  [M.sheyal, comes], [M.kamor1, bites(0, M.kamor1, L("F1") - 0.12, M.kamor2)], [M.kamor2, bites(1, M.kamor2, L("F2") - 0.1, M.alu)], [M.alu, finds], [M.chila - 0.1, yum], [M.phola, puffs], [M.bachao - 0.1, help],
  [M.kaan, springs], [M.dak, alarm], [M.ghire - 0.05, ring], [M.palay, flees], [M.pore, atLast],
  [M.keno, why], [M.bidhe, pierced], [M.tullo - 0.1, heals], [M.hajir, potato], [M.shobai, allLaugh],
  [M.jibon, dinner], [M.bolben - 0.1, calm], [M.shotti - 0.1, sorry], [M.jesojaru - 0.1, exposed], [M.loop, endCard],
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

export const MojaVideo: React.FC = () => {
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
      <Audio src={staticFile("moja/mix.wav")} />
    </AbsoluteFill>
  );
};
