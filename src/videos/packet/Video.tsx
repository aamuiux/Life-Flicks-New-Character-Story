// "প্যাকেটটা খুলবেন না": a dinner set that is given away eight times without being opened tells its own story.
// All timing comes from story/packet/build.py (timing.json). World coordinates are the 1080 x 1920 frame itself (camera FULL).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Face, INK, P, Pose, POSES } from "../dorji/chars";
import { Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Window } from "../babama/set";
import { CROWD, PP } from "../line/chars";
import { Country, Hut, Palm, WeddingGate } from "../line/set";
import { Baba, Bhabi, CAST, Dish, Gold, Held, J, Key, Khalu, Ma, Manager, Packet, PAPERS, Person, Pile, Scissors, Scrap, Shila, Slip, Spatula, Sweat, Tin, Tx } from "./chars";
import { Almirah, BhabiRoom, Calendar, Hall, Home, Marigold, Night, OpenBox, Pandal, Showcase, Table, Tray, Tv } from "./set";
import timing from "./timing.json";

const FPS = 60;
export const PACKET_FRAMES = timing.total;
const END = timing.total / FPS;
const M = timing.mark;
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
const mixP = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const EL: Pose = { l: [-112, -170], le: [-118, -236], r: [112, -170], re: [118, -236] };
const mix = (a: Pose, b: Pose, k: number): Pose => ({ l: mixP(a.l, b.l, k), r: mixP(a.r, b.r, k), le: mixP(a.le ?? [-118, -236], b.le ?? [-118, -236], k), re: mixP(a.re ?? [118, -236], b.re ?? [118, -236], k) });

/* ---------- cast ---------- */
type A<C extends React.ComponentType<any>> = Omit<React.ComponentProps<C>, "frame" | "mouth"> & { open?: number };
const act = <C extends React.ComponentType<any>>(C: C, who: string, seed: number) => (t: number, { open, ...p }: A<C>) => { const X = C as React.ComponentType<any>; return <X seed={seed} {...p} frame={t * FPS} mouth={open ?? mouthOf(t, who)} />; };
const Bb = act(Baba, "baba", 1), Mm = act(Ma, "ma", 2), Sh = act(Shila, "shila", 3), Nb = act(Bhabi, "bhabi", 4), Mg = act(Manager, "manager", 5), Kl = act(Khalu, "khalu", 6);
const Cr = (t: number, i: number, p: Omit<PP, "frame"> & { key?: React.Key }) => <Person key={`c${i}-${p.x}`} seed={i + 11} {...p} look={CROWD[i % 8]} frame={t * FPS} />;
/** the packet talks with its bow */
const Pk = (t: number, p: React.ComponentProps<typeof Packet>) => { const m = mouthOf(t, "packet"); return <Packet {...p} sway={(p.sway ?? 0) + wave(t, 2.1, 2) + wave(t, 17, 11) * m} s={(p.s ?? 1) * (1 + 0.012 * m)} />; };
const walk = (t: number, f = 7, a = 15) => ({ stride: wave(t, f, a), dy: -hop(t, f, 10) });
const Burst: React.FC<{ a: string; b: string; t: number; cy?: number }> = ({ a, b, t, cy = 1250 }) => <Sunburst a={a} b={b} frame={t * FPS} cy={cy} />;
const Pow: React.FC<{ t: number; at: number; x: number; y: number; s?: number; c?: string }> = ({ t, at, x, y, s = 1, c = "#ffe14a" }) => (t < at || t > at + 0.45 ? null : <g {...J} opacity={1 - lin(t, at + 0.25, at + 0.45)} transform={`translate(${x} ${y}) scale(${s * pop(t, at, 9)})`}>{[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <path key={r} d="M0 -62 V-112" transform={`rotate(${r})`} stroke={c} strokeWidth={17} />)}</g>);
const Tears: React.FC = () => <g {...J}>{[-46, 46].map((x) => <path key={x} d={`M${x} -412 q-13 22 0 31 q13 -9 0 -31Z`} fill="#4fb3ee" strokeWidth={5} />)}</g>;
const H = (t: number, p: React.ComponentProps<typeof Hall> = {}) => <Hall frame={t * FPS} {...p} />;
const BLUE: [string, string] = ["#2c6fa8", "#225a8c"], GREEN: [string, string] = ["#2f8f6a", "#257555"], WARMC: [string, string] = ["#a8485a", "#94394d"];

const REACH: Pose = { l: [-150, -380], le: [-156, -270], r: [150, -380], re: [156, -270] };
const UP: Pose = { l: [-60, -214], le: [-150, -226], r: [60, -214], re: [150, -226] };
const TUCK: Pose = { l: [-66, -200], le: [-158, -232], r: [66, -200], re: [158, -232] };
const SHOW: Pose = { l: [-112, -170], r: [170, -330], re: [144, -240] };
const CHEST: Pose = { l: [-112, -170], r: [30, -268], re: [150, -230] };

/* ---------- hook: scissors on the ribbon ---------- */
const Title: React.FC<{ t: number }> = ({ t }) => {
  const q = 1 + 0.1 * (t >= M.shout && t < END - 0.45 ? Math.exp(-(t - M.shout) * 6) : 0);
  return <div style={{ position: "absolute", left: 0, top: 110, width: 1080, textAlign: "center", fontWeight: 700, lineHeight: 1.16, transform: `scale(${q})` }}><div style={{ fontSize: 158, ...outlined("#fff", 28) }}>প্যাকেটটা</div><div style={{ fontSize: 190, marginTop: -6, ...outlined("#ffe14a", 30) }}>খুলবেন না</div></div>;
};
/** everybody leaps at the packet when the scissors touch it. `at` = the leap, `snip` = the blades close */
const Leap: React.FC<{ t: number; at: number; snip: number; n?: number; quiet?: boolean }> = ({ t, at, snip, n = 8, quiet }) => {
  const k = t < at ? 0 : pop(t, at, 12), on = k > 0.3, f: Face = on ? "shock" : "smile", o = quiet ? 0 : undefined, m = on && !quiet && t < at + 1.3 ? 0.5 + 0.4 * hop(t, 9, 1) : 0, y = -46 * k * Math.exp(-(t - at) * 2.2);
  const top = 1880 - (176 + (n - 1) * 38) * 0.9, op = t < snip - 0.22 ? 24 : t < snip ? 24 - 21 * lin(t, snip - 0.22, snip) : 3, pz = (b: Pose) => mix(EL, b, k);
  return <g>{H(t, { low: -240 })}
    {Cr(t, 4, { x: 742, y: 1390 + y, s: 1.12, face: f, gaze: -0.3, mouth: m, pose: pz(REACH) })}{Kl(t, { x: 338, y: 1390 + y, s: 1.12, face: f, gaze: 0.3, open: o, pose: pz(REACH) })}
    {Nb(t, { x: 130, y: 1650 + y, s: 1.34, face: f, gaze: 0.9, open: o, pose: pz({ l: [-120, -380], le: [-150, -270], r: [150, -390], re: [160, -270] }), front: on ? <Sweat n={2} /> : undefined })}
    {Mg(t, { x: 955, y: 1650 + y, s: 1.34, face: f, gaze: -0.9, open: o, pose: pz({ r: [110, -380], re: [150, -270], l: [-140, -390], le: [-160, -270] }), front: on ? <Sweat n={2} /> : undefined })}
    {Sh(t, { x: 540, y: 1560, s: 1.34, face: on ? "shock" : "happy", gaze: on ? 0.5 : 0, pose: { l: [-112, -170], r: [58, (top - 230 - 1560) / 1.34], re: [140, -210] } })}
    {Pk(t, { at: [490, 1880], s: 0.9, n, mood: t >= snip ? 0.6 : 0.95, sway: t >= snip && t < snip + 0.5 ? wave(t, 40, 10) : 0 })}
    <g transform={`translate(618 ${top - 190}) rotate(194)`}><Scissors s={1.05} open={op} /></g><circle cx={618} cy={top - 190 - 40} r={30} fill={CAST.shila.skin} stroke={INK} strokeWidth={9} /><Pow t={t} at={snip} x={585} y={top - 70} s={1.1} c="#fff" /></g>;
};
const hook = (t: number): Shot => { const [sx, sy] = t < 6 ? shake(t, M.shout, 16) : [0, 0]; return { cam: { x: 540 + sx, y: 960 + sy, z: 1 + 0.05 * lin(t, 0, M.keno) }, world: <Leap t={t} at={M.shout} snip={M.cut} />, over: <Title t={t} /> }; };
const why = (t: number): Shot => ({
  cam: push(t, M.keno, M.chup, 0.08),
  world: <g>{H(t, { low: -240 })}{Sh(t, { x: 540, y: 2080, s: 2.2, face: t > L("S1") + 1 ? "smile" : "shock", gaze: t > L("S1") + 1 ? 0.7 : -0.7, tilt: t > L("S1") + 1 ? 5 : -3 })}</g>,
});
const nobodySays = (t: number): Shot => {
  const g = (i: number) => (Math.floor((t - M.chup) / 0.36 + i) % 2 ? 0.95 : -0.95);
  return { cam: push(t, M.chup, M.pk, 0.06), world: <g>{H(t)}{Kl(t, { x: 540, y: 1690, s: 1.55, open: 0, face: "sheepish", gaze: g(0), front: <Sweat n={2} /> })}{Nb(t, { x: 205, y: 1860, s: 1.7, open: 0, face: "sheepish", gaze: g(1), front: <Sweat n={2} /> })}{Mg(t, { x: 870, y: 1860, s: 1.66, open: 0, face: "sheepish", gaze: -g(1), front: <Sweat /> })}</g> };
};
const nobodyKnows = (t: number): Shot => ({
  cam: push(t, M.pk, M.sobai, 0.09, { x: 540, y: 1000, z: 1 }),
  world: <g>{H(t, { low: -200 })}{Nb(t, { x: 190, y: 1270, s: 1.3, open: 0, face: "sheepish", gaze: 0.8, front: <Sweat n={2} /> })}{Mg(t, { x: 890, y: 1270, s: 1.3, open: 0, face: "sheepish", gaze: -0.8, front: <Sweat n={2} /> })}{Kl(t, { x: 540, y: 1180, s: 1.2, open: 0, face: "sheepish", gaze: 0, front: <Sweat n={2} /> })}{Pk(t, { at: [500, 1830], s: 1.42, n: 8, mood: 0.75 })}</g>,
});
const everyone = (t: number): Shot => ({
  cam: push(t, M.sobai, M.age, 0.04),
  world: <g>{H(t, { low: -200 })}{([[190, 2, 0], [545, 3, 1], [895, 8, 2]] as const).map(([x, n, i]) => { const at = M.sobai + 0.15 + 0.55 * i, u = pop(t, at, 10), p = { x, y: 1850, s: 1.42, open: 0, face: (t > at ? "sheepish" : "smile") as Face, gaze: t > at ? 0.6 - 0.6 * i : 0, pose: mix(EL, UP, Math.min(1, u)) };
    return <g key={x}>{i === 0 ? Nb(t, p) : i === 1 ? Kl(t, p) : Mg(t, p)}{u > 0 && <g transform={`translate(${x} 880) scale(${u})`}><circle cy={210} r={13} fill="#fff" stroke={INK} strokeWidth={7} /><circle cy={172} r={21} fill="#fff" stroke={INK} strokeWidth={8} /><circle r={150} fill="#fff6d8" stroke={INK} strokeWidth={11} /><Packet at={[-10, n === 8 ? 98 : 74]} s={n === 8 ? 0.36 : 0.56} n={n} tag={false} /></g>}</g>; })}</g>,
});

/* ---------- the first house ---------- */
const HomeA: React.FC<{ dust?: boolean; x?: number; children?: React.ReactNode }> = ({ dust, x = 290, children }) => <g><Home /><Window x={690} y={520} w={270} h={330} curtain="#ef7f6a" /><Almirah at={[x, 1480]} s={0.98} dust={dust} />{children}</g>;
const takes = (t: number): Shot => {
  const u = ramp(t, M.nilo, M.nilo + 0.85), q = mixP([300, 632], [735, 1590], u), up = Math.max(ramp(t, M.age + 0.1, M.nilo), 0);
  return { cam: push(t, M.age, M.gorbo, 0.03), world: <g><HomeA dust={u > 0.1} />{Bb(t, { x: 750, y: 1830, s: 1.5, face: "happy", gaze: -0.6 * (1 - u), pose: u > 0.6 ? UP : mix(EL, { l: [-170, -430], le: [-160, -300], r: [112, -170], re: [118, -236] }, up * (1 - u * 0.5)) })}<Packet at={[q[0], q[1] - Math.sin(Math.PI * u) * 90]} s={0.84 + 0.22 * u} n={1} r={-14 * Math.sin(Math.PI * u)} sway={wave(t, 9, 8) * u} mood={1} /></g> };
};
const proud = (t: number): Shot => { const d = t < M.gorbo + 0.6 ? wave(t, 20, 12) : 0; return { cam: push(t, M.gorbo, M.taka, 0.06), world: <g><HomeA dust />{Bb(t, { x: 680, y: 1900, s: 1.72, face: "happy", gaze: -0.3, pose: t < M.gorbo + 0.6 ? { l: [-30 + d, -240], le: [-140, -215], r: [30 - d, -240], re: [140, -215] } : TUCK })}{Array.from({ length: 7 }, (_, i) => { const u = lin(t, M.gorbo + i * 0.07, M.gorbo + 0.9 + i * 0.07); return u > 0 && u < 1 ? <circle key={i} cx={680 + (i - 3) * 60 * (0.4 + u)} cy={1500 + u * 130} r={10 + 10 * u} fill="#d8c8a8" opacity={0.8 * (1 - u)} /> : null; })}</g> }; };
const free = (t: number): Shot => ({ cam: push(t, M.taka, M.khunti, 0.08), world: <g><Burst a="#2f9a5c" b="#43ae70" t={t} />{Bb(t, { x: 540, y: 2060, s: 2.15, face: "happy", gaze: 0, tilt: wave(t, 5, 3), pose: TUCK })}</g> });
const Kitchen: React.FC = () => <g><Home /><Calendar at={[850, 640]} s={1.15} /><g {...J}><path d="M-20 1010 H380 V1050 H-20Z" fill="#c98a4c" strokeWidth={9} />{[60, 190, 320].map((x, i) => <g key={x} transform={`translate(${x} 1010)`}><path d="M-46 0 V-96 H46 V0Z" fill={["#f3b0a0", "#bfe3b0", "#a9cdec"][i]} strokeWidth={8} /><path d="M-52 -96 H52 V-124 H-52Z" fill="#fff3d8" strokeWidth={8} /></g>)}</g></g>;
const spatula = (t: number): Shot => {
  const at = M.pore, u = lin(t, at, at + 0.38), b = t > at + 0.38 ? Math.exp(-(t - at - 0.38) * 7) * hop(t - at - 0.38, 13, 60) : 0, [sx, sy] = shake(t, at + 0.38, 10), hx = 540 + 40 * 1.6, hy = 1740 - 262 * 1.6, drop = t >= at;
  return { cam: { x: 540 + sx, y: 960 + sy, z: 1 + 0.04 * lin(t, M.khunti, M.oitai) }, world: <g><Kitchen />{Mm(t, { x: 540, y: 1740, s: 1.6, open: 0, face: t < M.khunti + 0.2 ? "smile" : "shock", gaze: -0.5, pose: { l: [-112, -170], r: [40, -262], re: [146, -222] } })}
    <Spatula at={drop ? [hx + 130 * u, hy + 120 + (1670 - hy) * u * u - b] : [hx, hy + 120]} s={1.15} r={drop ? 84 * u : 0} />{!drop && <circle cx={hx} cy={hy} r={35} fill={CAST.ma.skin} stroke={INK} strokeWidth={11} />}<Pow t={t} at={at + 0.38} x={hx + 130} y={1800} s={1.5} /></g> };
};
const thatOne = (t: number): Shot => ({ cam: push(t, M.oitai, M.dour, 0.09, { x: 540, y: 1050, z: 1.07 }), world: <g><Kitchen />{Mm(t, { x: 540, y: 2100, s: 2.25, face: t > LE("M1") ? "sad" : "shock", gaze: -0.6, pose: CHEST })}</g> });
const runs = (t: number): Shot => { const d = (t - M.dour) * 520, w = walk(t, 20, 24); return { cam: FULL, world: <g><Country h={960} river={false} /><Hut x={820 - d * 0.35} y={1090} s={1} /><Palm x={1180 - d * 0.35} y={1100} s={1} /><Hut x={1500 - d * 0.35} y={1090} s={1.1} c="#ffc1b0" />{Mm(t, { x: 480 + 30 * (t - M.dour), y: 1840 + w.dy * 2, s: 1.72, open: 0, face: "shock", gaze: 0.9, tilt: 6, stride: w.stride, pose: { l: [-130, -240 + wave(t, 20, 36)], le: [-150, -210], r: [130, -240 - wave(t, 20, 36)], re: [150, -210] } })}{[0, 1, 2].map((i) => <path key={i} d={`M${40 - i * 10} ${1180 + i * 190} h${150 + i * 30}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 24 + i)} />)}</g> }; };
const asks = (t: number): Shot => ({ cam: push(t, M.ghor, M.mithya, 0.05), world: <g><BhabiRoom />{Mm(t, { x: 300, y: 1830, s: 1.55, face: "sad", gaze: 0.9, dy: 0, squash: 0.02 * hop(t, 6, 1), pose: { l: [-112, -170], r: [20, -262], re: [150, -230] } } as any)}{Nb(t, { x: 775, y: 1830, s: 1.52, face: t > LE("M2") - 0.2 ? "sheepish" : "smile", gaze: -0.8 })}</g> });
const sweet = (t: number): Shot => ({ cam: push(t, M.mithya, M.janala, 0.07, { x: 540, y: 1050, z: 1.07 }), world: <g><BhabiRoom />{Nb(t, { x: 540, y: 2090, s: 2.15, face: "happy", tilt: wave(t, 5, 4), pose: { l: [-66, -200], le: [-158, -232], r: [34, -276], re: [150, -230] } })}</g> });
const telling = (t: number): Shot => {
  const u = lin(t, M.janala + 0.1, M.gate), x = 690 - 610 * u, w = walk(t, 8, 13);
  return { cam: push(t, M.janala, M.gate, 0.06, { x: 540, y: 980, z: 1 }), world: <g><BhabiRoom><g><Person look={CAST.uncle} x={x} y={690 + w.dy} s={0.98} seed={8} frame={t * FPS} stride={w.stride} face="sheepish" gaze={-0.8} pose={{ l: [-70, -270], le: [-140, -220], r: [70, -270], re: [140, -220] }} /><Packet at={[x - 12, 492 + w.dy]} s={0.62} n={2} mood={0.35} sway={wave(t, 8, 8)} /></g></BhabiRoom>
    {Mm(t, { x: 265, y: 1860, s: 1.45, face: "sad", gaze: 0.9, pose: CHEST })}{Nb(t, { x: 800, y: 1860, s: 1.45, face: t > LE("B2") + 0.3 ? "sheepish" : "happy", gaze: t > LE("B2") + 0.3 ? 0.4 : -0.5, pose: { l: [-160, -300 + wave(t, 6, 8)], le: [-150, -215], r: [26, -276], re: [150, -230] } })}</g> };
};

/* ---------- from wedding to wedding ---------- */
const toGate = (t: number): Shot => { const w = walk(t, 9, 15), u = lin(t, M.gate, M.tebil); return { cam: push(t, M.gate, M.tebil, 0.08), world: <g><Country h={900} river={false} /><Palm x={80} y={1040} s={0.8} /><WeddingGate x={560} y={1480 + 60 * u} w={900 + 120 * u} h={1030 + 120 * u} /><Person look={CAST.uncle} x={540} y={1890 + w.dy} s={1.6} seed={8} frame={t * FPS} stride={w.stride} face="sly" gaze={0.5} pose={UP} />{Pk(t, { at: [520, 1672 + w.dy], s: 1.15, n: 2, mood: 0.45 })}</g> }; };
const Confetti: React.FC<{ t: number; a: number }> = ({ t, a }) => <g>{Array.from({ length: 18 }, (_, i) => { const q = ((t - a) * 0.35 + i * 0.137) % 1; return <path key={i} transform={`translate(${40 + (i * 397) % 1000 + wave(t + i, 2, 24)} ${420 + q * 1500}) rotate(${t * 160 + i * 50})`} d="M-15 0 Q0 -18 15 0 Q0 12 -15 0Z" fill={["#ff5a7a", "#ffcf3a", "#7fe0ff"][i % 3]} stroke={INK} strokeWidth={5} />; })}</g>;
const give = (who: "bhabi" | "khalu", a: number, b: number, n: number, cloth: [string, string], host: number, first: boolean) => (t: number): Shot => {
  const u = ramp(t, a + 0.15, a + 0.55), p = { x: 255, y: 1810, s: 1.5, face: "happy" as Face, gaze: 0.7, pose: u < 1 ? mix(UP, SHOW, u) : SHOW };
  return { cam: push(t, a, b, 0.05), world: <g>{H(t, { cloth, low: first ? 0 : -60 })}{Cr(t, host, { x: 860, y: 1790, s: 1.48, face: "happy", gaze: -0.8, pose: { l: [-50, -250], le: [-145, -215], r: [50, -250], re: [145, -215] } })}{who === "bhabi" ? Nb(t, p) : Kl(t, p)}<Table at={[590, 1900]} w={520} h={170} />{Pk(t, { at: [mixP([300, 1560], [585, 1716], u)[0], mixP([300, 1560], [585, 1716], u)[1] - Math.sin(Math.PI * u) * 110], s: 0.95, n, mood: 0.6 })}</g> };
};
/** nobody opens it: a card goes in, a new paper goes over */
const wrap = (a: number, b: number, n: number, bg: [string, string], name: string) => (t: number): Shot => {
  const c = ramp(t, a + 0.02, a + 0.26), u = ramp(t, a + 0.24, a + 0.56), on = t > a + 0.56, k = on ? 1 + 0.12 * Math.exp(-(t - a - 0.56) * 9) * Math.cos((t - a) * 30) : 1, q = PAPERS[n], s = 1.5 - n * 0.045;
  return { cam: push(t, a, b, 0.04, { x: 530, y: 1150, z: 1.22 }), world: <g><Burst a={bg[0]} b={bg[1]} t={t} cy={1150} /><path d="M-60 1560 H1140 V2000 H-60Z" fill="#b5794a" stroke={INK} strokeWidth={12} /><path d="M-60 1610 H1140" stroke="#97602f" strokeWidth={11} />
    <g transform={`translate(510 1660) scale(${k}) translate(-510 -1660)`}>{Pk(t, { at: [510, 1660], s, n: on ? n + 1 : n, mood: Math.max(0, 0.85 - n * 0.11), tag: on })}</g>
    {!on && <Slip at={[640 + 130 * (1 - c), 560 + 560 * c]} r={-14 + 20 * c} s={1.35} c={PAPERS[n - 1].c}>{name}</Slip>}
    {!on && u > 0 && [-1, 1].map((d) => <g key={d} transform={`translate(${510 + d * (900 - 560 * u)} 1400) scale(${d} 1)`} {...J}><path d="M-340 -420 Q-250 -470 -120 -430 L320 -460 V330 L-60 300 Q-210 330 -340 280 Q-290 -60 -340 -420Z" fill={q.c} strokeWidth={12} />{[[-210, -300], [-60, -180], [-220, -40], [-80, 110], [70, -320], [90, -30], [190, -190], [180, 180]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={19} fill={q.d} stroke="none" />)}<path d="M-340 -420 Q-290 -60 -340 280 L-280 260 Q-240 -60 -280 -440Z" fill="#fff" strokeWidth={9} /></g>)}<Pow t={t} at={a + 0.56} x={520} y={1250} s={2.5} c="#fff" /></g> };
};
const shop = (t: number): Shot => ({
  cam: push(t, M.dokan, M.w4, 0.07),
  world: <g {...J}><rect x={-60} y={-60} width={1200} height={2100} fill="#8fd0e8" strokeWidth={0} /><path d="M40 1500 V520 H1040 V1500Z" fill="#7a4a34" strokeWidth={12} />{[790, 1060].map((y) => <g key={y}><path d={`M64 ${y} H1016 V${y + 30} H64Z`} fill="#c98a4c" strokeWidth={8} /></g>)}{[170, 355, 725, 910].map((x) => <Dish key={x} at={[x, 690]} s={0.86} />)}{[190, 890].map((x) => <Pile key={x} at={[x, 1036]} s={0.8} n={5} />)}<Dish at={[540, 690]} s={0.86} />
    <path d="M0 470 H1080 L1120 600 H-40Z" fill="#fff" strokeWidth={11} />{[0, 2, 4, 6].map((i) => <path key={i} d={`M${i * 154} 470 h154 l${(i - 3) * 11 + 6} 130 h-166Z`} fill="#e0304e" strokeWidth={8} />)}<rect x={110} y={270} width={860} height={190} rx={22} fill="#2a5fb0" strokeWidth={12} /><Tx x={540} y={404} size={134} fill="#ffe14a">নিউমার্কেট</Tx>
    <path d="M-60 1560 H1140 V2000 H-60Z" fill="#e8a860" strokeWidth={12} /><path d="M-60 1560 H1140 V1630 H-60Z" fill="#c9843e" strokeWidth={10} />{Pk(t, { at: [515, 1570], s: 1.5, n: 1, mood: 1 })}<g transform="translate(850 1400) rotate(8)"><path d="M-110 -50 L-70 -84 H110 V74 H-70 L-110 40Z" fill="#fff6d0" strokeWidth={9} /><circle cx={-76} cy={-5} r={11} fill={INK} /><Tx x={26} y={-10} size={50}>দাম</Tx><Tx x={26} y={48} size={54} fill="#e0304e">৮৫০৳</Tx></g></g>,
});
const twoNight = (t: number): Shot => {
  const u = ramp(t, M.raat + 0.5, M.polao - 0.1), x = 220 + 620 * u, w = walk(t, 10, 15), mv = u > 0 && u < 1;
  return { cam: push(t, M.raat, M.polao, 0.05), world: <g><Night /><Pandal at={[258, 1440]} c={["#e0304e", "#ffd34a"]} s={1.02} frame={t * FPS}>{Cr(t, 1, { x: 0, y: 0, s: 0.72, face: "happy" })}</Pandal><Pandal at={[822, 1440]} c={["#16a3a8", "#fff3d8"]} s={1.02} frame={t * FPS}>{Cr(t, 6, { x: 0, y: 0, s: 0.72, face: "happy" })}</Pandal>{Cr(t, 2, { x, y: 1850 + (mv ? w.dy : 0), s: 1.36, face: "sly", gaze: 0.8, stride: mv ? w.stride : 0, pose: UP })}{Pk(t, { at: [x - 14, 1672 + (mv ? w.dy : 0)], s: 0.78, n: 5, mood: 0.25, sway: mv ? wave(t, 10, 9) : 0 })}</g> };
};
const noPolao = (t: number): Shot => {
  const u = lin(t, M.polao, M.vetor - 0.35), x = -230 + 1560 * u, w = walk(t, 9, 14), look = (x - 540) / 540;
  return { cam: push(t, M.polao, M.vetor, 0.05), world: <g>{H(t, { cloth: BLUE, low: -200 })}{Cr(t, 0, { x, y: 1560 + w.dy, s: 1.42, face: "smile", gaze: 0.9, stride: w.stride, pose: { l: [-50, -214], le: [-140, -220], r: [50, -214], re: [140, -220] } })}<Table at={[530, 1880]} w={800} h={170} />{Pk(t, { at: [505, 1694], s: 1.05, n: 5, mood: 0.3 - 0.3 * u, sway: look * 16 })}<Tray at={[x, 1232 + w.dy]} s={1.15} /></g> };
};
const inside = (t: number): Shot => {
  const u = pop(t, M.vetor + 0.1, 12);
  return { cam: push(t, M.vetor, M.w6, 0.09), world: <g><Burst a="#6a46b0" b="#7a56c0" t={t} cy={1180} />{Pk(t, { at: [500, 1700], s: 2.05, n: 5, mood: 0.1 })}<g transform={`translate(500 1372) scale(${u})`}><clipPath id="pkin"><circle r={262} /></clipPath><circle r={274} fill="#5f3527" stroke={INK} strokeWidth={13} /><g clipPath="url(#pkin)"><Pile at={[-96, 214]} s={1.2} n={5} /><Dish at={[120, 110]} s={1.15} /><Dish at={[-70, -66]} s={1.25} /></g><circle r={268} fill="none" stroke="#ffe14a" strokeWidth={14} /></g>{u > 0.5 && [[170, 1010], [850, 1060], [220, 1740]].map(([x, y], i) => <Sparkle key={x} x={x} y={y} s={2 * hop(t + i * 0.4, 3, 1)} c="#fff" />)}</g> };
};

/* ---------- a year under the television ---------- */
const Wallpaper: React.FC = () => <g><rect x={-60} y={-60} width={1200} height={1400} fill="#bfe0f2" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-30 + i * 136} y={-60} width={58} height={1400} fill="#aad2e9" />)}<rect x={-60} y={1240} width={1200} height={90} fill="#8a6a4a" stroke={INK} strokeWidth={8} /><rect x={-60} y={1330} width={1200} height={800} fill="#d9a46c" stroke={INK} strokeWidth={9} />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M-60 ${1440 + i * 120} H1140`} stroke="#bd8550" strokeWidth={8} />)}</g>;
const Season: React.FC<{ t: number }> = ({ t }) => {
  const k = t < M.tv + 2.1 ? 0 : t < M.tv + 3.6 ? 1 : 2;
  return <g {...J}><rect x={-10} y={-10} width={360} height={440} fill={["#27306e", "#6f87a0", "#d5dde4"][k]} strokeWidth={0} /><path d="M-20 420 V330 Q100 270 190 330 T380 320 V420Z" fill={["#1d4a50", "#3f7a55", "#a9bcb4"][k]} strokeWidth={7} />
    {k === 0 && <><path d="M176 70 A62 62 0 1 0 222 168 A48 48 0 1 1 176 70Z" fill="#ffe98a" strokeWidth={7} />{[[90, 90], [260, 70], [110, 220]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={7} fill="#fff3c0" stroke="none" />)}</>}
    {k === 1 && Array.from({ length: 18 }, (_, i) => { const y = ((t * 900 + i * 137) % 480) - 40; return <path key={i} d={`M${(i * 71) % 340} ${y} l-14 46`} stroke="#d9f0ff" strokeWidth={8} />; })}
    {k === 2 && <>{[130, 210, 290].map((y, i) => <path key={y} d={`M${-60 + wave(t + i, 1.4, 24)} ${y} q60 -40 120 0 t120 0 t120 0 t120 0`} stroke="#f6f9fb" strokeWidth={38} fill="none" opacity={0.85} />)}</>}</g>;
};
const Lace: React.FC = () => <g {...J}><path d="M250 1092 H830 L790 1180 L740 1140 L690 1186 L640 1140 L590 1186 L540 1140 L490 1186 L440 1140 L390 1186 L340 1140 L290 1180Z" fill="#fff" strokeWidth={9} />{[340, 440, 540, 640, 740].map((x) => <circle key={x} cx={x} cy={1124} r={9} fill="#f0609c" strokeWidth={4} />)}</g>;
const TvSet: React.FC<{ t: number }> = ({ t }) => <g><Wallpaper /><Window x={60} y={380} w={250} h={360} curtain="#8a5ad0"><Season t={t} /></Window><Calendar at={[915, 560]} s={1.05} />{Pk(t, { at: [520, 1560], s: 1.12, n: 6, mood: 0, bow: false })}<Lace /><Tv at={[545, 1116]} s={1.2} /></g>;
const tvTable = (t: number): Shot => ({ cam: push(t, M.tv, M.kholeni, 0.05), world: <g><TvSet t={t} />{Cr(t, 3, { x: 155, y: 1860, s: 1.24, face: "happy", gaze: 0.9, mouth: 0.4 * hop(t, 7, 1) })}{Cr(t, 4, { x: 930, y: 1860, s: 1.24, face: "smile", gaze: -0.9 })}</g> });
const stillShut = (t: number): Shot => ({ cam: { x: 520, y: 1130, z: 1.25 + 0.09 * lin(t, M.kholeni, M.w7) }, world: <TvSet t={t} /> });

/* ---------- it comes home ---------- */
const bride = (t: number): Shot => {
  const u = ramp(t, M.biye + 0.6, L("M3") - 0.2), stop = t > LE("M3") - 0.4;
  return { cam: push(t, M.biye, M.phul, 0.07, { x: 510, y: 1010, z: 1.04 }), world: <g>{H(t, { cloth: WARMC, soft: true })}{Sh(t, { x: 705, y: 1850, s: 1.78, face: "smile", gaze: -0.9 })}{Mm(t, { x: 300, y: 1860, s: 1.74, fest: true, face: u > 0.9 ? "sad" : "smile", gaze: 0.9, pose: mix(EL, { l: [-112, -170], r: [160 + (stop ? 0 : wave(t, 4, 4)), -292], re: [140, -214] }, u) })}</g> };
};
const flowers = (t: number): Shot => ({ cam: push(t, M.phul, M.ane, 0.07, { x: 540, y: 1050, z: 1.07 }), world: <g>{H(t, { cloth: WARMC, soft: true })}{Sh(t, { x: 600, y: 2110, s: 2.25, face: t > LE("S2") + 0.5 ? "smile" : "happy", gaze: -0.7, tilt: -4 })}{Mm(t, { x: 105, y: 2130, s: 2.1, fest: true, open: 0, face: t > LE("S2") + 0.4 ? "sad" : "smile", gaze: 0.8 })}</g> });
const brings = (t: number): Shot => {
  const u = ramp(t, M.ane, M.ane + 1.4), x = 1330 - 560 * u, w = walk(t, 11, 15), mv = u < 1, pk = pop(t, L("G2") - 0.25, 11), y = 1840 + (mv ? w.dy : 0);
  return { cam: push(t, M.ane, M.boro, 0.05), world: <g>{H(t)}{Sh(t, { x: 210, y: 1800, s: 1.5, face: u > 0.5 ? "shock" : "smile", gaze: 0.9 })}{Mg(t, { x: x + 20, y: y - 60, s: 1.62, face: "smile", gaze: -0.7, tilt: 5 * pk, stride: mv ? w.stride : 0, pose: { l: [-150, -250], le: [-155, -210], r: [60, -240], re: [150, -220] } })}{Pk(t, { at: [x - 40, y - 150 + 195 * pk], s: 0.98, n: 8, mood: 0.05, r: mv ? wave(t, 11, 3) : 0 })}</g> };
};
const soBig = (t: number): Shot => ({ cam: push(t, M.boro, M.ekhoni, 0.07), world: <g><Burst a="#d9683a" b="#e57c4c" t={t} cy={1150} />{Sh(t, { x: 540, y: 1700, s: 1.75, face: t > L("S3") + 0.9 ? "happy" : "shock", gaze: 0, pose: { l: [-168, -300], le: [-150, -215], r: [168, -300], re: [150, -215] } })}{Pk(t, { at: [500, 1990], s: 1.3, n: 8, mood: 0.2 })}</g> });
const openNow = (t: number): Shot => { const u = ramp(t, M.ekhoni + 0.1, M.ekhoni + 0.45); return { cam: push(t, M.ekhoni, M.nana, 0.06), world: <g>{H(t, { low: -200 })}{Sh(t, { x: 540, y: 1690, s: 1.8, face: "happy", gaze: 0.3, pose: mix(EL, { l: [-112, -170], r: [150, -330], re: [150, -235] }, u), front: <Held look={CAST.shila} hand={mixP([112, -170], [150, -330], u)}><Scissors at={[0, -40]} s={0.95} r={10} open={12 + wave(t, 16, 10)} /></Held> })}{Pk(t, { at: [500, 1940], s: 1.1, n: 8, mood: 0.5 })}</g> }; };
const nono = (t: number): Shot => ({ cam: push(t, M.nana, M.abar, 0.07, { x: 540, y: 1050, z: 1.07 }), world: <g>{H(t, { low: -200 })}{Mg(t, { x: 540, y: 2080, s: 2.1, face: t > L("G3") + 1.3 ? "sheepish" : "shock", gaze: -0.4, pose: { l: [-140 + wave(t, 15, 26), -310], le: [-150, -220], r: [140 + wave(t, 15, 26), -310], re: [150, -220] }, front: <Sweat /> })}</g> });
const again = (t: number): Shot => ({ cam: push(t, M.abar, M.r7, 0.06), world: <Leap t={t} at={M.abar + 0.12} snip={M.kyach} quiet /> });

/* ---------- paper under paper ---------- */
const NAMES = ["হায়দার", "নাসিমা", "খালু", "কামাল", "রতন", "শেফালি", "লতিফ", "ম্যানেজার"];
/** paper i (0..7) comes off; n papers are left */
const Ripped: React.FC<{ t: number; a: number; n: number; d?: number; s?: number; x?: number; y?: number; mood?: number }> = ({ t, a, n, d = 0.45, s = 1.3, x = 515, y = 1740, mood }) => {
  const u = lin(t, a + 0.05, a + 0.05 + d), i = n, k = 1 + 0.05 * wave(t, 60, 1) * (u > 0 && u < 1 ? 1 : 0);
  return <g><g transform={`translate(${x} ${y}) rotate(${u > 0 && u < 1 ? wave(t, 48, 2.2) : 0}) scale(${k}) translate(${-x} ${-y})`}>{u < 0.18 ? Pk(t, { at: [x, y], s, n: n + 1, mood: 0.4 }) : Pk(t, { at: [x, y], s, n, mood: mood ?? 1 - n * 0.1, rip: u < 1 || undefined })}</g>
    {u > 0.1 && [[-1, 0.9, 0], [1, 1, 1], [-0.45, 1.25, 2], [0.5, 1.15, 3]].map(([dx, v, j]) => <Scrap key={j} i={i} at={[x + dx * 620 * u * v, y - 260 * s + j * 30 - 620 * u * v + 900 * u * u]} r={dx * 220 * u + j * 40} s={1.25 - 0.2 * (j % 2)} />)}
    {u > 0.1 && <Slip at={[540 + 30 * u, 1150 - 690 * ramp(u, 0.1, 0.5) + wave(t, 3, 10)]} r={-30 + 36 * u} s={2.3} c={PAPERS[i].c}>{NAMES[i]}</Slip>}</g>;
};
const Floor: React.FC<{ from: number }> = ({ from }) => <g>{([[120, 1800, 7, -14], [330, 1880, 6, 20], [800, 1880, 5, -8], [985, 1790, 4, 24], [200, 1690, 3, 30], [900, 1680, 2, -20], [560, 1895, 1, 6]] as const).filter(([, , i]) => i >= from).map(([x, y, i, r]) => <Scrap key={i} at={[x, y]} i={i} r={r} s={1.05} />)}</g>;
const ripShot = (a: number, b: number, n: number, d?: number) => (t: number): Shot => { const [sx, sy] = shake(t, a + 0.05, 10); return { cam: { x: 540 + sx, y: 960 + sy, z: 1 + 0.05 * lin(t, a, b) }, world: <g>{H(t, { low: -240 })}{Mg(t, { x: 945, y: 1560, s: 1.25, open: 0, face: n >= 6 ? "sheepish" : "sad", gaze: -0.8, front: <Sweat n={2} /> })}{Nb(t, { x: 150, y: 1560, s: 1.25, open: 0, face: n < 2 ? "shock" : "happy", gaze: 0.8, pose: CHEST })}{Sh(t, { x: 540, y: 1500, s: 1.4, open: 0, face: "shock", gaze: 0, pose: { l: [-130, -250], le: [-150, -200], r: [130, -250], re: [150, -200] } })}<Floor from={n + 1} /><Ripped t={t} a={a} n={n} d={d} /></g> }; };
const laughing = (t: number): Shot => ({ cam: push(t, M.chi, M.r6, 0.07), world: <g>{H(t, { low: -200, cloth: GREEN })}{Nb(t, { x: 540, y: 2090, s: 2.15, face: "happy", tilt: wave(t, 11, 4), pose: { l: [-66, -200], le: [-158, -232], r: [70, -318], re: [160, -235] } })}</g> });
const blue = (t: number): Shot => { const f = t > L("P6") + 1.5; return { cam: push(t, M.nil, M.jome, 0.08), world: <g>{H(t, { low: -240 })}{Nb(t, { x: 235, y: 1450, s: 1.42, open: 0, face: f ? "shock" : "happy", gaze: f ? 0.5 : 0, tilt: f ? 0 : wave(t, 11, 4), pose: CHEST })}{Mg(t, { x: 870, y: 1450, s: 1.36, open: 0, face: "sheepish", gaze: -0.8 })}<Floor from={3} />{Pk(t, { at: [515, 1760], s: 1.75, n: 2, mood: 1, rip: true })}</g> }; };
const frozen = (t: number): Shot => ({ cam: { ...FULL, z: 1 + 0.2 * ramp(t, M.jome, M.jome + 0.5), y: 1000 }, world: <g>{H(t, { low: -200, cloth: GREEN })}{Nb(t, { x: 540, y: 2090, s: 2.15, open: 0, face: "shock", gaze: 0, pose: { l: [-112, -170], r: [40, -285], re: [150, -230] }, front: <Sweat /> })}</g> });
const secondLeap = (t: number): Shot => { const [sx, sy] = shake(t, M.laf + 0.1, 16); return { cam: { x: 540 + sx, y: 1010 + sy, z: 1.06 }, world: <g><Leap t={t} at={M.laf + 0.02} snip={-9} n={2} /><Floor from={3} /></g> }; };
const Cards: React.FC = () => <g>{([[150, 1560, -16, 7], [945, 1540, 14, 6], [420, 1800, 12, 5], [690, 1800, -10, 4]] as const).map(([x, y, r, i]) => <Slip key={x} at={[x, y]} r={r} s={0.95} c={PAPERS[i].c}>{NAMES[i]}</Slip>)}</g>;
const littleAgain = (t: number): Shot => ({ cam: push(t, M.mejhe, M.card, 0.1, { x: 540, y: 1040, z: 1 }), world: <g>{H(t, { low: -120 })}{Nb(t, { x: 130, y: 1500, s: 1.2, open: 0, face: "sheepish", gaze: 0.9 })}{Kl(t, { x: 355, y: 1440, s: 1.14, open: 0, face: "sheepish", gaze: 0.6 })}{Mg(t, { x: 950, y: 1500, s: 1.2, open: 0, face: "sheepish", gaze: -0.9 })}{Sh(t, { x: 670, y: 1470, s: 1.28, open: 0, face: "shock", gaze: -0.2 })}<Floor from={1} /><Cards />{Pk(t, { at: [525, 1735], s: 1.05, n: 1, mood: 1 })}</g> });
const lastCard = (t: number): Shot => ({ cam: push(t, M.card, M.naam, 0.06, { x: 540, y: 1050, z: 1.07 }), world: <g>{H(t, { low: -200 })}{Sh(t, { x: 540, y: 2060, s: 2.05, face: t > L("S4") + 0.9 ? "shock" : "sheepish", gaze: 0, tilt: 3, pose: { l: [-60, -208], le: [-150, -210], r: [60, -208], re: [150, -210] } })}<g transform="translate(540 1650)"><Slip s={2} c={PAPERS[0].c} /><circle cx={-170} cy={20} r={42} fill={CAST.shila.skin} stroke={INK} strokeWidth={13} /><circle cx={170} cy={20} r={42} fill={CAST.shila.skin} stroke={INK} strokeWidth={13} /></g></g> });
const hisName = (t: number): Shot => ({ cam: push(t, M.naam, M.tomar, 0.1), world: <g><Burst a="#2c6fa8" b="#3a80ba" t={t} cy={980} /><g transform={`translate(540 980) rotate(${-4 + 2 * lin(t, M.naam, M.tomar)}) scale(${0.78 + 0.1 * pop(t, M.naam, 11)})`}><Slip s={5} c={PAPERS[0].c} /><rect x={-330} y={-120} width={660} height={240} fill="#fffdf2" /><Tx y={-24} size={150}>হায়দার</Tx><Tx y={124} size={130} fill="#c61f3a">সাহেব</Tx></g>{[-1, 1].map((d) => <circle key={d} cx={540 + d * 400} cy={1110} r={72} fill={CAST.shila.skin} stroke={INK} strokeWidth={18} />)}</g> });
const yours = (t: number): Shot => { const p = t > L("S5") + 1.2; return { cam: push(t, M.tomar, M.hasi, 0.07), world: <g>{H(t, { low: -200 })}{Bb(t, { x: 775, y: 1830, s: 1.62, fest: true, face: p ? "shock" : "smile", gaze: -0.8, lift: p ? 0.5 : 0 })}{Sh(t, { x: 295, y: 1850, s: 1.62, face: "shock", gaze: 0.9, pose: p ? SHOW : { l: [-50, -228], le: [-140, -215], r: [50, -228], re: [140, -215] } })}{Pk(t, { at: [535, 1880], s: 0.9, n: 1, mood: 1 })}</g> }; };

/* ---------- the mother ---------- */
const allLaugh = (t: number): Shot => { const j = (i: number) => -hop(t + i * 0.13, 9, 16), m = (i: number) => 0.35 + 0.55 * hop(t + i * 0.2, 12, 1); return { cam: push(t, M.hasi, M.vir, 0.07, { x: 540, y: 1000, z: 1 }), world: <g>{H(t)}{Cr(t, 2, { x: 110, y: 1480 + j(5), s: 1.2, face: "happy", mouth: m(5) })}{Cr(t, 4, { x: 970, y: 1480 + j(6), s: 1.2, face: "happy", mouth: m(6) })}{Kl(t, { x: 390, y: 1500 + j(0), s: 1.24, open: m(0), face: "happy" })}{Mg(t, { x: 720, y: 1500 + j(1), s: 1.24, open: m(1), face: "happy" })}{Nb(t, { x: 190, y: 1790 + j(2), s: 1.46, open: m(2), face: "happy", pose: CHEST })}{Bb(t, { x: 880, y: 1790 + j(3), s: 1.46, fest: true, open: m(3), face: "sheepish", pose: CHEST })}{Mm(t, { x: 540, y: 1850, s: 1.6, fest: true, open: 0, face: "sad", gaze: 0 })}</g> }; };
const comes = (t: number): Shot => { const u = lin(t, M.vir, M.plate), w = walk(t, 11, 12), m = (i: number) => (t < M.vir + 0.9 ? 0.3 + 0.4 * hop(t + i * 0.2, 12, 1) : 0), f: Face = t < M.vir + 0.9 ? "happy" : "flat", part = 90 * ramp(t, M.vir, M.vir + 0.6); return { cam: FULL, world: <g>{H(t, { cloth: WARMC, soft: true })}{Kl(t, { x: 250 - part, y: 1560, s: 1.35, open: m(0), face: f, gaze: 0.8 })}{Mg(t, { x: 830 + part, y: 1560, s: 1.35, open: m(1), face: f, gaze: -0.8 })}{Mm(t, { x: 540, y: 1700 + 260 * u + w.dy, s: 1.45 + 0.5 * u, fest: true, open: 0, face: "sad", gaze: 0, stride: w.stride, pose: { l: [-112, -185], r: [112, -185] } })}</g> }; };
const Hands: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => <g {...J}>{[-1, 1].map((d) => <g key={d}><path d={`M${x + d * w} ${y} Q${x + d * (w + 120)} ${y + 150} ${x + d * (w + 240)} ${y + 620}`} strokeWidth={96} fill="none" /><path d={`M${x + d * w} ${y} Q${x + d * (w + 120)} ${y + 150} ${x + d * (w + 240)} ${y + 620}`} stroke={CAST.maFest.top} strokeWidth={76} fill="none" /><path d={`M${x + d * (w + 20)} ${y + 24} q${d * 26} 24 ${d * 40} 60`} stroke="#ffcf3a" strokeWidth={22} fill="none" /><circle cx={x + d * w} cy={y} r={50} fill={CAST.maFest.skin} strokeWidth={13} /></g>)}</g>;
/** from above: the cardboard box, the plates, and what lies under them */
const BoxTop: React.FC<{ children: React.ReactNode }> = ({ children }) => <g {...J}><rect x={-60} y={-60} width={1200} height={2100} fill="#b8324a" strokeWidth={0} />{Array.from({ length: 20 }, (_, i) => <path key={i} transform={`translate(${60 + (i % 5) * 240 - (Math.floor(i / 5) % 2) * 110} ${160 + Math.floor(i / 5) * 560})`} d="M0 -46 L66 0 L0 46 L-66 0Z" fill="#a0283e" stroke="none" />)}<path d="M110 620 L40 500 L330 470 L380 600Z M970 620 L1040 500 L750 470 L700 600Z" fill="#e0304e" strokeWidth={11} /><rect x={110} y={600} width={860} height={860} rx={20} fill="#d9a86a" strokeWidth={14} /><rect x={166} y={656} width={748} height={748} rx={14} fill="#8a5f3a" strokeWidth={11} />{children}<path d="M110 1460 L50 1560 H1030 L970 1460Z" fill="#e0304e" strokeWidth={11} />{[170, 320, 470, 620, 770, 920].map((x) => <circle key={x} cx={x} cy={1512} r={15} fill="#ffd34a" stroke="none" />)}</g>;
const plates = (t: number): Shot => {
  const a = M.plate, u = [ramp(t, a + 0.3, a + 0.8), ramp(t, a + 1.0, a + 1.5)], tr = wave(t, 26, 5), i = t < a + 0.9 ? 0 : 1, y = 1030 - 1250 * u[i];
  return { cam: push(t, a, M.kouta, 0.05), world: <g><BoxTop><Tin at={[540, 1060]} s={1.9} />{u[1] < 1 && <Dish at={[540 + (i === 1 ? tr : 0), 1030 - 1250 * u[1]]} s={3.1} r={20} />}{u[0] < 1 && <Dish at={[540 + (i === 0 ? tr : 0), 1030 - 1250 * u[0]]} s={3.1} />}</BoxTop>{u[i] < 1 && <Hands x={540 + tr} y={y + 30} w={300} />}</g> };
};
const tin = (t: number): Shot => { const o = t > M.dhakna, g = ramp(t, M.dhakna, M.dhakna + 0.5); return { cam: push(t, M.kouta, M.rekhe, 0.16, { x: 540, y: 1020, z: 1.08 }), world: <g><BoxTop><circle cx={500} cy={1030} r={330 * g} fill="#ffcf5a" opacity={0.5} /><Tin at={[490, 1080]} s={2.5} open={o} /></BoxTop>{o && [[330, 850], [770, 830], [340, 1210]].map(([x, y], i) => <Sparkle key={y} x={x} y={y} s={2.3 * hop(t + i * 0.4, 3.4, 1)} c="#fff6b8" />)}</g> }; };
const kept = (t: number): Shot => ({ cam: push(t, M.rekhe, M.bolo, 0.07, { x: 540, y: 1050, z: 1.07 }), world: <g>{H(t, { cloth: WARMC, soft: true })}{Mm(t, { x: 470, y: 2040, s: 2.05, fest: true, face: "sad", gaze: 0.8, pose: { l: [-58, -212], le: [-150, -212], r: [58, -212], re: [150, -212] }, front: t > LE("M4") ? <Tears /> : undefined })}<Tin at={[470, 1600]} s={1.25} open /><circle cx={352} cy={1626} r={46} fill={CAST.maFest.skin} stroke={INK} strokeWidth={13} /><circle cx={588} cy={1626} r={46} fill={CAST.maFest.skin} stroke={INK} strokeWidth={13} /></g> });
const notTold = (t: number): Shot => ({ cam: push(t, M.bolo, M.khushi, 0.07, { x: 540, y: 1050, z: 1.07 }), world: <g>{H(t, { cloth: WARMC, soft: true })}{Bb(t, { x: 560, y: 2070, s: 2.1, fest: true, face: "sad", gaze: -0.7, tilt: -5, pose: CHEST })}</g> });
const happyYou = (t: number): Shot => ({ cam: push(t, M.khushi, M.pora, 0.06, { x: 545, y: 1030, z: 1.07 }), world: <g>{H(t, { cloth: WARMC, soft: true })}{Bb(t, { x: 800, y: 1860, s: 1.66, fest: true, face: t > L("M5") + 1.9 ? "sheepish" : "sad", gaze: -0.9, pose: t > LE("M5") - 0.4 ? { l: [-60, -430], le: [-165, -310], r: [112, -170] } : EL })}{Mm(t, { x: 300, y: 1870, s: 1.72, fest: true, face: "smile", gaze: 0.9, pose: { l: [-50, -212], le: [-150, -212], r: [50, -212], re: [150, -212] }, front: <Tears /> })}<Tin at={[300, 1500]} s={1.0} open />{[-1, 1].map((d) => <circle key={d} cx={300 + d * 92} cy={1516} r={39} fill={CAST.maFest.skin} stroke={INK} strokeWidth={12} />)}</g> });
const putsOn = (t: number): Shot => {
  const u = ramp(t, M.pora + 0.25, M.pora + 1.35), on = u >= 1, q = mixP([470, 1420], [660, 1660 - 312 * 1.8], u);
  return { cam: push(t, M.pora, M.seven, 0.08), world: <g>{H(t, { cloth: WARMC, soft: true })}<circle cx={600} cy={1060} r={470} fill="#ffcf8a" opacity={0.3 * u} />{Sh(t, { x: 660, y: 1850 - 190, s: 1.8, neck: on ? "gold" : "flower", face: on ? "shock" : "smile", gaze: -0.8 })}{Mm(t, { x: 235, y: 1690, s: 1.76, fest: true, face: "smile", gaze: 0.9, pose: { l: [-112, -170], r: mixP([118, -200], [164, -312], u), re: [140, -214] }, front: <Tears /> })}{!on && <Gold at={q} s={1.5} />}<path d="M-60 1690 H1140 V2000 H-60Z" fill="#e8c088" stroke={INK} strokeWidth={11} /><OpenBox at={[745, 1880]} s={0.95} /><Tin at={[345, 1845]} s={1.1} open empty /></g> };
};
const neckWide = (t: number): Shot => ({ cam: push(t, M.seven, M.gola, 0.06), world: <g>{H(t, { cloth: WARMC, soft: true })}<circle cx={560} cy={1000} r={470} fill="#ffcf8a" opacity={0.32} />{Kl(t, { x: 100, y: 1310, s: 1.0, open: 0, face: "smile", gaze: 0.7 })}{Nb(t, { x: 430, y: 1290, s: 1.0, open: 0, face: "sad", gaze: 0.4 })}{Mg(t, { x: 985, y: 1310, s: 1.0, open: 0, face: "smile", gaze: -0.7 })}{Sh(t, { x: 690, y: 1660, s: 1.8, neck: "gold", face: "smile", gaze: -0.9, front: <Tears /> })}{Mm(t, { x: 255, y: 1680, s: 1.76, fest: true, face: "smile", gaze: 0.9, front: <Tears /> })}<path d="M-60 1700 H1140 V2000 H-60Z" fill="#e8c088" stroke={INK} strokeWidth={11} /><OpenBox at={[745, 1885]} s={0.9} /><Tin at={[345, 1850]} s={1.0} open empty /></g> });
const onNeck = (t: number): Shot => ({ cam: push(t, M.gola, M.bhat, 0.13, { x: 540, y: 1060, z: 1 }), world: <g>{H(t, { cloth: WARMC, soft: true })}<circle cx={560} cy={1180} r={560} fill="#ffcf8a" opacity={0.34} />{Mm(t, { x: 150, y: 2180, s: 2.15, fest: true, open: 0, face: "smile", gaze: 0.8, front: <Tears /> })}{Sh(t, { x: 640, y: 2170, s: 2.4, neck: "gold", face: t > LE("P7") ? "happy" : "smile", gaze: -0.6, tilt: -5, front: <Tears /> })}{[[500, 1560], [790, 1520], [650, 1740]].map(([x, y], i) => <Sparkle key={x} x={x} y={y} s={1.7 * hop(t + i * 0.5, 2.6, 1)} c="#fff6b8" />)}</g> });

/* ---------- the last jab ---------- */
const Rice: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...J}><path d="M-128 -40 Q-90 -142 0 -146 Q90 -142 128 -40Z" fill="#fffdf5" strokeWidth={9} />{[[-60, -80], [-10, -112], [46, -84], [80, -58], [-86, -56], [10, -66]].map(([a, b]) => <path key={a} d={`M${a} ${b} l12 -7`} stroke="#d9cfb4" strokeWidth={6} />)}<path d="M-142 -44 H142 Q130 56 50 64 H-50 Q-130 56 -142 -44Z" fill="#aeb6c4" strokeWidth={10} /><path d="M-136 -12 H136" stroke="#8d97a8" strokeWidth={8} /></g>;
const Ladle: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`} {...J}><path d="M0 0 V-170" strokeWidth={30} /><path d="M0 0 V-170" stroke="#cfd6e2" strokeWidth={14} /><ellipse cy={30} rx={58} ry={34} fill="#cfd6e2" strokeWidth={9} /><path d="M-46 20 Q-20 -28 12 -18 Q48 -10 46 20Z" fill="#fffdf5" strokeWidth={7} /></g>;
const dinner = (t: number): Shot => {
  const a = M.chamoch, u = ramp(t, a + 0.2, a + 1.5), g = t >= M.rakho ? ramp(t, M.rakho + 0.1, M.rakho + 0.4) : 0, lx = 770 - 190 * u, ly = 1440 - 60 * Math.sin(Math.PI * u) + 20 * u, mm = ramp(t, M.rakho - 0.15, M.rakho + 0.15), k = mouthOf(t, "packet"), pl = mixP([500, 1545], [425, 905], g);
  return { cam: push(t, M.bhat, M.mehman, 0.05), world: <g><Home /><Window x={110} y={420} w={270} h={330} curtain="#3bb273" /><Calendar at={[850, 600]} s={1.1} />{Bb(t, { x: 730, y: 1740, s: 1.62, open: 0, face: g > 0.3 ? "shock" : "happy", gaze: g > 0.3 ? -0.9 : -0.3, pose: { l: [-112, -170], r: [(lx - 730) / 1.62 - 8, (ly - 160 - 1740) / 1.62], re: [158, -235] } })}
    {mm > 0 && Mm(t, { x: 60 + 130 * mm - 300 * (1 - mm), y: 1790, s: 1.62, face: "angry", gaze: 0.8, pose: { l: [-112, -170], r: [118 + 26 * g, -330 - 160 * g], re: [165, -300] } })}
    <g {...J}><path d="M-60 1620 H1140 V2000 H-60Z" fill="#b5794a" strokeWidth={12} /><path d="M-60 1620 H1140 V1680 H-60Z" fill="#d39a62" strokeWidth={10} /></g>
    {g === 0 && <ellipse cx={500} cy={1662} rx={130} ry={18} fill="#000" opacity={0.2} />}<Rice x={925} y={1620} s={1.05} /><Pile at={[170, 1640]} s={1.0} n={mm > 0 ? 0 : 5} /><g transform={`translate(${pl[0]} ${pl[1]}) rotate(${wave(t, 15, 5) * k - 14 * g})`}><Dish s={1.18} /></g><Ladle x={lx} y={ly} r={-24 * u} /><circle cx={lx - 0} cy={ly - 160} r={38} fill={CAST.baba.skin} stroke={INK} strokeWidth={11} /></g> };
};
const locked = (t: number): Shot => {
  const on = t > M.tala, z = ramp(t, M.tala + 0.45, M.loop);
  return { cam: { x: 540, y: 960 - 20 * z, z: 1 + 0.04 * lin(t, M.mehman, M.tala) + 0.16 * z }, world: <g><Home /><Showcase at={[540, 1500]} s={1.1} lock={on} /><Pow t={t} at={M.tala} x={540} y={890} s={2.2} />{Mm(t, { x: 235, y: 1860, s: 1.42, face: on ? "smile" : "angry", gaze: 0.9, keys: false, pose: { l: [-66, -200], le: [-158, -232], r: [140, -360], re: [150, -250] }, front: <Held look={CAST.ma} hand={[140, -360]}><Key at={[0, -44]} s={0.9} r={180 + (on ? wave(t, 20, 14) * Math.exp(-(t - M.tala) * 3) : 0)} /></Held> })}{Bb(t, { x: 830, y: 1860, s: 1.42, open: 0, face: "sad", gaze: -0.6, pose: { l: [-50, -228], le: [-140, -220], r: [50, -228], re: [140, -220] }, front: <g transform="translate(0 -236)" {...J}><ellipse rx={92} ry={24} fill="#aeb6c4" strokeWidth={8} /><path d="M-60 -4 Q-46 -62 0 -66 Q46 -62 60 -4 Q0 14 -60 -4Z" fill="#fffdf5" strokeWidth={7} /></g> })}</g> };
};

/* ---------- again ---------- */
const AV: React.FC<{ id: string; x: number; y: number; r: number; bg: string; s: number; children: React.ReactNode }> = ({ id, x, y, r, bg, s, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} /><g clipPath={`url(#${id})`}>{children}</g><circle r={r} fill="none" stroke={INK} strokeWidth={10} /></g>;
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return hook(0); // back to the first frame: the loop
  const a = M.loop;
  return {
    cam: FULL,
    world: <g><Burst a="#7a2a6a" b="#8a387a" t={t} cy={1000} /><AV id="pa1" x={210} y={900} r={170} bg="#ffd98a" s={pop(t, a + 0.1, 10)}>{Mm(t, { x: 0, y: 560, s: 1.28, open: 0, face: "smile" })}</AV><AV id="pa2" x={870} y={900} r={170} bg="#bfe6f5" s={pop(t, a + 0.22, 10)}>{Bb(t, { x: 0, y: 560, s: 1.28, open: 0, face: "happy" })}</AV><AV id="pa3" x={540} y={830} r={170} bg="#d5efc0" s={pop(t, a + 0.34, 10)}>{Nb(t, { x: 0, y: 560, s: 1.28, open: 0, face: "sly" })}</AV><g transform={`translate(510 1570) scale(${pop(t, a + 0.45, 10)})`}><Packet s={0.98} n={8} mood={1} sway={wave(t, 5, 7)} /></g></g>,
    over: (
      <>
        <div style={{ position: "absolute", top: 130, width: 1080, textAlign: "center", fontSize: 106, fontWeight: 700, lineHeight: 1.26, transform: `rotate(-2deg) scale(${pop(t, a, 9)})`, ...outlined("#fff", 24) }}>কোন উপহারটা <span style={outlined("#ffd62e", 24)}>না খুলেই</span><br />আরেকজনকে<br />দিয়েছেন?</div>
        <div style={{ position: "absolute", top: 1660, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 72, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে লিখুন</div>
      </>
    ),
  };
};

const W1: [string, string] = ["#e8a23a", "#f0b04c"], W2: [string, string] = ["#3a8fb8", "#4a9fc8"], W3: [string, string] = ["#b84a6a", "#c65a7a"];
const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [M.keno, why], [M.chup, nobodySays], [M.pk, nobodyKnows], [M.sobai, everyone],
  [M.age, takes], [M.gorbo, proud], [M.taka, free], [M.khunti, spatula], [M.oitai, thatOne], [M.dour, runs], [M.ghor, asks], [M.mithya, sweet], [M.janala, telling],
  [M.gate, toGate], [M.tebil, give("bhabi", M.tebil, M.w3, 2, ["#b02468", "#8f1a56"], 6, true)], [M.w3, wrap(M.w3, M.khalu, 2, W1, NAMES[1])], [M.khalu, give("khalu", M.khalu, M.dokan, 3, BLUE, 4, false)], [M.dokan, shop],
  [M.w4, wrap(M.w4, M.w5, 3, W2, NAMES[2])], [M.w5, wrap(M.w5, M.raat, 4, W3, NAMES[3])], [M.raat, twoNight], [M.polao, noPolao], [M.vetor, inside],
  [M.w6, wrap(M.w6, M.tv, 5, W2, NAMES[4])], [M.tv, tvTable], [M.kholeni, stillShut], [M.w7, wrap(M.w7, M.w8, 6, W1, NAMES[5])], [M.w8, wrap(M.w8, M.biye, 7, W3, NAMES[6])],
  [M.biye, bride], [M.phul, flowers], [M.ane, brings], [M.boro, soBig], [M.ekhoni, openNow], [M.nana, nono], [M.abar, again],
  [M.r7, ripShot(M.r7, M.chi, 7, 0.6)], [M.chi, laughing], [M.r6, ripShot(M.r6, M.r5, 6)], [M.r5, ripShot(M.r5, M.r4, 5)], [M.r4, ripShot(M.r4, M.nil, 3)], [M.nil, blue], [M.jome, frozen], [M.laf, secondLeap], [M.r1, ripShot(M.r1, M.mejhe, 1, 0.6)],
  [M.mejhe, littleAgain], [M.card, lastCard], [M.naam, hisName], [M.tomar, yours], [M.hasi, allLaugh], [M.vir, comes], [M.plate, plates], [M.kouta, tin],
  [M.rekhe, kept], [M.bolo, notTold], [M.khushi, happyYou], [M.pora, putsOn], [M.seven, neckWide], [M.gola, onNeck],
  [M.bhat, dinner], [M.mehman, locked], [M.loop, endCard],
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

export const PacketVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const idx = SHOTS.reduce((best, [a], i) => (t >= a ? i : best), 0);
  const [a0, make] = SHOTS[idx];
  const { cam, world, over } = make(t);
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#3a1a38" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 960) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{world}</g>
      </svg>
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #1a1a3040" }} />
      {over}
      <BigWords t={t} />
      <Sign t={t} />
      {a0 > 0 && t - a0 < 0.08 && <AbsoluteFill style={{ background: "#fff", opacity: 0.18 * (1 - (t - a0) / 0.08) }} />}
      <Audio src={staticFile("packet/mix.wav")} />
    </AbsoluteFill>
  );
};
