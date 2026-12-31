// "আপন ভেবে বললাম": a fox who never breaks a door, he only passes on a sentence.
// All timing comes from story/apon_bheve/build.py (timing.json). World coordinates are the 1080 x 1920 frame itself (camera FULL).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, INK, LOOKS, P } from "../dorji/chars";
import { Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Animal, AnimalProps, FoxShadow, J, Kind } from "./chars";
import { BackDoor, BigLamp, BrickCart, Bricks, Broom, Bundle, CELLS, CellBg, Hut, Lamp, Sky, SweetPot, Yard } from "./set";
import timing from "./timing.json";

const FPS = 60;
export const APON_FRAMES = timing.total;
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
const push = (c: Cam, t: number, a: number, b: number, k = 0.05): Cam => ({ ...c, z: c.z * (1 + k * lin(t, a, b)) });
const shake = (t: number, at: number, a = 14): [number, number] => { const k = t > at ? Math.exp(-(t - at) * 6) : 0; return [Math.sin(t * 95) * a * k, Math.cos(t * 80) * a * k]; };

/* ---------- cast ---------- */
const SEED: Record<Kind, number> = { fox: 1, hen: 2, duck: 3, goat: 4, rabbit: 5, titir: 6, quail: 7, chick: 8, duckling: 9 };
const A = (t: number, kind: Kind, { open, ...p }: Omit<AnimalProps, "kind" | "frame" | "mouth"> & { open?: number }) => <Animal seed={SEED[kind]} {...p} kind={kind} frame={t * FPS} mouth={open ?? mouthOf(t, kind)} />;
const Burst: React.FC<{ a: string; b: string; t: number; cy?: number }> = ({ a, b, t, cy = 1250 }) => <Sunburst a={a} b={b} frame={t * FPS} cy={cy} />;
const Veil: React.FC<{ c?: string; o: number }> = ({ c = "#0b0f38", o }) => (o > 0.01 ? <rect x={-700} y={-700} width={2500} height={3400} fill={c} opacity={o} /> : null);
const Pot = (k = 1) => <SweetPot at={[80, -150]} s={0.72 * k} />;
const Sweat: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g {...J}>{[0, 1, 2].map((i) => { const u = (t * 0.9 + i / 3) % 1; return <path key={i} d="M0 -20 q-15 24 0 34 q15 -10 0 -34Z" transform={`translate(${x + (i - 1) * 46} ${y + u * 90}) scale(1.3)`} fill="#8fd6ff" strokeWidth={5} opacity={1 - u * u} />; })}</g>;
const Puff: React.FC<{ x: number; y: number; u: number; s?: number; c?: string }> = ({ x, y, u, s = 1, c = "#dfe4f4" }) => (u <= 0 || u >= 1 ? null : <g opacity={1 - u}>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={x + Math.cos(i * 1.05) * 130 * u * s} cy={y + Math.sin(i * 1.05) * 80 * u * s} r={(34 + (i % 3) * 10) * (0.5 + u * 0.7) * s} fill={c} stroke={INK} strokeWidth={6} />)}</g>);
/** what somebody pictures in their head */
const Bubble: React.FC<{ id: string; x: number; y: number; r: number; s: number; bg: string; to: P; children: React.ReactNode }> = ({ id, x, y, r, s, bg, to, children }) => (
  <g>{s > 0.05 && [0.42, 0.7, 0.9].map((u, i) => <circle key={u} cx={x + (to[0] - x) * (0.52 + u * 0.48)} cy={y + (to[1] - y) * (0.52 + u * 0.48)} r={(34 - i * 9) * Math.min(1, s)} fill="#fffdf6" stroke={INK} strokeWidth={8} />)}
    <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={r + 20} fill="#fffdf6" stroke={INK} strokeWidth={10} /><clipPath id={id}><circle r={r} /></clipPath><g clipPath={`url(#${id})`}><rect x={-r} y={-r} width={2 * r} height={2 * r} fill={bg} />{children}</g></g></g>
);
/** the duck's side of the yard: a pond instead of a wall */
const Pond: React.FC<{ time?: "day" | "dusk" }> = ({ time = "day" }) => (
  <g><Sky time={time} h={900} /><rect x={-400} y={896} width={1900} height={1300} fill={time === "day" ? "#cfe08a" : "#c39a86"} /><path d="M-400 896 H1500" stroke={INK} strokeWidth={8} /><Hut x={850} y={1150} s={1.5} i={4} lamp={false} />
    <g {...J}><ellipse cx={250} cy={1150} rx={330} ry={86} fill="#5cc0e8" strokeWidth={9} /><path d="M90 1140 h120 M250 1176 h130 M300 1120 h80" stroke="#c9f0ff" strokeWidth={9} /></g></g>
);
/** one walled home at night, with its own lamp and the shadow that grows on the bricks */
const NightCell: React.FC<{ t: number; hut: number; lit: number; shade?: number; children?: React.ReactNode }> = ({ t, hut, lit, shade = 0, children }) => (
  <g><Sky time="night" h={560} /><Bricks x={-60} y={500} w={1200} h={800} k={1.25} c="#8a5468" line="#643a50" /><rect x={-400} y={1300} width={1900} height={1000} fill="#48618c" /><path d="M-400 1300 H1500" stroke={INK} strokeWidth={9} />
    {shade > 0 && <><clipPath id="nw"><rect x={-400} y={520} width={1900} height={776} /></clipPath><g clipPath="url(#nw)" opacity={0.92}><FoxShadow x={700} y={1240 - 60 * shade} s={0.9 + 1.15 * shade} fill="#241338" /></g></>}
    <Hut x={170} y={1350} s={1.7} i={hut} lamp={false} lit={lit > 0.5} />
    <Lamp x={360} y={1030 + wave(t, 2, 4)} s={1.3} on={lit > 0.5} />{children}<Veil o={0.14 + 0.62 * (1 - lit)} />{shade > 0 && lit < 0.5 && <FoxShadow x={700} y={1240 - 60 * shade} s={0.9 + 1.15 * shade} fill="#0a0718" />}
  </g>
);

/* ---------- hook ---------- */
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const q = (i: number, k: number) => 1 + k * (t >= HITS[i] && t < END - 0.45 ? Math.exp(-(t - HITS[i]) * 7) : 0);
  const w = (i: number, k: number, c: string, s: string) => <span style={{ display: "inline-block", transform: `scale(${q(i, k)})`, ...outlined(c, 28) }}>{s}</span>;
  return <div style={{ position: "absolute", left: 0, top: 70, width: 1080, textAlign: "center", fontWeight: 700, lineHeight: 1.2 }}><div style={{ fontSize: 156 }}>{w(0, 0.12, "#fff", "আপন")} {w(1, 0.12, "#fff", "ভেবে")}</div><div style={{ fontSize: 214, marginTop: -26 }}>{w(2, 0.2, "#ffe14a", "বললাম")}</div></div>;
};
const NIGHT = (lit: boolean[], extra?: Partial<React.ComponentProps<typeof Yard>>) => <Yard time="night" walls="brick" lit={lit} {...extra} />;
const Peek: React.FC<{ t: number; x?: number; y?: number; s?: number }> = ({ t, x = 880, y = 1760, s = 1.25 }) => <FoxShadow x={x + wave(t, 1.6, 8)} y={y + wave(t, 2.1, 6)} s={s} />;
const hook = (t: number): Shot => {
  const k = HITS.reduce((s, h, i) => (t >= h ? s + [0.6, 0.7, 1.2][i] * Math.exp(-(t - h) * 9) : s), 0);
  return {
    cam: { x: 540 + Math.sin(t * 95) * 9 * k, y: 960 + Math.cos(t * 80) * 9 * k, z: 1 + 0.05 * k + 0.03 * lin(t, 1.7, M.kotha) },
    world: NIGHT([true, true, true, true, true, t < 0.02], { bottom: <Peek t={t} /> }),
    over: <><AbsoluteFill style={{ background: "#fff", opacity: t >= HITS[2] && t < 5 ? 0.35 * Math.exp(-(t - HITS[2]) * 9) : 0 }} /><HookTitle t={t} /></>,
  };
};
const oneWord = (t: number): Shot => ({ cam: push({ x: 540, y: 960, z: 1.02 }, t, M.kotha, M.khali, 0.1), world: <NightCell t={t} hut={2} lit={1}>{A(t, "fox", { x: 560, y: 1980, s: 2.5, open: 0, face: "sly", gaze: wave(t, 1.4, 0.7), tilt: -5, over: "l", l: [-74, -262] })}</NightCell> });
const empty = (t: number): Shot => {
  const at = LE("N1") - 0.15, off = [0, 2, 1].map((_, i) => t > at + i * 0.26), lit = [!off[0], !off[2], !off[1], true, true, false];
  return { cam: { x: 540, y: 960, z: 1.12 - 0.1 * ramp(t, M.khali, LE("N1") + 0.8) }, world: NIGHT(lit, { bottom: <>{[0, 2, 1].map((c, i) => <Puff key={c} x={CELLS[c][0]} y={CELLS[c][1] - 90} u={lin(t, at + i * 0.26, at + i * 0.26 + 0.8)} s={0.8} />)}<Peek t={t} /></> }) };
};

/* ---------- when they were one ---------- */
const HOME: [Kind, number, number, number][] = [["quail", 270, 990, 0.62], ["titir", 800, 1000, 0.6], ["rabbit", 985, 1000, 0.56], ["hen", 130, 1580, 0.7], ["duck", 420, 1600, 0.7], ["goat", 900, 1590, 0.68]];
const together = (t: number): Shot => ({
  cam: push({ x: 540, y: 1040, z: 1.06 }, t, M.age, M.chitkar, 0.05),
  world: <Yard time="day" lamp={false} top={<BigLamp x={540} y={1170} s={0.95} />} bottom={<>{HOME.map(([k, x, y, s], i) => <React.Fragment key={k}>{A(t, k, { x, y: y - hop(t + i * 0.4, 3, 9), s, open: 0, face: i % 2 ? "happy" : "smile", gaze: Math.sign(540 - x) * 0.7 })}</React.Fragment>)}{A(t, "chick", { x: 640 + wave(t, 1.8, 60), y: 1790 - hop(t, 7, 26), s: 0.62, open: 0.3, face: "happy" })}{A(t, "duckling", { x: 760 + wave(t, 1.8, 60), y: 1800 - hop(t + 0.2, 7, 26), s: 0.62, open: 0.3, face: "happy" })}</>} />,
});
const CROWD: [Kind, number, number, number, number][] = [["titir", 150, 1500, 0.95, -1], ["goat", 900, 1500, 1.0, 1], ["rabbit", 380, 1470, 0.9, -1], ["hen", 190, 1840, 1.05, -1], ["duck", 890, 1850, 1.05, 1]];
const allRun = (t: number): Shot => {
  const [sx, sy] = shake(t, M.chitkar + 0.15, 8);
  return {
    cam: { x: 540 + sx, y: 960 + sy, z: 1.1 - 0.08 * ramp(t, M.chute - 0.2, M.chute + 0.6) },
    world: <g><CellBg wall={false} hut={0} />{t < M.parena && A(t, "fox", { x: 700 + 90 * ramp(t, M.chute, M.chute + 0.8), y: 1400, s: 1.35, shawl: false, open: t < M.chute ? 0.7 : 0.9, face: t < M.chute ? "sly" : "shock", gaze: -0.8, l: [-150, -330], r: [150, -330] })}{CROWD.slice(0, 3).map(([k, x, y, s, d], i) => <React.Fragment key={k}>{A(t, k, { x: x + d * 900 * (1 - ramp(t, M.chute + i * 0.08, M.chute + 0.65 + i * 0.08)), y: y - hop(t, 12, 22), s, open: 0.7, face: "angry", gaze: -d, stride: 14, r: [150, -330] })}</React.Fragment>)}{A(t, "quail", { x: 540, y: 1780 + wave(t, 40, 3), s: 1.5, open: t < M.chute + 0.4 ? 1 : 0.2, face: t < M.chute + 0.4 ? "shock" : "happy", l: [-150, -240], r: [150, -240] })}{CROWD.slice(3).map(([k, x, y, s, d], i) => <React.Fragment key={k}>{A(t, k, { x: x + d * 900 * (1 - ramp(t, M.chute + 0.2 + i * 0.1, M.chute + 0.9 + i * 0.1)), y: y - hop(t, 12, 22), s, open: 0.7, face: "angry", gaze: -d, stride: 14, l: [-180, -240], r: [180, -240] })}</React.Fragment>)}</g>,
  };
};
const chased = (t: number): Shot => {
  const u = t - M.parena, fx = 560 + 780 * ramp(t, LE("N2") - 0.7, LE("N2") + 0.6);
  return { cam: { x: 540, y: 960, z: 1.03 }, world: <g><CellBg wall={false} hut={3} />{A(t, "fox", { x: fx, y: 1560 - hop(t, 10, 40), s: 1.5, shawl: false, face: "shock", open: 0.8, gaze: -1, lean: 12, stride: 30, l: [-150, -340], r: [150, -340] })}{(["goat", "rabbit", "hen", "duck"] as Kind[]).map((k, i) => <React.Fragment key={k}>{A(t, k, { x: -120 - i * 60 + 340 * ramp(u, 0, 0.9) + [0, 240, 40, 330][i], y: [1480, 1500, 1840, 1860][i] - hop(t + i * 0.13, 11, 26), s: [1.05, 0.9, 1.05, 1.05][i], face: "angry", open: 0.7, gaze: 1, lean: 8, stride: 18, r: [160, -320] })}</React.Fragment>)}<Puff x={fx - 160} y={1560} u={(t * 1.6) % 1} s={0.8} c="#f2e6c2" /></g> };
};

/* ---------- the guest ---------- */
const guest = (t: number): Shot => {
  const u = ramp(t, M.mehman, L("N3") + 1.0), walk = u < 1 && u > 0 ? 1 : 0;
  return { cam: push({ x: 540, y: 980, z: 1.03 }, t, M.mehman, M.whisper1, 0.06), world: <g><CellBg wall={false} hut={3} />{A(t, "hen", { x: 270, y: 1700, s: 1.4, face: t > LE("N3") - 0.6 ? "happy" : "flat", gaze: 0.9 })}{A(t, "fox", { x: 1320 - 540 * u, y: 1760 - walk * hop(t, 9, 16), s: 1.6, open: 0, face: u < 1 ? "smile" : "happy", gaze: -0.8, stride: 16 * walk, l: [-60, -200], r: [70, -200], front: <SweetPot at={[4, -176]} s={0.86} /> })}</g> };
};
const FOXEAR = (t: number, extra?: Partial<AnimalProps>) => A(t, "fox", { x: 800 + wave(t, 1.3, 5), y: 1790, s: 1.62, face: "sly", gaze: -0.9, tilt: -9, lean: -5, over: "l", l: [-112, -290 + wave(t, 5, 4)], r: [84, -190], front: Pot(), ...extra });
const whisper1 = (t: number): Shot => ({ cam: push({ x: 540, y: 1020, z: 1.03 }, t, M.whisper1, M.apon1, 0.08), world: <g><CellBg hut={1} wall={false} />{A(t, "hen", { x: 290, y: 1760, s: 1.6, face: t > M.hari + 0.2 ? "shock" : "flat", gaze: 0.9, tilt: 5, l: [-176, -120] })}{FOXEAR(t)}</g> });
/** alone with the viewer: the sentence that does all the damage */
const mine = (from: number, to: number) => (t: number): Shot => ({ cam: push({ x: 540, y: 960, z: 1.0 }, t, from, to, 0.09), world: <g><Burst a="#6b2a55" b="#7b3563" t={t} cy={1200} />{A(t, "fox", { x: 520, y: 1940, s: 2.35, face: t > M.nam && from < M.nam ? "sly" : "smile", gaze: -0.5, tilt: wave(t, 1.8, 4), over: "r", r: t > M.nam && from < M.nam ? [26, -258] : [30, -190], l: [-122, -150] })}</g> });
const henRage = (t: number): Shot => { const k = pop(t, M.rag, 9); return { cam: push({ x: 540, y: 1000, z: 1.05 }, t, M.rag, M.hashghor, 0.08), world: <g><Burst a="#c8362e" b="#d8473c" t={t} />{A(t, "hen", { x: 540 + wave(t, 45, 5), y: 1800, s: 2.1 * (0.9 + 0.1 * k), face: "angry", open: 0.75, gaze: 0, l: [-180, -230], r: [180, -230] })}{[-1, 1].map((d) => <Puff key={d} x={540 + d * 260} y={860} u={((t - M.rag) * 1.3 + (d > 0 ? 0.4 : 0)) % 1} s={0.8} c="#fff" />)}</g> }; };
const toDuck = (t: number): Shot => { const u = ramp(t, M.hashghor, M.whisper2 - 0.5), w = u > 0 && u < 1 ? 1 : 0; return { cam: push({ x: 540, y: 980, z: 1.03 }, t, M.hashghor, M.whisper2, 0.05), world: <g><Pond />{A(t, "duck", { x: 280, y: 1640, s: 1.35, open: 0, face: "smile", gaze: 0.8 })}{A(t, "fox", { x: 1290 - 500 * u, y: 1760 - w * hop(t, 9, 16), s: 1.55, open: 0, face: "happy", gaze: -0.8, stride: 16 * w, l: [-60, -200], r: [70, -200], front: <SweetPot at={[4, -176]} s={0.86} /> })}</g> }; };
const whisper2 = (t: number): Shot => {
  const b = pop(t, M.gora - 0.1, 10);
  return { cam: push({ x: 540, y: 990, z: 1.03 }, t, M.whisper2, M.apon2, 0.05), world: <g><Pond />{A(t, "duck", { x: 290, y: 1760, s: 1.55, face: t > M.gora + 0.4 ? "shock" : "flat", gaze: 0.8, gazeY: t > M.gora + 0.4 ? -0.7 : 0, tilt: 4 })}{FOXEAR(t)}
    <Bubble id="roll" x={500} y={560} r={250} s={b} bg="#ffe3a3" to={[330, 1040]}><g transform={`rotate(${(t - M.gora) * 190} 0 30)`}><Animal kind="hen" x={0} y={190} s={0.82} face="happy" mouth={1} frame={t * FPS} l={[-180, -230]} r={[180, -230]} /></g></Bubble></g> };
};
const ashamed = (t: number): Shot => ({ cam: push({ x: 540, y: 1000, z: 1.05 }, t, M.lojja, M.dor, 0.07), world: <g><Pond time="dusk" />{A(t, "duck", { x: 540, y: 1800, s: 2.0, open: 0, face: "sad", gazeY: 1, tilt: 5, l: [-90, -60], r: [90, -60] })}</g> });

/* ---------- the walls ---------- */
const AngryRow = (t: number) => <>{([["quail", 100, 1020, 0.5], ["titir", 460, 1030, 0.48], ["rabbit", 815, 1030, 0.48]] as [Kind, number, number, number][]).map(([k, x, y, s]) => <React.Fragment key={k}>{A(t, k, { x, y, s, open: 0, face: "angry", gaze: x < 500 ? 1 : -1 })}</React.Fragment>)}</>;
const AngryRow2 = (t: number) => <>{([["hen", 100, 1570, 0.55, 1], ["duck", 450, 1575, 0.55, -1], ["goat", 815, 1580, 0.54, -1]] as [Kind, number, number, number, number][]).map(([k, x, y, s, g]) => <React.Fragment key={k}>{A(t, k, { x, y, s, open: 0, face: k === "goat" ? "sad" : "angry", gaze: g })}</React.Fragment>)}</>;
const walls = (t: number): Shot => {
  const st = t > M.itdewal ? "brick" : t > M.bera ? "fence" : t > M.dor + 0.3 ? "rope" : "none", at = t > M.itdewal ? M.itdewal : M.bera, [sx, sy] = shake(t, at, st === "brick" ? 16 : 8);
  return { cam: { x: 540 + sx, y: 980 + sy, z: 1.03 }, world: <Yard time="dusk" walls={st} top={AngryRow(t)} middle={AngryRow2(t)} bottom={st === "brick" ? <>{[363, 717].map((x) => <Puff key={x} x={x} y={1100} u={lin(t, M.itdewal, M.itdewal + 0.9)} s={1.3} c="#f0d9c8" />)}</> : null} /> };
};
const cart = (t: number): Shot => {
  const x = 1060 - 330 * ramp(t, M.it - 0.1, M.dorja - 0.2), roll = t * 3;
  return { cam: push({ x: 540, y: 1100, z: 1.12 }, t, M.it, M.dorja, 0.04), world: <Yard time="dusk" walls="brick" middle={AngryRow2(t)} top={AngryRow(t)} bottom={<><g transform={`rotate(${wave(roll, 4, 0.8)} ${x - 440} 1800)`}><BrickCart at={[x - 440, 1800]} s={1.25} /></g>{A(t, "fox", { x: x + 30, y: 1870 - hop(t, 7, 10), s: 1.12, open: 0, face: "happy", lean: -8, stride: 20, l: [-140, -160], r: [-110, -170] })}</>} /> };
};
const backDoor = (t: number): Shot => ({ cam: push({ x: 540, y: 1000, z: 1.03 }, t, M.dorja, M.hashi, 0.06), world: <g><CellBg time="dusk" hut={1} /><BackDoor at={[860, 1284]} s={1.65} open={0.15 + 0.85 * ramp(t, M.dorja + 0.05, M.dorja + 0.8)} />{A(t, "hen", { x: 260, y: 1780, s: 1.4, face: "smile", gaze: 0.9, gazeY: -0.3 })}{A(t, "fox", { x: 640, y: 1800, s: 1.55, face: "happy", gaze: -0.6, r: [150, -330 + wave(t, 3, 8)], l: [-122, -160] })}</g> });
const grin = (t: number): Shot => ({ cam: push({ x: 540, y: 960, z: 1.04 }, t, M.hashi, M.chagol, 0.1), world: <g><Sky time="dusk" h={1300} /><rect x={-300} y={1290} width={1800} height={900} fill="#472c60" />{A(t, "fox", { x: 540, y: 1960, s: 2.4, open: 0, face: "sly", gaze: 0.8, tilt: 4, l: [-40, -200 + wave(t, 9, 6)], r: [40, -200 - wave(t, 9, 6)] })}</g> });

/* ---------- the one who asks ---------- */
const Goat = (t: number) => {
  const up = ramp(t, M.chagol, M.chagol + 0.5), away = pop(t, M.chup, 12), dy = (k: number) => 14 * Math.sin(k + t * 2);
  return (
    <g><CellBg time="dusk" hut={3} />{A(t, "goat", { x: 540, y: 1250 + 640 * (1 - up), s: 1.5, face: t > M.chup + 0.4 ? "sad" : "angry", l: [-150, -90], r: t > M.chup + 0.4 ? [122, -150] : [160, -330 + wave(t, 8, 14)] })}
      <Bricks x={-60} y={1180} w={1200} h={560} k={1.25} /><rect x={-300} y={1740} width={1800} height={600} fill="#c39a86" /><path d="M-300 1740 H1500" stroke={INK} strokeWidth={9} />
      {A(t, "hen", { x: 190, y: 1850 + dy(0) * 0.2, s: 1.06, open: 0, face: away ? "flat" : "smile", gaze: -away, tilt: -8 * away })}{A(t, "rabbit", { x: 545, y: 1870, s: 0.98, open: 0, face: away ? "flat" : "smile", gaze: -away, tilt: -6 * away, l: [-122 + 102 * away, -150 - 50 * away], r: [122 - 92 * away, -150 - 30 * away] })}{A(t, "duck", { x: 890, y: 1850, s: 1.06, open: 0, face: away ? "flat" : "smile", gaze: away, tilt: 8 * away })}
    </g>
  );
};
const asks = (t: number): Shot => ({ cam: push({ x: 540, y: 970, z: 1.02 }, t, M.chagol, M.ulto, 0.06), world: Goat(t) });
const expelled = (t: number): Shot => {
  const u = lin(t, M.ulto, M.raat + 0.4), near = t > M.jhogra;
  return { cam: { x: 540, y: 1010, z: near ? 1.12 : 1.02 }, world: <g><Sky time="dusk" h={820} /><rect x={-300} y={812} width={1800} height={1500} fill="#c39a86" /><path d="M-300 812 H1500" stroke={INK} strokeWidth={8} /><path d="M560 2000 Q520 1500 1100 1180 L1200 1260 Q760 1520 860 2000Z" fill="#dcb8a2" stroke={INK} strokeWidth={7} /><Bricks x={-80} y={860} w={420} h={700} k={1.2} /><BackDoor at={[180, 1560]} s={1.5} />
    {(["hen", "rabbit"] as Kind[]).map((k, i) => <React.Fragment key={k}>{A(t, k, { x: [50, 225][i], y: 1090, s: 0.86, open: near ? 0.6 * hop(t + i, 9, 1) : 0, face: "angry", gaze: 1 })}</React.Fragment>)}<Bricks x={-80} y={860} w={420} h={700} k={1.2} /><BackDoor at={[180, 1560]} s={1.5} />
    {A(t, "goat", { x: 520 + 230 * u, y: 1740 - hop(t, 5, 12), s: 1.5, open: 0, face: "sad", gaze: near ? -0.9 : 0.5, stride: 12, r: [84, -216], front: <Bundle at={[70, -300]} s={1.05} r={8} /> })}</g> };
};

/* ---------- the lamps ---------- */
const nightYard = (t: number, a: number, b: number, lit: boolean[], shx: [number, number], gone?: number, goneAt = 0): Shot => ({
  cam: push({ x: 540, y: 990, z: 1.04 }, t, a, b, 0.06),
  world: NIGHT(lit, { bottom: <>{gone !== undefined && <Puff x={CELLS[gone][0]} y={CELLS[gone][1] - 90} u={lin(t, goneAt, goneAt + 0.9)} s={0.9} />}<Peek t={t} x={shx[0] + (shx[1] - shx[0]) * ramp(t, a, b)} /></> }),
});
const night1 = (t: number) => nightYard(t, M.raat, M.koyel, [true, true, true, true, true, false], [1150, 620]);
const scream = (t: number): Shot => { const off = ramp(t, M.nebhe1 + 0.05, M.nebhe1 + 0.15), g = ramp(t, M.koyel - 0.1, LE("Q1")), [sx, sy] = shake(t, L("Q1"), 12); return { cam: { x: 540 + sx, y: 1000 + sy, z: 1.04 + 0.08 * g }, world: <NightCell t={t} hut={0} lit={1 - off} shade={0.35 + 0.65 * g}>{off < 0.5 && A(t, "quail", { x: 500 + wave(t, 50, 4), y: 1800, s: 1.9, face: "shock", gaze: 0.4, l: [-160, -250], r: [160, -250] })}<Puff x={500} y={1560} u={lin(t, M.nebhe1 + 0.1, M.nebhe1 + 0.8)} s={1.5} /></NightCell> }; };
const drama = (t: number): Shot => ({ cam: push({ x: 540, y: 1010, z: 1.04 }, t, M.titir, M.raat2, 0.05), world: <NightCell t={t} hut={1} lit={1}>{A(t, "titir", { x: 560, y: 1800, s: 1.8, open: t > M.natok - 0.1 && t < LE("N7") ? timing.env[Math.floor(t * FPS)] ?? 0 : 0, face: "flat", gaze: -0.9, tilt: 4, cotton: true, r: [70, -190] })}</NightCell> });
const night2 = (t: number): Shot => {
  const off = t > M.nebhe2, [sx, sy] = shake(t, M.nebhe2, 7);
  return { cam: { x: 540 + sx, y: 940 + sy, z: 1.1 + 0.1 * ramp(t, M.raat2, M.nebhe2) }, world: NIGHT([false, !off, true, true, true, false], { bottom: <>{!off && A(t, "titir", { x: 540 + wave(t, 45, 3), y: 1050, s: 0.66, face: "shock", open: 0.8 * hop(t, 6, 1), l: [-190, -250], r: [190, -250] })}<Puff x={540} y={900} u={lin(t, M.nebhe2, M.nebhe2 + 0.9)} s={1.1} /><Peek t={t} x={540} y={1480} s={0.95} /></> }) };
};
const three = (t: number): Shot => ({ cam: push({ x: 540, y: 1000, z: 1.02 }, t, M.tokhono, M.raat3, 0.05), world: <g><Sky time="night" h={560} /><Bricks x={-60} y={500} w={1200} h={900} k={1.25} c="#8a5468" line="#643a50" /><rect x={-400} y={1400} width={1900} height={1000} fill="#48618c" /><path d="M-400 1400 H1500" stroke={INK} strokeWidth={9} />
  {(["rabbit", "hen", "duck"] as Kind[]).map((k, i) => { const say = t > M.natok2 - 0.05 && t < LE("N8") ? timing.env[Math.floor(t * FPS)] ?? 0 : 0; return <React.Fragment key={k}>{A(t, k, { x: 190 + i * 350, y: 1690, s: [1.12, 1.15, 1.15][i], open: say, face: "flat", gaze: [1, 0, -1][i], tilt: [-5, 0, 5][i], cotton: k !== "rabbit" })}</React.Fragment>; })}
  {[355, 715].map((x) => <Bricks key={x} x={x - 22} y={760} w={44} h={1120} k={0.8} />)}{[190, 540, 890].map((x) => <Lamp key={x} x={x} y={900 + wave(t + x, 2, 4)} s={1.05} />)}<Veil o={0.12} /></g> });
const night3 = (t: number) => nightYard(t, M.raat3, M.futo, [false, false, t < M.nebhe3, true, true, false], [540, 200], 2, M.nebhe3);

/* ---------- the hole ---------- */
const HoleWall = (z = 1) => (
  <g><Sky time="day" h={760} /><rect x={-400} y={750} width={1900} height={1500} fill="#cfe08a" /><path d="M-400 750 H1500" stroke={INK} strokeWidth={9} /><Bricks x={394} y={480} w={292} h={1190} k={1.1 * z} /><path d="M458 1670 V1500 Q540 1330 622 1500 V1670Z" fill="#8fbf6a" {...J} strokeWidth={10} /><path d="M464 1664 V1500 Q500 1424 536 1418 Q500 1470 500 1664Z" fill="#7d3d28" stroke="none" /></g>
);
const chickAt = (t: number, p: Partial<AnimalProps> & { open?: number }) => A(t, "chick", { x: 206, y: 1760, s: 1.72, gaze: 1, r: [112, -120], ...p });
const ducklingAt = (t: number, p: Partial<AnimalProps> & { open?: number }) => A(t, "duckling", { x: 874, y: 1760, s: 1.72, gaze: -1, l: [-112, -120], ...p });
const hole = (t: number): Shot => {
  const known = t > M.bujhlo, both = t > M.eksathe, d = known ? "shock" : both ? "smile" : "angry", now = pop(t, M.bujhlo, 9), b = pop(t, M.bujhlo + 0.25, 10);
  const c1 = t < M.d1, cam: Cam = c1 ? push({ x: 440, y: 1240, z: 1.25 }, t, M.futo, M.d1, 0.05) : t < M.c2 ? push({ x: 640, y: 1240, z: 1.25 }, t, M.d1, M.c2, 0.05) : both ? { x: 540, y: 1060 - 60 * now, z: 1.08 - 0.04 * now } : { x: 440, y: 1240, z: 1.3 };
  return { cam, world: <g>{HoleWall()}{chickAt(t, { face: t > M.c2 && !both ? "flat" : d, y: 1760 - (c1 ? hop(t, 6, 10) : 0) })}{ducklingAt(t, { face: c1 ? "shock" : d, y: 1760 - (t > M.d1 && t < M.c2 ? hop(t, 6, 10) : 0) })}
    {known && <Bubble id="aha" x={540} y={620} r={236} s={b} bg="#7b3563" to={[540, 1400]}><Animal kind="fox" x={0} y={300} s={0.98} face="sly" gaze={0} frame={t * FPS} over="r" r={[26, -258]} /></Bubble>}</g> };
};

/* ---------- the trap ---------- */
const trapSet = (t: number): Shot => {
  const k = t > M.apon3 && t < M.lobh, end = t > M.lobh;
  if (k) return { cam: push({ x: 540, y: 960, z: 1.02 }, t, M.apon3, M.lobh, 0.08), world: <g><Burst a="#2f7f8f" b="#3a90a0" t={t} cy={1200} />{A(t, "duckling", { x: 540, y: 1760, s: 3.0, face: "smile", gaze: wave(t, 1.6, 0.9), tilt: wave(t, 1.8, 4), r: t > M.nam2 ? [36, -150] : [106, -60] })}</g> };
  return { cam: push({ x: 540, y: 1010, z: end ? 1.15 : 1.03 }, t, end ? M.lobh : M.fad, end ? M.dhoke : M.apon3, 0.06), world: <g><Sky time="dusk" h={900} /><rect x={-300} y={892} width={1800} height={1400} fill="#c39a86" /><path d="M-300 892 H1500" stroke={INK} strokeWidth={8} /><Hut x={860} y={1130} s={1.3} i={4} lamp={false} />
    <Bricks x={90} y={1480} w={380} h={300} k={1} />{A(t, "duckling", { x: 280, y: 1470, s: 1.45, face: "smile", gaze: 0.9, r: [104, -200], lean: 6 })}{A(t, "fox", { x: 760, y: 1840, s: 1.75, open: end ? 0.6 : 0, face: end || t > M.eka + 1 ? "sly" : "smile", gaze: end ? 0 : -0.9, gazeY: end ? -0.4 : 0, tilt: end ? 0 : -11, lean: end ? 0 : -6, l: end ? [-40, -190 + wave(t, 12, 8)] : undefined, r: end ? [40, -190 - wave(t, 12, 8)] : undefined })}</g> };
};
const TrapWall: React.FC<{ t: number; open: number; goat?: number }> = ({ t, open, goat = 0 }) => (
  <g><Sky time="night" h={780} />{goat > 0 && A(t, "goat", { x: 790, y: 986 + 420 * (1 - goat) + wave(t, 7, 6), s: 1.12, open: 0, face: "happy" })}<Bricks x={-60} y={710} w={1200} h={760} k={1.25} c="#8a5468" line="#643a50" /><rect x={-300} y={1470} width={1800} height={900} fill="#48618c" /><path d="M-300 1470 H1500" stroke={INK} strokeWidth={9} /><BackDoor at={[830, 1474]} s={1.7} open={open} /></g>
);
const enters = (t: number): Shot => {
  const u = ramp(t, M.dhoke + 0.45, L("N9") + 1.0), shut = t > M.slam, g = pop(t, M.slam + 0.35, 11), [sx, sy] = shake(t, M.slam, 22);
  return { cam: { x: 540 + sx, y: 960 + sy, z: 1.03 }, world: <g><TrapWall t={t} open={shut ? 0 : 0.2 + 0.8 * ramp(t, M.dhoke, M.dhoke + 0.6)} goat={g} />{u > 0 && A(t, "fox", { x: 850 - 400 * u, y: 1510 + 190 * u - (u < 1 ? hop(t, 9, 14) : 0), s: 1.05 + 0.45 * u, open: shut ? 0.8 : 0, face: shut ? "shock" : "sly", gaze: shut ? 0.9 : -0.6, stride: u < 1 ? 16 : 0, ...(shut ? { l: [-150, -380] as P, r: [150, -380] as P } : {}) })}{shut && <g {...J} opacity={1 - lin(t, M.slam + 0.3, M.slam + 0.7)}>{[-5, 25, 55].map((a) => <path key={a} d="M0 -330 v-90" transform={`translate(830 1270) rotate(${a})`} stroke="#ffe14a" strokeWidth={16} />)}</g>}</g> };
};
const jumps = (t: number): Shot => {
  const land = LE("N9") + 0.65, u = (t - M.dewal - 0.35) / 1.15, n = Math.floor(u), f = u - n, inAir = u > 0 && t < land - 0.5, h = inAir ? Math.sin(Math.PI * Math.min(1, f * 1.15)) * (330 + 50 * (n % 2)) : 0, down = t > land;
  return { cam: { x: 540, y: 960, z: 1.03 }, world: <g><TrapWall t={t} open={0} goat={1} /><g transform={down ? "translate(-215 -40) rotate(82 420 1560)" : undefined}>{A(t, "fox", { x: 420, y: 1720 - Math.max(0, h), s: 1.45, open: 0.5, face: down ? "flat" : inAir ? "shock" : "sad", gazeY: down ? 0 : -0.9, l: [-140, -460], r: [140, -460] })}</g>{down && [0, 1, 2].map((i) => <Sparkle key={i} x={800 + Math.cos(t * 4 + i * 2.1) * 150} y={1290 + Math.sin(t * 4 + i * 2.1) * 40} s={0.9} />)}</g> };
};
const cornered = (t: number): Shot => ({ cam: push({ x: 540, y: 1010, z: 1.05 }, t, M.kona, M.bol, 0.07), world: <g><TrapWall t={t} open={0} goat={0.95} />{A(t, "hen", { x: 280, y: 1800, s: 1.55, open: 0, face: "flat", gaze: 0.9, l: [-60, -200], r: [60, -200] })}{A(t, "fox", { x: 770 + wave(t, 30, 2), y: 1810, s: 1.6, face: t > L("F4") ? "smile" : "sad", gaze: -0.9, tilt: -8, lean: -4, over: "l", l: [-112, -290] })}<Sweat x={860} y={1130} t={t} /></g> });
const tellMe = (t: number): Shot => ({ cam: push({ x: 540, y: 1000, z: 1.03 }, t, M.bol, M.hash, 0.06), world: <g><Burst a="#e08a1e" b="#ee9b30" t={t} />{A(t, "hen", { x: 540, y: 1800, s: 2.1, face: "smile", gaze: 0.8, l: [-90, -90], r: [90, -90], tilt: wave(t, 5, 4) })}</g> });
const revealed = (t: number): Shot => {
  const u = ramp(t, M.hash - 0.12, M.hash + 0.45), sad = t > M.mukhshukna;
  return { cam: { x: 540, y: 1000, z: 1.02 + (sad ? 0.06 * lin(t, M.mukhshukna, M.guto) : 0) }, world: <g><TrapWall t={t} open={0} goat={1} />{A(t, "fox", { x: 830, y: 1700, s: 1.35, open: 0, face: "shock", gaze: -0.9, l: [-60, -200], r: [60, -200] })}{A(t, "duck", { x: 440, y: 1730, s: 1.5, open: 0, face: "angry", gaze: 0.9, r: [150, -230], front: <Broom at={[152, -250]} s={1.1} r={10 + wave(t, 6, 5)} /> })}{A(t, "hen", { x: 440 - 270 * u, y: 1830, s: 1.4, face: t > LE("M1") ? "angry" : "smile", gaze: 0.9, l: [-90, -90] })}{A(t, "chick", { x: 560, y: 1880 + 400 * (1 - pop(t, M.hash + 0.5)), s: 0.85, open: 0, face: "happy" })}{A(t, "duckling", { x: 740, y: 1890 + 400 * (1 - pop(t, M.hash + 0.65)), s: 0.85, open: 0, face: "happy" })}<Sweat x={900} y={1130} t={t} /></g> };
};
const butt = (t: number): Shot => {
  const u = ramp(t, M.guto, M.ure - 0.08), hit = t > M.ure - 0.08, f = lin(t, M.ure - 0.08, M.ure + 0.45), [sx, sy] = shake(t, M.ure - 0.08, 26);
  return { cam: { x: 540 + sx, y: 960 + sy, z: 1.03 }, world: <g><Burst a="#d8432f" b="#e6553d" t={t} cy={1100} />{A(t, "fox", { x: 740 + 260 * f, y: 1700 - 1500 * f, s: 1.6, open: 1, face: "shock", gaze: -1, lean: 200 * f, l: [-150, -380], r: [150, -380] })}{A(t, "goat", { x: -260 + 700 * u, y: 1760 - hop(t, 14, 16), s: 1.8, open: 0, face: "angry", gaze: 0.9, lean: hit ? 24 - 14 * f : 18, stride: hit ? 0 : 26 })}{hit && f < 0.55 && <g {...J}><path d="M0 -150 L40 -50 L150 -60 L66 14 L110 120 L0 60 L-110 120 L-66 14 L-150 -60 L-40 -50Z" transform={`translate(880 1010) scale(${1.15 * pop(t, M.ure - 0.1, 9)})`} fill="#ffe14a" strokeWidth={12} /></g>}</g> };
};
const sky = (t: number): Shot => { const f = lin(t, M.ure + 0.4, M.ure + 1.3); return { cam: FULL, world: <g>{NIGHT([false, false, false, true, true, true], { bottom: <>{A(t, "hen", { x: 400, y: 1600, s: 0.62, open: 0.6, face: "happy", l: [-180, -230], r: [180, -230] })}{A(t, "duck", { x: 250, y: 1620, s: 0.62, open: 0.6, face: "happy", l: [-170, -230], r: [170, -230] })}{A(t, "goat", { x: 800, y: 1620, s: 0.62, open: 0.6, face: "happy", r: [150, -330] })}</> })}{f < 1 && <g transform={`translate(${420 + 420 * f} ${900 - 760 * f}) rotate(${f * 900}) scale(${0.62 * (1 - f * 0.86)})`}><Animal kind="fox" x={0} y={260} face="shock" mouth={1} frame={t * FPS} l={[-150, -380]} r={[150, -380]} /></g>}<g transform={`translate(850 130) scale(${Math.sin(Math.PI * lin(t, M.ure + 1.25, M.ure + 1.75)) * 2.4})`}><path d="M0 -40 L9 -9 L40 0 L9 9 L0 40 L-9 9 L-40 0 L-9 -9Z" fill="#fff" /></g></g> }; };

/* ---------- our own lives ---------- */
const DAY: React.FC<{ c?: [string, string] }> = ({ c = ["#8f78d8", "#41307e"] }) => <g><defs><radialGradient id={`lf${c[0].slice(1)}`}><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></radialGradient></defs><rect x={-300} y={-300} width={1700} height={2500} fill={`url(#lf${c[0].slice(1)})`} /><rect x={-300} y={1560} width={1700} height={900} fill={c[1]} /><rect x={-300} y={1560} width={1700} height={900} fill="#fff" opacity={0.16} /><path d="M-300 1560 H1400" stroke={INK} strokeWidth={9} /></g>;
type Hu = Omit<React.ComponentProps<typeof Char>, "look" | "frame">;
const H = (t: number, who: "me" | "bhai" | "apon", p: Hu) => <Char seed={{ me: 1, bhai: 3, apon: 2 }[who]} {...p} look={{ me: LOOKS.extra1, bhai: LOOKS.torun, apon: LOOKS.cust1 }[who]} frame={t * FPS} />;
const life = (t: number): Shot => {
  const ask = t > M.chinben;
  return { cam: ask ? push({ x: 560, y: 1080, z: 1.16 }, t, M.chinben, M.cholen, 0.05) : push({ x: 540, y: 990, z: 1.03 }, t, M.jibon, M.chinben, 0.06), world: <g><DAY /><FoxShadow x={790 + wave(t, 1.4, 8)} y={1010} s={1.95} fill="#241a55" eyes={ask} /><Bricks x={440} y={1290} w={150} h={300} k={1} />{H(t, "me", { x: 215, y: 1780, s: 1.7, face: ask ? "flat" : "shock", gaze: 1 })}{H(t, "apon", { x: 790, y: 1800, s: 1.75, face: "sly", gaze: -1, tilt: -6 + wave(t, 2, 2), mouth: ask ? 0 : 0.4 * hop(t, 9, 1), pose: { l: [-112, -372], le: [-160, -262], r: [112, -170] } })}</g> };
};
const letsGo = (t: number): Shot => ({ cam: push({ x: 540, y: 1000, z: 1.04 }, t, M.cholen, M.shotti, 0.05), world: <g><DAY c={["#ffd36b", "#e08a2f"]} />{H(t, "apon", { x: 760, y: 1800, s: 1.75, face: "shock", gaze: -1, tilt: 6, pose: { l: [-150, -250], r: [112, -170] } })}{H(t, "me", { x: 330 + wave(t, 6, 5), y: 1800, s: 1.75, face: "happy", mouth: 0.5 * hop(t, 8, 1), gaze: 0.6, pose: { l: [-168, -330], le: [-158, -260], r: [132, -250], re: [150, -230] } })}</g> });
const goesAlong = (t: number): Shot => { const u = lin(t, M.shotti, M.jesheyal); return { cam: push({ x: 540, y: 990, z: 1.03 }, t, M.shotti, M.jesheyal, 0.03), world: <g><DAY c={["#a8e08a", "#4c9a52"]} />{H(t, "bhai", { x: 900, y: 1770, s: 1.55, face: u > 0.6 ? "happy" : "smile", gaze: -1 })}{H(t, "me", { x: 130 + 180 * u, y: 1790 - hop(t, 7, 10), s: 1.6, face: "smile", gaze: 1, stride: 10 })}<Char look={LOOKS.cust4} seed={5} frame={t * FPS} x={380 + 190 * u} y={1800 - hop(t + 0.2, 7, 10)} s={1.6} face="smile" gaze={1} stride={10} /></g> }; };
const slips = (t: number): Shot => { const run = ramp(t, M.thak + 1.1, M.bhai + 0.1); return { cam: push({ x: 540, y: 1000, z: 1.06 }, t, M.jesheyal, M.bhai, 0.06), world: <g><DAY /><FoxShadow x={690 + 900 * run} y={1010} s={1.95} fill="#241a55" />{H(t, "apon", { x: 540 + 900 * run, y: 1830, s: 1.95, face: "sheepish", gaze: wave(t, 3, 0.9), mouth: t > M.thak ? timing.env[Math.floor(t * FPS)] ?? 0 : 0, stride: run > 0 ? 18 : 0, pose: t > M.thak - 0.1 ? { l: [-150, -330 + wave(t, 12, 12)], le: [-150, -240], r: [150, -330 - wave(t, 12, 12)], re: [150, -240] } : { l: [-112, -170], r: [70, -420], re: [160, -300] } })}{run < 0.1 && <Sweat x={740} y={900} t={t} />}</g> }; };
const brothers = (t: number): Shot => { const k = pop(t, M.bhai + 0.35, 10); return { cam: push({ x: 540, y: 1000, z: 1.04 }, t, M.bhai, M.notun, 0.05), world: <g><DAY c={["#a8e08a", "#4c9a52"]} /><BigLamp x={540} y={1570} s={2.0} />{t < M.bhai + 0.4 ? <Bricks x={465} y={1290} w={150} h={400} k={1} /> : [0, 1, 2, 3, 4].map((i) => <rect key={i} x={360 + i * 80} y={1730 + (i % 2) * 46} width={78} height={44} rx={5} fill="#c96a48" stroke={INK} strokeWidth={7} transform={`rotate(${(i - 2) * 14} ${400 + i * 80} 1750)`} />)}{H(t, "me", { x: 250 + 90 * k, y: 1800, s: 1.7, face: "happy", mouth: 0.5, gaze: 1, pose: { l: [-112, -170], r: [150, -300], re: [150, -250] } })}{H(t, "bhai", { x: 830 - 90 * k, y: 1800, s: 1.7, face: "happy", mouth: 0.5, gaze: -1, pose: { l: [-150, -300], le: [-150, -250], r: [112, -170] } })}</g> }; };

/* ---------- again ---------- */
const newDoor = (t: number): Shot => {
  const say = t > L("F5") - 0.35, knock = !say ? wave(Math.max(0, t - M.notun - 0.2), 16, 14) : 0;
  return { cam: push({ x: 540, y: 980, z: say ? 1.12 : 1.03 }, t, say ? L("F5") - 0.35 : M.notun, say ? M.loop : L("F5") - 0.35, 0.08), world: <g><Sky time="dusk" h={900} /><rect x={-300} y={892} width={1800} height={1400} fill="#c39a86" /><path d="M-300 892 H1500" stroke={INK} strokeWidth={8} />{[[60, 1010, 0.7], [330, 990, 0.62], [560, 1000, 0.6]].map(([x, y, s], i) => <Hut key={x} x={x} y={y} s={s} i={i + 1} />)}<Hut x={860} y={1560} s={2.5} i={5} lamp={false} /><Lamp x={1010} y={1240} s={1.4} />
    {A(t, "fox", { x: 420, y: 1830, s: 1.75, face: say ? "sly" : "smile", gaze: say ? 0 : 0.9, hurt: true, tilt: say ? wave(t, 1.6, 4) : 4, r: say ? [30, -190] : [170 + knock, -300], l: say ? [-30, -190] : [-122, -150] })}</g> };
};
const AV: React.FC<{ id: string; t: number; k: Kind; x: number; y: number; r: number; bg: string; s: number; p: Partial<AnimalProps>; head: number; z: number }> = ({ id, t, k, x, y, r, bg, s, p, head, z }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} /><g clipPath={`url(#${id})`}>{A(t, k, { x: 0, y: head * z + r * 0.12, s: z, open: 0, ...p })}</g><circle r={r} fill="none" stroke={INK} strokeWidth={10} /></g>;
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return hook(0); // back to the first frame: the loop
  const a = M.loop;
  return {
    cam: FULL,
    world: <g><Burst a="#5b2a6b" b="#6b357b" t={t} cy={1000} /><AV id="af" t={t} k="fox" x={540} y={930} r={280} bg="#ffb95e" s={pop(t, a + 0.1, 10)} head={390} z={1.45} p={{ face: "sly", gaze: wave(t, 1.6, 0.8), over: "r", r: [26, -258] }} /><AV id="ah" t={t} k="hen" x={290} y={1400 + wave(t, 2, 6)} r={185} bg="#bfe6f5" s={pop(t, a + 0.25, 10)} head={380} z={1.05} p={{ face: "flat", gaze: 0.9 }} /><AV id="ad" t={t} k="duck" x={790} y={1400 + wave(t + 1, 2, 6)} r={185} bg="#d5efc0" s={pop(t, a + 0.37, 10)} head={380} z={1.08} p={{ face: "flat", gaze: -0.9 }} /></g>,
    over: (
      <>
        <div style={{ position: "absolute", top: 170, width: 1080, textAlign: "center", fontSize: 112, fontWeight: 700, lineHeight: 1.24, transform: `rotate(-2deg) scale(${pop(t, a, 9)})`, ...outlined("#fff", 24) }}>আপনাকে কে<br /><span style={outlined("#ffd62e", 24)}>“আপন ভেবে”</span> বলে?</div>
        <div style={{ position: "absolute", top: 1650, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 72, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে লিখুন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [M.kotha - 0.1, oneWord], [M.khali - 0.1, empty],
  [M.age, together], [M.chitkar - 0.1, allRun], [M.parena - 0.05, chased],
  [M.mehman, guest], [M.whisper1, whisper1], [M.apon1 - 0.1, mine(M.apon1, M.rag)], [M.rag, henRage],
  [M.hashghor, toDuck], [M.whisper2, whisper2], [M.apon2 - 0.1, mine(M.apon2, M.lojja)], [M.lojja, ashamed],
  [M.dor, walls], [M.it - 0.1, cart], [M.dorja, backDoor], [M.hashi, grin],
  [M.chagol, asks], [M.ulto - 0.1, expelled],
  [M.raat, night1], [M.koyel, scream], [M.titir, drama], [M.raat2, night2], [M.tokhono - 0.1, three], [M.raat3, night3],
  [M.futo, hole], [M.fad, trapSet], [M.dhoke, enters], [M.dewal - 0.1, jumps],
  [M.kona, cornered], [M.bol, tellMe], [M.hash - 0.15, revealed], [M.guto, butt], [M.ure + 0.4, sky],
  [M.jibon, life], [M.cholen - 0.55, letsGo], [M.shotti - 0.1, goesAlong], [M.jesheyal - 0.1, slips], [M.bhai, brothers],
  [M.notun, newDoor], [M.loop, endCard],
];

/* ---------- overlay text ---------- */
function outlined(fill: string, stroke: number): React.CSSProperties {
  return { color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" };
}
const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const up = w.a >= M.slam - 0.1 && w.a < M.kona ? 185 : w.a > M.chagol && w.a < M.chup ? 130 : 60; // keep clear of the goat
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

export const AponVideo: React.FC = () => {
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
      <Audio src={staticFile("apon/mix.wav")} />
    </AbsoluteFill>
  );
};
