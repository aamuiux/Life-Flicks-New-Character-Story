// "মায়ের ভয়ংকর একটা কথা আছে", script v3: "তোর সাথে কথা আছে" starts a slide show of the day's sins in every head it is said to.
// All timing comes from story/mayer_kotha_ache/build.py (timing.json).
// Clues, never mentioned: the white sleeve in the bucket, the empty Eid envelope in the smallest bag, the new pressure cooker, egg.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Look, P, Pose, POSES } from "../dorji/chars";
import { Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { FrontDoor, Kitchen, Lap, Table, Wall, Window } from "../babama/set";
import { Briefcase, Khunti, MituKit, Sofa } from "../babama/chars";
import { Handbag, MaKit } from "../chokh/chars";
import { Garment, Lamp, Quilt, Room } from "../chokh/set";
import { MaShadow, Outdoor } from "../humki/set";
import { BagNest, Beam, Bucket, Cooker, DinerCrow, DustRing, Egg, EggFeast, EidCow, Envelope, FoldedUniform, ForeheadCall, KOTHA, LampEyes, Napkin, Poly, RiceHill, Ribbon, Slide, Snore, Uniform, WrongCup } from "./chars";
import timing from "./timing.json";

const FPS = 60;
export const KOTHA_FRAMES = timing.total;
const DROP = 120;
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
/** মিতু's lines that are only told, not said in the scene */
const TOLD = ["T1", "T2", "T3", "T4", "T6", "T7", "T10", "T12"];
const mouthOf = (t: number, who: string) => (LN.some((l) => l.who === who && !TOLD.includes(l.k) && t >= l.a && t < l.b) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);

type Cam = { x: number; y: number; z: number };
type Shot = { cam: Cam; world: React.ReactNode; over?: React.ReactNode };
const MID: Cam = { x: 540, y: 960, z: 1 };
const HM: Cam = { x: 540, y: 1130, z: 1.07 };
const push = (c: Cam, t: number, a: number, b: number, k = 0.05): Cam => ({ ...c, z: c.z * (1 + k * lin(t, a, b)) });

/* ---------- cast ---------- */
type Who = "mitu" | "ma" | "baba" | "babaHome";
const SEED: Record<Who, number> = { mitu: 1, baba: 2, ma: 3, babaHome: 4 };
const KIT: Partial<Record<Who, React.ReactNode>> = { mitu: <MituKit />, ma: <MaKit /> };
type AP = Omit<CharProps, "frame" | "mouth" | "look"> & { open?: number };
const A = (t: number, who: Who, { open, front, ...p }: AP) => <Char seed={SEED[who]} {...p} look={KOTHA[who] as Look} frame={t * FPS} mouth={open ?? mouthOf(t, who)} front={<>{KIT[who]}{front}</>} />;
const LAPS = { mitu: { cloth: "#ffd45e", w: 78, feet: "#ff8fb3" }, baba: { cloth: KOTHA.baba.legs, w: 80, feet: "#5b4334" } };
/** sitting; `sink` lets the body go down into the sofa while the knees stay */
const Sit = (t: number, who: "mitu" | "baba", { sink = 0, ...p }: AP & { s: number; sink?: number }) => (
  <g><clipPath id={`sit${who}`}><rect x={p.x - 700} y={p.y - 1300} width={1400} height={1300 - 108 * p.s} /></clipPath><g clipPath={`url(#sit${who})`}>{A(t, who, { ...p, y: p.y + 48 * p.s + sink })}</g><Lap x={p.x} y={p.y} s={p.s} {...LAPS[who]} /></g>
);
const Fist: React.FC<{ at: P; skin?: string }> = ({ at, skin = KOTHA.ma.skin }) => <circle cx={at[0]} cy={at[1]} r={23} fill={skin} stroke={INK} strokeWidth={7} />;
const FREEZE: Pose = { l: [-150, -300], le: [-128, -220], r: [150, -300], re: [128, -220] };
const STERN: Pose = { l: [-66, -200], le: [-158, -232], r: [150, -372], re: [172, -262] };
const khunti = <><Khunti at={[152, -404]} r={6} /><Fist at={[150, -372]} /></>;
const Burst: React.FC<{ a: string; b: string; t: number; cy?: number }> = ({ a, b, t, cy = 1250 }) => <Sunburst a={a} b={b} frame={t * FPS} cy={cy} />;
const Crow: React.FC<{ x: number; y: number; s: number; t: number; open?: number }> = ({ x, y, s, t, open = 0.2 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><DinerCrow frame={t * FPS} open={open} /><Napkin at={[47, -70]} s={0.65} /></g>;
const Plain: React.FC<{ c: string }> = ({ c }) => <rect x={-400} y={-500} width={1880} height={3000} fill={c} />;
const Tint: React.FC<{ c: string; o: number }> = ({ c, o }) => <rect x={-400} y={-500} width={1880} height={3000} fill={c} opacity={o} />;

/* ---------- small props ---------- */
const Mop: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`} {...J}><path d="M0 0 V-640" strokeWidth={34} /><path d="M0 0 V-640" stroke="#c98a4a" strokeWidth={19} /><path d="M-90 20 Q-96 -46 -30 -52 H30 Q96 -46 90 20 Q60 6 40 26 Q20 6 0 28 Q-20 6 -40 26 Q-60 6 -90 20Z" fill="#f4efe4" strokeWidth={8} /></g>;
const InkPot: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...J}><rect x={-20} y={-74} width={40} height={24} rx={5} fill="#2b2833" strokeWidth={6} /><path d="M-40 -50 H40 L48 34 Q0 46 -48 34Z" fill="#dff0ff" strokeWidth={7} /><path d="M-42 -14 H42 L46 30 Q0 42 -46 30Z" fill="#2f63d6" strokeWidth={5} /></g>;
const Glue: React.FC<{ at: P; r?: number }> = ({ at, r = 0 }) => <g transform={`translate(${at[0]} ${at[1]}) rotate(${r})`} {...J}><path d="M-8 -96 H8 L16 -62 H-16Z" fill="#e8434f" strokeWidth={6} /><path d="M-30 -62 H30 V46 H-30Z" fill="#fff" strokeWidth={7} /><rect x={-30} y={-30} width={60} height={44} fill="#ffd034" strokeWidth={5} /></g>;
/** her favourite cup before the glue: two halves and a handle; `k` 0 apart .. 1 together */
const Shards: React.FC<{ x: number; y: number; s: number; k: number }> = ({ x, y, s, k }) => {
  const body = <><path d="M-76 -128 Q0 -164 76 -128 Q78 -34 44 -4 Q0 10 -44 -4 Q-78 -34 -76 -128Z" fill="#fff" strokeWidth={8} /><path d="M-52 -46 Q0 -26 52 -46" stroke="#ff7ba8" strokeWidth={9} fill="none" /><g transform="translate(-6 -72)">{[0, 72, 144, 216, 288].map((a) => <circle key={a} transform={`rotate(${a})`} cy={-13} r={10} fill="#e8434f" strokeWidth={4} />)}<circle r={8} fill="#ffd34d" strokeWidth={4} /></g></>;
  const crack = "L30 -110 L52 -78 L24 -46 L42 20", q = 1 - k;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...J}>
      <clipPath id="shL"><path d={`M30 -200 ${crack} L-140 60 V-200Z`} /></clipPath><clipPath id="shR"><path d={`M30 -200 ${crack} L140 60 V-200Z`} /></clipPath>
      <g transform={`translate(${-54 * q} ${4 * q}) rotate(${-24 * q})`}><g clipPath="url(#shL)">{body}</g><path d="M30 -140 L30 -110 L52 -78 L24 -46 L42 -4" strokeWidth={8} fill="none" /></g>
      <g transform={`translate(${66 * q} ${10 * q}) rotate(${38 * q})`}><g clipPath="url(#shR)">{body}</g><path d="M30 -140 L30 -110 L52 -78 L24 -46 L42 -4" strokeWidth={8} fill="none" /></g>
      <g transform={`translate(${180 - 150 * k} ${-8 - 128 * k}) rotate(${-90 * k})`}><path d="M-4 -34 C74 -40 74 40 -4 34" strokeWidth={31} fill="none" /><path d="M-4 -34 C74 -40 74 40 -4 34" stroke="#ff7ba8" strokeWidth={15} fill="none" /></g>
    </g>
  );
};
const Tag: React.FC<{ x: number; y: number; n: string }> = ({ x, y, n }) => <g transform={`translate(${x} ${y})`} {...J}><path d="M-52 0 L0 -72 L52 0Z" fill="#ffd034" strokeWidth={8} /><text y={-12} textAnchor="middle" fontSize={48} fontWeight={700} fontFamily={HIND} fill={INK} stroke="none">{n}</text></g>;

/* ---------- hook ---------- */
const hook = (t: number): Shot => {
  const k = HITS.reduce((s, h, i) => (t >= h ? s + [0.6, 0.7, 1.2][i] * Math.exp(-(t - h) * 9) : s), 0), say = mouthOf(t, "ma");
  return {
    cam: { x: 540 + Math.sin(t * 95) * 9 * k, y: 1000 + Math.cos(t * 80) * 9 * k, z: 1.04 + 0.05 * k + 0.03 * lin(t, 1.7, M.close) },
    world: (
      <g>
        <Kitchen frame={t * FPS} lids={false} stove={0.2} /><Cooker at={[610, 784]} s={0.95} />
        {A(t, "ma", { x: 742, y: 1690, s: 1.48, face: "angry", gaze: -1, tilt: say * -3, pose: { ...STERN, r: [150, -372 - say * 14] }, front: khunti })}
        {A(t, "mitu", { x: 272, y: 1740 + wave(t, 40, 1.5), s: 1.28, open: 0, face: "shock", gaze: 1, lift: 1, tilt: -5, pose: FREEZE })}
      </g>
    ),
    over: <><AbsoluteFill style={{ background: "#fff", opacity: t >= HITS[2] ? 0.4 * Math.exp(-(t - HITS[2]) * 9) : 0 }} /><HookTitle t={t} /></>,
  };
};
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const land = (i: number, from: number) => ({ opacity: t >= HITS[i] || t > END - 0.45 ? 1 : 0, s: interpolate(pop(t, HITS[i] - 0.06, 11), [0, 1], [from, 1]) });
  const a = land(0, 1.35), b = land(1, 1.6), c = land(2, 1.7);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 800 }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#000b, #0007 60%, transparent)" }} />
      <div style={{ position: "absolute", left: 290, top: 235, opacity: a.opacity, transform: `translate(-50%,-50%) scale(${a.s})`, fontSize: 150, fontWeight: 700, whiteSpace: "nowrap", lineHeight: 1.2, ...outlined("#fff", 22) }}>মায়ের</div>
      <div style={{ position: "absolute", left: 750, top: 235, opacity: b.opacity, transform: `translate(-50%,-50%) rotate(-4deg) scale(${b.s})` }}>
        <div style={{ background: "#e02f3c", border: `10px solid ${INK}`, borderRadius: 34, padding: "10px 40px 14px", fontSize: 126, fontWeight: 700, color: "#fff", lineHeight: 1.15, boxShadow: "0 14px 0 #0006" }}>ভয়ংকর</div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 470, opacity: c.opacity, transform: `translate(-50%,-50%) rotate(-2deg) scale(${c.s})`, fontSize: 130, fontWeight: 700, lineHeight: 1.15, whiteSpace: "nowrap", ...outlined("#ffd62e", 22) }}>একটা কথা আছে</div>
    </div>
  );
};
const fullName = (t: number): Shot => ({
  cam: push(MID, t, M.close, M.bas, 0.09),
  world: <g><Burst a="#c9553a" b="#d5664b" t={t} />{A(t, "mitu", { x: 540 + wave(t, 50, 2), y: 1790, s: 2.05, open: 0, face: "shock", gaze: t > L("T1") + 1.2 ? 0 : 1, tilt: -4, lift: 1, pose: FREEZE })}</g>,
});
/** ব্যস: the eyes turn into projector lenses and a countdown lands on the wall */
const lampOn = (t: number): Shot => {
  const a = M.bas + 0.05, on = t > a ? 1 - 0.35 * Math.exp(-(t - a) * 5) * (0.5 + 0.5 * Math.sin(t * 60)) : 0, z = ramp(t, LE("T1") + 0.55, M.s1), q = (t - a - 0.5) / 1.35, n = Math.min(2, Math.max(0, Math.floor(q))), ang = ((q % 1) + 1) % 1;
  const x = Math.sin(ang * Math.PI * 2) * 300, y = -Math.cos(ang * Math.PI * 2) * 300;
  return {
    cam: { x: 540, y: 960 - 400 * z, z: 1 + 0.75 * z },
    world: (
      <g>
        <Room bare plain /><Tint c="#1a1740" o={0.62} />
        {on > 0 && <Beam from={[540, 1095]} to={[540, 560]} w={756} h={588} />}
        {on > 0 && <Slide at={[540, 560]} s={2.1 * Math.min(1, 0.7 + 0.3 * pop(t, a + 0.1, 12))} bg="#f3e6c8"><path d={`M0 0 L0 -300 A300 300 0 ${ang > 0.5 ? 1 : 0} 1 ${x} ${y}Z`} fill="#d9c49a" stroke="none" /><path d="M-160 0 H160 M0 -120 V120" strokeWidth={4} /><circle r={88} fill="none" strokeWidth={6} /><text y={46} textAnchor="middle" fontSize={140} fontWeight={700} fontFamily={HIND} fill={INK} stroke="none">{["৩", "২", "১"][n]}</text></Slide>}
        {A(t, "mitu", { x: 540, y: 1740, s: 1.5, open: 0, face: "flat", tilt: 0, pose: POSES.down, front: <LampEyes k={on} /> })}
      </g>
    ),
  };
};

/* ---------- the three slides, each filling the frame inside its card ---------- */
const Mount: React.FC<{ t: number; a: number; n: string; b: number; children: React.ReactNode }> = ({ t, a, n, b, children }) => {
  const q = 1 - pop(t, a, 15);
  return (
    <g><Plain c="#17142b" />
      <g transform={`translate(${q * 1100} ${wave(t, 23, 1.2)})`} {...J}>
        <rect x={26} y={-34} width={1028} height={1740} rx={46} fill="#fffdf5" strokeWidth={12} /><clipPath id="mnt"><rect x={76} y={18} width={928} height={1636} rx={22} /></clipPath>
        <g clipPath="url(#mnt)"><g transform={`translate(540 836) scale(${1 + 0.05 * lin(t, a, b)}) translate(-540 -836)`}>{children}</g></g><rect x={76} y={18} width={928} height={1636} rx={22} fill="none" strokeWidth={9} />
        <circle cx={118} cy={64} r={72} fill="#e8434f" strokeWidth={12} /><text x={118} y={102} textAnchor="middle" fontSize={108} fontWeight={700} fontFamily={HIND} fill="#fff" stroke="none">{n}</text>
      </g>
    </g>
  );
};
const slideCrow = (t: number): Shot => {
  const q = ramp(t, M.kak + 0.05, M.kak + 0.4), eaten = t > M.kak + 0.45, sway = wave(t, 6, 4) * (eaten ? 0 : 1);
  return {
    cam: MID,
    world: (
      <Mount t={t} a={M.s1} b={M.s2} n="১">
        <Wall fill="#ffdf9a" low="#ffcf7a" dots="#ffe9b8" /><Window x={150} y={570} w={620} h={670} curtain="#6fbf8f" />
        <Crow x={350} y={1244 - (eaten ? hop(t, 7, 16) * Math.exp(-(t - M.kak) * 0.8) : 0)} s={1.9} t={t} open={t > M.kak - 0.5 && !eaten ? 0.9 : eaten && t > M.kak + 1.1 ? 0.7 : 0.1} />
        {A(t, "mitu", { x: 850, y: 1600, s: 1.42, open: 0, face: eaten ? "happy" : "sly", gaze: -1, pose: { l: [-168, -392 + sway], le: [-120, -290], r: [66, -200], re: [158, -232] } })}
        {!eaten && <Egg at={[612 - 30 * q, 1010 + sway * 1.4 - 28 * q]} s={1.7 * (1 - 0.65 * q)} r={-20 * q} />}
        {eaten && t < M.kak + 1.6 && [[300, 780], [560, 820], [640, 1080]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={1.7 * pop(t, M.kak + 0.5 + i * 0.1)} />)}
      </Mount>
    ),
  };
};
/** a bed from the side, with the dark gap everything disappears into */
const BedSide: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g {...J}><rect x={-300} y={1180} width={870} height={300} fill="#3a2a3e" strokeWidth={8} />{children}
    <path d="M540 700 Q620 690 620 780 V1540 H540Z" fill="#a8683a" strokeWidth={10} /><rect x={-300} y={1040} width={850} height={160} fill="#b87040" strokeWidth={10} /><path d="M-300 930 H540 Q572 990 540 1056 H-300Z" fill="#7fd0e8" strokeWidth={9} /><path d="M-300 978 H552" stroke="#fff" strokeWidth={14} /><path d="M170 930 Q160 800 300 806 Q440 800 430 930Z" fill="#fff" strokeWidth={9} /></g>
);
const slideInk = (t: number): Shot => {
  const bed = t > M.khat - 0.1, r = ramp(t, M.kali - 0.02, M.kali + 0.5) * 100, kick = lin(t, M.khat + 0.45, M.khat + 1.35), pulse = Math.max(0, Math.sin((t - M.khat - 0.35) * 11)) * (kick > 0 && kick < 1 ? 1 : 0), done = kick >= 1;
  return {
    cam: MID,
    world: (
      <Mount t={t} a={M.s2} b={M.s3} n="২">
        {bed ? <><Wall fill="#cdbdf0" low="#b09be0" dots="#dacdf6" /><BedSide><g transform={`translate(${590 - 300 * kick} 1400) rotate(${-kick * 50}) scale(1.45)`} opacity={1 - 0.45 * kick}><Uniform ink /></g></BedSide>
          <g transform="translate(1580 0) scale(-1 1)">{A(t, "mitu", { x: 780, y: 1560, s: 1.42, open: 0, face: done ? "happy" : "sheepish", gaze: done ? 0 : 1, lift: pulse, pose: done ? { l: [-34, -214], le: [-140, -226], r: [34, -214], re: [140, -226] } : POSES.shrug })}</g></>
          : <><Plain c="#ffd9a8" />            <g transform={`translate(540 ${700 + wave(t, 2, 5)}) scale(4.1)`}><Uniform /><clipPath id="inkc"><circle r={r} /></clipPath><g clipPath="url(#inkc)"><Uniform ink /></g></g>
            {A(t, "mitu", { x: 540, y: 2010, s: 1.62, open: 0, face: t > M.kali ? "shock" : "sly", tilt: wave(t, 4, 3), pose: t > M.kali ? { l: [-92, -452], le: [-186, -338], r: [168, -300], re: [130, -215] } : POSES.shrug })}
            <InkPot x={800} y={1500 - (t < M.kali ? 0 : 0)} s={1.3} r={t < M.kali ? 0 : -70 * ramp(t, M.kali - 0.05, M.kali + 0.15)} /></>}
      </Mount>
    ),
  };
};
const slideCup = (t: number): Shot => {
  const close = t > M.ulta - 0.1, k = ramp(t, M.atha + 0.3, M.atha + 1.5), glue = t > M.atha - 0.1;
  return {
    cam: MID,
    world: (
      <Mount t={t} a={M.s3} b={M.dupur} n="৩">
        {close ? <><Sunburst a="#8fd8a6" b="#a3e2b6" frame={t * FPS} cy={1000} /><g transform={`rotate(${wave(t, 3, 3)} 540 1380)`}><WrongCup at={[540, 1390]} s={4.5 * (0.85 + 0.15 * pop(t, M.ulta - 0.1, 10))} /></g><path d="M250 1452 H830" stroke="#4f9a6a" strokeWidth={26} strokeLinecap="round" opacity={0.5} /></>
          : <g transform="translate(540 1500) scale(1.28) translate(-540 -1500)"><Wall fill="#d5efc0" low="#b9dd9c" dots="#e3f5d2" />
            {A(t, "mitu", { x: 540, y: 1560, s: 1.75, open: 0, face: glue ? "flat" : "shock", tilt: glue ? 4 : -3, pose: glue ? { l: [-60, -196], le: [-150, -216], r: [126, -206], re: [168, -230] } : POSES.headHold, front: glue ? <><Glue at={[126, -196]} r={-150 + wave(t, 9, 6)} /><Fist at={[126, -206]} skin={KOTHA.mitu.skin} /></> : undefined })}
            <Table y={1400} w={1240} cloth="#ff9a6b" /><Shards x={500} y={1420 - (t < M.s3 + 0.5 ? (1 - lin(t, M.s3 + 0.2, M.s3 + 0.42)) ** 2 * 300 : 0)} s={1.75} k={k} /></g>}
      </Mount>
    ),
  };
};

/* ---------- noon ---------- */
const SCOOPS = [0, 1, 2, 3].map((i) => M.dupur + 0.9 + i * 1.25);
const lunch = (t: number): Shot => {
  const k = SCOOPS.reduce((s, a) => s + 0.24 * ramp(t, a - 0.05, a + 0.2), 0.05), d = SCOOPS.reduce((b, a) => (t >= a - 0.6 ? a : b), SCOOPS[0]), q = lin(t, d - 0.45, d), down = Math.sin(Math.min(1, Math.max(0, (t - d + 0.5) / 1)) * Math.PI);
  return {
    cam: push(HM, t, M.dupur, M.hill, 0.05),
    world: (
      <g>
        <Room h={2} />
        {A(t, "mitu", { x: 330, y: 1750, s: 1.5, face: t > L("T5") && t < LE("T5") ? "sheepish" : "shock", gaze: 1, tilt: wave(t, 3, 2), pose: { l: [-168, -330 + wave(t, 13, 14)], le: [-150, -230], r: [168, -330 + wave(t, 13, -14)], re: [150, -230] } })}
        {A(t, "ma", { x: 800, y: 1760, s: 1.62, face: "smile", gaze: -1, pose: { l: [-196, -400 + 60 * down], le: [-150, -270], r: [66, -200], re: [158, -232] }, front: <><g transform={`translate(-196 ${-400 + 60 * down}) rotate(${-58 - 26 * down})`} {...J}><path d="M0 24 V-90" strokeWidth={20} /><path d="M0 24 V-90" stroke="#cfd6e2" strokeWidth={9} /><ellipse cy={-112} rx={36} ry={28} fill="#e6ebf2" strokeWidth={6} />{q < 0.9 && <ellipse cy={-122} rx={34} ry={26} fill="#fffef8" strokeWidth={6} />}</g><Fist at={[-196, -400 + 60 * down]} /></> })}
        <Table y={1440} w={1240} cloth="#8fd8b6" />
        <g transform={`translate(330 1434) scale(${1 + 0.05 * down} ${1 - 0.05 * down})`}><RiceHill s={1.32} k={k} leg={null} /></g>
        <WrongJug x={600} y={1446} />
      </g>
    ),
  };
};
const WrongJug: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} {...J}><path d="M-34 -96 H34 L28 0 H-28Z" fill="#dff3fb" strokeWidth={7} /><path d="M-31 -62 H31 L27 -4 H-27Z" fill="#8fd6f5" strokeWidth={4} /></g>;
const bigLeg = (t: number): Shot => {
  const land = pop(t, M.ran, 9), sq = t > M.ran ? Math.exp(-(t - M.ran) * 6) * Math.sin((t - M.ran) * 26) * 0.07 : 0;
  return {
    cam: push(MID, t, M.hill, M.goru, 0.07),
    world: (
      <g>
        <Burst a="#e8a23a" b="#f0b04c" t={t} cy={1100} />
        {A(t, "mitu", { x: 540, y: 2050, s: 2.2, open: 0, face: "shock", gaze: t > M.ran ? 0 : 1, pose: POSES.shrug })}
        <g transform={`translate(600 1640) scale(${1 + sq} ${1 - sq})`}><RiceHill s={2.05 + 0.1 * land} leg={950 * (1 - lin(t, M.ran - 0.3, M.ran)) ** 1.5} /></g>
        {t > M.ran && [[330, 800], [900, 760], [930, 1060]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={2 * pop(t, M.ran + 0.1 + i * 0.1) * (0.85 + hop(t + i, 5, 0.2))} />)}
      </g>
    ),
  };
};
const cow = (t: number): Shot => {
  const b = pop(t, M.goru + 1.15, 12);
  return {
    cam: push({ x: 510, y: 1190, z: 1.12 }, t, M.goru, M.bed, 0.05),
    world: (
      <g>
        <Outdoor />
        <g transform={`translate(${470 - 110 * b} 1500) rotate(${wave(t, 7, 0.7)})`}><EidCow s={2.35} /></g>
        <g {...J}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${650 + i * 38} 1520 q${-14 + (i % 3) * 14} -60 ${-20 + (i % 4) * 14} -${84 + (i % 3) * 24}`} stroke={INK} strokeWidth={24} fill="none" />)}{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${650 + i * 38} 1520 q${-14 + (i % 3) * 14} -60 ${-20 + (i % 4) * 14} -${84 + (i % 3) * 24}`} stroke={i % 2 ? "#5aa84a" : "#7cc45f"} strokeWidth={13} fill="none" />)}</g>
        <g transform={`translate(0 ${(1 - b) * 1100})`}>{A(t, "mitu", { x: 830, y: 2030, s: 1.5, open: 0, face: "shock", gaze: -1, tilt: wave(t, 9, 3), pose: POSES.hold, front: <RiceHill at={[0, -216]} s={0.62} k={0.5} /> })}</g>
      </g>
    ),
  };
};

/* ---------- the missing evidence ---------- */
/** seen from under the bed: the shirt is gone, a fat bag sits in its place */
const underBed = (t: number): Shot => {
  const q = ramp(t, M.bed + 0.15, M.bed + 0.85);
  return {
    cam: push({ x: 540, y: 1130, z: 1.12 }, t, M.bed, M.bag1, 0.06),
    world: (
      <g>
        <Plain c="#cdbdf0" /><rect x={-400} y={1330} width={1880} height={1200} fill="#d8b98a" stroke={INK} strokeWidth={8} />
        <g transform={`translate(${-1000 + 660 * q} 1080) rotate(84)`}>{A(t, "mitu", { x: 0, y: 0, s: 1.95, open: 0, face: t > M.bed + 1.2 ? "shock" : "sheepish", gaze: -0.6, pose: { l: [-112, -260], r: [150, -420], re: [170, -300] } })}</g>
        <path d="M-400 -500 H1480 V600 H-400Z" fill="#8a5432" stroke={INK} strokeWidth={14} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-60 + i * 280} -200 V592`} stroke="#6b3f26" strokeWidth={26} />)}
        <path d="M1010 600 V1720" stroke={INK} strokeWidth={120} /><path d="M1010 600 V1720" stroke="#a8683a" strokeWidth={98} />
        <Tint c="#1c1236" o={0.2} />
        <g transform={`translate(790 1770) rotate(${t > L("T7") ? wave(t, 16, 2) : 0})`}><Poly c="#8fd8b6" s={1.9} /></g>
        <path d="M120 1560 q60 -30 120 0 M330 1640 q50 -24 100 0" stroke="#b9996c" strokeWidth={12} fill="none" strokeLinecap="round" />
      </g>
    ),
  };
};
const bagInBag = (t: number): Shot => {
  const a = pop(t, M.bag1 + 0.05, 11), b = pop(t, M.bag2 + 0.05, 11);
  return {
    cam: push(MID, t, M.bag1, M.heap, 0.08),
    world: (
      <g>
        <Burst a="#5b4aa8" b="#6856b8" t={t} cy={1200} />
        {A(t, "mitu", { x: 540, y: 1390, s: 1.7, open: 0, face: t > M.bag2 ? "shock" : "flat", pose: POSES.shrug })}
        <g transform="translate(540 1740)"><Poly c="#8fd8b6" s={2.7}><Poly at={[0, -30 - 90 * a]} s={0.76} c="#ffd34d" r={3 * a}><Poly at={[2, -30 - 100 * b]} s={0.7} c="#ff9ac0" r={-5 * b} /></Poly></Poly></g>
      </g>
    ),
  };
};
const HEAP: [number, number, number, number][] = [[60, 1560, 1.5, -12], [1010, 1550, 1.5, 14], [250, 1640, 1.45, 8], [830, 1650, 1.5, -8], [440, 1720, 1.35, -5], [660, 1720, 1.4, 6], [120, 1800, 1.5, 4], [960, 1800, 1.5, -6], [540, 1840, 1.5, 0], [300, 1850, 1.4, 7], [760, 1850, 1.4, -7]];
const COLS = ["#ff9ac0", "#ffd34d", "#8fd8b6", "#8fc7f0", "#ffb27a", "#c3a6f0"];
const heap = (t: number): Shot => {
  const a = M.heap, th = lin(t, a + 1.35, a + 2.25), said = t > L("T8") - 0.15;
  return {
    cam: { x: 540, y: 960 + 190 * ramp(t, L("T8") - 0.4, L("T8")), z: 1 + 0.03 * lin(t, a, M.kapo) + 0.25 * ramp(t, L("T8") - 0.4, L("T8")) },
    world: (
      <g>
        <Wall fill="#cdbdf0" low="#b09be0" dots="#dacdf6" />
        {HEAP.slice(0, 4).map(([x, y, s, r], i) => <Poly key={i} at={[x, y - 90]} s={s} r={r} c={COLS[(i + 3) % 6]} />)}
        {A(t, "mitu", { x: 540, y: 1960, s: 1.85, face: said ? "shock" : "flat", gaze: said ? wave(t, 7, 1) : th > 0 ? 0 : -1, tilt: said ? wave(t, 7, 5) : 0, pose: said ? POSES.raise : { l: [-150, -300 - 120 * Math.sin(Math.min(1, th * 2.5) * Math.PI)], le: [-160, -240], r: [112, -190] } })}
        {HEAP.map(([x, y, s, r], i) => <Poly key={i} at={[x, y + 60 * (1 - pop(t, a - 0.1 + (i % 4) * 0.04, 10))]} s={s} r={r + (said ? wave(t + i, 14, 1.5) : 0)} c={COLS[i % 6]} />)}
        {t > a + 0.65 && th < 1 && <Envelope at={[262 - 60 * th + (th > 0 ? -200 * th : 0), 1330 - Math.sin(th * Math.PI * 0.75) * 520]} s={1.25 * Math.min(1, pop(t, a + 0.65))} r={-8 - 330 * th} />}
      </g>
    ),
  };
};
const cupGone = (t: number): Shot => ({
  cam: push({ x: 500, y: 1090, z: 1.2 }, t, M.kapo - 0.1, M.proman, 0.06),
  world: <g><Wall fill="#ffdf9a" low="#ffcf7a" dots="#ffe9b8" /><path d="M-100 960 H1200" stroke={INK} strokeWidth={56} /><path d="M-100 960 H1200" stroke="#b0763f" strokeWidth={36} /><Cooker at={[880, 940]} s={1.1} /><g transform="translate(380 930)"><DustRing s={2.2} /></g>{A(t, "mitu", { x: 400, y: 2060 + (1 - pop(t, M.kapo - 0.05, 12)) * 400, s: 1.75, face: "shock", gaze: 0, tilt: 5, pose: POSES.headHold })}</g>,
});
/** what মিতু imagines */
const evidence = (t: number): Shot => ({
  cam: push(MID, t, M.proman - 0.05, M.bikal, 0.06),
  world: (
    <g>
      <Burst a="#2d3b78" b="#374788" t={t} cy={1000} />
      {A(t, "ma", { x: 540, y: 1700, s: 1.95, open: 0, face: "glare", pose: STERN, front: khunti })}
      <Table y={1420} w={1240} cloth="#e8434f" />
      <g transform={`translate(280 1330) scale(${1.7 * pop(t, M.proman + 0.1, 11)})`}><Uniform ink /></g><g transform={`translate(800 1428) scale(${1.5 * pop(t, M.proman + 0.3, 11)})`}><WrongCup /></g>
      <Tag x={280} y={1560} n="১" /><Tag x={800} y={1560} n="২" />
    </g>
  ),
});

/* ---------- afternoon ---------- */
const HANG: [number, string, boolean][] = [[150, "#ff9a6b", false], [350, "#6d7fe0", true], [560, "#ffd34d", false], [770, "#8fd8b6", false], [970, "#ff7ba8", true]];
const Balcony: React.FC<{ t: number }> = ({ t }) => (
  <g><Outdoor /><path d="M-100 700 Q540 750 1180 700" stroke={INK} strokeWidth={9} fill="none" />{HANG.map(([x, c, p], i) => <g key={x} transform={`translate(${x} ${830 + Math.sin(x / 340) * 12}) rotate(${wave(t + i * 0.6, 2.4, 6)} 0 -90) scale(1.35)`}><Garment c={c} pants={p} /><path d="M-26 -92 v30 M26 -92 v30" stroke={INK} strokeWidth={13} strokeLinecap="round" /></g>)}
    <rect x={-400} y={1500} width={1880} height={900} fill="#e2b48a" stroke={INK} strokeWidth={9} /><g {...J}>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-60 + i * 110} 1190 V1500`} strokeWidth={22} />)}<path d="M-200 1190 H1280" strokeWidth={44} /><path d="M-200 1190 H1280" stroke="#e8616f" strokeWidth={26} /></g></g>
);
const PhoneMa: Pose = { l: [-168, -330], le: [-150, -240], r: [96, -492], re: [186, -360] };
const phoneBack = <><g transform="translate(66 -512) rotate(-10)" {...J}><rect x={-34} y={-62} width={68} height={124} rx={13} fill="#2b2833" strokeWidth={7} /><circle cx={-14} cy={-42} r={7} fill="#7fd4ff" strokeWidth={3} /></g><Fist at={[96, -492]} /></>;
const balcony = (t: number): Shot => ({
  cam: push(HM, t, M.bikal, M.phone, 0.05),
  world: <g><Balcony t={t} />{A(t, "ma", { x: 610, y: 1790, s: 1.62, open: 0.5 * hop(t, 9, 1), face: "talk", pose: { ...PhoneMa, l: [-168, -360 + wave(t, 5, 14)] }, front: phoneBack })}<Bucket at={[230, 1800]} s={1.5} /></g>,
});
const foreheads = (t: number): Shot => {
  const o = mouthOf(t, "ma");
  return { cam: push(MID, t, M.phone, M.aral, 0.05), world: <g><Burst a="#2f9a8a" b="#3aa898" t={t} cy={1080} /><g transform={`translate(540 ${1080 - o * 16}) rotate(${wave(t, 2.6, 2)})`}><ForeheadCall s={2.12} /></g></g> };
};
const slidDown = (t: number): Shot => {
  const sat = t > L("T9") + 0.72, q = ramp(t, L("T9") - 0.5, L("T9") + 0.72);
  return {
    cam: push(HM, t, M.aral, M.mamla, 0.06),
    world: (
      <g>
        <g transform="translate(330 0)"><Balcony t={t} />{A(t, "ma", { x: 560, y: 1760, s: 1.35, open: 0, face: "smile", gaze: 1, pose: PhoneMa, front: phoneBack })}</g>
        <g {...J}><path d="M-400 -500 H560 V2600 H-400Z" fill="#a9d3f5" strokeWidth={0} /><path d="M-400 1640 H560 V2600 H-400Z" fill="#f3dfc0" strokeWidth={9} /><path d="M560 -500 H640 V2600 H560Z" fill="#86b9e6" strokeWidth={10} /></g>
        {sat ? Sit(t, "mitu", { x: 330, y: 1730, s: 1.5, face: "shock", gaze: 1, pose: POSES.headHold }) : A(t, "mitu", { x: 330, y: 1700 + 60 * q, s: 1.5, face: "shock", gaze: 1, squash: q * 2.6, tilt: 6, pose: { l: [-150, -230 - 60 * q], r: [150, -230 - 60 * q] } })}
      </g>
    ),
  };
};
const court = (t: number): Shot => {
  const h = [M.mamla + 0.05, M.mamla + 0.35, LE("T9") + 0.15].reduce((s, a) => s + (t > a - 0.14 ? Math.exp(-Math.abs(t - a) * 12) : 0), 0);
  return {
    cam: push(MID, t, M.mamla, M.dorja, 0.05),
    world: (
      <g>
        <Plain c="#6b2f3a" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-60 + i * 160} y={-500} width={80} height={2000} fill="#7a3845" />)}
        <g {...J}><rect x={230} y={120} width={620} height={150} rx={18} fill="#ffd034" strokeWidth={12} /><text x={540} y={228} textAnchor="middle" fontSize={104} fontWeight={700} fontFamily={HIND} fill={INK} stroke="none">আম্মা কোর্ট</text></g>
        {A(t, "ma", { x: 540, y: 1330, s: 1.75, open: 0, face: "glare", pose: { l: [-66, -200], le: [-158, -232], r: [150, -400 + 150 * Math.min(1, h)], re: [176, -262] }, front: <><Khunti at={[152, -432 + 150 * Math.min(1, h)]} r={6 + 60 * Math.min(1, h)} /><Fist at={[150, -400 + 150 * Math.min(1, h)]} /></> })}
        <g {...J}><path d="M60 1010 H1020 V1120 H60Z" fill="#c98a4a" strokeWidth={12} /><path d="M100 1120 H980 V1660 H100Z" fill="#a8683a" strokeWidth={12} />{[160, 440, 720].map((x) => <rect key={x} x={x} y={1170} width={200} height={400} rx={12} fill="#8f5530" strokeWidth={8} />)}</g>
        <ForeheadCall at={[210, 850]} s={0.58} r={-6} />
        {A(t, "mitu", { x: 540, y: 1960 + wave(t, 44, 2), s: 1.2, open: 0, face: "shock", pose: POSES.headHold })}
        <g {...J}><rect x={300} y={1590} width={480} height={40} rx={10} fill="#ffcf7a" strokeWidth={9} />{[330, 420, 510, 570, 660, 750].map((x) => <path key={x} d={`M${x} 1630 V2000`} stroke="#ffcf7a" strokeWidth={26} />)}</g>
      </g>
    ),
  };
};

/* ---------- evening: Baba's turn ---------- */
const babaHome = (t: number): Shot => {
  const q = ramp(t, M.dorja + 0.3, M.dorja + 1.7);
  return {
    cam: push({ x: 600, y: 1130, z: 1.08 }, t, M.dorja, M.mop, 0.06),
    world: <g><FrontDoor open={ramp(t, M.dorja - 0.2, M.dorja + 0.5)} wall={["#a9d3f5", "#86b9e6", "#bcdef8"]} />{A(t, "baba", { x: 700 - 70 * q, y: 1610 + 170 * q - hop(t, 7, 12) * (q > 0 && q < 1 ? 1 : 0), s: 1.45 + 0.2 * q, face: "happy", stride: q > 0 && q < 1 ? wave(t, 7, 13) : 0, pose: { l: [-128, -176], r: [150, -380 + wave(t, 6, 12)], re: [170, -270] }, front: <><Briefcase at={[-132, -160]} s={0.95} /><Fist at={[-128, -176]} skin={KOTHA.baba.skin} /></> })}</g>,
  };
};
const mopping = (t: number): Shot => {
  const e = LE("M4"), f = lin(t, e + 0.25, e + 0.5) ** 2, froze = t > e - 0.1, m = froze && t > e + 0.2 ? 0 : wave(t, 6, 1);
  return {
    cam: push(HM, t, M.mop, M.lomba, 0.05),
    world: (
      <g>
        <Room time="evening" h={6} plain /><Window x={90} y={480} w={260} h={300} time="evening" curtain="#ff9a6b" />
        {A(t, "baba", { x: 755, y: 1700, s: 1.5, open: 0, face: froze ? "shock" : "happy", gaze: -1, lift: froze ? 1 : 0, pose: froze ? FREEZE : { l: [-128, -176], r: [150, -380 + wave(t, 8, 12)], re: [170, -270] }, front: !froze ? <><Briefcase at={[-132, -160]} s={0.95} /><Fist at={[-128, -176]} skin={KOTHA.baba.skin} /></> : undefined })}
        {froze && <Briefcase at={[585, 1440 + 230 * f]} s={1.5} r={-22 * f} />}
        <Mop x={130 + 60 * m} y={1800} r={8 + 5 * m} />
        {A(t, "ma", { x: 300, y: 1810, s: 1.55, face: "flat", gaze: -0.8, tilt: -3, pose: { l: [-116 + 30 * m, -300], le: [-140, -250], r: [-20 + 34 * m, -236], re: [130, -230] } })}
        {froze && t > e + 0.45 && [0, 1, 2].map((i) => <circle key={i} cx={500 + i * 90} cy={1790 - 30 * Math.sin(lin(t, e + 0.45, e + 0.9) * Math.PI)} r={24} fill="#e8dcc6" stroke={INK} strokeWidth={6} opacity={1 - lin(t, e + 0.45, e + 0.95)} />)}
      </g>
    ),
  };
};
const RIB = (u: number): [number, number, number] => { // path of the film: out of the slide, down the right wall, along the floor
  if (u < 5) { const y = 560 + u * 200; return [1000 + Math.sin(u * 1.4) * 26, y, 90 + Math.cos(u * 1.4) * 9]; }
  const v = u - 5; return [960 - v * 140, 1640 + Math.sin(v * 1.2) * 22, 180 + Math.cos(v * 1.2) * 9];
};
const SINS = [
  <><Char key="a" look={KOTHA.babaHome} x={-40} y={150} s={0.5} frame={30} seed={6} face="sly" gaze={1} pose={{ l: [-112, -170], r: [176, -250], re: [150, -300] }} /><g transform="translate(62 -34) rotate(12)" {...J}><rect x={-30} y={-18} width={60} height={40} rx={4} fill="#8fd8a6" strokeWidth={5} /><circle r={9} cy={2} fill="#dff5e4" strokeWidth={4} /></g><Handbag at={[92, 44]} s={0.95} /></>,
  <><Char key="b" look={KOTHA.babaHome} x={0} y={170} s={0.56} frame={30} seed={7} face="sleepy" tilt={14} /><g transform="translate(96 40) rotate(-6) scale(0.62)"><EggFeast /></g></>,
  <><g key="c" transform="translate(-60 20) scale(0.95)"><Uniform ink /></g><Char look={KOTHA.babaHome} x={86} y={160} s={0.46} frame={30} seed={8} face="sheepish" gaze={-1} pose={POSES.shrug} /></>,
];
const longShow = (t: number): Shot => {
  const a = M.lomba, i = Math.min(8, Math.max(0, Math.floor((t - a) / 0.29))), n = ["১", "২", "৩", "১২", "২৭", "৪৮", "৬৫", "৮১", "৯৯"][i], len = ramp(t, a + 0.5, a + 3.4) * 12.5, d = ((t - a) * 1.1) % 1;
  const pts = Array.from({ length: Math.ceil(len) }, (_, j) => RIB(j + d)).filter((_, j) => j + d < len);
  return {
    cam: push({ x: 540, y: 980, z: 1 }, t, a, M.sofa, 0.05),
    world: (
      <g>
        <Room plain time="evening" /><Tint c="#1a1740" o={0.4} />
        <Beam from={[430, 1042]} to={[500, 480]} w={756} h={588} />
        <Slide at={[500, 480 + 10 * Math.exp(-((t - a) % 0.29) * 18)]} s={2.1} n={n} bg={["#ffe3a3", "#bfe6f5", "#d5efc0"][i % 3]}>{SINS[i % 3]}</Slide>
        <Ribbon s={1.35} pts={pts} />
        {A(t, "baba", { x: 430, y: 1700, s: 1.53, open: 0, face: "sheepish", tilt: wave(t, 11, 3), pose: POSES.headHold, front: <LampEyes /> })}
        {A(t, "mitu", { x: 780, y: 1770, s: 1.2, open: 0, face: "shock", gaze: -1, pose: POSES.hold })}
      </g>
    ),
  };
};
const sinkAt = (t: number) => 90 * ramp(t, LE("M6") + 0.3, LE("M6") + 0.95) + 110 * ramp(t, LE("M7") + 0.25, LE("M7") + 0.85) + 200 * ramp(t, LE("M8") - 0.3, LE("M8") + 0.35);
const sofaWorld = (t: number, maFace: CharProps["face"], bFace: CharProps["face"], extra?: React.ReactNode) => {
  const sk = sinkAt(t), gone = sk > 330, g = mouthOf(t, "ma") > 0.05 ? 1 : -1;
  return (
    <g>
      <Room plain time="evening" /><Window x={90} y={480} w={300} h={340} time="evening" curtain="#ff9a6b" />
      {A(t, "mitu", { x: 560, y: 1570 - 24 * hop(t, 0.8, 1), s: 1.16, open: 0, face: "flat", gaze: g, pose: POSES.down })}
      <Sofa at={[340, 1600]} s={1.5} w={560} />
      {Sit(t, "baba", { x: 310, y: 1590, s: 1.45, sink: sk, face: bFace, gaze: 1, pose: gone ? POSES.raise : { l: [-66, -190], le: [-140, -220], r: [66, -190], re: [140, -220] } })}
      {A(t, "ma", { x: 800, y: 1770, s: 1.55, face: maFace, gaze: -1, pose: { l: [-66, -200], le: [-158, -232], r: [66, -200], re: [158, -232] } })}
      {extra}
    </g>
  );
};
const sofaWide = (t: number): Shot => ({ cam: push(HM, t, M.sofa, L("B1"), 0.04), world: sofaWorld(t, "flat", t > LE("M5") + 0.25 ? "smile" : "sheepish") });
const babaClose = (face: CharProps["face"]) => (t: number): Shot => ({ cam: { x: 330, y: 1230 + sinkAt(t) * 0.45, z: 1.72 }, world: sofaWorld(t, "flat", face) });
const relief = (t: number): Shot => babaClose(t < M.eikotha - 0.1 ? "sleepy" : "happy")(t);
const maAsks = (t: number): Shot => ({ cam: push(MID, t, L("M6") - 0.1, L("B2"), 0.06), world: <g><Burst a="#c9553a" b="#d5664b" t={t} />{A(t, "ma", { x: 540, y: 1790, s: 2.0, face: "angry", tilt: wave(t, 5, 3), pose: { l: [-66, -200], le: [-158, -232], r: [168, -320], re: [150, -230] } })}</g> });
const whoCuts = (t: number): Shot => ({ cam: { x: 720, y: 1190, z: 1.42 }, world: sofaWorld(t, "glare", "sheepish") });
const allWrong = (t: number): Shot => ({ cam: push(HM, t, L("M8") - 0.1, M.tip, 0.04), world: sofaWorld(t, "angry", "sad") });

const sneak = (t: number): Shot => {
  const fz = t > L("M9") - 0.08, u = Math.min(t, L("M9")) - M.tip, x = 560 - 130 * u, wv = t > M.torta;
  return {
    cam: push(HM, t, M.tip, M.rate, 0.06),
    world: (
      <g>
        <Room plain time="evening" /><Window x={90} y={480} w={300} h={340} time="evening" curtain="#ff9a6b" />
        <Sofa at={[560, 1500]} s={1.3} w={560} />
        <g transform="translate(560 1390) rotate(-6)" {...J}><path d="M0 60 V-150" strokeWidth={62} /><path d="M0 60 V-150" stroke={KOTHA.baba.skin} strokeWidth={46} /><path d="M0 62 V-30" stroke={KOTHA.baba.top} strokeWidth={46} /><g transform={`translate(0 -160) rotate(${wv ? wave(t, 9, 22) : 0})`}><circle r={38} fill={KOTHA.baba.skin} strokeWidth={8} />{[-24, -8, 8, 24].map((a) => <path key={a} d={`M${a} -30 V-66`} strokeWidth={24} />)}{[-24, -8, 8, 24].map((a) => <path key={a} d={`M${a} -26 V-66`} stroke={KOTHA.baba.skin} strokeWidth={12} />)}</g></g>
        <rect x={250} y={1364} width={620} height={106} rx={30} fill="#f3889c" stroke={INK} strokeWidth={10} />
        {A(t, "ma", { x: 860, y: 1790, s: 1.55, face: "flat", gaze: 1, pose: { l: [-20 + (fz ? 0 : wave(t, 6, 24)), -236], le: [-140, -230], r: [116 + (fz ? 0 : wave(t, 6, 24)), -300], re: [150, -250] } })}
        <Mop x={1010 + (fz ? 0 : wave(t, 6, 40))} y={1800} r={-6} />
        {A(t, "mitu", { x, y: 1800 - (fz ? 0 : hop(t, 3.5, 20)), s: 1.42, face: fz ? "shock" : "sly", gaze: fz ? 1 : -1, lift: fz ? 1 : Math.max(0, Math.sin(t * 7)), tilt: -5, pose: fz ? FREEZE : { l: [-130, -290], le: [-150, -220], r: [100, -290], re: [140, -220] } })}
      </g>
    ),
  };
};
const doom = (t: number): Shot => ({ cam: push(MID, t, M.rate - 0.05, M.raat, 0.12), world: <g><Burst a="#2a2466" b="#342d78" t={t} cy={1100} />{A(t, "mitu", { x: 540 + wave(t, 46, 3), y: 1790, s: 2.05, open: 0, face: "shock", tilt: -4, lift: 1, pose: FREEZE })}</g> });

/* ---------- night ---------- */
const NightBed: React.FC<{ door?: number; children: React.ReactNode }> = ({ door = 0, children }) => (
  <g>
    <Wall fill="#3b4a8c" low="#33407c" dots="#46559a" floor={["#4a3f6b", "#3c3359"]} /><circle cx={560} cy={960} r={620} fill="#5d5296" /><circle cx={600} cy={980} r={430} fill="#8a679a" />
    <Window x={80} y={290} w={280} h={330} time="night" curtain="#7a5bb0" />
    {door > 0 && <g><path d={`M${1160 - 420 * door} -100 L1480 -100 V1300 H${1160 - 540 * door}Z`} fill="#ffe89a" opacity={0.55} /><g transform={`translate(${1180 - 270 * door} 940)`}><MaShadow x={0} y={0} s={1.25} o={0.72} /></g></g>}
    <g transform="translate(0 -210)">
      <g {...J}><path d="M-60 1500 V900 Q540 760 1140 900 V1500Z" fill="#8a4f2c" strokeWidth={12} /><path d="M0 1480 V950 Q540 822 1080 950 V1480Z" fill="#a8683a" strokeWidth={7} /><path d="M60 1290 Q50 1070 180 1080 H420 Q500 1080 490 1290Z M590 1290 Q580 1080 690 1080 H920 Q1030 1070 1020 1290Z" fill="#fff" strokeWidth={9} /></g>
      {children}
    </g>
    <g {...J}><rect x={-40} y={1700} width={330} height={300} fill="#8a4f2c" strokeWidth={10} /><rect x={-60} y={1672} width={370} height={44} rx={10} fill="#b87040" strokeWidth={10} /></g><g transform="translate(300 0) scale(-1 1)"><Lamp x={150} y={1676} s={0.86} on /></g>
  </g>
);
const NM: Cam = { x: 540, y: 1010, z: 1.06 };
const hiding = (t: number): Shot => {
  const d = ramp(t, M.raat + 0.75, M.raat + 1.9), up = ramp(t, M.raat + 1.0, M.raat + 1.5);
  return { cam: push(NM, t, M.raat, M.reveal, 0.06), world: <NightBed door={d}>{A(t, "mitu", { x: 330, y: 1700, s: 1.4, open: 0, face: d > 0 ? "shock" : "flat", gaze: d > 0 ? 1 : 0, pose: { l: [-60, -330], le: [-140, -240], r: [60, -330], re: [140, -240] } })}<g transform={`translate(0 ${70 - 300 * up + wave(t, 38, 3) * up})`}><Quilt y={1400} /></g></NightBed> };
};
const washed = <><FoldedUniform at={[-128, -232]} s={0.86} /><Fist at={[-128, -200]} /><WrongCup at={[136, -228]} s={0.72} steam /><Fist at={[132, -222]} /></>;
const reveal = (t: number): Shot => {
  const say = t > L("M10") - 0.1, z = say ? 0.12 : 0;
  return {
    cam: push({ x: 540, y: 960 - z * 300, z: 1 + z }, t, M.reveal, M.bose, 0.07),
    world: (
      <g>
        <Wall fill="#5d5296" low="#4c4285" dots="#6a5fa6" floor={["#4a3f6b", "#3c3359"]} />
        <g {...J}><rect x={210} y={260} width={660} height={1220} fill="#8a4f2c" strokeWidth={12} /><rect x={256} y={306} width={568} height={1174} fill="#ffe3a3" strokeWidth={9} /></g><circle cx={540} cy={900} r={270} fill="#fff1c4" />
        {A(t, "ma", { x: 540, y: 1690, s: 1.86, face: say ? "smile" : "happy", pose: { l: [-124, -206], le: [-160, -262], r: [132, -226], re: [176, -262] }, front: washed })}
        {t < M.reveal + 1.6 && [[190, 1150], [890, 1130], [250, 900]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={1.8 * pop(t, M.reveal + 0.3 + i * 0.12)} />)}
      </g>
    ),
  };
};
const knowsAll = (t: number): Shot => ({ cam: push({ x: 400, y: 1010, z: 1.5 }, t, L("T11") - 0.1, L("M10"), 0.05), world: <NightBed>{A(t, "mitu", { x: 400, y: 1650, s: 1.45, face: "shock", gaze: 1, pose: { l: [-60, -250], le: [-140, -230], r: [60, -250], re: [140, -230] } })}<Quilt y={1420} /></NightBed> });
const maCup = <><WrongCup at={[70, -262]} s={0.66} /><Fist at={[66, -258]} /></>;
const HoldCup: Pose = { l: [-112, -210], le: [-150, -260], r: [66, -268], re: [156, -222] };
const sitTalk = (t: number): Shot => {
  const c = ramp(t, M.dinta - 0.4, M.dinta + 0.6), s = 1 - ramp(t, M.bose, M.bose + 0.35);
  return {
    cam: { x: 540 + 190 * c, y: 1010 - 40 * c, z: 1.06 + 0.42 * c + 0.03 * lin(t, M.bose, M.golpo) },
    world: <NightBed>{A(t, "mitu", { x: 316, y: 1640, s: 1.3, face: t > M.dinta ? "smile" : t > M.tor ? "sad" : "flat", gaze: 1, tilt: 4, pose: { l: [-60, -250], le: [-140, -230], r: [60, -250], re: [140, -230] } })}{A(t, "ma", { x: 742, y: 1690 - 60 * s, s: 1.5, face: t > M.dinta ? "smile" : t > M.tor ? "sad" : "flat", gaze: -1, tilt: t > M.dinta ? -6 : -3, pose: HoldCup, front: maCup })}<Quilt y={1400} /><FoldedUniform at={[770, 1440]} s={1.5} r={3} /></NightBed>,
  };
};
/** the story of the day, told standing on the bed */
const telling = (t: number): Shot => {
  const stop = t > M.ghor + 0.25, d = ramp(t, M.golpo + 0.7, M.ghor), up = stop ? 0 : 1, b = pop(t, M.golpo + 0.35, 12) * (1 - ramp(t, M.ghor, M.ghor + 0.2)), said = t > L("M12") - 0.1 && t < LE("M12") + 0.1;
  return {
    cam: said ? push({ x: 730, y: 960, z: 1.42 }, t, L("M12") - 0.1, LE("M12") + 0.1, 0.05) : push(NM, t, M.golpo, L("M12"), 0.03),
    world: (
      <NightBed>
        {A(t, "ma", { x: 742, y: 1690, s: 1.5, face: "sleepy", gaze: -1, tilt: -4 - 11 * d + (said ? 6 * mouthOf(t, "ma") : 0) + (stop ? wave(t, 2.2, 1.5) : 0), pose: HoldCup, front: maCup })}
        {A(t, "mitu", { x: 316, y: 1480 - hop(t, 9, 26) * up, s: 1.3, open: up * hop(t, 11, 1), face: stop ? "flat" : "happy", gaze: 1, tilt: up * wave(t, 6, 5), pose: stop ? { l: [-112, -190], r: [112, -190] } : { l: [-160, -400 + wave(t, 9, 40)], le: [-156, -290], r: [160, -400 + wave(t, 9, -40)], re: [156, -290] } })}
        <Quilt y={1400} /><FoldedUniform at={[770, 1440]} s={1.5} r={3} />
        {b > 0.02 && <g transform={`translate(690 690) scale(${b})`} {...J}><path d="M-190 -150 H250 Q300 -150 300 -100 V90 Q300 140 250 140 H-90 L-190 210 L-170 140 Q-240 140 -240 90 V-100 Q-240 -150 -190 -150Z" fill="#fff" strokeWidth={10} /><Crow x={-30} y={110} s={1.05} t={t} open={0.8} /><Egg at={[205, -30]} s={1.4} /></g>}
        {(stop || said) && <Snore at={[850, 900 + wave(t, 3, 8)]} s={1.05} />}
      </NightBed>
    ),
    over: t > M.ghor && t < L("M12") - 0.25 ? <div style={{ position: "absolute", top: 180, width: 1080, textAlign: "center", fontSize: 190, fontWeight: 700, transform: `rotate(-3deg) translateX(${wave(t, 50, 7)}px) scale(${pop(t, M.ghor, 9)})`, ...outlined("#ffd62e", 28) }}>ঘড়ড়ড়!</div> : undefined,
  };
};
const tucked = (t: number): Shot => {
  const q = ramp(t, M.kantha + 0.35, M.kantha + 1.2), w = t > LE("T12") + 0.35 && t < M.bhor - 0.3;
  return {
    cam: { x: 540 + 60 * q, y: 1010, z: 1.1 + 0.14 * lin(t, M.kantha, M.bhor) },
    world: (
      <NightBed>
        {A(t, "ma", { x: 730, y: 1700, s: 1.5, face: "sleepy", tilt: -15 + wave(t, 2, 1.5), pose: { l: [-112, -210], le: [-150, -260], r: [112, -210] } })}
        {A(t, "mitu", { x: 370 + 60 * q, y: 1650, s: 1.3, open: w ? 0.5 * hop(t, 8, 1) : 0, face: q > 0.9 ? "happy" : "smile", gaze: 1, tilt: 14 * q, pose: { l: [-60, -250], le: [-140, -230], r: [130 - 60 * q, -300 + 60 * q], re: [150, -230] } })}
        <g transform={`translate(0 ${-120 * q})`}><Quilt y={1420} /></g>
        <Snore at={[840, 890 + wave(t, 2, 8)]} s={1} />
      </NightBed>
    ),
  };
};

/* ---------- next morning ---------- */
const eggMorning = (t: number): Shot => ({
  cam: push(HM, t, M.bhor, L("T13"), 0.05),
  world: (
    <g>
      <Kitchen frame={t * FPS} lids={false} stove={0} />{[600, 800].map((y) => [0, 1, 2, 3, 4].map((i) => <Egg key={`${y}${i}`} at={[520 + i * 110, y - 46]} s={1.05} />))}<Crow x={196} y={706} s={1.15} t={t} open={0.4 + 0.4 * hop(t, 4, 1)} />
      {A(t, "babaHome", { x: 270, y: 1720, s: 1.5, face: "shock", gaze: 0, tilt: wave(t, 2, 3), pose: POSES.shrug })}
      {A(t, "ma", { x: 800, y: 1740, s: 1.55, open: 0, face: "happy", tilt: wave(t, 3, 4), pose: { l: [-40 + wave(t, 10, 22), -262], le: [-150, -240], r: [150, -250], re: [170, -270] } })}
      <Table y={1500} w={1240} cloth="#8fd8b6" /><EggFeast at={[290, 1480]} s={1.3} /><Cooker at={[800, 1508]} s={1.25} /><g transform={`translate(${730 + wave(t, 10, 34)} 1370)`} {...J}><path d="M-46 -26 Q0 -44 46 -24 L40 26 Q0 12 -44 28Z" fill="#ffd34d" strokeWidth={7} /><circle cy={-22} r={32} fill={KOTHA.ma.skin} strokeWidth={9} /></g>
    </g>
  ),
});
const myTurn = (t: number): Shot => ({ cam: push(MID, t, L("T13") - 0.15, M.jome, 0.06), world: <g><Burst a="#2f9a8a" b="#3aa898" t={t} />{A(t, "mitu", { x: 540, y: 1790, s: 2.05, face: "sly", gaze: 1, tilt: 3, pose: POSES.hips })}</g> });
/** the same machine, now in Ma's head */
const maShow = (t: number): Shot => {
  const on = t > M.klik + 0.05, q = ramp(t, M.klik + 0.75, M.klik + 1.7);
  return {
    cam: push({ x: 540, y: 980, z: 1 }, t, M.jome, LE("M13") + 0.3, 0.05),
    world: (
      <g>
        <Kitchen frame={t * FPS} lids={false} stove={0} />{[600, 800].map((y) => [0, 1, 2, 3, 4].map((i) => <Egg key={`${y}${i}`} at={[520 + i * 110, y - 46]} s={1.05} />))}{on && <Tint c="#1a1740" o={0.42} />}
        {on && <><Beam from={[600, 1050]} to={[540, 500]} w={756} h={588} /><Slide at={[540, 500]} s={2.1 * (0.75 + 0.25 * pop(t, M.klik + 0.05, 12))}><rect x={-154} y={-114} width={308} height={228} fill="#d9d2f3" stroke="none" /><Envelope at={[-84, 12]} s={0.6} r={-6} /><g transform={`translate(${-84 + 168 * q} ${-34 - 60 * Math.sin(q * Math.PI)}) rotate(${q * 30}) scale(${1 - 0.6 * q})`} opacity={q < 1 ? 1 : 0} {...J}><rect x={-46} y={-26} width={92} height={54} rx={5} fill="#8fd8a6" strokeWidth={5} /><circle r={13} fill="#dff5e4" strokeWidth={4} /></g>{q > 0 && <g transform={`translate(78 56) scale(${pop(t, M.klik + 1.6, 9)})`}><Cooker s={0.5} shine={false} /></g>}</Slide></>}
        {A(t, "ma", { x: 600, y: 1720, s: 1.56, face: on ? "sheepish" : "shock", tilt: 5 + wave(t, 30, 1), lift: 1, pose: FREEZE, front: on ? <LampEyes /> : undefined })}
        <Cooker at={[190, 1640]} s={1.15} />
      </g>
    ),
  };
};
const saidNothing = (t: number): Shot => ({
  cam: push(MID, t, LE("M13") + 0.3, M.loop, 0.06),
  world: <g><Burst a="#c9553a" b="#d5664b" t={t} />{A(t, "mitu", { x: 540, y: 1790, s: 2.05, face: t > LE("T14") + 0.15 ? "sly" : "shock", gaze: t > LE("T14") + 0.15 ? 1 : 0, tilt: -4, pose: POSES.shrug })}</g>,
});

const AV: React.FC<{ id: string; t: number; who: Who; x: number; y: number; r: number; face: CharProps["face"]; bg: string; s: number; pose?: Pose }> = ({ id, t, who, x, y, r, face, bg, s, pose }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} />
    <g clipPath={`url(#${id})`}>{A(t, who, { x: 0, y: r * 0.16 + 428 * r * 0.0058, s: r * 0.0058, face, open: 0, pose, front: <LampEyes k={0.8 + hop(t, 5, 0.2)} /> })}</g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={10} />
  </g>
);
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return hook(0); // back to the first frame: the loop
  const a = M.loop;
  return {
    cam: MID,
    world: <g><Burst a="#2f5aa8" b="#3d69b8" t={t} cy={1000} /><AV id="avm" t={t} who="mitu" x={540} y={950} r={270} face="flat" bg="#d5efc0" s={pop(t, a + 0.1, 10)} pose={FREEZE} />{([["ma", "sheepish", "#ffe3a3", 290], ["baba", "sheepish", "#bfe6f5", 790]] as const).map(([w, f, c, x], i) => <AV key={i} id={`av${i}`} t={t} who={w} x={x} y={1385 + wave(t + i, 2, 6)} r={185} face={f} bg={c} s={pop(t, a + 0.25 + i * 0.1, 11)} />)}</g>,
    over: (
      <>
        <div style={{ position: "absolute", top: 150, width: 1080, textAlign: "center", fontSize: 100, fontWeight: 700, lineHeight: 1.24, transform: `rotate(-2deg) scale(${pop(t, a, 9)})`, ...outlined("#fff", 24) }}>মা “কথা আছে” বললে<br />আপনার মাথায় কোন<br /><span style={outlined("#ffd62e", 24)}>স্লাইডটা</span> আসে?</div>
        <div style={{ position: "absolute", top: 1715, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 72, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে লিখুন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [M.close, fullName], [M.bas, lampOn], [M.s1, slideCrow], [M.s2, slideInk], [M.s3, slideCup],
  [M.dupur, lunch], [M.hill, bigLeg], [M.goru - 0.1, cow],
  [M.bed, underBed], [M.bag1 - 0.05, bagInBag], [M.heap, heap], [M.kapo - 0.1, cupGone], [M.proman - 0.05, evidence],
  [M.bikal, balcony], [M.phone, foreheads], [M.aral, slidDown], [M.mamla - 0.05, court],
  [M.dorja, babaHome], [M.mop, mopping], [M.lomba, longShow],
  [M.sofa, sofaWide], [L("B1") - 0.15, relief], [L("M6") - 0.1, maAsks], [LE("M6") + 0.25, babaClose("sheepish")], [L("M7") - 0.1, whoCuts], [LE("M7") + 0.2, babaClose("sheepish")], [L("M8") - 0.1, allWrong],
  [M.tip, sneak], [M.rate - 0.05, doom],
  [M.raat, hiding], [M.reveal, reveal], [L("T11") - 0.1, knowsAll], [L("M10") - 0.2, reveal], [M.bose, sitTalk], [M.golpo, telling], [M.kantha, tucked],
  [M.bhor, eggMorning], [L("T13") - 0.15, myTurn], [M.jome, maShow], [LE("M13") + 0.3, saidNothing], [M.loop, endCard],
];

/* ---------- overlay text ---------- */
function outlined(fill: string, stroke: number): React.CSSProperties {
  return { color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" };
}
const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const s = pop(t, w.a - 0.03, w.soft ? 14 : 9), shake = Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 130, width: 1080, height: 520, opacity: 0.55, background: "radial-gradient(ellipse 60% 50% at 50% 50%, #0b0f2499 0%, #0b0f2444 55%, transparent 80%)" }} />
      <div style={{ position: "absolute", top: 375, left: 10, width: 1060, textAlign: "center", whiteSpace: "pre-line", fontSize: w.size, lineHeight: 1.18, fontWeight: 700, transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${interpolate(s, [0, 1], [1.3, 1])})`, ...outlined("#fff", 26) }}>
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

export const KothaVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const idx = SHOTS.reduce((best, [a], i) => (t >= a ? i : best), 0);
  const [a0, make] = SHOTS[idx];
  const { cam, world, over } = make(t);
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#1a2048" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 ${960 + DROP}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{world}</g>
      </svg>
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #1a1a3040" }} />
      {over}
      <BigWords t={t} />
      <Sign t={t} />
      {a0 > 0 && t - a0 < 0.08 && <AbsoluteFill style={{ background: "#fff", opacity: 0.18 * (1 - (t - a0) / 0.08) }} />}
      <Audio src={staticFile("kotha/mix.wav")} />
    </AbsoluteFill>
  );
};
