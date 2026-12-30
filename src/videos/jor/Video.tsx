// "বাবার একশো তিন জ্বর": one sneeze, a will, and a bolster with a fever of 103.
// All timing comes from story/babar_jor/build.py (timing.json). World coordinates are the 1080 x 1920 frame itself (camera FULL).
// Clues, never mentioned: the thermometer already on the breakfast table, Ma's shawl in the heat, her full cup, her covered plate.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Look, P, Pose, POSES, mixPose } from "../dorji/chars";
import { Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Clock, Fan, Kitchen, Lap, Table, Wall, Window } from "../babama/set";
import { Briefcase, Jug, Khunti, Sofa } from "../babama/chars";
import { Handbag, MaKit, RonirMaKit } from "../chokh/chars";
import { Cup, LowTable, Room } from "../chokh/set";
import { Remote } from "../humki/chars";
import { Smoke } from "../humki/props";
import { TuliKit, Bolster, BrokenJug, CashShoe, HoleUmbrella, JOR, Kathas, Khichuri, MiniThermo, Orange, Peel, PeelPlate, Potti, Ruti, Shawl, SickKit, Soup, Taka1000, Thermo, Will } from "./chars";
import timing from "./timing.json";

const FPS = 60;
export const JOR_FRAMES = timing.total;
const END = timing.total / FPS;
const M = timing.mark;
const HITS = timing.hits;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const pop = (t: number, at: number, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));
const wave = (t: number, f: number, a: number) => Math.sin(t * f) * a;
const hop = (t: number, f: number, a: number) => Math.abs(Math.sin(t * f)) * a;
const J = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

type Line = { k: string; who: string; a: number; b: number };
const LN = timing.lines as Line[];
const LK: Record<string, Line> = Object.fromEntries(LN.map((l) => [l.k, l]));
const L = (k: string) => LK[k].a;
const LE = (k: string) => LK[k].b;
const TOLD = ["T9"]; // told over the night, he is asleep in the picture
const mouthOf = (t: number, who: string) => (LN.some((l) => l.who === who && !TOLD.includes(l.k) && t >= l.a && t < l.b) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);

type Cam = { x: number; y: number; z: number };
type Shot = { cam: Cam; world: React.ReactNode; over?: React.ReactNode };
const FULL: Cam = { x: 540, y: 960, z: 1 };
const push = (c: Cam, t: number, a: number, b: number, k = 0.05): Cam => ({ ...c, z: c.z * (1 + k * lin(t, a, b)) });

/* ---------- cast ---------- */
type Who = "tuli" | "ma" | "baba" | "ronir";
const SEED: Record<Who, number> = { tuli: 1, baba: 2, ma: 3, ronir: 4 };
const LOOK: Record<Who, Look> = { tuli: JOR.tuli, baba: JOR.baba, ma: JOR.ma, ronir: JOR.ronirMa };
const KIT: Partial<Record<Who, React.ReactNode>> = { tuli: <TuliKit />, ma: <MaKit />, ronir: <RonirMaKit /> };
type AP = Omit<CharProps, "frame" | "mouth" | "look"> & { open?: number };
const A = (t: number, who: Who, { open, front, ...p }: AP) => <Char seed={SEED[who]} {...p} look={LOOK[who]} frame={t * FPS} mouth={open ?? mouthOf(t, who)} front={<>{KIT[who]}{front}</>} />;
const Cut: React.FC<{ id: string; y: number; children: React.ReactNode }> = ({ id, y, children }) => <g><clipPath id={id}><rect x={-600} y={-600} width={2300} height={y + 600} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>;
const LAPS = { tuli: { cloth: JOR.tuli.top, w: 80, feet: JOR.tuli.skin }, baba: { cloth: JOR.baba.legs, w: 82, feet: JOR.baba.skin }, ma: { cloth: "#d23a78", w: 88, feet: JOR.ma.skin }, ronir: { cloth: JOR.ronirMa.legs, w: 90, feet: JOR.ronirMa.skin } };
const Sit = (t: number, who: Who, { sink = 0, ...p }: AP & { s: number; sink?: number }) => (
  <g><Cut id={`sit${who}`} y={p.y - 108 * p.s}>{A(t, who, { ...p, y: p.y + 48 * p.s + sink })}</Cut><Lap x={p.x} y={p.y} s={p.s} {...LAPS[who]} /></g>
);
const Fist: React.FC<{ at: P; who?: Who; r?: number }> = ({ at, who = "ma", r = 23 }) => <circle cx={at[0]} cy={at[1]} r={r} fill={LOOK[who].skin} stroke={INK} strokeWidth={7} />;
const Finger: React.FC<{ from: P; to: P; who: Who }> = ({ from, to, who }) => { const d = `M${from[0]} ${from[1]} L${to[0]} ${to[1]}`; return <g {...J}><path d={d} strokeWidth={34} /><path d={d} stroke={LOOK[who].skin} strokeWidth={20} /></g>; };
/** a fist with the first finger up, drawn as one hand: curled fingers and the thumb across them */
const PointHand: React.FC<{ at: P; who: Who; r?: number; s?: number }> = ({ at, who, r = 0, s = 1 }) => (
  <g {...J} transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`}>
    <path d="M-27 6 Q-29 -12 -21 -22 L-19 -62 Q-18 -76 -7 -76 Q5 -76 5 -62 L5 -29 Q14 -34 20 -26 Q30 -25 30 -12 Q33 28 3 30 Q-24 30 -27 6Z" fill={LOOK[who].skin} strokeWidth={7} />
    <path d="M5 -28 V-10 M18 -26 V-10" fill="none" strokeWidth={5} />
    <path d="M-24 8 Q-14 -8 8 -5 Q19 -3 17 6 Q14 13 2 11" fill={LOOK[who].skin} strokeWidth={6} />
  </g>
);
const Burst: React.FC<{ a: string; b: string; t: number; cy?: number }> = ({ a, b, t, cy = 1250 }) => <Sunburst a={a} b={b} frame={t * FPS} cy={cy} />;
const Tint: React.FC<{ c: string; o: number }> = ({ c, o }) => <rect x={-600} y={-600} width={2300} height={3200} fill={c} opacity={o} />;

/* ---------- poses with things in the hands ---------- */
type Kit = Pick<CharProps, "pose" | "front">;
/** the clerk: book in the left hand, pencil in the right; `w` runs while he writes */
const WRITE = (w = 0): Kit => { const x = 46 + wave(w, 14, 9), y = -240 + wave(w, 23, 5); return { pose: { l: [-62, -214], le: [-140, -214], r: [x - 6, y], re: [140, -210] }, front: <><Will at={[-26, -206]} s={0.56} r={-6} title={false} /><Fist at={[-86, -192]} who="tuli" /><g transform={`translate(${x} ${y - 10}) rotate(30)`} {...J}><path d="M-7 -48 H7 V28 L0 44 L-7 28Z" fill="#ffd034" strokeWidth={5} /></g><Fist at={[x + 4, y + 8]} who="tuli" /></> }; };
const EARS: Pose = { l: [-104, -424], le: [-186, -330], r: [104, -424], re: [186, -330] };
const FREEZE: Pose = { l: [-150, -300], le: [-128, -220], r: [150, -300], re: [128, -220] };
const SOUP: Kit = { pose: { l: [-58, -222], le: [-138, -210], r: [58, -222], re: [138, -210] }, front: <><Shawl /><Soup at={[0, -226]} s={0.8} /><Fist at={[-62, -222]} /><Fist at={[62, -222]} /></> };
const Blush = <g transform="translate(0 -428)"><ellipse cx={-46} cy={30} rx={18} ry={11} fill="#f0605f" opacity={0.55} /><ellipse cx={46} cy={30} rx={18} ry={11} fill="#f0605f" opacity={0.55} /></g>;
const cough = (t: number) => wave(t, 38, 1.6);

/* ---------- sets ---------- */
/** the family photo is this family: Baba, তুলি, Ma */
const JRoom: React.FC<{ time?: "day" | "evening"; h?: number; m?: number; bare?: boolean; plain?: boolean }> = ({ h = 5, m = 0, ...p }) => (
  <g><Room bare {...p} />{!p.bare && !p.plain && <><g transform="translate(230 740) scale(1.1)" {...J}><rect x={-130} y={-100} width={260} height={200} rx={8} fill="#c98a4a" strokeWidth={8} /><clipPath id="jph"><rect x={-108} y={-78} width={216} height={156} /></clipPath><rect x={-108} y={-78} width={216} height={156} fill="#fff1cf" strokeWidth={6} /><g clipPath="url(#jph)">{([["baba", -64, 164], ["ma", 64, 164], ["tuli", 0, 176]] as const).map(([w, x, y]) => <Char key={w} look={LOOK[w]} x={x} y={y} s={0.38} frame={30} seed={SEED[w] + 20} face={w === "ma" ? "smile" : "flat"} front={KIT[w]} />)}</g></g><Clock x={530} y={640} s={1.05} h={h} m={m} /></>}</g>
);
const BedFrame: React.FC = () => (
  <g {...J}><path d="M90 1500 V900 Q540 730 990 900 V1500Z" fill="#a8683a" strokeWidth={11} /><path d="M146 1480 V946 Q540 794 934 946 V1480Z" fill="#c98a4a" strokeWidth={7} /><path d="M250 1230 Q230 1010 380 1000 H700 Q850 1010 830 1230Z" fill="#fff" strokeWidth={9} /><path d="M110 1560 V1900 M970 1560 V1900" strokeWidth={56} /><path d="M110 1560 V1900 M970 1560 V1900" stroke="#a8683a" strokeWidth={38} /></g>
);
const BedWall: React.FC<{ time?: "day" | "evening" | "night"; bare?: boolean }> = ({ time = "day", bare }) => (
  <g><Wall fill="#8f7fe0" low="#7565c8" dots="#a294ea" floor={["#f3dfc0", "#d9bf97"]} />{!bare && <><Window x={60} y={400} w={230} h={260} time={time} curtain="#ffb62e" /><g {...J}><rect x={800} y={420} width={210} height={250} rx={8} fill="#c98a4a" strokeWidth={8} /><rect x={824} y={444} width={162} height={202} fill="#fff1cf" strokeWidth={6} /><path d="M836 640 V600 Q866 570 896 600 V640Z" fill="#8fd8b6" strokeWidth={5} /><path d="M912 640 V596 Q942 566 974 596 V640Z" fill="#d23a78" strokeWidth={5} /><circle cx={866} cy={548} r={27} fill={JOR.baba.skin} strokeWidth={5} /><circle cx={942} cy={544} r={27} fill={JOR.ma.skin} strokeWidth={5} /></g></>}</g>
);
/** Baba in bed; `q` is the top edge of the quilts */
const InBed = (t: number, p: Partial<AP>, { q = 1250, time, sick = true, after, bare }: { bare?: boolean; q?: number; time?: "day" | "evening" | "night"; sick?: boolean; after?: React.ReactNode } = {}) => (
  <g><BedWall time={time} bare={bare} /><BedFrame />
    <Cut id="bed" y={1500}>{A(t, "baba", { x: 520 + cough(t) * 0.7, y: 1652, s: 1.32, face: "sad", ...p, front: <>{sick && <SickKit />}{p.front}</> })}</Cut>
    <Kathas y={q} w={900} h={1700 - q} />{after}
  </g>
);
const Door: React.FC<{ x: number }> = ({ x }) => <g {...J} transform={`translate(${x} 0)`}><rect x={-230} y={520} width={460} height={960} fill="#8a4f2c" strokeWidth={12} /><rect x={-190} y={560} width={380} height={920} fill="#ffe3a3" strokeWidth={9} /></g>;
const Broom: React.FC<{ at: P; r?: number }> = ({ at, r = 0 }) => <g transform={`translate(${at[0]} ${at[1]}) rotate(${r})`} {...J}><path d="M0 -150 V20" strokeWidth={26} /><path d="M0 -150 V20" stroke="#c98a4a" strokeWidth={13} /><path d="M-18 16 H18 L56 150 Q0 170 -56 150Z" fill="#e8b53a" strokeWidth={7} /><path d="M-10 40 L-26 146 M10 40 L26 146 M0 40 V150" strokeWidth={4} /></g>;
const Pot: React.FC<{ x: number; y: number; s?: number; burnt?: boolean }> = ({ x, y, s = 1, burnt }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...J}><path d="M-144 -164 H144 L120 0 Q0 32 -120 0Z" fill={burnt ? "#4a4552" : "#c9ced8"} strokeWidth={10} /><path d="M-144 -140 h-44 M144 -140 h44" strokeWidth={22} /><path d="M-104 -124 L-92 -32" stroke={burnt ? "#7a7488" : "#fff"} strokeWidth={13} /></g>;
const Splats: React.FC = () => <g {...J}><path d="M120 1110 Q190 1040 270 1090 T440 1106 V1130 H110Z" fill="#fff" strokeWidth={7} /><path d="M400 1146 q-6 90 14 130 q22 -30 14 -130Z M300 1146 q-4 60 12 84 q14 -30 10 -84Z" fill="#f2a03c" strokeWidth={6} /></g>;

/* ---------- hook ---------- */
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const q = (i: number, k: number) => 1 + k * (t >= HITS[i] && t < END - 0.45 ? Math.exp(-(t - HITS[i]) * 7) : 0);
  const row = (y: number, size: number, c: string, i: number, k: number, s: string) => <div style={{ position: "absolute", left: 540, top: y, transform: `translate(-50%,-50%) scale(${q(i, k)})`, fontSize: size, fontWeight: 700, lineHeight: 1.2, whiteSpace: "nowrap", ...outlined(c, 28) }}>{s}</div>;
  return <div style={{ position: "absolute", inset: 0 }}><div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 900, background: "linear-gradient(#000b, #0007 60%, transparent)" }} />{row(180, 150, "#fff", 0, 0.12, "বাবার")}{row(385, 220, "#ffe14a", 1, 0.12, "একশো তিন")}{row(630, 230, "#ff6a5e", 2, 0.2, "জ্বর!")}</div>;
};
const point = (t: number): Partial<AP> => { const y = wave(t, 31, 7); return { pose: { l: [-60, -190], r: [168, -452 + y], re: [176, -330] }, front: <PointHand at={[168, -452 + y]} r={6} who="baba" /> }; };
const hook = (t: number): Shot => {
  const k = HITS.reduce((s, h, i) => (t >= h ? s + [0.6, 0.7, 1.2][i] * Math.exp(-(t - h) * 9) : s), 0);
  return {
    cam: { x: 540 + Math.sin(t * 95) * 9 * k, y: 960 + Math.cos(t * 80) * 9 * k, z: 1 + 0.05 * k + 0.03 * lin(t, 1.7, M.close) },
    world: <g>{InBed(t, { ...point(t), gaze: 1 }, { bare: true })}<Thermo at={[290, 1560]} s={1.2} r={-9} />{A(t, "tuli", { x: 850, y: 1840, s: 1.2, open: 0, face: "shock", gaze: -1, ...WRITE(t > M.uil ? t : 0) })}</g>,
    over: <><AbsoluteFill style={{ background: "#fff", opacity: t >= HITS[2] && t < 5 ? 0.4 * Math.exp(-(t - HITS[2]) * 9) : 0 }} /><HookTitle t={t} /></>,
  };
};
const clerk = (t: number): Shot => ({ cam: push({ x: 540, y: 900, z: 1.04 }, t, M.close, M.othocho, 0.05), world: <g>{InBed(t, { ...point(t), gaze: 1, open: 0 }, { bare: true })}<Thermo at={[430, 640 - 30 * (1 - pop(t, M.close + 0.5))]} s={1.6 * pop(t, M.close + 0.5)} r={-5} />{A(t, "tuli", { x: 800, y: 1900, s: 1.55, face: "shock", gaze: 0, ...WRITE() })}</g> });
const oneSneeze = (t: number): Shot => {
  const a = M.othocho, z = t > a + 1.6 ? Math.exp(-(t - a - 1.6) * 4) : 0;
  return {
    cam: push(FULL, t, a, M.sokal, 0.05),
    world: (
      <g><Burst a="#e58a2f" b="#f09c45" t={t} />
        <g transform={`translate(${330 + wave(t, 60, 14 * z)} 560) scale(${pop(t, a + 0.15)})`}><circle r={262} fill="#fffdf6" stroke={INK} strokeWidth={11} /><clipPath id="sn"><circle r={240} /></clipPath><g clipPath="url(#sn)"><rect x={-250} y={-250} width={500} height={500} fill="#bfe6f5" />{A(t, "baba", { x: 0, y: 570, s: 1.35, open: z > 0.2 ? 1 : 0.1, face: z > 0.2 ? "sleepy" : "flat", tilt: 12 * z, pose: POSES.down })}</g>{z > 0.05 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={70 + (1 - z) * 260} cy={60 + (i - 2) * 60 * (1 - z)} r={15} fill="#dff4fb" stroke={INK} strokeWidth={5} opacity={z} />)}</g>
        {A(t, "tuli", { x: 700, y: 1880, s: 2.0, face: "flat", gaze: -1, tilt: 4, pose: { l: [-168, -300], le: [-130, -215], r: [128, -430], re: [160, -300] }, front: <PointHand at={[128, -430]} r={3} s={0.9} who="tuli" /> })}
      </g>
    ),
  };
};

/* ---------- morning ---------- */
const breakfast = (t: number): Shot => {
  const s = L("B2"), z = t > s ? Math.exp(-(t - s) * 2.6) : 0, up = lin(t, s - 0.5, s), q = lin(t, s, s + 0.9), take = ramp(t, M.mape + 0.1, M.mape + 0.7), armed = t > M.mape + 0.75;
  return {
    cam: { x: 540 - 40 * take + wave(t, 70, 12 * z), y: 960 + 60 * take, z: 1.02 + 0.2 * take },
    world: (
      <g><JRoom h={8} m={10} />
        {A(t, "baba", { x: 560, y: 1700, s: 1.62, open: z > 0.45 ? 0.95 : undefined, face: t < s - 0.6 ? "smile" : t < s + 1.1 ? "sleepy" : armed ? "flat" : "sad", tilt: -10 * up * (1 - q) + 14 * z, gaze: armed ? 0 : -1, pose: armed ? { l: [-20, -238], le: [-134, -214], r: [100, -196] } : take > 0 ? mixPose({ l: [-112, -190], r: [112, -190] }, { l: [-170, -150], r: [112, -190] }, take) : { l: [-96, -196], r: [96, -196] }, front: armed ? <><MiniThermo at={[-76, -268]} s={1} r={-52} /><Fist at={[-20, -238]} who="baba" /></> : undefined })}
        <Table y={1440} w={1180} cloth="#8fd8b6" />
        <Cup x={210} y={1408} s={1.7} />{!armed && <MiniThermo at={[340 - 0 * take, 1452 - 26 * take]} s={1.25} r={-10} />}
        <g {...J}><ellipse cx={560} cy={1444} rx={118} ry={24} fill="#fff" strokeWidth={8} /></g><Ruti at={[560 + 330 * q, 1424 - 760 * Math.sin(q * 1.9)]} s={1.1} r={420 * q} /><Briefcase at={[930, 1420]} s={0.9} />
        {z > 0.08 && t < s + 1 && [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={620 + (1 - z) * 420} cy={1010 + (i - 2.5) * 90 * (1 - z)} r={13 + (i % 3) * 5} fill="#dff4fb" stroke={INK} strokeWidth={5} opacity={z} />)}
      </g>
    ),
  };
};
const reads = (t: number): Shot => {
  const f = ramp(t, M.shesh + 0.55, M.shesh + 1.5), on = pop(t, M.dekhe + 0.4, 12);
  return {
    cam: push(FULL, t, M.dekhe, M.maesho, 0.05),
    world: (
      <g><JRoom bare plain /><Sofa at={[540, 1760]} s={1.6} w={600} />
        <g transform={`rotate(${16 * f} 540 1700) translate(${30 * f} ${190 * f})`}>{A(t, "baba", { x: 540, y: 1900, s: 1.75, face: f > 0.6 ? "sleepy" : on > 0.1 ? "shock" : "flat", gaze: -1, tilt: 12 * f, pose: { l: [-104, -336 + 170 * f], le: [-160, -236], r: [112, -170] }, front: f < 0.4 ? <><MiniThermo at={[-120, -362]} s={0.95} r={16} /><Fist at={[-104, -336]} who="baba" /></> : undefined })}</g>
        <Thermo at={[540, 560]} s={2.1 * on} r={-5 + wave(t, 3, 1)} />
      </g>
    ),
  };
};
const slump = (t: number, x = 330, s = 1.24, p: Partial<AP> = {}) => Sit(t, "baba", { x, y: 1530, s, face: "sleepy", tilt: 16 + wave(t, 2, 2), sink: 26, pose: { l: [-128, -150], r: [128, -150] }, ...p });
const maSoup = (t: number): Shot => {
  const q = ramp(t, M.maesho, M.maesho + 0.8);
  return { cam: push({ x: 560, y: 980, z: 1.05 }, t, M.maesho, M.officenai, 0.05), world: <g><JRoom bare plain /><Window x={150} y={600} w={270} h={300} curtain="#ff9a6b" /><Door x={800} /><Sofa at={[330, 1570]} s={1.3} w={520} />{slump(t, 330, 1.24, { front: <SickKit potti={false} /> })}{A(t, "ma", { x: 960 - 160 * q, y: 1700, s: 1.5, face: "smile", gaze: -1, tilt: -5, pose: { l: [-60, -240], le: [-150, -220], r: [112, -170] }, front: <>{Blush}<Shawl /><Fist at={[-60, -240]} /></> })}</g> };
};
const dayOff = (t: number): Shot => ({ cam: push({ x: 540, y: 980, z: 1.04 }, t, M.officenai, M.bokol, 0.05), world: <g><JRoom h={9} m={30} /><Sofa at={[330, 1570]} s={1.3} w={520} />{slump(t, 330, 1.24, { front: <SickKit potti={false} /> })}<Briefcase at={[560, 1740]} s={1.3} />{A(t, "tuli", { x: 820, y: 1800, s: 1.5, face: "happy", gaze: -1, pose: { l: [-168, -330], le: [-140, -230], r: [112, -170] } })}</g> });
const yay = (t: number): Shot => { const j = t > M.bah; return { cam: FULL, world: <g><Burst a="#d8567e" b="#e2688e" t={t} />{A(t, "tuli", { x: 540, y: 1830 - (j ? hop(t - M.bah, 7, 70) : 0), s: 2.0, face: "happy", tilt: wave(t, 4, 4), pose: j ? POSES.raise : POSES.hips })}</g> }; };

/* ---------- the will ---------- */
const dictate = (t: number): Shot => ({ cam: push({ x: 560, y: 1080, z: 1.12 }, t, M.uilshuru, M.chatakhola, 0.06), world: <g>{InBed(t, { face: "sleepy", tilt: -4, pose: { l: [-30, -250], le: [-130, -220], r: [120, -300], re: [150, -230] }, front: <Fist at={[-30, -250]} who="baba" /> })}{A(t, "tuli", { x: 860, y: 1850, s: 1.25, open: 0, face: "flat", gaze: -1, ...WRITE(t) })}</g> });
const umbrella = (t: number): Shot => {
  const k = pop(t, M.chatakhola + 0.02, 9), low = t > M.chatakhola + 0.9;
  return { cam: push(FULL, t, M.chatakhola, M.remote, 0.05), world: <g><JRoom bare /><Tint c="#ffd45e" o={0.18} /><g transform={`translate(560 930) scale(${3.3 * k} ${3.3 * (0.35 + 0.65 * k)})`}><HoleUmbrella /></g>{A(t, "tuli", { x: 470, y: 1850, s: 1.6, open: 0, face: low ? "flat" : "happy", gaze: low ? 0 : 1, tilt: low ? -5 : 4, pose: { l: [-112, -170], r: [60, -330], re: [146, -240] }, front: <Fist at={[60, -330]} who="tuli" /> })}</g> };
};
const remoteBye = (t: number): Shot => {
  const g = ramp(t, M.tormayer + 0.1, M.tormayer + 1.1), sh = wave(t, 34, 4 * (0.4 + g));
  return { cam: push({ x: 540, y: 1090, z: 1.3 }, t, M.remote, M.baro, 0.07), world: InBed(t, { face: "sad", gaze: g > 0.3 ? 1 : 0, tilt: -6 + 10 * g, pose: { l: [-20 + 90 * g, -236], le: [-134, -220], r: [30 + 140 * g, -230 - 108 * g], re: [150, -230] }, front: <><Remote at={[20 + 150 * g + sh, -246 - 124 * g]} s={0.72} r={-8 + 24 * g} /><Fist at={[36 + 134 * g + sh, -226 - 112 * g]} who="baba" />{g < 0.35 && <Fist at={[-10, -236]} who="baba" />}</> }, { q: 1365 }) };
};
const twelve = (t: number): Shot => ({
  cam: push(FULL, t, M.baro, M.juta, 0.05),
  world: <g><Burst a="#7a4fb8" b="#8a5fc8" t={t} />{A(t, "tuli", { x: 440, y: 1850, s: 1.85, face: "shock", gaze: 1, pose: { l: [-112, -170], r: [150, -400], re: [160, -280] } })}<Remote at={[730, 1010 + wave(t, 4, 12)]} s={2.0 * pop(t, M.baro + 0.1, 9)} r={10} /><Fist at={[718, 1110]} who="tuli" r={42} />{[[560, 830], [930, 900], [900, 1200]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={1.7 * hop(t + i, 3, 1)} />)}</g>,
});
const shoe = (t: number): Shot => {
  const k = pop(t, M.taka - 0.05, 9);
  return { cam: push({ x: 540, y: 1000, z: 1.05 }, t, M.juta, M.setao, 0.08), world: <g>{InBed(t, { x: 520, face: "sheepish", gaze: 1, pose: { l: [-60, -190], r: [96, -372], re: [160, -270] }, front: <Fist at={[96, -372]} who="baba" /> } as Partial<AP>, { bare: true, after: <><rect x={-200} y={1690} width={1500} height={60} fill="#b0763f" stroke={INK} strokeWidth={9} /><g transform="translate(560 1580)"><g transform={`translate(0 ${120 * (1 - k)}) scale(${0.6 + 0.4 * k})`}><Taka1000 at={[-150, -230]} r={-74} s={2.1} /><Taka1000 at={[-60, -210]} r={-58} s={2.1} /></g><CashShoe s={2.2} cash={false} /></g></> })}</g> };
};
const maHears = (t: number): Shot => {
  const a = M.maydekhe, g = t < a + 0.3 ? -1 : t < a + 0.95 ? 1 : t < a + 1.35 ? 0 : 1;
  return { cam: push({ x: 540, y: 980, z: 1.02 }, t, M.setao, M.dupur, 0.08), world: <g><Wall fill="#8f7fe0" low="#7565c8" dots="#a294ea" floor={["#f3dfc0", "#d9bf97"]} /><Door x={470} />{A(t, "ma", { x: 470, y: 1740, s: 1.72, open: 0, face: t > a + 1.3 ? "sly" : "flat", gaze: g, tilt: g * 4, ...SOUP })}<g {...J}><rect x={760} y={1420} width={400} height={330} fill="#b0763f" strokeWidth={9} /><path d="M760 1580 H1160" strokeWidth={9} /></g><CashShoe at={[900, 1540]} s={0.9} cash={false} /><CashShoe at={[900, 1690]} s={0.9} /></g> };
};

/* ---------- the visitor ---------- */
const eats = (t: number) => { const b = (t * 1.1) % 1; return b < 0.55 ? 0 : hop(t, 14, 0.5); };
const RonirSits = (t: number, p: Partial<AP> = {}) => { const speaking = mouthOf(t, "ronir") > 0.05, u = speaking ? 0 : 0.5 + 0.5 * Math.sin(t * 4); return Sit(t, "ronir", { x: 850, y: 1790, s: 1.4, face: "happy", gaze: -1, open: speaking ? undefined : eats(t), pose: { l: [-50, -210], le: [-140, -210], r: [56, -260 - 110 * u], re: [156, -240] }, front: <><Orange at={[48, -276 - 110 * u]} s={0.8} /><Fist at={[72, -254 - 110 * u]} who="ronir" /></>, ...p }); };
const Oranges = <g><Handbag at={[610, 1720]} s={1.5} /><Orange at={[560, 1610]} /><Orange at={[620, 1590]} /><Orange at={[675, 1615]} /></g>;
const visit = (t: number): Shot => ({ cam: push({ x: 560, y: 1050, z: 1.06 }, t, M.dupur, M.khosa, 0.05), world: <g>{InBed(t, { x: 380, gaze: 1, face: t > L("R1") + 1.4 ? "shock" : "sad" }, { after: <><Peel at={[330, 1440]} /><Peel at={[430, 1480]} r={30} /></> })}<g {...J}><rect x={700} y={1640} width={310} height={44} rx={10} fill="#c98a4a" strokeWidth={9} /></g>{RonirSits(t)}{Oranges}</g> });
const peel = (t: number): Shot => { const r = ramp(t, M.khosa, M.khosa + 0.4); return { cam: push({ x: 520, y: 1010, z: 1.16 }, t, M.khosa, M.roni2, 0.05), world: InBed(t, { gaze: 1, face: t > M.mama - 0.1 ? "shock" : "sad", pose: { l: [-60, -190], r: [112 + 50 * r, -250 - 130 * r], re: [170, -270] }, front: <><Peel at={[122 + 50 * r, -278 - 134 * r]} s={0.95} r={8} /><Fist at={[112 + 50 * r, -250 - 130 * r]} who="baba" /></> }, { bare: true, after: <PeelPlate at={[470, 1520]} s={1.7} /> }) }; };
const enough = (t: number): Shot => { const s = t > M.oikotha - 0.2; return { cam: push(FULL, t, M.roni2, M.dhaka, 0.07), world: <g><BedWall />{A(t, "ronir", { x: 540, y: 1840, s: 1.95, face: s ? "sheepish" : "sad", gaze: s ? 1 : 0, tilt: s ? 7 : -4, open: mouthOf(t, "ronir") || (t > LE("R2") ? eats(t) : 0), pose: { l: [-112, -190], r: [54, -300], re: [152, -240] }, front: <><Orange at={[46, -318]} s={0.8} /><Fist at={[72, -294]} who="ronir" /><Handbag at={[-120, -160]} s={0.9} /></> })}</g> }; };
const cover = (t: number): Shot => { const q = ramp(t, M.dhaka + 0.45, M.dhaka + 1.15); return { cam: push({ x: 520, y: 1080, z: 1.2 }, t, M.dhaka, M.khichuri, 0.05), world: InBed(t, { open: 0, face: "shock", gaze: q > 0 ? 0 : 1, tilt: cough(t) * 2 }, { q: 1250 - 290 * q + cough(t) * 2 }) }; };

/* ---------- three plates ---------- */
const HerPlate: React.FC = () => <g><LowTable x={890} y={1460} w={330} /><g {...J}><ellipse cx={840} cy={1448} rx={86} ry={18} fill="#fff" strokeWidth={7} /><path d="M764 1440 Q770 1372 840 1368 Q910 1372 916 1440Z" fill="#c9ced8" strokeWidth={8} /><circle cx={840} cy={1362} r={12} fill="#c9ced8" strokeWidth={6} /></g><Cup x={982} y={1428} s={1.05} /></g>;
const bites = (t: number) => (t < L("B8") ? hop(t, 9, 0.7) : t > LE("B8") ? hop(t, 9, 0.6) : undefined);
const eating = (t: number): Shot => ({ cam: push({ x: 560, y: 1060, z: 1.1 }, t, M.khichuri, M.tinplate, 0.07), world: InBed(t, { x: 450, face: "sad", open: bites(t), pose: { l: [-96, -190], r: [66, -300 + (t < L("B8") ? wave(t, 6, 40) : 0)], re: [156, -230] }, front: <><Fist at={[66, -300 + (t < L("B8") ? wave(t, 6, 40) : 0)]} who="baba" /><path d="M-34 -388 h.1 M30 -384 h.1" stroke="#f3bf3c" strokeWidth={14} strokeLinecap="round" /></> }, { q: 1300, after: <><Khichuri at={[440, 1420]} s={1.5} /><g transform="translate(-30 215)"><HerPlate /></g></> }) });
const three = (t: number): Shot => ({ cam: push(FULL, t, M.tinplate, M.jog, 0.05), world: <g><Burst a="#e0632f" b="#ea7744" t={t} />{A(t, "tuli", { x: 700, y: 1850, s: 1.8, face: "shock", gaze: -1, tilt: -4, pose: { l: [-150, -270], le: [-140, -210], r: [112, -170] } })}{[0, 1, 2].map((i) => <g key={i} transform={`translate(320 ${1530 - i * 92}) scale(${1.75 * pop(t, M.tinplate + 0.25 + i * 0.28, 10)})`}><Khichuri empty /></g>)}</g> });

/* ---------- the jug ---------- */
const jug = (t: number): Shot => {
  const c = M.jhon, d = lin(t, c - 0.42, c), broke = t >= c, k = broke ? Math.exp(-(t - c) * 6) : 0, m = ramp(t, M.mabole - 0.2, M.mabole + 0.7), peek = t > M.mabole + 0.5;
  return {
    cam: { x: 540 + wave(t, 80, 14 * k), y: 980, z: 1.03 + 0.05 * lin(t, M.jog, M.thak) },
    world: (
      <g><JRoom h={3} m={0} /><Fan x={540} y={170} frame={t * FPS} /><Table y={1330} x={250} w={620} cloth="#ffd45e" />
        {!broke && <Jug at={[430 + 190 * d, 1262 + 420 * d * d]} s={1.35} r={110 * d} />}{broke && <BrokenJug at={[610, 1800]} s={1.45} />}
        {A(t, "ma", { x: 1360 - 480 * m, y: 1700, s: 1.5, face: "smile", gaze: -1, tilt: -4, pose: { l: [-100, -230], le: [-150, -240], r: [112, -170] }, front: <>{Blush}<Shawl /><Broom at={[-104, -170]} r={8} /><Fist at={[-100, -230]} /></> })}
        {A(t, "tuli", { x: 300 + 40 * lin(t, M.jog, c - 0.5), y: 1800, s: 1.45, open: broke && !peek ? 0.25 : 0, face: !broke ? "smile" : peek ? "shock" : "sleepy", gaze: peek ? 1 : 0, squash: broke && !peek ? 0.05 : 0, tilt: broke && !peek ? cough(t) * 2 : 0, pose: broke ? EARS : { l: [-112, -170], r: [146, -270], re: [130, -220] } })}
      </g>
    ),
  };
};
const thak = (t: number): Shot => ({ cam: push(FULL, t, M.thak, M.kantha, 0.07), world: <g><Burst a="#2f5aa8" b="#3d69b8" t={t} />{A(t, "tuli", { x: 540, y: 1840, s: 2.0, face: "shock", gaze: t > M.bollo ? 0 : 1, tilt: wave(t, 40, 0.8) - 3, pose: FREEZE })}</g> });
const doomed = (t: number): Shot => { const u = t > M.tahole; return { cam: push({ x: 520, y: 1020, z: 1.22 }, t, M.kantha, M.shondha, 0.08), world: InBed(t, { face: "shock", gaze: u ? 0 : 1, tilt: cough(t) * 1.5, pose: { l: [-84, -286], le: [-150, -220], r: [84, -286], re: [150, -220] } }, { bare: true, q: 1195 + cough(t) * 2, after: <>{[-1, 1].map((d) => <Fist key={d} at={[520 + d * 150, 1214 + cough(t) * 2]} who="baba" r={32} />)}</> }) }; };

/* ---------- dusk: the bolster ---------- */
const Lounge = (t: number, baba: Partial<AP>, bolster: React.ReactNode) => <g><JRoom time="evening" h={6} m={20} /><Sofa at={[390, 1570]} s={1.36} w={620} />{Sit(t, "baba", { x: 210, y: 1530, s: 1.24, face: "flat", gaze: 1, pose: POSES.down, ...baba, front: <><SickKit />{baba.front}</> })}{bolster}<Kathas y={1370} x={362} w={640} h={330} /></g>;
const tuck = (t: number): Shot => {
  const k = ramp(t, M.shondha + 0.35, M.shondha + 0.95), in_ = k > 0.95;
  return { cam: push({ x: 560, y: 1010, z: 1.03 }, t, M.shondha, M.bolster, 0.05), world: <g>{Lounge(t, { face: "sleepy", tilt: 8 }, <Bolster at={[512, 1470]} s={1.7} thermo={in_} />)}{A(t, "tuli", { x: 830, y: 1790, s: 1.38, face: "sly", gaze: -1, pose: { l: [-120 - 60 * k, -330 - 20 * k], le: [-150, -240], r: [112, -170] }, front: <>{!in_ && <MiniThermo at={[-128 - 60 * k, -350 - 20 * k]} s={0.9} r={-30} />}<Fist at={[-120 - 60 * k, -330 - 20 * k]} who="tuli" /></> })}</g> };
};
const patient2 = (t: number): Shot => ({ cam: push(FULL, t, M.bolster, M.jhaka, 0.05), world: <g><Burst a="#c9553a" b="#d5664b" t={t} /><Bolster at={[300, 1460]} s={2.3 * pop(t, M.bolster, 10)} />{A(t, "tuli", { x: 790, y: 1820, s: 1.7, face: "shock", gaze: -1, tilt: -4, pose: { l: [-160, -340], le: [-150, -250], r: [150, -300], re: [130, -215] } })}<Thermo at={[430, 1690 + 300 * (1 - pop(t, M.kol + 0.5, 12))]} s={1.75} r={-4} /></g> });
const shake = (t: number): Shot => {
  const b = t > M.jhaka2 + 0.15 && t < M.atanobboi - 0.2, h = b ? wave(t, 28, 46) : 0;
  return { cam: push({ x: 390, y: 1080, z: 1.36 }, t, M.jhaka, M.atanobboi, 0.07), world: Lounge(t, { face: b ? "flat" : "angry", tilt: b ? h * 0.06 : 0, pose: { l: [-112, -170], r: [128, -330 + h], re: [160, -240] }, front: <><MiniThermo at={[134, -362 + h]} s={0.95} r={-70 + h * 0.5} /><Fist at={[128, -330 + h]} who="baba" /></> }, <Bolster at={[630, 1470]} s={1.6} thermo={false} />) };
};
const ninety8 = (t: number): Shot => { const s = t > M.amar - 0.15; return { cam: push(FULL, t, M.atanobboi, M.mukh, 0.06), world: <g><JRoom bare plain time="evening" />{A(t, "baba", { x: 540, y: 1860, s: 1.85, face: s ? "sad" : "shock", gaze: s ? 0 : -1, tilt: s ? 9 : 0, pose: s ? POSES.down : { l: [-104, -330], le: [-160, -236], r: [112, -170] }, front: <><SickKit />{!s && <><MiniThermo at={[-120, -356]} s={0.95} r={16} /><Fist at={[-104, -330]} who="baba" /></>}</> })}<Thermo at={[540, 560]} v={98} s={2.1 * pop(t, M.atanobboi + 0.3, 12)} r={-5} /></g> }; };
const whose = (t: number): Shot => {
  const f = t > M.kar - 0.4;
  return { cam: push({ x: 540, y: 1000, z: 1.05 }, t, M.mukh, M.fb1, 0.12), world: <g><JRoom bare plain time="evening" /><Tint c="#1a1740" o={0.55 * ramp(t, M.mukh + 0.6, M.kar)} /><Bolster at={[540, 1560]} s={1.75} thermo={false} />{A(t, "baba", { x: 250, y: 1880, s: 1.75, face: f ? "shock" : "flat", gaze: f ? 0 : 1, pose: POSES.down, front: <SickKit /> })}{A(t, "tuli", { x: 830, y: 1880, s: 1.6, face: f ? "shock" : "flat", gaze: f ? 0 : -1, pose: POSES.down })}</g> };
};

/* ---------- the silent flashback ---------- */
const milk = (t: number): Shot => {
  const a = M.fb1, g = ramp(t, a + 1.3, a + 1.7), run = ramp(t, a + 1.75, a + 2.4), f = ramp(t, a + 0.5, a + 1.5);
  return {
    cam: push({ x: 540, y: 960, z: 1.04 }, t, a, M.fb2, 0.04),
    world: (
      <g><Kitchen frame={t * FPS} lids={false} stove={0.8} />
        {f > 0 && <g {...J} fill="#fff" strokeWidth={8}><path d={`M774 ${972} Q760 ${972 - 80 * f} 820 ${960 - 90 * f} Q860 ${930 - 100 * f} 900 ${960 - 90 * f} Q960 ${972 - 80 * f} 946 972Z`} /><path d={`M790 972 q-10 ${120 * f} 8 ${130 * f} q20 -10 14 ${-130 * f}Z M910 972 q-4 ${110 * f} 12 ${120 * f} q20 -10 12 ${-120 * f}Z`} /></g>}
        {A(t, "ma", { x: 400 + 270 * run, y: 1720, s: 1.6, open: 0, stride: run > 0 && run < 1 ? 16 * Math.sin(t * 18) : 0, face: f > 0.4 ? "shock" : "sleepy", gaze: f > 0.4 ? 1 : 0, tilt: f > 0.4 ? 4 : -7, pose: g > 0 ? (run > 0 ? { l: [-112, -190], r: [168, -330], re: [150, -250] } : { l: [-160, -190 - 30 * (1 - g)], r: [112, -170] }) : { l: [-112, -170], r: [16, -240], re: [136, -214] }, front: <>{Blush}{g < 0.9 && run === 0 && <><MiniThermo at={g > 0 ? [-168, -210] : [66, -262]} s={0.95} r={g > 0 ? -20 : 52} /><Fist at={g > 0 ? [-160, -190] : [16, -240]} /></>}</> })}
        <Table y={1500} x={150} w={420} cloth="#8fd8b6" /><Cup x={90} y={1466} s={1.3} steam={t} />{run > 0 && <MiniThermo at={[230, 1500]} s={1.4} r={-10} />}
        <Tint c="#ffcf87" o={0.24} />
      </g>
    ),
    over: <Memory />,
  };
};
const shawlHeat = (t: number): Shot => ({
  cam: push({ x: 540, y: 960, z: 1.04 }, t, M.fb2, M.chula, 0.08),
  world: <g><Kitchen frame={t * FPS} lids={false} stove={0.3} /><Fan x={600} y={250} frame={t * FPS} />{A(t, "ma", { x: 600, y: 1800, s: 1.85, open: 0, face: "sleepy", tilt: -8 + wave(t, 1.6, 2), pose: { l: [30, -262], le: [-130, -220], r: [-24, -240], re: [136, -214] }, front: <>{Blush}<Shawl /><Fist at={[34, -262]} /><Fist at={[-28, -240]} /></> })}<Table y={1640} x={400} w={1240} cloth="#8fd8b6" /><Cup x={210} y={1590} s={2.3} /><g {...J}><ellipse cx={860} cy={1640} rx={150} ry={28} fill="#fff" strokeWidth={8} /><path d="M730 1630 Q740 1516 860 1510 Q980 1516 990 1630Z" fill="#c9ced8" strokeWidth={9} /><circle cx={860} cy={1502} r={18} fill="#c9ced8" strokeWidth={7} /></g><Tint c="#ffcf87" o={0.24} /></g>,
  over: <Memory />,
});
const Memory: React.FC = () => <AbsoluteFill style={{ boxShadow: "inset 0 0 160px 70px #fff6dfcc" }} />;

/* ---------- the stove ---------- */
const STIR = (t: number): Kit => { const x = 152 + wave(t, 2.6, 12); return { pose: { l: [-112, -176], r: [x, -318], re: [156, -236] }, front: <>{Blush}<Shawl /><Khunti at={[x, -298]} r={184} s={0.9} /><Fist at={[x, -318]} /></> }; };
const StoveSet: React.FC<{ t: number }> = ({ t }) => <g><g transform="translate(300 0)"><Kitchen time="evening" frame={t * FPS} stove={0} lids={false} /></g><rect x={-600} y={1330} width={620} height={900} fill="#d9e6e2" /><Tint c="#5a3f9a" o={0.16} />{[880, 940].map((x, i) => <path key={x} d={`M${x} ${1210 + wave(t + i, 2, 8)} q-22 -30 0 -60 q22 -28 0 -58`} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.85} />)}</g>;
const Burner: React.FC = () => <g {...J} transform="translate(0 64)"><path d="M790 1560 V1790 M1040 1560 V1790" strokeWidth={42} /><path d="M790 1560 V1790 M1040 1560 V1790" stroke="#a8683a" strokeWidth={26} /><rect x={740} y={1530} width={400} height={46} rx={10} fill="#c98a4a" strokeWidth={9} /><rect x={790} y={1486} width={270} height={44} rx={8} fill="#5b5f6e" strokeWidth={8} /><path d="M850 1484 q-8 -26 12 -40 q8 18 22 -4 q18 14 26 -6 q14 18 26 6 q20 18 8 44Z" fill="#ffa22e" strokeWidth={6} /><Pot x={930} y={1424} /></g>;
const fire = (t: number): Shot => {
  const q = ramp(t, M.chula + 0.1, M.chula + 0.95), run = q > 0 && q < 1, h = pop(t, M.hat - 0.5, 14);
  return {
    cam: push({ x: 540, y: 1030, z: 1.03 }, t, M.chula, M.ma3, 0.08),
    world: (
      <g><StoveSet t={t} />
        {A(t, "baba", { x: -160 + 336 * q, y: 1640, s: 1.36, stride: run ? 16 * Math.sin(t * 18) : 0, face: h > 0.4 ? "sad" : "shock", gaze: 1, pose: POSES.chest })}
        {A(t, "ma", { x: 664, y: 1690, s: 1.5, face: "sleepy", tilt: -9, ...STIR(t) })}<Burner />
        {A(t, "tuli", { x: 60 + 344 * q, y: 1800, s: 1.2, stride: run ? 16 * Math.sin(t * 18 + 1) : 0, face: h > 0.4 ? "shock" : "sad", gaze: 1, pose: { l: [-112, -170], r: [112 - 6 * h, -170 - 100 * h], re: [130, -230] } })}
        {h > 0.4 && <><Fist at={[506, 1452]} r={34} /><Fist at={[532, 1476]} who="tuli" r={28} /></>}
      </g>
    ),
  };
};
/** he takes the spatula out of her hand */
const takes = (t: number): Shot => {
  const r = ramp(t, M.khunti - 0.3, M.khunti + 0.45), k = ramp(t, M.khunti + 0.6, M.khunti + 1.5), st = wave(t, 2.6, 14) * (1 - r), kx = 850 + st - 290 * k, ky = 1225 - 60 * r - 10 * k, let_ = ramp(t, M.khunti + 0.7, M.khunti + 1.2);
  const hers: P = [(kx - 720) / 1.55, (ky - 34 - 1690) / 1.55], his: P = [(kx - 290) / 1.5, (ky + 26 - 1700) / 1.5];
  return {
    cam: push({ x: 580, y: 1080, z: 1.2 }, t, M.ma3, M.raat, 0.07),
    world: (
      <g><StoveSet t={t} />
        {A(t, "ma", { x: 720, y: 1690, s: 1.55, face: k > 0.3 ? "sad" : "sleepy", gaze: -1, tilt: -9 - 3 * k, pose: mixPose({ l: [-112, -176], r: hers, re: [150, -250] }, { l: [-112, -176], r: [112, -170], re: [130, -240] }, let_), front: <>{Blush}<Shawl /></> })}
        <g><Khunti at={[kx, ky]} r={184 + 20 * k} s={1.35} />{k < 0.3 && <Burner />}{let_ < 0.02 && <Fist at={[kx, ky - 34]} r={34} />}</g>
        {A(t, "baba", { x: 290, y: 1700, s: 1.5, face: "sad", gaze: 1, tilt: 5, pose: mixPose(POSES.down, { l: [-112, -170], r: his, re: [180, -200] }, r) })}{k >= 0.3 && <Burner />}{r > 0.95 && <Fist at={[kx, ky + 26]} who="baba" r={34} />}
      </g>
    ),
  };
};

/* ---------- night, plain and quiet ---------- */
const nightBed = (t: number, close: boolean): React.ReactNode => {
  const p = close ? ramp(t, M.asole + 0.2, M.asole + 1.2) * (1 - ramp(t, M.asole + 2.0, M.asole + 2.8)) : 0;
  return (
    <g><BedWall time="night" /><BedFrame />
      <Cut id="nb" y={1500}>{A(t, "ma", { x: 420, y: 1660, s: 1.32, face: "sleepy", tilt: -10 + wave(t, 1.3, 1), pose: POSES.down, front: <>{Blush}<g transform="translate(0 -428)"><Potti at={[0, -58]} s={0.94} /></g></> })}</Cut>
      <Kathas y={1270 - 26 * p} w={900} h={430 + 26 * p} />
      {Sit(t, "baba", { x: 860, y: 1800, s: 1.42, face: "sad", gaze: -1, tilt: -7, pose: { l: [-112 - 60 * p, -190 - 160 * p], le: [-150, -230], r: [60, -190], re: [140, -210] }, front: <Fist at={[-112 - 60 * p, -190 - 160 * p]} who="baba" /> })}
      {Sit(t, "tuli", { x: 290, y: 1830, s: 1.15, face: "sleepy", tilt: 17 + wave(t, 1.4, 1.5), pose: { l: [-60, -190], r: [60, -190] } })}
      <g transform="translate(0 20)"><LowTable x={580} y={1720} w={240} /><g {...J}><path d="M520 1716 V1650 H566 V1716Z" fill="#b5682f" strokeWidth={7} /><rect x={526} y={1626} width={34} height={24} fill="#fff" strokeWidth={6} /><path d="M596 1716 L588 1660 H660 L652 1716Z" fill="#dff4fb" strokeWidth={7} /></g></g>
      <Tint c="#141a52" o={0.34} />
    </g>
  );
};
const night = (t: number): Shot => ({ cam: push({ x: 540, y: 1000, z: 1.02 }, t, M.raat, M.asole, 0.05), world: nightBed(t, false) });
const nightClose = (t: number): Shot => ({ cam: push({ x: 600, y: 1130, z: 1.4 }, t, M.asole - 0.1, M.porer, 0.06), world: nightBed(t, true) });

/* ---------- next day ---------- */
const Mess: React.FC<{ t: number }> = ({ t }) => <g><Kitchen frame={t * FPS} lids={false} stove={0.7} /><Ruti at={[980, 560]} s={1} r={24} /><Soup at={[985, 748]} s={0.8} r={14} /><Smoke x={860} y={960} d={0.3} t={t} /><Splats /></g>;
const cooks = (t: number): Shot => {
  const f = lin(t, M.porer + 0.75, M.porer + 1.25);
  return { cam: push({ x: 540, y: 980, z: 1.03 }, t, M.porer, M.maesche, 0.04), world: <g><Mess t={t} />{A(t, "baba", { x: 330, y: 1700, s: 1.5, open: 0.2, face: f >= 1 ? "shock" : "sheepish", gaze: 1, tilt: wave(t, 5, 3), pose: { l: [-112, -190], r: [150, -330 + wave(t, 9, 30)], re: [160, -240] }, front: <><Khunti at={[154, -362 + wave(t, 9, 30)]} r={10} /><Fist at={[150, -330 + wave(t, 9, 30)]} who="baba" /></> })}{A(t, "tuli", { x: 790, y: 1760, s: 1.4, open: 0, face: f >= 1 ? "flat" : "happy", gaze: f >= 1 ? 0 : -1, pose: { l: [-150, -300], r: [150, -300], le: [-140, -220], re: [140, -220] } })}<Ruti at={[790, -160 + 1250 * f * f]} s={1.35} r={-12 + 14 * f} /><Table y={1640} x={540} w={1240} /><Pot x={330} y={1636} s={1.05} burnt /><Ruti at={[620, 1610]} s={1.2} /></g> };
};
const scold = (t: number): Shot => { const m = mouthOf(t, "ma"); return { cam: { x: 540 + wave(t, 60, 5 * m), y: 960, z: 1 + 0.05 * lin(t, M.maesche, M.ke) }, world: <g><Mess t={t} />{A(t, "ma", { x: 540, y: 1820, s: 1.9 * (0.9 + 0.1 * pop(t, M.maesche)), face: "angry", gaze: t > L("M4") + 1.5 ? 1 : -1, tilt: wave(t, 5, 3), pose: POSES.hips })}</g> }; };
const caught = (t: number): Shot => { const d = ramp(t, LE("M4") + 0.2, LE("M4") + 0.9); return { cam: push({ x: 540, y: 980, z: 1.04 }, t, M.ke - 0.15, M.bokche, 0.05), world: <g><Mess t={t} />{A(t, "ma", { x: 820, y: 1720, s: 1.5, face: "angry", gaze: -1, pose: POSES.hips })}{A(t, "baba", { x: 200, y: 1650, s: 1.36, open: 0.4 * d, face: d > 0.5 ? "happy" : "shock", gaze: d > 0.5 ? 0 : 1, pose: FREEZE })}{A(t, "tuli", { x: 440, y: 1770, s: 1.24, open: 0, face: d > 0.5 ? "happy" : "shock", gaze: d > 0.5 ? -1 : 1, pose: FREEZE })}</g> }; };
const joy = (t: number): Shot => { const h = hop(t - M.bokche, 7.4, 90); return { cam: FULL, world: <g><Burst a="#e0982a" b="#eaa73e" t={t} />{A(t, "baba", { x: 350, y: 1830 - h, s: 1.7, open: hop(t, 9, 0.8), face: "happy", tilt: 7, stride: 12, pose: { l: [-160, -430], le: [-160, -300], r: [140, -250], re: [150, -300] } })}{A(t, "tuli", { x: 730, y: 1850 - h, s: 1.6, face: "happy", tilt: -6, stride: 14, pose: { l: [-140, -260], le: [-130, -300], r: [150, -440], re: [160, -310] } })}</g> }; };
const bliss = (t: number): Shot => ({ cam: push({ x: 500, y: 980, z: 1.06 }, t, M.shanti, M.sofa, 0.06), world: <g><Mess t={t} />{A(t, "ma", { x: 840, y: 1660, s: 1.42, open: hop(t, 10, 0.9), face: "angry", gaze: -1, tilt: wave(t, 7, 4), pose: { l: [-66, -200], le: [-158, -232], r: [150, -380 + wave(t, 10, 26)], re: [170, -270] }, front: <><Khunti at={[152, -412 + wave(t, 10, 26)]} r={6} /><Fist at={[150, -380 + wave(t, 10, 26)]} /></> })}{A(t, "baba", { x: 380, y: 1840, s: 1.85, face: "happy", tilt: 8 + wave(t, 2.4, 4), pose: t > M.aha - 0.2 ? { l: [-30, -262], le: [-138, -216], r: [24, -248], re: [138, -216] } : { l: [-112, -170], r: [104, -420], re: [178, -320] } })}</g> });

/* ---------- the will is in force ---------- */
const Cash: React.FC<{ at: P; s?: number }> = ({ at, s = 0.6 }) => <g><Taka1000 at={[at[0] - 14, at[1]]} r={-30} s={s} /><Taka1000 at={[at[0] + 14, at[1] - 6]} r={-8} s={s} /></g>;
const maSofa = (open = false): Kit => ({ pose: { l: [-50, -230], le: [-140, -214], r: [130, -318], re: [160, -236] }, front: <><Cash at={[-62, -262]} /><Fist at={[-50, -230]} /><Remote at={[134, -350]} s={0.68} r={open ? -14 : 8} /><Fist at={[130, -318]} /></> });
const asks = (t: number): Shot => { const r = ramp(t, L("B13") - 0.3, L("B13") + 0.3); return { cam: push({ x: 540, y: 1020, z: 1.05 }, t, M.sofa, M.mauil, 0.05), world: <g><JRoom h={7} m={30} /><Sofa at={[540, 1600]} s={1.6} w={600} />{Sit(t, "ma", { x: 760, y: 1560, s: 1.4, face: t > LE("B13") ? "sly" : "smile", gaze: t > LE("B13") ? -1 : 0, ...maSofa() })}{Sit(t, "baba", { x: 310, y: 1560, s: 1.38, face: "sheepish", gaze: 1, tilt: 5 * r, pose: mixPose(POSES.down, { l: [-112, -170], r: [168, -270], re: [140, -210] }, r) })}<LowTable x={540} y={1690} w={560} /><Cup x={420} y={1660} s={1.2} steam={t} /></g> }; };
const willSays = (t: number): Shot => { const k = pop(t, M.mauil + 0.35, 11); return { cam: push(FULL, t, M.mauil, M.abar, 0.06), world: <g><Burst a="#b83a74" b="#c44c84" t={t} />{A(t, "ma", { x: 660, y: 1850, s: 1.85, face: "happy", gaze: -1, tilt: 4, ...maSofa(true) })}<Will at={[270, 1440 + 500 * (1 - k)]} s={2.0} r={-8 + wave(t, 2, 1.5)} /><Finger from={[330, 2000]} to={[322, 1730 + 500 * (1 - k)]} who="tuli" /><Fist at={[320, 1705 + 500 * (1 - k)]} who="tuli" r={42} /></g> }; };
const again = (t: number): Shot => {
  const u = lin(t, L("B14"), M.hacho - 0.05), z = t > M.hacho ? Math.exp(-(t - M.hacho) * 3) : 0;
  return { cam: { x: 540 + wave(t, 70, 14 * z), y: 960, z: 1.02 + 0.1 * u - 0.05 * lin(t, M.hacho, M.ready) }, world: <g><JRoom bare /><Sofa at={[540, 1800]} s={1.8} w={620} />{A(t, "baba", { x: 540, y: 1880, s: 1.85, open: z > 0.4 ? 0.95 : undefined, face: z > 0 || u > 0.4 ? "sleepy" : "flat", tilt: -14 * u * (z > 0 ? 0 : 1) + 18 * z, pose: u > 0.2 ? { l: [-112, -190], r: [70, -350 + 40 * z], re: [156, -250] } : POSES.down })}{z > 0.05 && [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={620 + (1 - z) * 440} cy={1080 + (i - 2.5) * 100 * (1 - z)} r={15 + (i % 3) * 5} fill="#dff4fb" stroke={INK} strokeWidth={5} opacity={z} />)}</g> };
};
const readyShot = (t: number): Shot => { const k = pop(t, M.ready, 10); return { cam: push({ x: 560, y: 1000, z: 1.04 }, t, M.ready, M.loop, 0.06), world: <g><JRoom bare h={7} m={35} /><Sofa at={[300, 1570]} s={1.3} w={520} />{Sit(t, "baba", { x: 290, y: 1530, s: 1.36, open: 0, face: "shock", gaze: 1, pose: { l: [-112, -190], r: [70, -330], re: [156, -240] } })}{A(t, "tuli", { x: 760, y: 1850 + 700 * (1 - k), s: 1.75, face: t > LE("T11") ? "sly" : "happy", gaze: -1, ...WRITE(t > LE("T11") ? t : 0) })}</g> }; };

const AV: React.FC<{ id: string; t: number; who: Who; x: number; y: number; r: number; face: CharProps["face"]; bg: string; s: number; front?: React.ReactNode }> = ({ id, t, who, x, y, r, face, bg, s, front }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} /><g clipPath={`url(#${id})`}>{A(t, who, { x: 0, y: r * 0.16 + 428 * r * 0.0058, s: r * 0.0058, face, open: 0, front })}</g><circle r={r} fill="none" stroke={INK} strokeWidth={10} /></g>
);
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return hook(0); // back to the first frame: the loop
  const a = M.loop;
  return {
    cam: FULL,
    world: <g><Burst a="#2f5aa8" b="#3d69b8" t={t} cy={1000} /><AV id="avm" t={t} who="ma" x={540} y={890} r={270} face="smile" bg="#ffe3a3" s={pop(t, a + 0.1, 10)} front={<>{Blush}<g transform="translate(0 -428)"><Potti at={[0, -58]} s={0.94} /></g></>} />{([["baba", "sheepish", "#bfe6f5", 290], ["tuli", "smile", "#d5efc0", 790]] as const).map(([w, f, c, x], i) => <AV key={w} id={`av${i}`} t={t} who={w} x={x} y={1370 + wave(t + i, 2, 6)} r={190} face={f} bg={c} s={pop(t, a + 0.25 + i * 0.12, 10)} />)}</g>,
    over: (
      <>
        <div style={{ position: "absolute", top: 160, width: 1080, textAlign: "center", fontSize: 112, fontWeight: 700, lineHeight: 1.24, transform: `rotate(-2deg) scale(${pop(t, a, 9)})`, ...outlined("#fff", 24) }}>আপনার মা কি <span style={outlined("#ffd62e", 24)}>অসুখের</span><br />কথা বলেন?</div>
        <div style={{ position: "absolute", top: 1650, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 72, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে লিখুন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [M.close, clerk], [M.othocho - 0.1, oneSneeze],
  [M.sokal, breakfast], [M.dekhe, reads], [M.maesho, maSoup], [M.officenai, dayOff], [M.bokol - 0.1, yay],
  [M.uilshuru, dictate], [M.chatakhola, umbrella], [M.remote, remoteBye], [M.baro, twelve], [M.juta, shoe], [M.setao - 0.1, maHears],
  [M.dupur, visit], [M.khosa, peel], [M.roni2, enough], [M.dhaka, cover],
  [M.khichuri, eating], [M.tinplate, three], [M.jog, jug], [M.thak, thak], [M.kantha, doomed],
  [M.shondha, tuck], [M.bolster, patient2], [M.jhaka, shake], [M.atanobboi, ninety8], [M.mukh, whose],
  [M.fb1, milk], [M.fb2, shawlHeat], [M.chula, fire], [M.ma3, takes], [M.raat, night], [M.asole - 0.1, nightClose],
  [M.porer, cooks], [M.maesche, scold], [M.ke - 0.15, caught], [M.bokche, joy], [M.shanti, bliss],
  [M.sofa, asks], [M.mauil, willSays], [M.abar, again], [M.ready, readyShot], [M.loop, endCard],
];

/* ---------- overlay text ---------- */
function outlined(fill: string, stroke: number): React.CSSProperties {
  return { color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" };
}
const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const up = w.a === M.goru ? 165 : 0; // above the kitchen window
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
/** the visitor's name, once, over her head */
const Visitor: React.FC<{ t: number }> = ({ t }) => {
  const a = M.dupur + 0.55, b = M.khosa - 0.05;
  if (t < a || t >= b) return null;
  return (
    <div style={{ position: "absolute", left: 800, top: 850, transform: `translate(-50%, -100%) scale(${pop(t, a, 11)})`, transformOrigin: "50% 100%" }}>
      <div style={{ background: "#ffd62e", color: INK, border: `9px solid ${INK}`, borderRadius: 30, padding: "6px 34px 16px", textAlign: "center", whiteSpace: "nowrap", boxShadow: "0 12px 0 #0004", fontWeight: 700 }}>
        <div style={{ fontSize: 78, lineHeight: 1.2 }}>রনির আম্মু</div>
        <div style={{ fontSize: 46, lineHeight: 1.2 }}>রোগী দেখতে এসেছেন</div>
      </div>
      <svg width={70} height={50} style={{ position: "absolute", left: "58%", bottom: -42 }}><path d="M6 0 L40 42 L62 0" fill="#ffd62e" stroke={INK} strokeWidth={9} strokeLinejoin="round" /></svg>
    </div>
  );
};
/** when we are, once per scene */
const Sign: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.sign.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const k = Math.min(pop(t, w.a, 13), 1 - ramp(t, w.b - 0.3, w.b));
  return <div style={{ position: "absolute", top: 150, left: 540, transform: `translateX(-50%) translateY(${(1 - k) * -420}px)`, background: "#fffdf5", color: INK, border: `9px solid ${INK}`, borderRadius: 30, padding: "4px 52px 18px", fontSize: 88, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0004" }}>{w.text}</div>;
};

export const JorVideo: React.FC = () => {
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
      <Visitor t={t} />
      {a0 > 0 && t - a0 < 0.08 && <AbsoluteFill style={{ background: "#fff", opacity: 0.18 * (1 - (t - a0) / 0.08) }} />}
      <Audio src={staticFile("jor/mix.wav")} />
    </AbsoluteFill>
  );
};
