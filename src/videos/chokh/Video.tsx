// "মায়ের চোখের ভাষা": Ma says one thing with her mouth and another with her eyes. Told by মিতু, who thinks he is fluent.
// All timing comes from story/mayer_chokh/build.py (timing.json).
// Clues, never mentioned: the paper under the cushion, the lungi under the trousers, the afternoon's biscuit at night.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Pose, POSES } from "../dorji/chars";
import { Heart, Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { FrontDoor, Impact, Kitchen, Lap } from "../babama/set";
import { Biscuit, CHOKH, Cushion, EmptyPot, EyeDrop, Handbag, Khata, LungiPeek, MaKit, Note500, RonirMaKit, SnackPlate, Sofa, TalkingEyes } from "./chars";
import { MituKit } from "../babama/chars";
import { Almirah, Cup, Flower, Garment, Knot, LowTable, NightRoom, Quilt, Room, Sums, Trap, WALL } from "./set";
import timing from "./timing.json";

const FPS = 60;
export const CHOKH_FRAMES = timing.total;
const DROP = 120;
const END = timing.total / FPS;
const M = timing.mark;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const pop = (t: number, at: number, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));
const wave = (t: number, f: number, a: number) => Math.sin(t * f) * a;

type Line = { k: string; who: string; a: number; b: number };
const LN = timing.lines as Line[];
const LK: Record<string, Line> = Object.fromEntries(LN.map((l) => [l.k, l]));
const L = (k: string) => LK[k].a;
const LE = (k: string) => LK[k].b;
const mouthOf = (t: number, who: string) => (LN.some((l) => l.who === who && t >= l.a && t < l.b) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);

type Cam = { x: number; y: number; z: number };
type Shot = { cam: Cam; world: React.ReactNode; over?: React.ReactNode };
const camSeq = (t: number, keys: [number, Cam][], d = 0.5): Cam => {
  let c = keys[0][1];
  for (const [at, k] of keys.slice(1)) { const q = ramp(t, at, at + d); c = { x: c.x + (k.x - c.x) * q, y: c.y + (k.y - c.y) * q, z: c.z + (k.z - c.z) * q }; }
  return c;
};
const MID: Cam = { x: 540, y: 960, z: 1 };

/* ---------- cast ---------- */
type Who = keyof typeof CHOKH;
const SEED: Record<Who, number> = { mitu: 1, baba: 2, ma: 3, ronirMa: 4 };
type Eyes = { gx?: number; gy?: number; size?: number; soft?: boolean; brow?: number };
type AP = Omit<CharProps, "frame" | "mouth" | "look"> & { mute?: boolean; eyes?: Eyes; sit?: boolean };
/** a character with its kit; talks by itself when its line is on (`mute` for the narrator's voice-over); `eyes` = the language */
const A = (t: number, who: Who, { mute, front, eyes, sit, ...p }: AP) => {
  const kit = who === "mitu" ? <MituKit /> : who === "ma" ? <MaKit /> : who === "ronirMa" ? <RonirMaKit /> : sit ? null : <LungiPeek />;
  return <Char seed={SEED[who]} {...p} look={CHOKH[who]} frame={t * FPS} mouth={mute ? 0 : mouthOf(t, who)} front={<>{kit}{eyes && <TalkingEyes skin={CHOKH[who].skin} {...eyes} />}{front}</>} />;
};
const LAPS: Record<Who, { cloth: string; hem?: string; w: number; feet: string }> = {
  mitu: { cloth: "#ffd45e", w: 78, feet: "#ff8fb3" }, baba: { cloth: "#6b5a4a", w: 80, feet: "#5b4334" },
  ma: { cloth: "#d23a78", hem: "#ffd34d", w: 92, feet: "#5b4334" }, ronirMa: { cloth: "#6a4fc4", hem: "#8ff0d0", w: 112, feet: "#5b4334" },
};
/** the same person sitting: cut at the hips, lap in front */
const Sit = (t: number, who: Who, p: AP & { s: number }) => {
  const id = `sit${who}${Math.round(p.x)}`;
  return (
    <g>
      <clipPath id={id}><rect x={p.x - 700} y={p.y - 1300} width={1400} height={1300 - 108 * p.s} /></clipPath>
      <g clipPath={`url(#${id})`}>{A(t, who, { ...p, y: p.y + 48 * p.s, sit: true })}</g>
      <Lap x={p.x} y={p.y} s={p.s} {...LAPS[who]} />
      {who === "baba" && <g transform={`translate(${p.x} ${p.y}) scale(${p.s})`} stroke={INK} strokeLinejoin="round">{[-38, 38].map((x) => <g key={x}><path d={`M${x - 30} 4 H${x + 30} L${x + 38} 40 Q${x + 18} 50 ${x} 40 Q${x - 18} 50 ${x - 38} 40Z`} fill="#3b6fc9" strokeWidth={6} /><path d={`M${x - 32} 22 H${x + 32} M${x} 6 V38`} stroke="#d6e6ff" strokeWidth={5} /></g>)}</g>}
    </g>
  );
};

const HIPS = POSES.hips;
const TELL: Eyes = { gy: 0.2 };
/** eyes that go from ordinary to an order */
const grow = (t: number, at: number, e: Eyes = {}): Eyes => { const k = pop(t, at, 8); return { size: 0.62 + 0.42 * k, brow: -4 + 22 * Math.min(1, k), ...e }; };
/** cloth held over the mouth */
/** a big hand pointing right, wrist at the origin; bangles for Ma */
const HandShape: React.FC<{ skin: string; bangles?: boolean }> = ({ skin, bangles }) => (
  <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d="M-900 -62 H30 V62 H-900Z" fill={skin} />{[-46, -4, 38].map((y, i) => <rect key={y} x={70} y={y - 22} width={96 + (i === 1 ? 16 : 0)} height={42} rx={21} fill={skin} />)}<path d="M10 -70 Q110 -86 120 -40 V44 Q110 82 10 70Z" fill={skin} /><rect x={36} y={-104} width={104} height={44} rx={22} fill={skin} transform="rotate(-24 36 -82)" />{bangles && [-90, -130].map((x) => <g key={x}><path d={`M${x} -66 V66`} strokeWidth={34} /><path d={`M${x} -66 V66`} stroke="#ffd34d" strokeWidth={17} /></g>)}</g>
);
const Hide: React.FC = () => <g stroke={INK} strokeLinejoin="round"><path d="M-104 -392 Q0 -372 104 -392 Q112 -330 78 -286 Q0 -262 -78 -286 Q-112 -330 -104 -392Z" fill="#d23a78" strokeWidth={7} /><path d="M-100 -376 Q0 -356 100 -376" stroke="#ffd34d" strokeWidth={13} fill="none" /><circle cx={58} cy={-318} r={24} fill={CHOKH.ma.skin} strokeWidth={7} /></g>;
const Sweat = ({ t, x, y, n = 4, w = 200 }: { t: number; x: number; y: number; n?: number; w?: number }) => <g>{Array.from({ length: n }, (_, i) => { const q = (t * 1.3 + i / n) % 1; return <path key={i} transform={`translate(${x - w / 2 + (i * w) / (n - 1)} ${y + q * 90}) scale(1.35)`} d="M0 -20 Q17 5 0 14 Q-17 5 0 -20Z" fill="#7fd4ff" stroke={INK} strokeWidth={5} opacity={1 - q * 0.7} />; })}</g>;
const Burst: React.FC<{ a: string; b: string; t: number; cy?: number }> = ({ a, b, t, cy = 1250 }) => <Sunburst a={a} b={b} frame={t * FPS} cy={cy} />;

/* ---------- the visit: sofa in the middle, মিতু left, Ma right ---------- */
const SOFA = 1600;
const visit = (t: number, o: { time?: "day" | "evening"; m?: number; paper?: boolean; guest?: Partial<AP> | null; ma?: Partial<AP> | null; mitu?: Partial<AP> | null; baba?: React.ReactNode; plate?: boolean; shift?: number; dim?: number }) => (
  <g>
    <Room time={o.time} h={o.time === "evening" ? 8 : 5} m={o.m ?? 10} />
    <Sofa at={[540, SOFA]} w={900} />
    <g transform={`translate(${o.shift ?? 0} 0)`}><Cushion at={[668, 1452]} s={0.86} r={4} paper={o.paper} /></g>
    {o.guest !== null && Sit(t, "ronirMa", { x: 425 + (o.shift ?? 0) * 0.5, y: SOFA, s: 1.12, face: "smile", gaze: 0, mute: false, pose: POSES.hold, ...o.guest })}
    {o.plate !== false && <><LowTable x={430} y={1640} w={420} /><SnackPlate at={[430, 1612]} s={1.05} /></>}
    {o.baba}
    {o.ma !== null && A(t, "ma", { x: 908, y: 1790, s: 1.16, face: "smile", pose: HIPS, ...o.ma })}
    {o.mitu !== null && A(t, "mitu", { x: 155, y: 1800, s: 0.98, face: "smile", gaze: 1, mute: true, ...o.mitu })}
  </g>
);

/* ---------- shots ---------- */
// HOOK: two eyes fill the screen; pull back to a sweet smile and a frozen girl
const HITS = timing.hits;
const punch = (t: number) => HITS.reduce((k, h, i) => (t >= h ? k + [0.7, 0.8, 1.4][i] * Math.exp(-(t - h) * 9) : k), 0);
const V0 = L("T1") - 0.1;
const stare = (t: number, size: number, k = 0) => (
  <g>
    <Burst a="#1f9aa0" b="#33b0b4" t={t} cy={900} />
    {A(t, "ma", { x: 540, y: 1720, s: 1.9, face: "smile", mute: true, pose: POSES.hold, eyes: { size, gy: 0.15, brow: 14 + 8 * k } })}
    {A(t, "mitu", { x: 540, y: 2010, s: 1.12, face: "shock", mute: true, pose: { l: [-112, -170], r: [112, -170] } })}
  </g>
);
const hook = (t: number): Shot => {
  const k = punch(t), back = ramp(t, HITS[2] + 0.35, V0 + 0.35);
  const mouth = t > L("T1") + 0.3 ? 1 : 0, eye = pop(t, M.chokhe, 8);
  return {
    cam: { x: 540 + Math.sin(t * 95) * 10 * k, y: 905 + 55 * back + Math.cos(t * 80) * 10 * k, z: (3.35 + 0.12 * HITS.filter((h) => t >= h).length) * (1 - back) + (1 + 0.04 * ramp(t, V0, LE("T1"))) * back + 0.08 * k },
    world: (
      <g>
        {stare(t, 1 + 0.03 * HITS.filter((h) => t >= h).length + 0.16 * eye, k)}
        {mouth > 0 && t < M.chokhe - 0.1 && [0, 1, 2, 3].map((i) => { const q = ((t - L("T1")) * 0.75 + i / 4) % 1; return <Heart key={i} x={540 + (i % 2 ? 1 : -1) * (270 + q * 230)} y={1010 - q * 260} s={2.2} o={1 - q * q} />; })}
        {eye > 0 && [[-1, -60], [-1, 40], [1, -60], [1, 40]].map(([d, y], i) => <path key={i} transform={`translate(${540 + d * (250 + 50 * eye + wave(t, 24, 8))} ${900 + y}) scale(${d * eye} ${eye})`} d="M0 -14 L110 -46 L84 -8 L190 -22 L60 44 L82 8Z" fill="#ff3d5a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />)}
      </g>
    ),
    over: <><AbsoluteFill style={{ background: "#fff", opacity: t >= HITS[2] ? 0.45 * Math.exp(-(t - HITS[2]) * 9) : 0 }} /><HookTitle t={t} /></>,
  };
};
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const out = ramp(t, LE("T1") - 0.1, LE("T1") + 0.2);
  if (out >= 1) return null;
  const land = (i: number, from: number) => ({ opacity: t >= HITS[i] || t > END - 0.45 ? 1 : 0, s: interpolate(pop(t, HITS[i] - 0.06, 11), [0, 1], [from, 1]) });
  const a = land(0, 1.35), c = land(2, 1.4);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 800, transform: `translateY(${-out * 800}px)` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#000b, #0007 65%, transparent)" }} />
      <div style={{ position: "absolute", left: 540, top: 215, opacity: a.opacity, transform: `translate(-50%,-50%) scale(${a.s})`, fontSize: 150, fontWeight: 700, whiteSpace: "nowrap", lineHeight: 1.2, ...outlined("#fff", 22) }}>মায়ের</div>
      <div style={{ position: "absolute", left: 540, top: 430, opacity: c.opacity, transform: `translate(-50%,-50%) scale(${c.s})`, fontSize: 186, fontWeight: 700, lineHeight: 1.15, whiteSpace: "nowrap", ...outlined("#ffd62e", 28) }}>চোখের ভাষা!</div>
    </div>
  );
};

// the bell, and three people with something to hide
const bell = (t: number): Shot => {
  const q = t - M.bell, hop = Math.abs(Math.sin(q * 9)) * 90 * Math.exp(-q * 2.2);
  return {
    cam: { x: 540, y: 1080, z: 1.03 + 0.05 * ramp(q, 0, 1.1) },
    world: (
      <g>
        <Room m={2} />
        <g transform={`translate(540 940) rotate(${wave(t, 60, 9) * Math.exp(-q * 1.5)}) scale(${1.5 + 0.2 * Math.exp(-q * 4)})`} stroke={INK} strokeLinejoin="round"><rect x={-70} y={-90} width={140} height={180} rx={24} fill="#fff" strokeWidth={9} /><circle r={42} fill="#e8434f" strokeWidth={8} /><circle cx={-12} cy={-12} r={10} fill="#fff" stroke="none" opacity={0.8} /></g>
        {[-1, 1].map((d) => [0, 1, 2].map((i) => { const w = (q * 1.8 + i / 3) % 1; return <path key={`${d}${i}`} d={`M${540 + d * (150 + w * 150)} ${860 - w * 50} q${d * (34 + w * 20)} ${80 + w * 50} 0 ${160 + w * 100}`} stroke={INK} strokeWidth={13} fill="none" opacity={1 - w} strokeLinecap="round" />; }))}
        {A(t, "baba", { x: 175, y: 1790 - hop, s: 1.14, face: "shock", gaze: 1, pose: POSES.raise })}
        {A(t, "mitu", { x: 540, y: 1800 - hop * 0.7, s: 0.98, face: "shock", mute: true, pose: POSES.headHold })}
        {A(t, "ma", { x: 895, y: 1790 - hop * 0.9, s: 1.14, face: "shock", gaze: -1, pose: POSES.raise })}
      </g>
    ),
  };
};
// "the language switches on": her eyes light up like headlamps
const switchOn = (t: number): Shot => {
  const at = L("T2") + 1.0, k = pop(t, at, 7);
  return {
    cam: { ...MID, z: 1 + 0.07 * ramp(t, L("T2"), M.bel) },
    world: (
      <g>
        <Burst a="#5a3fa8" b="#6a4fba" t={t} cy={980} />
        {k > 0 && [-1, 1].map((d) => <path key={d} d={`M${540 + d * 85} 985 L${540 + d * 620} 1500 L${540 + d * 40} 1900Z`} fill="#fff3a8" opacity={0.42 * Math.min(1, k)} />)}
        {A(t, "ma", { x: 540, y: 1840, s: 2.0, face: "smile", mute: true, pose: POSES.hold, eyes: k > 0 ? { size: 0.7 + 0.38 * k, brow: 20 * k } : undefined })}
        {k > 0 && [0, 1, 2, 3, 4, 5].map((i) => <Sparkle key={i} x={540 + Math.cos(i * 1.05 + 0.5) * 400} y={980 + Math.sin(i * 1.05 + 0.5) * 300} s={1.6 + wave(t + i, 8, 0.4)} />)}
      </g>
    ),
  };
};
const rushMa = (t: number): Shot => {
  const q = ramp(t, M.bel + 0.75, M.bel + 1.05), push = wave(t, 26, 14) * (1 - q);
  return {
    cam: { x: 540, y: 1130, z: 1.05 + 0.04 * q },
    world: (
      <g>
        <Room m={2} /><Almirah x={690} y={1500} s={1.12} burst={1 - q} />
        {q < 1 && [[430, 1180, "#ff7ba8", 20], [520, 1330, "#ffd34d", -30], [610, 1060, "#6d7fe0", 60]].map(([x, y, c, r], i) => <g key={i} transform={`translate(${(x as number) + q * 200 + push} ${y}) rotate(${(r as number) + push}) scale(1.3)`}><Garment c={c as string} pants={i === 1} /></g>)}
        {A(t, "ma", { x: 270 + push * 0.6 + q * 60, y: 1790, s: 1.3, tilt: 8, face: "angry", gaze: 1, mute: true, pose: { l: [120, -250], le: [10, -210], r: [190 + push * 0.5, -330], re: [160, -240] } })}
        <path d={`M${650 + q * 60} 1500 q40 60 90 20 l-20 70 l-50 -10Z`} fill="#ff7ba8" stroke={INK} strokeWidth={7} />
      </g>
    ),
  };
};
const rushBaba = (t: number): Shot => {
  const a = M.bel + 1.3, hop = Math.abs(wave(t, 13, 60)), on = ramp(t, a + 0.35, a + 0.95);
  return {
    cam: { x: 540, y: 1150, z: 1.12 },
    world: (
      <g>
        <Room m={2} />
        {/* the lungi first, the trousers climbing over it */}
        {A(t, "baba", { x: 540, y: 1770 - hop, s: 1.4, face: "shock", tilt: wave(t, 13, 5), sit: true, pose: { l: [-84, -150 + 70 * (1 - on)], le: [-150, -190], r: [84, -150 + 70 * (1 - on)], re: [150, -190] }, front: (
          <g stroke={INK} strokeLinejoin="round">
            {on < 1 ? <><path d="M-82 -168 H82 L94 -30 Q0 -14 -94 -30Z" fill="#3b6fc9" strokeWidth={7} /><path d="M-86 -120 H86 M-90 -76 H90 M-48 -166 V-26 M0 -166 V-22 M48 -166 V-26" stroke="#d6e6ff" strokeWidth={5} /><path transform={`translate(0 ${72 * (1 - on)})`} d="M-92 -120 H92 L88 -8 H10 L0 -60 L-10 -8 H-88Z" fill="#6b5a4a" strokeWidth={8} /></> : <LungiPeek />}
            {[-84, 84].map((x) => <circle key={x} cx={x} cy={-150 + 70 * (1 - on)} r={22} fill={CHOKH.baba.skin} strokeWidth={7} />)}
          </g>
        ) })}
        {[0, 1, 2].map((i) => <path key={i} d={`M${300 + i * 200} 1830 q30 -26 60 0`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" opacity={hop < 20 ? 1 : 0.2} />)}
      </g>
    ),
  };
};
const rushMitu = (t: number): Shot => {
  const q = ramp(t, M.lukai - 0.1, M.lukai + 0.25), sit = t > M.lukai + 0.45;
  return {
    cam: { x: 600, y: 1210, z: 1.3 },
    world: (
      <g>
        <Room m={2} /><Sofa at={[620, SOFA]} w={820} />
        {q < 1 && <g transform={`translate(${545 + q * 205} ${1360 + q * 140}) rotate(${-12 + q * 80}) scale(${0.95 - 0.25 * q})`} stroke={INK} strokeLinejoin="round"><path d="M-72 -96 H74 V96 H-72Z" fill="#fffdf5" strokeWidth={8} /><path d="M-50 -60 H50 M-50 -26 H50 M-50 8 H50 M-50 42 H20" stroke="#cfd8df" strokeWidth={6} /></g>}
        <Cushion at={[790, 1430 - 60 * Math.sin(Math.min(1, q) * Math.PI)]} s={1.05} r={-14 * Math.sin(q * Math.PI)} />
        {A(t, "mitu", { x: 400, y: 1760, s: 1.12, face: sit ? "sheepish" : "shock", gaze: sit ? wave(t, 12, 1) : 1, mute: true, pose: sit ? { l: [-50, -190], le: [-150, -230], r: [50, -190], re: [150, -230] } : { l: [-66, -200], le: [-158, -232], r: [150 + q * 40, -350 + q * 70], re: [160, -260] } })}
      </g>
    ),
  };
};
const doorIn = (t: number): Shot => {
  const o = ramp(t, M.dorja, M.dorja + 0.35);
  return {
    cam: { x: 560, y: 1140, z: 1.05 },
    world: (
      <g>
        <FrontDoor wall={WALL} time="day" open={o} outside={o > 0 && A(t, "ronirMa", { x: 660, y: 1600, s: 1.2, face: "happy", mute: true, pose: { l: [-112, -170], r: [120, -400 + wave(t, 12, 22)], re: [170, -280] }, front: <Handbag at={[-138, -150]} s={0.85} /> })} />
        {A(t, "ma", { x: 215, y: 1800, s: 1.22, face: "happy", mute: true, pose: POSES.hold })}
      </g>
    ),
  };
};

// lesson 1: the biscuit
const BISC: Pose = { l: [-66, -200], le: [-158, -232], r: [150, -250], re: [140, -210] };
const offer = (t: number): Shot => {
  const ma = t > L("M1") - 0.15;
  return {
    cam: ma ? { x: 800, y: 1040, z: 1.5 + 0.1 * ramp(t, L("M1") - 0.15, L("T3")) } : { x: 540, y: 1180, z: 1.0 + 0.04 * ramp(t, M.dorja + 1, LE("R1")) },
    world: visit(t, {
      guest: { face: "happy", gaze: -1, pose: { l: [-130, -240 + wave(t, 8, 8)], le: [-160, -200], r: [44, -228], re: [132, -220] } },
      ma: { gaze: -1, pose: POSES.hold, eyes: t > L("M1") + 0.15 ? grow(t, L("M1") + 0.15, { gx: -0.8, gy: 0.3 }) : undefined },
      mitu: { face: "happy", pose: { ...BISC, r: [150 + 20 * ramp(t, LE("R1"), LE("R1") + 0.4), -250], re: [140, -210] } },
    }),
  };
};
const trapShot = (t: number): Shot => {
  const come = ramp(t, L("T3") - 0.1, L("T3") + 1.0), snapAt = LE("T3") + 0.1, k = ramp(t, snapAt, snapAt + 0.06), away = ramp(t, snapAt - 0.12, snapAt + 0.06);
  const x = -80 + 420 * come - 460 * away;
  return {
    cam: { x: 540 + wave(t, 90, 16) * (t > snapAt ? Math.exp(-(t - snapAt) * 8) : 0), y: 960, z: 1 + 0.04 * ramp(t, L("T3"), snapAt) },
    world: (
      <g>
        <Burst a="#c93b4a" b="#d94c58" t={t} cy={820} />
        {A(t, "ma", { x: 540, y: 1560, s: 1.85, face: "smile", mute: true, pose: POSES.down, eyes: { gy: 0.8, gx: -0.25, size: 1.08, brow: 24 } })}
        <path d="M-200 1330 H1280 V2200 H-200Z" fill="#b87040" stroke={INK} strokeWidth={11} /><path d="M-200 1372 H1280" stroke="#8a4f2c" strokeWidth={14} />
        <Trap x={640} y={1560} s={1.35} k={k} />
        <g transform={`translate(${x} ${1480 + wave(t, 7, 8)})`} stroke={INK} strokeWidth={11} strokeLinejoin="round"><HandShape skin={CHOKH.mitu.skin} /><path d="M-700 -84 H-250 V84 H-700Z" fill="#ff7f5c" /><path d="M-262 -84 V84" stroke="#ffe27a" strokeWidth={20} /></g>
        {t > snapAt && t < snapAt + 0.45 && <Impact x={470} y={1440} s={0.8} q={(t - snapAt) / 0.45} />}
      </g>
    ),
  };
};
const fullBelly = (t: number): Shot => {
  const g = t > M.growl && t < M.growl + 1.2, q = t - M.growl;
  return {
    cam: { ...MID, x: 540 + (g ? wave(t, 60, 7) : 0), z: 1 + 0.05 * ramp(t, L("T4"), M.growl) + (g ? 0.06 : 0) },
    world: (
      <g>
        <Burst a="#2fa58f" b="#40b59f" t={t} cy={1300} />
        {A(t, "mitu", { x: 540, y: 2010, s: 1.85, face: t > M.growl ? "shock" : "happy", gaze: 0, pose: t > M.growl ? { l: [-40, -200], le: [-150, -220], r: [40, -200], re: [150, -220] } : { l: [-44, -190], le: [-150, -220], r: [130, -330 + wave(t, 13, 16)], re: [150, -230] } })}
        {g && [0, 1, 2].map((i) => { const w = (q * 1.7 + i / 3) % 1; return [-1, 1].map((d) => <path key={`${i}${d}`} d={`M${540 + d * (190 + w * 170)} ${1600 - w * 30} q${d * 40} 50 0 100 q${-d * 34} 46 0 92`} stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" opacity={1 - w} />); })}
      </g>
    ),
  };
};

// lesson 2: Baba cannot read
const CYC = [0, 1, 2].map((i) => M.isara + 0.35 + i * 0.55);
const signal = (t: number): Shot => {
  const cyc = CYC.filter((c) => t >= c).length, on = CYC.some((c) => t >= c && t < c + 0.36);
  const lean = ramp(t, L("B1") - 0.45, L("B1") - 0.05), sad = t > LE("B1") + 0.1;
  return {
    cam: camSeq(t, [[0, { x: 540, y: 1140, z: 1.05 }], [L("B1") - 0.45, { x: 590, y: 1100, z: 1.22 }]], 0.4),
    world: (
      <g>
        <Room m={14} /><Sofa at={[430, SOFA]} w={640} />
        {Sit(t, "ronirMa", { x: 420, y: SOFA, s: 0.98, face: "smile", gaze: wave(t, 2, 1), mute: true, pose: { l: [-44, -228], le: [-132, -220], r: [40, -300], re: [140, -220] }, front: <Cup x={44} y={-326} s={0.8} /> })}
        {/* where she wants him to go */}
        {cyc > 0 && lean < 0.5 && <g transform={`translate(${900 + (on ? 24 : 0)} 960) scale(${0.9 + (on ? 0.15 : 0)})`}><path d="M-90 -32 H6 V-76 L96 0 L6 76 V32 H-90Z" fill={on ? "#ffd62e" : "#fff"} stroke={INK} strokeWidth={10} strokeLinejoin="round" /></g>}
        {A(t, "ma", { x: 800, y: 1790, s: 1.24, face: sad ? "flat" : "smile", pose: HIPS, eyes: sad ? { size: 0.95, gy: -1, brow: -4 } : { gx: on ? 1 : -1, gy: 0.1, size: 1 + 0.04 * cyc, brow: 14 + 4 * cyc } })}
        {A(t, "baba", { x: 200 + 300 * lean, y: 1800, s: 1.22, tilt: 10 * lean, face: lean > 0.3 ? "sad" : "flat", gaze: 1, pose: lean > 0.3 ? { l: [-66, -200], le: [-158, -232], r: [150, -400], re: [170, -280] } : { l: [-40, -350], le: [-150, -240], r: [66, -200], re: [158, -232] } })}
        {lean < 0.2 && [0, 1, 2].map((i) => cyc > i && <text key={i} x={90 + i * 105} y={1040 - (i % 2) * 40 + wave(t + i, 5, 8)} textAnchor="middle" fontSize={110 * pop(t, CYC[i] + 0.1, 9) + 1} fontWeight={700} fontFamily={HIND} fill="#fff" stroke={INK} strokeWidth={18} paintOrder="stroke">?</text>)}
      </g>
    ),
  };
};
const twelveYears = (t: number): Shot => ({
  cam: { ...MID, z: 1 + 0.04 * ramp(t, L("T5"), M.babaO) },
  world: <g><Burst a="#5a7fd6" b="#6b8fe0" t={t} />{A(t, "mitu", { x: 540, y: 1950, s: 1.7, face: "sly", gaze: 0, tilt: wave(t, 5, 3), pose: { l: [-66, -200], le: [-158, -232], r: [150, -300 + wave(t, 6, 10)], re: [150, -220] } })}</g>,
});
const blackboard = (t: number): Shot => {
  const cells: Eyes[] = [{ gx: 1 }, { gx: -1 }, { gy: -1 }, { gy: 1 }, { gx: 0.8, gy: 0.8 }, { soft: true }];
  return {
    cam: { ...MID, z: 1 + 0.05 * ramp(t, M.babaO, LE("T5") + 0.2) },
    world: (
      <g>
        <rect x={-400} y={-500} width={1880} height={3000} fill="#ffe0a3" /><path d="M-400 1540 H1480 V2500 H-400Z" fill="#c98a55" stroke={INK} strokeWidth={9} />
        <rect x={90} y={330} width={900} height={760} rx={16} fill="#a5653a" stroke={INK} strokeWidth={11} /><rect x={126} y={366} width={828} height={688} fill="#2f5a4a" stroke={INK} strokeWidth={8} />
        {cells.map((e, i) => <g key={i} transform={`translate(${270 + (i % 3) * 270} ${550 + Math.floor(i / 3) * 320}) scale(${1.05 * pop(t, M.babaO + i * 0.08, 11)})`}><circle r={108} fill="#dca570" stroke={INK} strokeWidth={8} /><g transform="translate(0 414)"><TalkingEyes skin="#dca570" {...e} /></g><path d="M-20 46 Q0 64 20 46" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
        {[0, 1, 2].map((i) => [262, 1232].map((y, j) => <text key={`${i}${j}`} x={270 + i * 270} y={y + wave(t + i + j, 5, 8)} textAnchor="middle" fontSize={150 * pop(t, M.babaO + 0.5 + i * 0.12 + j * 0.2, 9) + 1} fontWeight={700} fontFamily={HIND} fill="#ffd62e" stroke={INK} strokeWidth={24} paintOrder="stroke">?</text>))}
        {A(t, "baba", { x: 690, y: 2050, s: 1.4, face: "sheepish", gaze: -1, tilt: wave(t, 6, 5), pose: { l: [-66, -200], le: [-158, -232], r: [104, -510 + wave(t, 16, 10)], re: [190, -360] } })}
        {A(t, "mitu", { x: 220, y: 2010, s: 1.0, face: "flat", gaze: 1, mute: true, pose: { l: [-66, -200], le: [-158, -232], r: [150, -430], re: [160, -300] }, front: <path d="M150 -430 L190 -640" stroke="#8a4f2c" strokeWidth={14} strokeLinecap="round" /> })}
      </g>
    ),
  };
};

// lesson 3: খচ! and a wrong translation
const cushionShot = (t: number): Shot => {
  const out = t >= M.khoch, q = t - M.khoch, look = t > M.khoch + 0.85, lookT = t > M.khoch + 1.5;
  const shift = 26 * ramp(t, M.khoch - 0.35, M.khoch);
  return {
    cam: t < M.khoch + 0.8 ? { x: 610 + (out ? wave(t, 80, 10) * Math.exp(-q * 8) : 0), y: 1230, z: 1.75 } : { x: 540, y: 1180, z: 1.02 + 0.05 * ramp(t, M.khoch + 0.8, L("T6")) },
    world: (
      <g>
        {visit(t, {
          paper: out, shift, m: 18,
          guest: { face: "smile", gaze: 1, mute: true, eyes: out ? { gx: 1, gy: look ? -0.2 : 0.9, size: 0.9, brow: 4 } : undefined },
          ma: t < M.khoch + 0.8 ? null : { mute: true, eyes: look ? { gx: lookT ? -1 : -0.7, gy: lookT ? 0.4 : 1, size: 1.02, brow: 18 } : undefined, gaze: -1 },
          mitu: { face: lookT ? "sheepish" : "smile", gaze: 1, pose: POSES.down },
        })}
      </g>
    ),
  };
};
const teaLesson = (t: number): Shot => {
  const cup = pop(t, M.mane + 0.35, 10);
  return {
    cam: camSeq(t, [[0, { x: 330, y: 1200, z: 1.5 }], [M.mane + 0.1, { x: 520, y: 1170, z: 1.06 }]], 0.5),
    world: visit(t, {
      paper: true, shift: 26, m: 19,
      guest: { gaze: -1, mute: true, eyes: { gx: -1, gy: 0.3, size: 0.95, brow: 6 } },
      ma: { mute: true, eyes: { gx: -1, gy: 0.3, size: 1.04, brow: 22 } },
      mitu: { face: "happy", mute: false, pose: { l: [-66, -200], le: [-158, -232], r: [150, -330 + (cup ? 0 : wave(t, 7, 8))], re: [150, -230] }, front: cup > 0 ? <Cup x={156} y={-372} s={1.05 * cup} steam={t} /> : undefined },
    }),
  };
};

// lesson 4: the money
const money = (t: number): Shot => {
  const n = ramp(t, M.taka, M.taka + 0.4);
  return {
    cam: camSeq(t, [[0, { x: 500, y: 1190, z: 1.12 }], [L("M2") - 0.1, { x: 560, y: 1150, z: 1.05 }]], 0.4),
    world: visit(t, {
      m: 32,
      guest: { face: "happy", gaze: -1, mute: true, pose: { l: [-60 - 100 * n, -240 - 40 * n], le: [-150, -210], r: [44, -228], re: [132, -220] }, front: <Note500 at={[-180 * n - 20, -300]} s={0.95 * n} r={-10 + wave(t, 6, 5)} /> },
      ma: { pose: { l: [-150, -360 + wave(t, 14, 18)], le: [-160, -250], r: [120, -360 - wave(t, 14, 18)], re: [160, -250] }, eyes: t > L("M2") + 0.3 ? { gx: -1, gy: 0.35, size: 1.06, brow: 20 } : undefined, gaze: -1 },
      mitu: { face: "sheepish", pose: { l: [-140, -340 + wave(t, 14, 18)], le: [-150, -240], r: [140, -340 - wave(t, 14, 18)], re: [150, -240] } },
    }),
  };
};
/** one hand says no, the other holds the pocket open */
const pocket = (t: number): Shot => {
  const fly = ramp(t, M.ne - 0.05, M.ne + 0.4);
  const nx = 900 - 285 * fly, ny = 1000 - 260 * Math.sin(fly * Math.PI) + 660 * fly;
  const front = <g stroke={INK} strokeLinejoin="round"><path d="M14 -158 H72 L68 -100 Q44 -90 20 -100Z" fill="#d95f3f" strokeWidth={6} /><path d="M12 -158 H76" stroke="#ffe27a" strokeWidth={11} /></g>;
  return {
    cam: { ...MID, z: 1 + 0.05 * ramp(t, L("T7"), LE("T7")) },
    world: (
      <g>
        <Burst a="#4f8fd2" b="#60a0e0" t={t} />
        {A(t, "mitu", { x: 540, y: 1950, s: 1.75, face: fly > 0.5 ? "sly" : "sheepish", gaze: fly > 0.5 ? 0 : 1, mute: true, pose: { l: [-150, -390 + wave(t, 13, 20)], le: [-165, -260], r: [88, -152], re: [176, -210] }, front })}
        <g transform={`translate(${nx} ${ny})`} opacity={fly < 1 ? 1 : 0}><Note500 s={1.5 * (1 - 0.45 * fly)} r={-12 + 80 * fly} /></g>
        {fly >= 1 && <g><clipPath id="pk"><rect x={500} y={1400} width={240} height={270} /></clipPath><g clipPath="url(#pk)"><Note500 at={[616, 1650]} s={0.72} r={80} /></g></g>}
        {fly >= 1 && [0, 1, 2].map((i) => <Sparkle key={i} x={560 + i * 70} y={1520 - (i % 2) * 60} s={1.2 + wave(t + i, 9, 0.3)} />)}
      </g>
    ),
  };
};
const deposits = (t: number): Shot => {
  const n = Math.min(22, Math.floor(ramp(t, L("T8"), M.bank - 0.5) * 23));
  return {
    cam: { ...MID, z: 1 + 0.05 * ramp(t, L("T8"), M.bank) },
    world: (
      <g>
        <Burst a="#38a169" b="#48b179" t={t} />
        {A(t, "mitu", { x: 250, y: 1880, s: 1.45, face: "sad", gaze: 1, mute: true, pose: { l: [-66, -200], le: [-158, -232], r: [150, -300], re: [150, -220] } })}
        <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M490 1840 H1010 V1900 H490Z" fill="#b87040" /></g>
        {Array.from({ length: n }, (_, i) => <Note500 key={i} at={[750 + Math.sin(i * 2.4) * 34, 1800 - i * 42]} s={1.75} r={Math.sin(i * 5) * 5} />)}
      </g>
    ),
  };
};
const bank = (t: number): Shot => ({
  cam: camSeq(t, [[0, { x: 540, y: 960, z: 1.02 }], [M.bank + 0.7, { x: 700, y: 1130, z: 1.35 }]], 0.7),
  world: (
    <g>
      <Burst a="#ffcf5a" b="#ffda78" t={t} />
      {A(t, "ma", { x: 740, y: 1830, s: 1.7, face: "smile", mute: true, pose: { l: [-66, -200], le: [-158, -232], r: [84, -196], re: [168, -240] }, eyes: { gx: 0.9, gy: -0.9, size: 0.95, brow: -10 } })}
      <Knot x={850} y={1560} s={0.62} r={wave(t, 3, 5)} />
      {A(t, "mitu", { x: 235, y: 1900, s: 1.3, face: "flat", gaze: -1, mute: true, tilt: -6, pose: { l: [-140, -400], le: [-170, -270], r: [66, -200], re: [158, -232] }, front: <g transform="translate(-140 -440)" stroke={INK}><path d="M14 40 L34 96" strokeWidth={22} strokeLinecap="round" /><path d="M14 40 L34 96" stroke="#8a4f2c" strokeWidth={10} strokeLinecap="round" /><circle r={44} fill="#dff2fa" fillOpacity={0.75} strokeWidth={10} /></g> })}
    </g>
  ),
});
const drops = (t: number): Shot => {
  const come = ramp(t, L("B2") - 0.6, L("B2") - 0.05), hop = come < 1 ? Math.abs(wave(t, 17, 34)) : 0, still = t > LE("B2");
  return {
    cam: { x: 540, y: 1160, z: 1.04 + 0.07 * ramp(t, LE("B2"), LE("B2") + 1) },
    world: (
      <g>
        <Room plain />
        {A(t, "ma", { x: 860, y: 1790, s: 1.22, face: "flat", mute: true, pose: HIPS, eyes: { gx: still ? 0 : -1, gy: still ? -1 : 0, size: 0.98, brow: 2 } })}
        {A(t, "mitu", { x: 170, y: 1800, s: 1.0, face: "flat", mute: true, gaze: still ? 0 : 1, pose: still ? { l: [-112, -170], r: [30, -440], re: [150, -300] } : POSES.down })}
        <g transform={`translate(0 ${-hop})`}>{A(t, "baba", { x: -260 + 770 * come, y: 1800, s: 1.24, face: "happy", tilt: still ? 0 : 5, stride: come < 1 ? wave(t, 17, 26) : 0, pose: { l: [-66, -200], le: [-158, -232], r: [140, -400 + wave(t, 10, 8)], re: [165, -270] }, front: <EyeDrop at={[142, -452 + wave(t, 10, 8)]} s={1.05} /> })}</g>
      </g>
    ),
  };
};

// trouble: "stay for rice"
const leaving = (t: number): Shot => {
  const down = ramp(t, LE("R2") - 0.4, LE("R2") - 0.15), st = down < 0.5;
  return {
    cam: camSeq(t, [[0, { x: 560, y: 1160, z: 1.04 }], [L("R2") - 0.15, { x: 480, y: 1140, z: 1.2 }]], 0.45),
    world: (
      <g>
        {visit(t, {
          time: "evening", m: 5, plate: false,
          guest: st ? null : { face: "happy", gaze: 1, front: <Handbag at={[0, -190]} s={0.9} /> },
          ma: { gaze: -1, pose: t < LE("M3") ? { l: [-150, -300 + wave(t, 7, 10)], le: [-150, -220], r: [66, -200], re: [158, -232] } : POSES.hold },
          mitu: { face: t > M.tahole ? "shock" : "smile", gaze: 1 },
        })}
        {st && A(t, "ronirMa", { x: 450, y: 1770 - 60 * down, s: 1.18, face: t < L("R2") ? "smile" : "happy", gaze: 1, pose: { l: [-112, -170], r: t > L("R2") ? [30, -262] : [112, -170], re: [150, -230] }, front: <Handbag at={[-138, -150]} s={0.85} /> })}
      </g>
    ),
  };
};
const freeze = (t: number): Shot => {
  const k = pop(t, M.jome + 0.12, 7);
  return {
    cam: { ...MID, z: 1.05 + 0.08 * ramp(t, M.jome, M.hari) },
    world: (
      <g>
        <Burst a="#7fb8e8" b="#92c6f0" t={t} cy={1000} />
        {A(t, "ma", { x: 540, y: 1890, s: 2.05, face: "smile", mute: true, pose: POSES.hold, eyes: { size: 0.7 + 0.4 * k, gy: 0, brow: -16 * k } })}
      </g>
    ),
  };
};
const potShot = (t: number): Shot => ({
  cam: { x: 545, y: 990 + 30 * ramp(t, M.hari, L("T9")), z: 1.05 + 0.4 * ramp(t, M.hari + 0.1, L("T9") - 0.2) },
  world: (
    <g>
      <Kitchen time="evening" frame={t * FPS} lids={false} stove={0.01} />
      <path d="M-400 1300 H1480 V2500 H-400Z" fill="#b87040" stroke={INK} strokeWidth={11} /><ellipse cx={540} cy={1420} rx={330} ry={40} fill="#000" opacity={0.18} />
      <EmptyPot at={[540, 1150]} s={2.9} />
      {[0, 1, 2].map((i) => <Sparkle key={i} x={[430, 690, 560][i]} y={[980, 1010, 930][i]} s={1 + wave(t + i, 9, 0.35)} />)}
    </g>
  ),
});
const DIRS: [number, number][] = [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -0.7], [-1, 0.7]];
const wildEyes = (t: number): Shot => {
  const i = Math.max(0, Math.floor((t - L("T9")) / 0.4)), [gx, gy] = DIRS[i % DIRS.length], q = Math.exp(-((t - L("T9")) % 0.4) * 12);
  return {
    cam: { x: 540 + gx * 14 * q, y: 960 + gy * 14 * q, z: 1.06 + 0.07 * ramp(t, L("T9"), M.ghabre) },
    world: (
      <g>
        <Burst a="#d6362f" b="#e4483d" t={t * 2} cy={1000} />
        {A(t, "ma", { x: 540, y: 1900, s: 2.1, face: "smile", mute: true, pose: POSES.hold, eyes: { gx, gy, size: 1.14 + 0.05 * q, brow: 10 } })}
        <path transform={`translate(${540 + gx * 350} ${1015 + gy * 330}) rotate(${(Math.atan2(gy, gx) * 180) / Math.PI}) scale(${1.1 + 0.4 * q})`} d="M-70 -24 H4 V-62 L76 0 L4 62 V24 H-70Z" fill="#ffd62e" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      </g>
    ),
  };
};
const panic = (t: number): Shot => ({
  cam: { ...MID, x: 540 + wave(t, 50, 5), z: 1 + 0.09 * ramp(t, M.ghabre, L("T10")) },
  world: (
    <g>
      <Burst a="#5b4a9c" b="#6b5aac" t={t} />
      {A(t, "mitu", { x: 540, y: 1960, s: 1.8, face: "shock", gaze: wave(t, 11, 1), mute: true, pose: t > LE("T9") - 0.9 ? POSES.chest : POSES.headHold })}
      <Sweat t={t} x={540} y={950} n={5} w={460} />
    </g>
  ),
});
const blurt = (t: number): Shot => {
  const p = ramp(t, L("T10") + 0.8, L("T10") + 1.0);
  return {
    cam: { ...MID, z: 1.02 + 0.08 * ramp(t, L("T10"), LE("T10")) },
    world: (
      <g>
        <Burst a="#1f9aa0" b="#33aab0" t={t} />
        {A(t, "mitu", { x: 540, y: 1960, s: 1.75, face: "shock", gaze: 1, pose: p < 1 && t < M.chup ? { l: [-150, -250], le: [-160, -210], r: [172, -388], re: [150, -270] } : POSES.shrug })}
      </g>
    ),
  };
};
// silence
const silence = (t: number): Shot => {
  const fall = Math.max(0, t - M.shishi), y = Math.min(1, (fall / 0.35) ** 2), done = fall > 0.35, hop = done ? Math.abs(Math.sin((fall - 0.35) * 14)) * 30 * Math.exp(-(fall - 0.35) * 6) : 0;
  return {
    cam: { x: 540, y: 1150, z: 1.0 + 0.06 * ramp(t, M.chup, L("R3")) },
    world: (
      <g>
        <Room time="evening" h={8} m={9 + Math.floor((t - M.chup) / 0.5)} /><Sofa at={[540, SOFA]} w={820} />
        {A(1, "baba", { x: 645, y: 1700, s: 1.08, face: "shock", mute: true, gaze: -1, pose: { l: [-66, -200], le: [-158, -232], r: [130, -300], re: [150, -220] } })}
        {Sit(1, "ronirMa", { x: 370, y: SOFA, s: 1.1, face: "shock", gaze: -1, mute: true, pose: POSES.hold })}
        {A(1, "mitu", { x: 135, y: 1810, s: 0.98, face: "shock", gaze: 0, mute: true, pose: POSES.yawn })}
        {A(1, "ma", { x: 945, y: 1810, s: 1.14, face: "smile", mute: true, pose: { l: [-112, -170], r: [58, -316], re: [150, -220] }, eyes: { size: 1.08, brow: -16 }, front: <Hide /> })}
        <g transform={`translate(${788 - 10 * y} ${1326 + 470 * y - hop}) rotate(${done ? 90 : -260 * y})`}><EyeDrop s={0.95} /></g>
        <rect x={-400} y={-500} width={1880} height={3000} fill="#1c2656" opacity={0.2} />
      </g>
    ),
  };
};

// pay-off 1: she speaks it too
const laugh = (t: number): Shot => {
  const know = t > M.tomar - 0.1;
  return {
    cam: camSeq(t, [[0, { x: 540, y: 1150, z: 1.05 }], [M.tomar - 0.15, { x: 620, y: 1130, z: 1.12 }]], 0.45),
    world: visit(t, {
      time: "evening", m: 13, plate: false,
      guest: { face: "happy", gaze: know ? 1 : -1, tilt: know ? 0 : wave(t, 14, 4), pose: know ? { l: [-44, -228], le: [-132, -220], r: [160, -330], re: [150, -230] } : { l: [-50, -240], le: [-140, -220], r: [30, -300 + wave(t, 14, 8)], re: [150, -230] } },
      ma: { mute: true, face: "smile", pose: { l: [-112, -170], r: [58, -316], re: [150, -220] }, eyes: { gx: know ? -1 : 0, gy: know ? 0 : -0.9, size: 0.96, brow: -10 }, front: <Hide /> },
      mitu: { face: "shock", gaze: 1, pose: POSES.chest },
    }),
  };
};
const youToo = (t: number): Shot => ({
  cam: { ...MID, z: 1 + 0.06 * ramp(t, L("T11"), LE("T11")) },
  world: <g><Burst a="#7a55c4" b="#8a66d2" t={t} />{A(t, "mitu", { x: 540, y: 1960, s: 1.8, face: "shock", gaze: 0, pose: { l: [-112, -170], r: [150, -350], re: [160, -240] } })}</g>,
});
const amToo = (t: number): Shot => {
  const k = pop(t, L("R4") + 0.05, 7);
  return {
    cam: { ...MID, z: 1 + 0.1 * ramp(t, L("R4") - 0.1, LE("R4") + 0.5) },
    world: (
      <g>
        <Burst a="#f0639a" b="#f57aab" t={t} cy={1000} />
        {A(t, "ronirMa", { x: 540, y: 1880, s: 2.0, face: "smile", pose: POSES.chest, eyes: { size: 0.65 + 0.42 * k, gy: 0.15, brow: 20 * k } })}
        {k > 0 && [0, 1, 2, 3, 4, 5].map((i) => <Sparkle key={i} x={540 + Math.cos(i * 1.05 + 0.5) * 420} y={1020 + Math.sin(i * 1.05 + 0.5) * 330} s={1.6 + wave(t + i, 8, 0.4)} />)}
      </g>
    ),
  };
};
/** what the two pairs of eyes have been saying across the room */
const eyeChat = (t: number): Shot => {
  const items = [<Biscuit key="a" s={2.1} />, <Note500 key="b" s={0.95} r={-8} />, <EmptyPot key="c" s={0.72} at={[0, -14]} />, <text key="d" y={62} textAnchor="middle" fontSize={180} fontWeight={700} fontFamily={HIND} fill="#e02b3a">?</text>];
  return {
    cam: { ...MID, z: 1 + 0.03 * ramp(t, L("R5"), LE("T12")) },
    world: (
      <g>
        <Burst a="#4a56c0" b="#5966cd" t={t} cy={1000} />
        {A(t, "ma", { x: 215, y: 1800, s: 1.55, face: "smile", mute: true, pose: POSES.hold, eyes: { gx: 1, size: 1 + wave(t, 9, 0.03), brow: 6 + wave(t, 9, 8) } })}
        {A(t, "ronirMa", { x: 865, y: 1800, s: 1.55, face: "smile", pose: POSES.hold, eyes: { gx: -1, size: 1 - wave(t, 9, 0.03), brow: 6 - wave(t, 9, 8) } })}
        {items.map((el, i) => { const a = L("R5") + 0.2 + i * 0.5, q = pop(t, a, 10); return q > 0 && <g key={i} transform={`translate(${190 + i * 234} ${660 + (i % 2) * 70 + wave(t + i, 4, 8)}) scale(${q})`}><circle r={108} fill="#fff" stroke={INK} strokeWidth={9} />{el}</g>; })}
        {A(t, "mitu", { x: 540, y: 2010, s: 1.12, face: t > L("T12") - 0.2 ? "sheepish" : "shock", gaze: wave(t, 7, 1), pose: POSES.hold })}
      </g>
    ),
  };
};
// two heads turn; the paper comes out
const turn = (t: number): Shot => {
  const g = ramp(t, M.ghora + 0.05, M.ghora + 0.6), out = ramp(t, M.khoch2, M.khoch2 + 0.3);
  return {
    cam: { x: 540, y: 1150, z: 1.02 + 0.07 * g },
    world: (
      <g>
        <Room time="evening" h={8} m={15} /><rect x={-400} y={-400} width={1880} height={2600} fill="#2a1a4a" opacity={0.36 * g} />
        <Sofa at={[540, SOFA]} w={900} /><Cushion at={[668, 1455 - 30 * Math.sin(out * Math.PI)]} s={0.95} r={-12 * out} paper={out <= 0} />
        {A(t, "mitu", { x: 470, y: 1740, s: 0.98, face: "shock", mute: true, pose: POSES.headHold })}
        {A(t, "ma", { x: 165, y: 1800, s: 1.24, face: "smile", mute: true, pose: HIPS, eyes: { gx: -1 + 2 * g, gy: 0.5 * g, size: 1 + 0.05 * g, brow: 8 + 14 * g } })}
        {A(t, "ronirMa", { x: 890, y: 1800, s: 1.24, face: "smile", mute: true, pose: { l: [-150 - 0 * out, -230 - 110 * out], le: [-165, -200], r: [66, -200], re: [158, -232] }, eyes: { gx: 1 - 2 * g, gy: 0.5 * g, size: 1 + 0.05 * g, brow: 8 + 14 * g }, front: out > 0 && <Khata at={[-164, -260 - 120 * out]} s={0.7 + 0.35 * out} r={-6} /> })}
      </g>
    ),
  };
};
const thirteen = (t: number): Shot => ({
  cam: { ...MID, z: 1 + 0.07 * ramp(t, L("R6"), LE("R6") + 0.5) },
  world: (
    <g>
      <Burst a="#ffc53d" b="#ffd15e" t={t} cy={1000} />
      {A(t, "ronirMa", { x: 800, y: 1920, s: 1.6, face: "smile", pose: { l: [-170, -330], le: [-170, -220], r: [66, -200], re: [158, -232] }, eyes: { gx: 0, gy: 0.1, size: 1.04, brow: 20 } })}
      <Khata at={[395, 1125]} s={2.75 * (0.8 + 0.2 * pop(t, L("R6") - 0.05, 8))} r={-7} />
    </g>
  ),
});
const realise = (t: number): Shot => {
  const me = t > M.amar - 0.08;
  return {
    cam: { ...MID, z: me ? 1.05 + 0.08 * ramp(t, M.amar, LE("T13")) : 1.02 },
    world: me ? (
      <g>
        <rect x={-400} y={-500} width={1880} height={3000} fill="#2b2350" />
        <path d="M430 -200 L130 2100 H950 L650 -200Z" fill="#fff3a8" opacity={0.16} />
        {[[235, 660, 1], [845, 660, -1]].map(([x, y, d], i) => <g key={i} transform={`translate(${x} ${y + wave(t + i, 4, 8)}) rotate(${d * 6}) scale(${1.7 * pop(t, M.amar + i * 0.12, 9)}) translate(0 421)`}><TalkingEyes skin="#2b2350" gx={d as number} gy={1} brow={20} /></g>)}
        {A(t, "mitu", { x: 540, y: 1950, s: 1.6, face: "shock", mute: true, pose: { l: [-112, -170], r: [18, -262], re: [150, -230] } })}
      </g>
    ) : (
      <g>
        <Burst a="#b9a58a" b="#c5b299" t={t} />
        {A(t, "mitu", { x: 380, y: 1900, s: 1.5, face: "happy", mute: true, pose: { l: [-66, -200], le: [-158, -232], r: [150, -330], re: [150, -230] } })}
        <Cup x={760} y={1300} s={3.0} steam={t} />
        {t > L("T13") + 0.95 && <path transform={`translate(760 1280) scale(${pop(t, L("T13") + 0.95, 9)})`} d="M-190 -190 L190 190 M190 -190 L-190 190" stroke={INK} strokeWidth={76} strokeLinecap="round" />}
        {t > L("T13") + 0.95 && <path transform={`translate(760 1280) scale(${pop(t, L("T13") + 0.95, 9)})`} d="M-190 -190 L190 190 M190 -190 L-190 190" stroke="#e02b3a" strokeWidth={48} strokeLinecap="round" />}
      </g>
    ),
  };
};
// both mouth and eyes are sweet: the most dangerous sentence of all
const goodbye = (t: number): Shot => {
  const shut = ramp(t, M.biday + 0.6, M.biday + 0.95);
  return {
    cam: { x: 540, y: 1140, z: 1.04 },
    world: (
      <g>
        <FrontDoor wall={WALL} open={1 - shut} outside={shut < 1 && A(t, "ronirMa", { x: 640, y: 1600, s: 1.18, face: "happy", mute: true, pose: { l: [-112, -170], r: [120, -400 + wave(t, 12, 24)], re: [170, -280] }, front: <Handbag at={[-138, -150]} s={0.85} /> })} />
        {A(t, "ma", { x: 215, y: 1800, s: 1.24, face: "happy", mute: true, pose: shut < 1 ? { l: [-112, -170], r: [140, -400 + wave(t, 12, 20)], re: [170, -280] } : POSES.down })}
        {A(t, "mitu", { x: 890, y: 1810, s: 1.0, face: shut < 1 ? "sheepish" : "shock", gaze: -1, mute: true, pose: POSES.hold })}
      </g>
    ),
  };
};
const comeHere = (t: number): Shot => {
  const open = pop(t, L("M4") - 0.35, 12);
  return {
    cam: { ...MID, z: 1 + 0.08 * ramp(t, L("M4") - 0.3, LE("M4") + 0.5) },
    world: (
      <g>
        <Burst a="#ffa9c6" b="#ffbcd3" t={t} cy={1150} />
        {Array.from({ length: 14 }, (_, i) => { const a = i * 0.449 + t * 0.12, r = 470 + (i % 3) * 90; return i % 2 ? <Flower key={i} x={540 + Math.cos(a) * r * 0.9} y={1130 + Math.sin(a) * r * 1.15} s={1.5 * open} c={["#fff", "#ff6f91", "#9b7bea"][i % 3]} r={t * 40 + i * 30} /> : <Sparkle key={i} x={540 + Math.cos(a) * r * 0.9} y={1130 + Math.sin(a) * r * 1.15} s={(2 + wave(t + i, 6, 0.4)) * open} />; })}
        {A(t, "ma", { x: 540, y: 1880, s: 1.75, face: "smile", tilt: 0, pose: { l: [-112 - 80 * open, -170 - 130 * open], le: [-150, -230], r: [112 + 80 * open, -170 - 130 * open], re: [150, -230] }, eyes: { soft: true } })}
        {[0, 1, 2].map((i) => { const q = (t * 0.6 + i / 3) % 1; return <Heart key={i} x={400 + i * 140 + wave(t + i, 3, 20)} y={900 - q * 330} s={2} o={1 - q} />; })}
      </g>
    ),
  };
};
const doomed = (t: number): Shot => {
  const near = ramp(t, L("T14"), LE("T14") + 0.4);
  return {
    cam: { x: 560, y: 1130, z: 1.12 + 0.1 * near },
    world: (
      <g>
        <Room time="evening" h={8} m={25} />
        {/* her shadow, arms open */}
        <g transform={`translate(620 ${1500 + near * 260}) scale(${1.0 + near * 1.05})`} fill="#1a1238" opacity={0.42}><path d="M-120 0 L-92 -210 L-250 -330 Q-276 -372 -236 -386 L-86 -318 Q-116 -350 -112 -420 Q-108 -560 0 -562 Q108 -560 112 -420 Q116 -350 86 -318 L236 -386 Q276 -372 250 -330 L92 -210 L120 0Z" /></g>
        {A(t, "mitu", { x: 640, y: 1720, s: 1.25, face: "shock", gaze: -1, mute: true, squash: 1, pose: { l: [-172, -330 + wave(t, 30, 4)], le: [-140, -300], r: [172, -330 - wave(t, 30, 4)], re: [140, -300] } })}
        <Sweat t={t} x={640} y={1080} n={4} w={260} />
      </g>
    ),
  };
};

// night: she does his sums
const Peek: React.FC = () => <g stroke={INK}><ellipse cx={40} cy={-430} rx={27} ry={22} fill={CHOKH.mitu.skin} stroke="none" /><circle cx={40} cy={-430} r={20} fill="#fff" strokeWidth={6} /><circle cx={43} cy={-434} r={8} fill={INK} stroke="none" /></g>;
const OFF = LE("T16") + 1.25;
const night = (t: number): Shot => {
  const on = t < OFF, look = t > M.ei - 0.7, count = !look && t > M.mao - 0.4;
  const bk = pop(t, M.biskut + 0.3, 12);
  return {
    cam: camSeq(t, [[0, { x: 540, y: 960, z: 1.0 }], [L("T15") + 0.6, { x: 560, y: 930, z: 1.08 }]], 2.4),
    world: (
      <g>
        <NightRoom on={on} ma={A(t, "ma", { x: 610, y: 1440, s: 1.22, face: look ? "smile" : "flat", gaze: 0, mute: true, tilt: 0, pose: count ? { l: [-60, -330 + wave(t, 7, 10)], le: [-150, -240], r: [96, -222], re: [150, -250] } : { l: [-60, -225], le: [-150, -240], r: [96 - wave(t, 9, 12), -222], re: [150, -250] }, eyes: look ? { soft: true, gx: -0.7, gy: 0.5 } : undefined, front: !look && <g stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d={`M${96 - wave(t, 9, 12)} -236 l34 -64 l14 8 l-32 64Z`} fill="#ffc935" /></g> })}
          desk={<g><Sums x={590} y={1172} s={0.42} bare /><g transform="translate(400 1150)"><Biscuit s={1.0 * bk} /></g></g>} />
        {!on && <rect x={-400} y={-500} width={1880} height={3000} fill="#0d1236" opacity={0.62} />}
        <g><path d="M-60 1560 Q-90 1380 120 1390 Q330 1360 480 1410 Q560 1500 500 1640 H-60Z" fill="#fff" stroke={INK} strokeWidth={10} />
          {A(t, "mitu", { x: 235, y: 2010, s: 1.12, tilt: -7, face: "sleepy", mute: true, front: <Peek /> })}
          <Quilt y={1610} />
          {[-60, 90].map((x) => <circle key={x} cx={235 + x} cy={1616} r={26} fill={CHOKH.mitu.skin} stroke={INK} strokeWidth={8} />)}</g>
        {!on && <rect x={-400} y={1300} width={1880} height={1200} fill="#0d1236" opacity={0.35} />}
      </g>
    ),
  };
};
const sumsClose = (t: number): Shot => ({
  cam: { ...MID, z: 1.02 + 0.06 * ramp(t, M.mao, LE("T15")) },
  world: (
    <g>
      <rect x={-400} y={-500} width={1880} height={3000} fill="#8a5232" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-400 ${-100 + i * 260} H1480`} stroke="#7a4629" strokeWidth={12} />)}
      <circle cx={640} cy={760} r={820} fill="#ffd978" opacity={0.2} />
      <Sums x={545} y={900} s={1.62} r={-3} marks={[0, 1, 2].filter((i) => t > M.mao + 0.7 + i * 0.4).length} />
      <g transform={`translate(${905 + wave(t, 8, 26)} ${1330 + wave(t, 13, 12)}) rotate(48) scale(-1.45 1.45)`}><g stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d="M-60 -96 L200 -46 L250 -14 L190 -10 L-66 -60Z" fill="#ffc935" /><path d="M200 -46 L250 -14 L190 -10Z" fill="#ffe9c4" /></g><HandShape skin={CHOKH.ma.skin} bangles /></g>
    </g>
  ),
});
const biscuitClose = (t: number): Shot => {
  const put = ramp(t, M.biskut - 0.1, M.biskut + 0.35), leave = ramp(t, M.biskut + 0.5, M.biskut + 1.0);
  const hx = 1500 - 790 * put + 900 * leave, hy = 1080 + 140 * put - 60 * leave;
  return {
    cam: { ...MID, y: 930, z: 1.12 + 0.07 * ramp(t, M.biskut, M.ei) },
    world: (
      <g>
        <rect x={-400} y={-500} width={1880} height={3000} fill="#8a5232" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-400 ${-100 + i * 260} H1480`} stroke="#7a4629" strokeWidth={12} />)}
        <circle cx={480} cy={1000} r={760} fill="#ffd978" opacity={0.2} />
        <Sums x={600} y={600} s={1.35} r={5} marks={3} />
        <ellipse cx={430} cy={1290} rx={130 * put} ry={34 * put} fill="#000" opacity={0.2} />
        <Biscuit at={leave > 0 ? [430, 1220] : [hx - 280, hy]} s={3.4} />
        <g transform={`translate(${hx} ${hy}) rotate(-8) scale(-1.35 1.35)`}><HandShape skin={CHOKH.ma.skin} bangles /></g>
      </g>
    ),
  };
};
const softEyes = (t: number): Shot => ({
  cam: { ...MID, z: 1.02 + 0.09 * ramp(t, M.ei - 0.1, M.etate + 0.8) },
  world: (
    <g>
      <rect x={-400} y={-500} width={1880} height={3000} fill="#4a4688" /><circle cx={540} cy={1040} r={720} fill="#6f5796" /><circle cx={540} cy={1040} r={520} fill="#a3719a" />
      {A(t, "ma", { x: 540, y: 1880, s: 2.0, face: "smile", mute: true, pose: POSES.chest, eyes: { soft: true, gx: wave(t, 0.9, 0.12), gy: 0.1 } })}
    </g>
  ),
});

// morning: the lungi is still there, and so are the eyes
const morning = (t: number): Shot => {
  const sit = ramp(t, L("B3") - 0.45, L("B3") - 0.1), bite = Math.abs(wave(t, 6, 14)), listen = t > L("B3") + 0.3;
  return {
    cam: camSeq(t, [[0, { x: 540, y: 1180, z: 1.05 }], [L("B3") + 0.4, { x: 540, y: 1150, z: 1.2 }]], 1.2),
    world: (
      <g>
        <Room m={5} h={8} /><Sofa at={[540, SOFA]} w={860} />
        {Sit(t, "mitu", { x: 340, y: SOFA, s: 1.06, face: listen ? "flat" : "happy", gaze: listen ? 1 : 0, mute: true, pose: { l: [-66, -200], le: [-150, -232], r: listen ? [90, -270] : [44, -350 + bite], re: [146, -250] }, front: <Biscuit at={listen ? [96, -302] : [48, -376 + bite]} s={0.85} /> })}
        {Sit(t, "baba", { x: 720 + (1 - sit) * 60, y: SOFA - (1 - sit) * 70, s: 1.12, face: "sheepish", gaze: -1, tilt: -7 * sit, pose: { l: [-96, -390], le: [-170, -270], r: [66, -200], re: [150, -232] } })}
        <Sweat t={t} x={720} y={1010} n={3} w={200} />
      </g>
    ),
  };
};
/** she stands in the doorway behind them; `k` makes the eyes grow */
const doorway = (t: number, k: number, front: React.ReactNode) => (
  <g>
    <Room m={7} h={8} bare /><rect x={330} y={600} width={420} height={760} fill="#3a2f55" stroke={INK} strokeWidth={9} /><path d="M314 1360 V584 H766 V1360" fill="none" stroke={INK} strokeWidth={40} /><path d="M314 1360 V584 H766 V1360" fill="none" stroke="#b87040" strokeWidth={24} />
    {A(t, "ma", { x: 540, y: 1380, s: 1.2, face: "smile", mute: true, pose: HIPS, eyes: { gy: 0.3, size: 0.9 + 0.2 * k, brow: 12 + 12 * k } })}
    {front}
  </g>
);
const behindYou = (t: number): Shot => {
  const run = ramp(t, LE("T17"), LE("T17") + 0.9), hop = run > 0 ? Math.abs(wave(t, 18, 40)) : 0;
  const zoom = ramp(t, LE("T17") + 0.35, M.loop + 0.05);
  const turnd = t > LE("B3") + 0.35;
  return {
    cam: { x: 540, y: 1060 - 180 * zoom, z: 1.05 + 3.6 * zoom ** 2 },
    world: doorway(t, pop(t, LE("B3") + 0.15, 8) + zoom, (
      <g>
        <g transform={`translate(0 ${-hop})`}>{A(t, "mitu", { x: 270 - run * 700, y: 1890, s: 1.12, face: "shock", gaze: turnd ? 0.6 : 0, stride: run > 0 ? wave(t, 18, 30) : 0, pose: run > 0 ? POSES.raise : POSES.chest })}</g>
        <g transform={`translate(0 ${-hop * 0.8})`}>{A(t, "baba", { x: 810 + run * 750, y: 1890, s: 1.22, face: "shock", gaze: -0.6, mute: true, stride: run > 0 ? wave(t + 0.2, 18, 30) : 0, pose: run > 0 ? POSES.raise : { l: [-66, -200], le: [-158, -232], r: [30, -340], re: [150, -240] } })}</g>
      </g>
    )),
  };
};

const AV: React.FC<{ id: string; t: number; who: Who; x: number; y: number; r: number; face: CharProps["face"]; bg: string; s: number; gaze?: number; eyes?: Eyes }> = ({ id, t, who, x, y, r, face, bg, s, gaze, eyes }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} />
    <g clipPath={`url(#${id})`}>{A(t, who, { x: 0, y: r * 0.16 + 428 * r * 0.0058, s: r * 0.0058, face, gaze, eyes, mute: true })}</g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={10} />
  </g>
);
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return hook(0); // back to the first frame: the loop
  const a = M.loop, look = Math.floor((t - a) / 0.7) % 4;
  const [gx, gy] = ([[0, 0], [-1, 0.6], [1, 0.6], [0, 0]] as [number, number][])[look];
  return {
    cam: MID,
    world: (
      <g>
        <Burst a="#5b3a8a" b="#6b489c" t={t} cy={1000} />
        <AV id="avm" t={t} who="ma" x={540} y={900} r={290} face="smile" eyes={{ gx, gy, size: 1.05, brow: 16 }} bg="#ffe3a3" s={pop(t, a + 0.1, 10)} />
        <AV id="avt" t={t} who="mitu" x={210} y={1345 + wave(t, 2, 6)} r={155} face="shock" bg="#bfe6f5" s={pop(t, a + 0.25, 11)} />
        <AV id="avr" t={t} who="ronirMa" x={540} y={1395 - wave(t, 2, 6)} r={155} face="happy" bg="#f9cfe0" s={pop(t, a + 0.35, 11)} />
        <AV id="avb" t={t} who="baba" x={870} y={1345 + wave(t, 2, 6)} r={155} face="sheepish" bg="#d5efc0" s={pop(t, a + 0.45, 11)} />
      </g>
    ),
    over: (
      <>
        <div style={{ position: "absolute", top: 230, width: 1080, textAlign: "center", fontSize: 124, fontWeight: 700, lineHeight: 1.22, transform: `rotate(-2deg) scale(${pop(t, a, 9)})`, ...outlined("#fff", 24) }}>আপনার মায়ের<br /><span style={outlined("#ffd62e", 24)}>চোখ কী বলে?</span></div>
        <div style={{ position: "absolute", top: 1705, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 72, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে লিখুন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [M.bell - 0.05, bell], [L("T2") - 0.1, switchOn], [M.bel - 0.05, rushMa], [M.bel + 1.3, rushBaba], [M.jar - 0.05, rushMitu], [M.dorja - 0.15, doorIn],
  [L("R1") - 0.45, offer], [L("M1") - 0.15, offer], [L("T3") - 0.25, trapShot], [L("T4") - 0.25, fullBelly], [M.isara - 0.05, signal], [L("T5") - 0.2, twelveYears], [M.babaO - 0.08, blackboard],
  [LE("T5") + 0.2, cushionShot], [M.khoch + 0.8, cushionShot], [L("T6") - 0.15, teaLesson], [M.taka - 0.12, money], [L("T7") - 0.2, pocket], [L("T8") - 0.25, deposits], [M.bank - 0.08, bank], [L("B2") - 0.62, drops],
  [L("M3") - 0.45, leaving], [M.jome, freeze], [M.hari, potShot], [L("T9") - 0.1, wildEyes], [M.ghabre - 0.08, panic], [L("T10") - 0.12, blurt], [M.chup, silence],
  [L("R3") - 0.1, laugh], [L("T11") - 0.15, youToo], [L("R4") - 0.12, amToo], [L("R5") - 0.25, eyeChat], [M.ghora, turn], [L("R6") - 0.08, thirteen], [L("T13") - 0.12, realise], [M.amar - 0.08, realise],
  [M.biday, goodbye], [L("M4") - 0.45, comeHere], [L("T14") - 0.3, doomed], [L("T15") - 0.85, night], [M.mao - 0.1, sumsClose], [LE("T15") + 0.35, biscuitClose], [L("T16") + 0.2, night], [M.ei - 0.1, softEyes], [LE("T16") + 0.3, night],
  [L("B3") - 0.7, morning], [LE("B3") + 0.1, behindYou], [M.loop, endCard],
];

/* ---------- overlay text ---------- */
function outlined(fill: string, stroke: number): React.CSSProperties {
  return { color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" };
}
const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const s = pop(t, w.a - 0.03, w.soft ? 14 : 9);
  const shake = Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  const size = w.size || (w.text.includes("\n") ? 160 : w.text.length < 9 ? 250 : 210);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 160, width: 1080, height: 520, opacity: w.size ? 0.45 : 1, background: "radial-gradient(ellipse 60% 50% at 50% 50%, #0b0f2499 0%, #0b0f2444 55%, transparent 80%)" }} />
      <div style={{ position: "absolute", top: w.size ? 385 : 410, left: 10, width: 1060, textAlign: "center", whiteSpace: "pre-line", fontSize: size, lineHeight: 1.18, fontWeight: 700, transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${interpolate(s, [0, 1], [1.3, 1])})`, ...outlined("#fff", 26) }}>
        {w.text.split(/(\*[^*]+\*)/).map((p, i) => <span key={i} style={p.startsWith("*") ? outlined("#ffd62e", 26) : undefined}>{p.replace(/\*/g, "")}</span>)}
      </div>
    </>
  );
};

/** shots framed for the full height; every other shot is lifted so the people stand higher */
const LIFTED: ((t: number) => Shot)[] = [bell, rushMa, rushBaba, rushMitu, doorIn, offer, signal, cushionShot, teaLesson, money, drops, leaving, silence, laugh, turn, goodbye, doomed, morning];

/** one person on a sunburst: come closer, so the top is not empty */
const SOLO = [fullBelly, twelveYears, pocket, panic, blurt, youToo];
const CLOSE = [switchOn, trapShot, freeze, amToo, wildEyes, softEyes, comeHere, thirteen, deposits, bank, eyeChat, realise];

export const ChokhVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const idx = SHOTS.reduce((best, [a], i) => (t >= a ? i : best), 0);
  const [a0, make] = SHOTS[idx];
  const shot = make(t);
  const [up, zoom] = LIFTED.includes(make) ? [170, 1] : SOLO.includes(make) ? [make === blurt ? 260 : 320, 1.24] : CLOSE.includes(make) ? [130, 1.06] : [0, 1];
  const cam = { ...shot.cam, y: shot.cam.y + up, z: shot.cam.z * zoom };
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#1a2048" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 ${960 + DROP}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{shot.world}</g>
      </svg>
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #1a1a3040" }} />
      {shot.over}
      <BigWords t={t} />
      {a0 > 0 && t - a0 < 0.08 && <AbsoluteFill style={{ background: "#fff", opacity: 0.35 * (1 - (t - a0) / 0.08) }} />}
      <Audio src={staticFile("chokh/mix.wav")} />
    </AbsoluteFill>
  );
};
