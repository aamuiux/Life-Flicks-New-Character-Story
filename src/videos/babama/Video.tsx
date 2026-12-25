// "বাবা-মায়ের অদ্ভুত ঝগড়া": parents who fight over trifles all day and make peace only by ganging up on their daughter.
// Told by মিতু. All timing comes from story/baba_ma_jhogra/build.py (timing.json).
// Clues, never mentioned: the sugar jar in her hand, her charger under the sheet, her muddy sandals by the stairs, the last sandesh.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Pose, POSES } from "../dorji/chars";
import { Heart, Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import {
  BABAMA, Bottle, Bowl, Briefcase, Charger, Cup, Elach, Jug, Khunti, Lid, MaKit, MituKit, MudSandals, NoseGlasses, OfficeKit, Phone, Porota, Sandesh, Slapped, Sofa, SugarJar, TeaTray, Trophy,
} from "./chars";
import { Alarm, Bedroom, Bill, Clock, Confetti, Curtain, Fan, Flame, Foam, FrontDoor, Ginger, Impact, Kitchen, Lap, Living, Mortar, Stairs, Table, TV } from "./set";
import { Portrait, PY, S as PS, Shoes } from "./Thumb";
import timing from "./timing.json";

const FPS = 60;
export const BABAMA_FRAMES = timing.total;
const DROP = 120;
const END = timing.total / FPS;
const M = timing.mark;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const pop = (t: number, at: number, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));

type Line = { k: string; who: string; a: number; b: number };
const LN = timing.lines as Line[];
const LK: Record<string, Line> = Object.fromEntries(LN.map((l) => [l.k, l]));
const L = (k: string) => LK[k].a;
const LE = (k: string) => LK[k].b;
const mouthOf = (t: number, who: string) => (LN.some((l) => l.who === who && t >= l.a && t < l.b) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);

type Cam = { x: number; y: number; z: number };
type Shot = { cam: Cam; world: React.ReactNode; over?: React.ReactNode; tag?: string };
const camSeq = (t: number, keys: [number, Cam][], d = 0.55): Cam => {
  let c = keys[0][1];
  for (const [at, k] of keys.slice(1)) { const q = ramp(t, at, at + d); c = { x: c.x + (k.x - c.x) * q, y: c.y + (k.y - c.y) * q, z: c.z + (k.z - c.z) * q }; }
  return c;
};
const MID: Cam = { x: 540, y: 960, z: 1 };

/* ---------- cast ---------- */
type Who = "mitu" | "baba" | "babaOffice" | "ma";
const FEET: Record<Who, number> = { mitu: 1, baba: 2, babaOffice: 2, ma: 3 };
/** a character with its glasses / aanchal / orna; talks by itself when its line is on (`mute` for the narrator's voice-over) */
const A = (t: number, who: Who, p: Omit<CharProps, "frame" | "mouth" | "look"> & { mute?: boolean; behind?: React.ReactNode }) => {
  const { mute, front, behind, ...rest } = p;
  const voice = who === "babaOffice" ? "baba" : who;
  const kit = who === "mitu" ? <MituKit /> : who === "ma" ? <MaKit /> : <>{who === "babaOffice" && <OfficeKit />}<g transform={`rotate(${p.tilt ?? 0} 0 -338)`}><NoseGlasses /></g></>;
  return <><g transform={`translate(${p.x} ${p.y}) scale(${p.s ?? 1})`}>{behind}</g><Char seed={FEET[who]} {...rest} look={BABAMA[who]} frame={t * FPS} mouth={mute ? 0 : mouthOf(t, voice)} front={<>{kit}{front}</>} /></>;
};
/** the same person sitting on the sofa: cut at the hips, lap in front */
const Sit = (t: number, who: Who, p: Parameters<typeof A>[2] & { s: number }) => {
  const id = `sit${who}${Math.round(p.x)}`;
  const look = BABAMA[who];
  const lap = who === "ma" ? { cloth: "#1a939b", hem: "#ffc83d", w: 92 } : who === "mitu" ? { cloth: "#ffd45e", w: 74 } : { cloth: look.legs, w: 96 };
  return (
    <g>
      <clipPath id={id}><rect x={p.x - 700} y={p.y - 1300} width={1400} height={1300 - 108 * p.s} /></clipPath>
      <g clipPath={`url(#${id})`}>{A(t, who, { ...p, y: p.y + 48 * p.s })}</g>
      <Lap x={p.x} y={p.y} s={p.s} {...lap} feet={who === "mitu" ? "#ff8fb3" : "#5b4334"} />
    </g>
  );
};

const HIPS = POSES.hips;
const wave = (t: number, f: number, a: number) => Math.sin(t * f) * a;
/** Ma with the spatula up in her left hand, the other on the hip */
const khuntiUp = (t: number, amp = 10, f = 14) => { const d = wave(t, f, amp); return { pose: { l: [-150, -380 + d], le: [-160, -270], r: [66, -200], re: [158, -232] } as Pose, front: <Khunti at={[-160, -396 + d]} r={-10 + d * 0.6} /> }; };
const POINT_R: Pose = { l: [-66, -200], le: [-158, -232], r: [214, -290], re: [140, -276] };
const POINT_L: Pose = { l: [-222, -286], le: [-140, -276], r: [66, -200], re: [158, -232] };
const TWOPHONE = (d = 0) => ({ pose: { l: [-66, -200], le: [-150, -232], r: [112, -300 + d], re: [140, -214] } as Pose, front: <Phone at={[112, -326 + d]} r={10} /> });
const SHUSH: Pose = { l: [-66, -200], le: [-150, -232], r: [16, -362], re: [140, -262] };
const EAT: Pose = { l: [-66, -200], le: [-150, -232], r: [44, -350], re: [146, -250] };
const TRAY: Pose = { l: [-96, -224], le: [-150, -230], r: [96, -224], re: [150, -230] };
const Piece = ({ at, s = 1 }: { at: [number, number]; s?: number }) => <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M-30 18 L-22 -18 H22 L30 18Z" fill="#fff1cf" /><circle r={6} fill="#6fae3f" stroke="none" /></g>;
const puff = (t: number, x: number, y: number, dir = 1) => [0, 1, 2].map((i) => { const q = (t * 1.6 + i / 3) % 1; return <circle key={i} cx={x + dir * q * 90} cy={y - q * 90 - i * 12} r={12 + q * 22} fill="#fff" stroke={INK} strokeWidth={5} opacity={1 - q} />; });
const zigzag = (x: number, y0: number, y1: number, t: number) => { const n = 9, j = Math.floor(t * 14); return Array.from({ length: n + 1 }, (_, i) => `${i ? "L" : "M"}${x + (i % 2 ? 1 : -1) * (26 + ((i * 7 + j * 5) % 5) * 7)} ${y0 + ((y1 - y0) * i) / n}`).join(" "); };

/* ---------- shots ---------- */

// HOOK, same picture as the cover: parents in round portraits with মিতু between them (hit 1), her label (hit 2), "মামলা!" (hit 3)
const HITS = timing.hits;
const punch = (t: number) => HITS.reduce((k, h, i) => (t >= h ? k + [0.7, 0.8, 1.4][i] * Math.exp(-(t - h) * 9) : k), 0);
const faceOff = (t: number, k: number) => {
  const lb = t > 10 ? 0 : pop(t, HITS[1] - 0.03, 11); // no label on the loop frame at the very end
  const jolt = (d: number) => `translate(${d * k * 16} ${-k * 10}) rotate(${d * k * 4} ${540 - d * 282} 800)`;
  return (
    <g>
      <defs><linearGradient id="mared" x1={0} y1={0} x2={0} y2={1}><stop offset="0.12" stopColor="#e23a2c" /><stop offset="0.5" stopColor="#e5674a" /><stop offset="0.95" stopColor="#d89f68" /></linearGradient></defs>
      <Sunburst a="#4a45b0" b="#5b56c4" frame={t * FPS} cx={150} cy={1200} />
      <clipPath id="fo"><path d="M575 -400 L520 2400 H1500 V-400Z" /></clipPath>
      <g clipPath="url(#fo)"><Sunburst a="#ffb52e" b="#ffc75a" frame={t * FPS} cx={930} cy={1200} /></g>
      <g transform={jolt(1)}><Portrait id="hma" x={258} y={800} ring="#fff" bg="#ffd45e">
        <Char look={{ ...BABAMA.ma, skin: "url(#mared)" }} x={0} y={PY} s={PS} frame={30} seed={3} face="glare" gaze={1} front={<MaKit />} />
      </Portrait></g>
      <g transform={jolt(-1)}><Portrait id="hbaba" x={822} y={800} ring="#fff" bg="#6d67d8">
        <Char look={BABAMA.baba} x={0} y={PY} s={PS} frame={30} seed={2} face="glare" gaze={-1} mouth={0.25 + 0.6 * Math.min(1, k)} front={<NoseGlasses />} />
      </Portrait></g>
      <g transform={`translate(0 ${-k * 26})`}>
        <Char look={{ ...BABAMA.mitu, barefoot: undefined }} x={540} y={1880} s={1.52} frame={30} seed={1} face="shock" gaze={0} pose={{ l: [-122, -424], le: [-168, -300], r: [122, -424], re: [168, -300] }} front={<><MituKit neat /><Shoes /></>} />
      </g>
      <g transform={`translate(540 1535) rotate(-2) scale(${lb})`}>
        <rect x={-335} y={-70} width={670} height={136} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={10} style={{ filter: "drop-shadow(0 12px 0 rgba(0,0,0,0.4))" }} />
        <text y={26} fontSize={92} fill={INK} textAnchor="middle" fontFamily={HIND} fontWeight={700}>সব দোষ <tspan fill="#d8222f">আমার!!!</tspan></text>
      </g>
    </g>
  );
};
const V0 = L("T1") - 0.1;
const hook = (t: number): Shot => {
  const k = punch(t);
  return {
    cam: { x: 540 + Math.sin(t * 95) * 12 * k, y: 960 + Math.cos(t * 80) * 12 * k, z: 1 + 0.03 * HITS.filter((h) => t >= h).length + 0.05 * k },
    world: faceOff(t, k),
    over: <><AbsoluteFill style={{ background: "#fff", opacity: t >= HITS[2] ? 0.5 * Math.exp(-(t - HITS[2]) * 9) : 0 }} /><HookTitle t={t} /></>,
  };
};
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const out = ramp(t, LE("T1") - 0.35, LE("T1") + 0.0);
  if (out >= 1) return null;
  const land = (i: number, from: number) => ({ opacity: t >= HITS[i] ? 1 : 0, s: interpolate(pop(t, HITS[i] - 0.06, 11), [0, 1], [from, 1]) });
  const a = land(0, 1.35), c = land(2, 1.5);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 860, transform: `translateY(${-out * 860}px)` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#000a, #0006 70%, transparent)" }} />
      <div style={{ position: "absolute", top: 150, width: 1080, textAlign: "center", fontSize: 134, fontWeight: 700, lineHeight: 1.2, opacity: a.opacity, transform: `scale(${a.s})`, ...outlined("#fff", 20) }}>বাবা-মায়ের</div>
      <div style={{ position: "absolute", top: 268, width: 1080, textAlign: "center", opacity: c.opacity, transform: `scale(${c.s})`, fontSize: 226, fontWeight: 700, lineHeight: 1.15, whiteSpace: "nowrap", ...outlined("#ffd62e", 32) }}>মামলা!</div>
    </div>
  );
};
// T1: the alarm clock has cobwebs; the quarrel wakes her, and scares the bird off the window
const bird = (t: number) => {
  const q = Math.max(0, t - M.jhogra - 0.15);
  return <g transform={`translate(${120 + q * 420} ${296 - q * 260}) rotate(${-q * 20})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M-70 -20 L-34 -30 L-36 -6Z" fill="#2f6fb5" /><ellipse rx={40} ry={32} cy={-24} fill="#4f9be0" /><circle cx={26} cy={-60} r={25} fill="#4f9be0" /><circle cx={34} cy={-64} r={q > 0 ? 9 : 5} fill="#fff" /><circle cx={35} cy={-64} r={3} fill={INK} /><path d={q > 0 ? "M48 -66 L74 -78 L58 -58 L74 -46 L48 -52Z" : "M48 -64 L72 -56 L48 -50Z"} fill="#ffb02e" /><path d={`M-10 -30 Q-30 ${q > 0 ? -90 + Math.sin(t * 60) * 60 : -10} -46 -20Z`} fill="#2f6fb5" />{q <= 0 && <path d="M-8 8 v16 M10 8 v16" />}</g>;
};
const wake = (t: number): Shot => {
  const up = t >= M.jhogra, q = t - M.jhogra;
  const hop = up ? Math.abs(Math.sin(q * 7)) * 170 * Math.exp(-q * 1.1) + 150 * Math.min(1, q * 8) : 0;
  const shake = up ? Math.sin(t * 70) * 9 * Math.exp(-((q * 1) % 0.6) * 6) : 0;
  return {
    cam: { x: 545 + shake, y: 1010 - shake, z: 1.04 + 0.05 * ramp(t, V0, M.jhogra) },
    world: (
      <g>
        <Bedroom time="dawn" blanket={up ? 34 : wave(t, 3, 5)} bird={bird(t)}
          lying={up
            ? A(t, "mitu", { x: 540, y: 1700 - hop, s: 1.05, face: "shock", mute: true, pose: POSES.raise })
            : <g transform="translate(540 1172)"><Char look={BABAMA.mitu} x={0} y={428} s={1} frame={30} face="sleepy" front={<MituKit />} /></g>} />
        {!up && [0, 1, 2].map((i) => { const z = (t * 0.6 + i / 3) % 1; return <text key={i} x={690 + z * 110 + i * 10} y={1070 - z * 210} fontSize={60 + z * 50} fontWeight={700} fontFamily={HIND} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke" opacity={1 - z}>z</text>; })}
        <rect x={-40} y={1330} width={170} height={330} rx={10} fill="#a8683a" stroke={INK} strokeWidth={8} /><rect x={-60} y={1310} width={210} height={34} rx={8} fill="#c98a4a" stroke={INK} strokeWidth={8} />
        <g transform="translate(90 0) scale(-1 1)"><Alarm x={20} y={1226} s={0.9} r={up ? wave(t, 60, 7) : 0} /></g>
      </g>
    ),
    over: <HookTitle t={t} />,
  };
};

// T2: "Tom & Jerry, live"
const tvShow = (t: number): Shot => ({
  cam: { ...MID, z: 1 + 0.05 * ramp(t, LE("T1"), M.case1) },
  world: (
    <g>
      <TV live={Math.sin(t * 8) > -0.5 ? 1 : 0.35}>
        <g transform="translate(60 150)"><Living frame={t * FPS} fan={false} /></g>
        <g transform={`translate(0 ${Math.abs(wave(t, 11, 14))})`}>{A(t, "ma", { x: 310, y: 1380, s: 1.02, face: "glare", gaze: 1, ...khuntiUp(t, 26, 17), mouth: 0 } as never)}</g>
        <g transform={`translate(0 ${Math.abs(wave(t + 0.4, 10, 14))})`}>{A(t, "baba", { x: 770, y: 1380, s: 1.02, face: "glare", gaze: -1, pose: { l: [-200, -300 + wave(t, 15, 18)], le: [-140, -270], r: [66, -200], re: [158, -232] } })}</g>
        <path d={zigzag(540, 760, 1000, t)} stroke={INK} strokeWidth={30} fill="none" /><path d={zigzag(540, 760, 1000, t)} stroke="#fff6b0" strokeWidth={14} fill="none" />
      </TV>
      {A(t, "mitu", { x: 540, y: 2130, s: 1.25, face: "sly", gaze: wave(t, 5, 1), ...TWOPHONE() })}
    </g>
  ),
});
// B1, M1: case 1. Behind them someone is licking sugar off her finger
const CUP: Pose = { l: [-90, -262], le: [-170, -200], r: [66, -200], re: [158, -232] };
const tea = (t: number): Shot => ({
  tag: "মামলা ১",
  cam: t < L("M1") - 0.12 ? { x: 550, y: 1170, z: 1.03 + 0.04 * ramp(t, M.case1, LE("B1")) } : { x: 500, y: 1180, z: 1.08 + 0.04 * ramp(t, L("M1"), LE("M1")) },
  world: (
    <g>
      <Living frame={t * FPS} fan={false} />
      {A(t, "mitu", { x: 510, y: 1450, s: 0.86, face: "happy", mute: true, pose: { l: [-60, -230], le: [-140, -220], r: [20, -366 + wave(t, 9, 8)], re: [140, -262] }, front: <SugarJar at={[-66, -218]} s={0.78} /> })}
      {A(t, "baba", { x: 815, y: 1770, s: 1.2, face: t > LE("B1") ? "flat" : "angry", gaze: t > LE("B1") ? -1 : 1, pose: CUP, front: <><Cup at={[-108, -290]} s={1.05} steam /></> })}
      {A(t, "ma", { x: 230, y: 1780, s: 1.2, face: t > L("M1") - 0.1 ? "sly" : "flat", gaze: 1, pose: HIPS })}
    </g>
  ),
});
// B2, M2: case 2. A charger cable hangs out from under the crooked corner
const sheetCase = (t: number): Shot => ({
  tag: "মামলা ২",
  cam: t < L("M2") - 0.12 ? { x: 540, y: 1170, z: 1.0 + 0.03 * ramp(t, L("B2") - 0.5, LE("B2")) } : { x: 580, y: 1190, z: 1.08 + 0.04 * ramp(t, L("M2"), LE("M2")) },
  world: (
    <g>
      <Bedroom skew={1} />
      <path d="M190 1440 Q250 1590 330 1610 T500 1660" stroke={INK} strokeWidth={17} fill="none" /><path d="M190 1440 Q250 1590 330 1610 T500 1660" stroke="#fff" strokeWidth={8} fill="none" />
      <Charger at={[560, 1690]} s={0.95} />
      {A(t, "ma", { x: 895, y: 1770, s: 1.14, face: t > L("M2") - 0.1 ? "angry" : "flat", gaze: -1, pose: HIPS })}
      {A(t, "baba", { x: 190, y: 1780, s: 1.14, face: t > L("M2") ? "shock" : "angry", gaze: 1, tilt: 5, pose: { l: [-60, -236], le: [-150, -230], r: [170, -262], re: [150, -200] }, front: <g transform="translate(66 -250) rotate(-7)"><rect x={-190} y={-22} width={400} height={44} rx={5} fill="#ffd23c" stroke={INK} strokeWidth={7} />{Array.from({ length: 19 }, (_, i) => <path key={i} d={`M${-170 + i * 20} -20 v${i % 5 ? 13 : 24}`} stroke={INK} strokeWidth={4} />)}</g> })}
    </g>
  ),
});
// M3, B3: case 3. The prints are small, and they end in a pair of pink sandals
/** "...and you drop it and blame me!": he turns it round on her */
const BLAME = L("B3") + 2.45;
const blameHer = (t: number): Shot => ({
  cam: { x: 540, y: 1080, z: 1.36 + 0.06 * ramp(t, BLAME, LE("B3")) },
  world: (
    <g>
      <Stairs />
      {A(t, "ma", { x: 330, y: 1790, s: 1.18, face: "shock", gaze: 1, pose: { l: [-66, -200], le: [-158, -232], r: [14, -270], re: [140, -220] } })}
      {A(t, "baba", { x: 745, y: 1790, s: 1.18, face: "angry", gaze: -1, pose: { ...POINT_L, l: [-196, -320 + wave(t, 13, 12)] } })}
    </g>
  ),
});
const stairCase = (t: number): Shot => ({
  tag: "মামলা ৩",
  cam: camSeq(t, [[0, { x: 540, y: 1130, z: 1.02 }], [L("B3") - 0.1, { x: 555, y: 1160, z: 1.06 }]], 0.5),
  world: (
    <g>
      <Stairs />
      <MudSandals at={[540, 1700]} s={0.95} />
      {A(t, "ma", { x: 185, y: 1790, s: 1.18, face: t < L("B3") ? "angry" : "glare", gaze: 1, pose: { l: [-66, -200], le: [-158, -232], r: [190, -300 + wave(t, 13, 8)], re: [140, -276] } })}
      {A(t, "baba", { x: 880, y: 1790, s: 1.18, face: t > L("B3") ? "sheepish" : "flat", gaze: -1, pose: t > L("B3") ? POSES.shrug : HIPS })}
    </g>
  ),
});

// T3, B4: ghee on the fire. The stove tells how it is going
const ghee = (t: number): Shot => {
  const k = 0.4 + 0.25 * ramp(t, L("T3"), LE("T3"));
  return {
    cam: { x: 560, y: 1180, z: 1.08 + 0.08 * ramp(t, L("T3") - 0.3, L("B4")) },
    world: (
      <g>
        <Kitchen frame={t * FPS} stove={k * 1.4} />
        {A(t, "baba", { x: 330, y: 1790, s: 1.3, face: "sly", gaze: 1, pose: { l: [-60, -236], le: [-150, -230], r: [190, -560 + wave(t, 5, 6)], re: [205, -400] }, front: <g transform={`translate(226 -590) rotate(${40 + 38 * ramp(t, L("T3") + 0.2, L("T3") + 0.9)})`} stroke={INK} strokeLinejoin="round"><rect x={-46} y={-60} width={92} height={112} rx={10} fill="#ffd23c" strokeWidth={7} /><rect x={-30} y={-82} width={60} height={24} rx={5} fill="#c98f22" strokeWidth={6} /><text y={14} textAnchor="middle" fontSize={50} fontWeight={700} fill="#b3262f" stroke="none" fontFamily={HIND}>ঘি</text></g> })}
        <Flame x={860} y={1076} s={1.5} k={0.6 + k + 0.12 * Math.sin(t * 9)} frame={t * FPS} />
        {t > L("T3") + 0.8 && Array.from({ length: 6 }, (_, i) => { const q = (t * 1.5 + i / 6) % 1; return <path key={i} transform={`translate(${735 + q * 110} ${1020 - 40 * Math.sin(q * 3) + q * 50})`} d="M0 -20 Q17 5 0 14 Q-17 5 0 -20Z" fill="#ffe46b" stroke={INK} strokeWidth={5} />; })}
      </g>
    ),
  };
};
const upbringing = (t: number): Shot => {
  const blaze = ramp(t, M.obhab, LE("B4"));
  return {
    cam: { x: 545, y: 1140, z: 1.0 + 0.04 * ramp(t, L("B4"), LE("B4")) },
    world: (
      <g>
        <Kitchen frame={t * FPS} stove={0.6 + blaze} />
        {blaze > 0 && <g opacity={Math.min(1, blaze * 4)}><Flame x={130} y={1420} s={2.2} k={blaze * 1.35} frame={t * FPS} /><Flame x={300} y={1420} s={1.5} k={blaze * 1.1} frame={t * FPS + 40} /></g>}
        {A(t, "ma", { x: 190, y: 1640, s: 1.02, face: t < M.obhab ? "flat" : "glare", gaze: 1, mute: true, ...khuntiUp(t, 3 + blaze * 14, 24) })}
        {A(t, "mitu", { x: 915, y: 1780, s: 1.05, face: t < M.obhab ? "smile" : "shock", gaze: -1, mute: true, pose: POSES.down })}
        {A(t, "baba", { x: 545, y: 1800, s: 1.22, face: "sly", gaze: 1, tilt: 5, pose: { l: [-66, -200], le: [-158, -232], r: [98, -300 + wave(t, 6, 7)], re: [165, -215] } })}
      </g>
    ),
  };
};
const whatDidYouSay = (t: number): Shot => ({
  cam: { x: 540 + wave(t, 70, 9), y: 960, z: 1 + 0.12 * ramp(t, L("M4") - 0.1, LE("M4") + 0.3) },
  world: (
    <g>
      <Sunburst a="#c9222e" b="#e23a33" frame={t * FPS * 3} cy={1300} />
      {[-20, 250, 830, 1100].map((x, i) => <Flame key={x} x={x} y={1990} s={2.9} k={1.5 + 0.2 * Math.sin(t * 7 + i)} frame={t * FPS + i * 30} />)}
      {A(t, "ma", { x: 540, y: 2230, s: 2.0, face: "glare", ...khuntiUp(t, 16, 26) })}
    </g>
  ),
});

// T4: father escapes, mother stays, and I am within reach
const escape = (t: number): Shot => {
  const x = 330 + 620 * ramp(t, L("T4"), M.maBasay + 0.1);
  return {
    cam: { x: 580, y: 1130, z: 1.1 },
    world: (
      <g>
        <FrontDoor open={1} time="day" />
        {puff(t, x - 130, 1740, -1)}
        <g transform={`translate(0 ${-Math.abs(wave(t, 16, 26))})`}>{A(t, "babaOffice", { x, y: 1760, s: 1.12, face: "shock", gaze: -1, tilt: 8, stride: wave(t, 16, 30), pose: { l: [-140, -250], le: [-160, -290], r: [150, -186], re: [150, -270] }, front: <Briefcase at={[166, -170]} s={0.95} /> })}</g>
      </g>
    ),
  };
};
const maAtHome = (t: number): Shot => ({
  cam: { x: 540, y: 1180, z: 1.12 + 0.05 * ramp(t, M.maBasay, M.ami) },
  world: <g><Living frame={t * FPS} fan={false} />{A(t, "ma", { x: 540, y: 1790, s: 1.3, face: "glare", gaze: 0, ...khuntiUp(t, 14, 11) })}</g>,
});
const withinReach = (t: number): Shot => {
  const near = ramp(t, M.haat - 0.1, LE("T4"));
  return {
    cam: { x: 540, y: 1150, z: 1.02 + 0.05 * near },
    world: (
      <g>
        <Living frame={t * FPS} fan={false} />
        <rect x={-400} y={-400} width={1880} height={2600} fill="#20183a" opacity={0.3 * near} />
        {A(t, "mitu", { x: 760, y: 1770, s: 1.18, face: t < M.haat ? "sheepish" : "shock", gaze: -1, mute: true, pose: POSES.hold })}
        {/* the hand */}
        <g transform={`translate(${-260 + near * 450} ${1190 + wave(t, 5, 12)}) rotate(${-6 + wave(t, 5, 3)}) scale(1.25)`} stroke={INK} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round">
          <path d="M-520 -90 H-60 V110 H-520Z" fill="#f28a2e" /><path d="M-90 -80 H60 V100 H-90Z" fill="#d89f68" /><path d="M-60 -92 V112 M-20 -92 V112" stroke="#ffd23c" strokeWidth={22} />
          {[[-88, 210, -10], [-30, 250, -2], [32, 240, 5], [88, 196, 12]].map(([y, w, r], i) => <rect key={i} x={110} y={y - 28} width={w * 0.72} height={58} rx={29} fill="#d89f68" transform={`rotate(${r} 110 ${y})`} />)}
          <path d="M40 -92 Q150 -130 170 -80 V90 Q150 130 40 112Z" fill="#d89f68" /><path d="M60 -80 Q90 -210 150 -200 Q190 -186 150 -70Z" fill="#d89f68" />
        </g>
      </g>
    ),
  };
};

// M5–M7: every lid in this house is green
const things = (t: number) => (
  <g>
    <Jug at={[640, 1440]} s={pop(t, L("M5") + 0.1, 10) * 0.95} /><Bottle at={[772, 1440]} s={pop(t, L("M5") + 0.35, 10) * 0.92} />
    <Bowl at={[895, 1456]} s={pop(t, M.sobji, 10) * 0.95} /><Bowl at={[1010, 1456]} s={pop(t, M.sobji + 0.25, 10) * 0.8} />
  </g>
);
const orders = (t: number): Shot => ({
  cam: camSeq(t, [[0, { x: 480, y: 1110, z: 1.08 }], [M.nil - 0.35, { x: 700, y: 840, z: 1.45 }]], 0.45),
  world: (
    <g>
      <Kitchen frame={t * FPS} />
      {A(t, "ma", { x: 250, y: 1790, s: 1.25, face: "angry", gaze: 1, pose: { ...POINT_R, r: [214, -330 + wave(t, 12, 12)] } })}
      <Table y={1504} x={820} w={620} />{things(t)}
      {t > M.nil - 0.1 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${590 + i * 190} ${380 + wave(t + i, 6, 10)}) scale(${pop(t, M.nil + i * 0.12, 9)})`}><text textAnchor="middle" fontSize={130} fontWeight={700} fontFamily={HIND} fill="#2f8fd0" stroke={INK} strokeWidth={18} paintOrder="stroke">?</text></g>)}
    </g>
  ),
});
const lidTalk = (t: number): Shot => {
  const maOn = (t >= L("M6") - 0.12 && t < L("T6") - 0.12) || t >= L("M7") - 0.12;
  const wind = ramp(t, LE("M7") + 0.05, M.thas - 0.02);
  return {
    cam: maOn ? { x: 490 + wave(t, 60, 4), y: 1150, z: 1.08 + 0.08 * ramp(t, L("M7") - 0.1, M.thas) } : { x: 570, y: 1160, z: 1.14 },
    world: (
      <g>
        <Kitchen frame={t * FPS} />
        {A(t, "ma", { x: 260, y: 1790, s: 1.25, face: maOn ? "glare" : "angry", gaze: 1, pose: t > LE("M7") ? { l: [-66, -200], le: [-158, -232], r: [150 - 40 * wind, -430 - 60 * wind], re: [190, -300] } : { ...POINT_R, r: [206, -330 + (maOn ? wave(t, 15, 12) : 0)] } })}
        {A(t, "mitu", { x: 770, y: 1790, s: 1.16, face: t < L("M6") ? "flat" : t < L("M7") ? "sheepish" : "shock", gaze: -1, pose: { l: [-112, -170], r: [130, -300], re: [146, -210] }, front: <Lid at={[136, -316]} s={1.05} r={10 + wave(t, 6, 5)} /> })}
      </g>
    ),
  };
};
const slap = (t: number): Shot => {
  const q = t - M.thas, spin = q < 0.9 ? Math.sin(q * 20) * 34 * Math.exp(-q * 3) : 0;
  return {
    cam: { x: 540 + wave(t, 90, 26) * Math.exp(-q * 7), y: 960, z: 1.02 + 0.06 * Math.exp(-q * 5) },
    world: (
      <g>
        <Sunburst a="#ffd23c" b="#ffe06e" frame={t * FPS * 2} cy={1300} />
        {q < 0.55 && <Impact x={540} y={1300} s={1.75} q={q / 0.55} />}
        <g transform={`translate(${spin * 2} 0) rotate(${spin * 0.5} 540 1900)`}>{A(t, "mitu", { x: 540, y: 1980, s: 1.6, face: q < 0.5 ? "shock" : "sad", mute: true, pose: POSES.down, front: <Slapped frame={t * FPS} /> })}</g>
        {q < 0.9 && <Lid at={[820 + q * 300, 1300 - q * 900 + q * q * 900]} s={1.4} r={q * 500} />}
      </g>
    ),
  };
};

// T7, M8: silence is a crime too
const SOFA = 1740;
const quiet = (t: number): Shot => {
  const hit = t >= M.udum, q = t - M.udum;
  const mx = 640 + (hit ? q * 900 : 0), my = SOFA - (hit ? 620 * Math.sin(Math.min(1, q / 0.8) * 2.2) : 0);
  const come = ramp(t, L("M8") - 0.55, L("M8") - 0.05);
  const windup = ramp(t, LE("M8"), M.udum - 0.02);
  return {
    cam: hit ? { x: 600 + wave(t, 90, 24) * Math.exp(-q * 7), y: 1080, z: 1.0 } : camSeq(t, [[0, { x: 640, y: 1220, z: 1.3 }], [L("M8") - 0.5, { x: 540, y: 1160, z: 1.06 }]], 0.45),
    world: (
      <g>
        <Living frame={t * FPS} fan={false} />
        <Sofa at={[600, SOFA]} w={720} />
        {hit && q < 0.5 && <Impact x={600} y={1390} s={1.2} q={q / 0.5} />}
        {hit
          ? A(t, "mitu", { x: mx, y: my, s: 1.1, face: "shock", mute: true, pose: POSES.raise, stride: 40 })
          : Sit(t, "mitu", { x: 640, y: SOFA, s: 1.1, face: t > L("M8") - 0.4 ? "shock" : "sheepish", gaze: t > L("M8") - 0.4 ? -1 : wave(t, 3, 1), mute: true, pose: SHUSH })}
        {A(t, "ma", { x: -260 + 480 * come, y: 1800, s: 1.24, face: "glare", gaze: 1, pose: hit ? { l: [-66, -200], le: [-158, -232], r: [230, -270], re: [160, -300] } : t > LE("M8") ? { l: [-66, -200], le: [-158, -232], r: [110 - windup * 30, -460], re: [196, -330] } : { ...POINT_R, r: [206, -320 + wave(t, 13, 10)] } })}
      </g>
    ),
  };
};
// T8, M9: breathing is a crime too. Two loud breaths (same times as breath() in build.py): the curtain swells, then blows out
const breath = (t: number) => {
  const q = t - M.breath, c = q % 0.95, on = q >= 0 && q < 1.9;
  return { on, fill: !on ? 0 : c < 0.45 ? ramp(c, 0, 0.42) : 1 - ramp(c, 0.45, 0.9), out: on && c > 0.45 ? (c - 0.45) / 0.5 : 0 };
};
const behindCurtain = (t: number): Shot => {
  const hit = t >= M.dhum, q = t - M.dhum;
  const come = ramp(t, L("M9") - 0.6, L("M9") - 0.1);
  const windup = ramp(t, LE("M9"), M.dhum - 0.02);
  const br = breath(t);
  const bulge = br.on ? -0.5 + 2.1 * br.fill : hit ? 1.6 * Math.exp(-q * 5) * Math.cos(q * 24) : 0.5 + 0.5 * Math.sin(t * 5);
  return {
    cam: hit ? { x: 540 + wave(t, 90, 24) * Math.exp(-q * 7), y: 1060, z: 1.02 } : { x: 540, y: 1100, z: 1.04 + 0.05 * ramp(t, L("T8"), L("M9")) },
    world: (
      <g>
        <rect x={-400} y={-500} width={1880} height={1830} fill="#9fd9cb" /><rect x={-400} y={1330} width={1880} height={1000} fill="#efe0c4" /><path d="M-400 1330 H1480" stroke={INK} strokeWidth={9} />
        <rect x={350} y={490} width={480} height={840} fill="#8fd6f5" stroke={INK} strokeWidth={9} />
        {[545, 635].map((x) => <g key={x}><rect x={x - 26} y={1560} width={52} height={90} fill="#ffd45e" stroke={INK} strokeWidth={7} /><ellipse cx={x} cy={1660} rx={40} ry={21} fill="#ff8fb3" stroke={INK} strokeWidth={7} /></g>)}
        <Curtain bulge={bulge} />
        {!hit && !br.on && <g>{puff(t, 860, 1010)}</g>}
        {br.out > 0 && [-1, 0, 1].map((i) => <g key={i} transform={`translate(${850 + br.out * 150} ${1000 + i * (50 + br.out * 60)}) rotate(${i * 22})`} opacity={1 - br.out * br.out} stroke={INK} strokeWidth={7} strokeLinejoin="round"><g transform={`scale(${0.9 + br.out * 0.7})`}><path d="M-6 22 A24 24 0 0 1 6 -20 A32 32 0 0 1 62 -34 A28 28 0 0 1 106 -12 A19 19 0 0 1 104 22Z" fill="#fff" /></g></g>)}
        {hit && q < 0.5 && <Impact x={590} y={1060} s={1.25} q={q / 0.5} />}
        {hit && <g transform="translate(590 700)">{[0, 1, 2, 3].map((i) => { const a = t * 5 + (i * Math.PI) / 2; return <Sparkle key={i} x={Math.cos(a) * 170} y={Math.sin(a) * 40} s={1.3} />; })}</g>}
        {A(t, "ma", { x: -280 + 460 * come, y: 1810, s: 1.24, face: "glare", gaze: 1, pose: hit ? { l: [-66, -200], le: [-158, -232], r: [226, -390], re: [160, -330] } : t > LE("M9") ? { l: [-66, -200], le: [-158, -232], r: [100 - windup * 30, -470], re: [196, -340] } : HIPS })}
      </g>
    ),
  };
};

// M10, T9: "nothing for that man!" she says, pounding his ginger and watching the clock
const LOOKS3 = [0, 1, 2].map((i) => M.tin - 0.2 + i * 0.5);
const gingerWork = (t: number): Shot => {
  const looking = LOOKS3.some((a) => t >= a && t < a + 0.3);
  const lift = Math.abs(Math.sin(((t - L("M10") + 0.4) / 0.52) * Math.PI));
  return {
    cam: camSeq(t, [[0, { x: 460, y: 1120, z: 1.1 }], [L("T9") - 0.2, { x: 580, y: 1080, z: 1.02 }]], 0.5),
    world: (
      <g>
        <Kitchen time="evening" frame={t * FPS} lids={false} />
        <g transform={`translate(${LOOKS3.reduce((k, a) => k + (t > a ? 10 * Math.exp(-(t - a) * 7) : 0), 0)} 0)`}><Clock x={640} y={470} s={1.25 + LOOKS3.reduce((k, a) => k + (t > a ? 0.35 * Math.exp(-(t - a) * 6) : 0), 0)} h={5} m={(t - L("M10")) * 5} /></g>
        {/* Mitu peeks round the door frame */}
        <rect x={905} y={420} width={400} height={1200} fill="#5a4668" stroke={INK} strokeWidth={9} />
        {A(t, "mitu", { x: 990 + (1 - ramp(t, L("T9") - 0.3, L("T9") + 0.1)) * 260, y: 1700, s: 1.05, face: "sly", gaze: -1, mute: true, pose: POSES.down })}
        <path d="M905 400 V1620" stroke={INK} strokeWidth={44} /><path d="M905 400 V1620" stroke="#a8683a" strokeWidth={28} />
        {A(t, "ma", { x: 300, y: 1760, s: 1.25, face: looking ? "shock" : t < LE("M10") + 0.2 ? "angry" : "flat", gaze: looking ? 1 : 0, pose: { l: [-60, -236], le: [-150, -230], r: [170, -290 - lift * 50], re: [180, -220] } })}
        <Table y={1590} x={440} w={780} /><Ginger x={190} y={1556} s={0.95} /><Ginger x={735} y={1560} s={0.75} r={150} /><Mortar x={510} y={1570} s={1.25} lift={lift} />
      </g>
    ),
  };
};
const gingerClose = (t: number): Shot => {
  const lift = Math.abs(Math.sin(((t - L("M10") + 0.4) / 0.52) * Math.PI));
  return {
    cam: { ...MID, z: 1 + 0.06 * ramp(t, M.ada, M.pith) },
    world: (
      <g>
        <Sunburst a="#7fc48a" b="#92d29b" frame={t * FPS} cy={1100} />
        {/* what the ginger is for */}
        <g transform={`translate(540 640) scale(${pop(t, M.ada + 0.15, 10)})`}>
          <path d="M-330 40 Q-380 -190 -170 -220 Q-60 -330 100 -250 Q310 -270 330 -80 Q390 90 210 150 Q60 220 -110 160 Q-300 170 -330 40Z" fill="#fff" stroke={INK} strokeWidth={9} /><circle cx={-40} cy={250} r={34} fill="#fff" stroke={INK} strokeWidth={8} /><circle cx={-10} cy={330} r={20} fill="#fff" stroke={INK} strokeWidth={7} />
          <clipPath id="thb"><path d="M-330 40 Q-380 -190 -170 -220 Q-60 -330 100 -250 Q310 -270 330 -80 Q390 90 210 150 Q60 220 -110 160 Q-300 170 -330 40Z" /></clipPath>
          <g clipPath="url(#thb)">{A(t, "babaOffice", { x: -90, y: 330, s: 0.95, face: "happy", mute: true, pose: POSES.down })}</g><Cup at={[160, -20]} s={1.7} steam /><Heart x={250} y={-160} s={1.4 + wave(t, 6, 0.15)} />
        </g>
        <Table y={1640} w={1300} /><Ginger x={190} y={1590} s={1.5} /><Ginger x={890} y={1596} s={1.3} r={160} /><Mortar x={540} y={1610} s={2.5} lift={lift} />
      </g>
    ),
  };
};
const oneBack = (t: number): Shot => ({
  cam: { ...MID, z: 1 + 0.05 * ramp(t, M.pith, LE("T9")) },
  world: (
    <g>
      <Sunburst a="#5a7fd6" b="#6b8ee0" frame={t * FPS} cy={1250} />
      {A(t, "mitu", { x: 540, y: 2050, s: 1.75, face: "sad", gaze: wave(t, 2.4, 1), mute: true, pose: { l: [-60, -190], le: [-180, -220], r: [150, -330], re: [150, -230] }, front: <g transform="translate(-86 -190) rotate(-38)" stroke={INK} strokeLinecap="round"><rect x={-46} y={-17} width={92} height={34} rx={17} fill="#ffe0bd" strokeWidth={6} /><rect x={-16} y={-17} width={32} height={34} fill="#fff" strokeWidth={4} /></g> })}
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${250 + i * 290} ${640 + (i % 2) * 60 + wave(t + i, 3, 10)}) scale(${pop(t, M.pith + 0.7 + i * 0.35, 9)})`}><Impact x={0} y={0} s={0.62} q={0.1} /><g transform="rotate(-20) scale(1.5)" stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M-34 -26 Q0 -44 36 -26 Q46 4 32 30 H-30 Q-46 4 -34 -26Z" fill="#d89f68" /><path d="M-14 -34 V-6 M4 -36 V-6 M20 -32 V-6" /></g></g>)}
    </g>
  ),
});

// M11: he is back, hands behind him
const doorShot = (t: number): Shot => {
  const o = ramp(t, M.bell + 0.85, M.bell + 1.15);
  const hide = <g><Sandesh at={[-120, -250]} s={0.75} r={-14} /><g transform="translate(126 -236) rotate(12) scale(0.72)"><Porota at={[0, 0]} /></g></g>;
  const freeze = t > LE("M12") + 0.05;
  return {
    cam: t < M.bell + 1.0 ? { x: 560, y: 1120, z: 1.02 } : t < M.biryani ? { x: 520, y: 1140, z: 1.08 } : { x: 520, y: 1140, z: 1.1 + 0.08 * ramp(t, LE("M12"), LE("M12") + 1.1) },
    world: (
      <g>
        <FrontDoor open={o} outside={o > 0 && A(t, "babaOffice", { x: 680, y: 1600, s: 1.15, face: t > L("M12") ? "shock" : "sheepish", gaze: -1, mute: true, pose: { l: [-76, -196], le: [-150, -240], r: [76, -196], re: [150, -240] }, behind: hide })} />
        {o < 1 && [0, 1, 2].map((i) => { const q = ((t - M.bell) * 1.6 + i / 3) % 1; return <path key={i} d={`M${290 - q * 80} ${950 - q * 40} q-${26 + q * 20} ${70 + q * 40} 0 ${140 + q * 80}`} stroke={INK} strokeWidth={10} fill="none" opacity={t > M.bell ? 1 - q : 0} strokeLinecap="round" />; })}
        {A(t, "ma", { x: 215, y: 1800, s: 1.25, face: t > L("M12") - 0.1 ? "sly" : t < M.bell + 0.9 ? "flat" : "angry", gaze: 1, pose: t > L("M12") - 0.1 ? HIPS : { ...HIPS, r: [130, -330 + wave(t, 9, 14)], re: [170, -230] } })}
        {freeze && <g transform={`translate(${900 - ((t - LE("M12")) * 260)} 560)`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M-50 0 Q-10 -36 40 -8 L74 -16 L48 8 Q10 30 -50 0Z" fill="#3a3540" /><path d={`M-6 -10 Q-10 ${-60 + wave(t, 24, 50)} -46 ${-50 + wave(t, 24, 50)} Q-30 -16 -6 -10Z`} fill="#5b5563" /></g>}
      </g>
    ),
  };
};
// the insult itself: a plate of biryani with one cardamom in it, wearing his glasses
const biryani = (t: number): Shot => {
  const k = pop(t, M.biryani + 0.3, 9);
  return {
    cam: { ...MID, z: 1 + 0.07 * ramp(t, M.biryani, L("B5")) },
    world: (
      <g>
        <Sunburst a="#e0512f" b="#ee6a3f" frame={t * FPS} cy={1300} />
        <g stroke={INK} strokeLinejoin="round">
          <ellipse cx={540} cy={1600} rx={520} ry={120} fill="#fff" strokeWidth={11} /><ellipse cx={540} cy={1580} rx={420} ry={80} fill="#dfe6ec" strokeWidth={7} />
          <path d="M150 1570 Q230 1330 400 1290 Q540 1230 690 1290 Q860 1330 930 1570 Q540 1680 150 1570Z" fill="#f6b73c" strokeWidth={10} />
          {Array.from({ length: 60 }, (_, i) => { const u = (i * 0.618) % 1, v = (i * 0.755) % 1, x = 230 + u * 620, y = 1330 + v * 230; return Math.hypot((x - 540) / 380, (y - 1570) / 270) < 0.95 ? <path key={i} transform={`translate(${x} ${y}) rotate(${i * 47})`} d="M-15 0 H15" stroke={["#fff3c8", "#e8862e", "#fff"][i % 3]} strokeWidth={11} strokeLinecap="round" /> : null; })}
          <path d="M250 1500 q30 -90 110 -70 q60 30 20 90 q-70 40 -130 -20Z M740 1520 q0 -90 90 -80 q60 20 40 80 q-60 40 -130 0Z" fill="#a4552a" strokeWidth={8} />
        </g>
        <g transform={`translate(540 ${1340 - 60 * k}) scale(${k}) rotate(${wave(t, 7, 5)})`}>
          <Elach at={[0, -70]} s={4.2} />
          <g transform="translate(0 306) scale(1)">{[-32, 32].map((x) => <g key={x}><circle cx={x} cy={-446} r={24} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={x} cy={-442} r={9} fill={INK} /></g>)}<NoseGlasses /><path d="M-60 -484 L-26 -492 M60 -484 L26 -492" stroke={INK} strokeWidth={9} strokeLinecap="round" /></g>
        </g>
      </g>
    ),
  };
};
const cardamom = (t: number): Shot => ({
  cam: { ...MID, z: 1 + 0.14 * ramp(t, L("B5") - 0.1, LE("B5") + 0.4) },
  world: <g><Sunburst a="#49a37c" b="#59b38b" frame={t * FPS} cy={1250} />{A(t, "babaOffice", { x: 540, y: 2060, s: 1.95, face: "shock", pose: { l: [-66, -200], le: [-158, -232], r: [22, -262], re: [150, -230] } })}</g>,
});
const champion = (t: number): Shot => ({
  cam: { x: 540, y: 1000, z: 1.0 + 0.05 * ramp(t, L("T10"), LE("T10")) },
  world: (
    <g>
      <Sunburst a="#ffb52e" b="#ffcb5c" frame={t * FPS} cy={1250} />
      <g stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d="M250 1640 H830 V2300 H250Z" fill="#e8434f" /><path d="M210 1600 H870 V1660 H210Z" fill="#fff" /></g>
      <text x={540} y={1790} textAnchor="middle" fontSize={130} fontWeight={700} fill="#fff" fontFamily={HIND}>১</text>
      <g transform={`translate(0 ${-Math.abs(wave(t, 7, 40))})`}>{A(t, "ma", { x: 540, y: 1610, s: 1.45, face: "happy", mute: true, pose: { l: [-168, -420], le: [-158, -300], r: [130, -440], re: [170, -310] }, front: <Trophy at={[140, -500]} s={1.15} r={8} /> })}</g>
      <Confetti t={t} />
    </g>
  ),
});

// the peace offering, on its own screen: each thing pops into his hand as its name lands
const gift = (t: number): Shot => {
  const q = t - M.gift, box = pop(t, M.gift + 0.4, 10), plate = pop(t, M.gift + 1.0, 10);
  const word = (at: number): React.CSSProperties => ({ display: "inline-block", transform: `scale(${pop(t, M.gift + at, 10)})` });
  return {
    cam: { ...MID, z: 1 + 0.05 * ramp(q, 0, 3) },
    world: (
      <g>
        <Sunburst a="#ff9d8a" b="#ffb09e" frame={t * FPS} cx={540} cy={1250} />
        {A(t, "babaOffice", { x: 540, y: 1850, s: 1.75, face: q > 1.1 ? "happy" : "smile", gaze: q < 1 ? -1 : 1, mute: true, pose: { l: [-128, -262], le: [-172, -214], r: [128, -300], re: [176, -220] }, front: (
          <>
            <g transform={`translate(-112 -262) scale(${box * 1.05})`}><Sandesh at={[0, 0]} /></g>
            <g transform={`translate(128 -330) scale(${plate})`}><Porota at={[0, 0]} />{[-34, 0, 34].map((x, i) => <path key={x} d={`M${x} ${-46 + wave(t + i, 5, 4)} q-14 -20 0 -38 q14 -18 0 -36`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>
          </>
        ) })}
      </g>
    ),
    over: (
      <div style={{ position: "absolute", top: 235, width: 1080, textAlign: "center", fontWeight: 700, lineHeight: 1.22, transform: "rotate(-2deg)" }}>
        <div style={{ fontSize: 104, transform: `scale(${pop(t, M.gift + 0.05, 12)})`, ...outlined("#fff", 22) }}>মায়ের পছন্দের</div>
        <div style={{ fontSize: 136, ...outlined("#ffd62e", 26) }}><span style={word(0.4)}>সন্দেশ</span> <span style={{ ...word(0.85), fontSize: 92, ...outlined("#fff", 22) }}>আর</span></div>
        <div style={{ fontSize: 136, ...outlined("#ffd62e", 26) }}><span style={word(1.0)}>গরম পরোটা</span></div>
      </div>
    ),
  };
};
// B6, M13: the soft part
const peace = (t: number): Shot => {
  const show = 1, soft = t > L("M13") - 0.15, tray = t > M.nao - 0.25;
  const m = ramp(t, L("B6") + 1.6, L("B6") + 2.0) * (1 - ramp(t, LE("B6"), LE("B6") + 0.3));
  return {
    cam: soft ? camSeq(t, [[0, { x: 480, y: 1160, z: 1.1 }], [M.nao - 0.35, { x: 545, y: 1160, z: 1.03 }]], 0.5) : camSeq(t, [[0, { x: 575, y: 1160, z: 1.06 }], [L("B6") + 1.6, { x: 550, y: 1140, z: 1.02 }]], 0.6),
    world: (
      <g>
        <Living time="evening" frame={t * FPS} fan={false} />
        {A(t, "mitu", { x: 545, y: 1500, s: 0.86, face: m > 0.5 ? "sheepish" : "smile", gaze: soft ? -1 : 1, mute: true, ...TWOPHONE() })}
        {A(t, "ma", { x: 235, y: 1790, s: 1.22, face: tray ? "smile" : soft ? "sheepish" : t > L("B6") + 1.2 ? "smile" : "flat", gaze: tray ? 1 : -1, pose: tray ? TRAY : t > L("B6") + 1.2 && !soft ? { l: [-66, -200], le: [-158, -232], r: [30, -350], re: [150, -250] } : HIPS, front: tray ? <TeaTray at={[0, -220]} s={pop(t, M.nao - 0.25, 11)} /> : undefined })}
        {A(t, "babaOffice", { x: 850, y: 1790, s: 1.22, face: t > L("M13") ? "happy" : "smile", gaze: -1, pose: { l: [-104, -224], le: [-160, -230], r: [104, -300], re: [160, -230] }, front: <g transform={`scale(${show})`} style={{ transformOrigin: "0px -250px" }}><Sandesh at={[-62, -238]} s={0.86} /><g transform="translate(104 -326) scale(0.78)"><Porota at={[0, 0]} /></g></g> })}
        {tray && [0, 1, 2].map((i) => { const q = ((t - M.nao) * 0.5 + i / 3) % 1; return <Heart key={i} x={480 + i * 70 + wave(t + i, 4, 18)} y={1080 - q * 330} s={1.3} o={1 - q} />; })}
      </g>
    ),
  };
};

// B7, T11: three on a sofa. THE END? No
const table = (t: number, cups: number, pieces: number) => (
  <g>
    <Table y={1700} x={540} w={700} cloth="#fff" />
    <Cup at={[330, 1664 - cups]} s={1.1} steam /><Cup at={[750, 1664 - cups]} s={1.1} steam />
    <ellipse cx={540} cy={1690} rx={120} ry={20} fill="#fff" stroke={INK} strokeWidth={7} />{Array.from({ length: pieces }, (_, i) => <Piece key={i} at={[490 + i * 50, 1664]} />)}
  </g>
);
const sofaThree = (t: number): Shot => {
  const a = t < L("T11") - 0.55;
  const sip = ramp(t, L("B7") - 0.75, L("B7") - 0.45) * (1 - ramp(t, L("B7") - 0.3, L("B7") - 0.05));
  const bite = t > L("T11") - 0.5;
  const wide = { x: 540, y: 1180, z: 1.02 };
  return {
    cam: a ? camSeq(t, [[0, { x: 560, y: 1190, z: 1.05 }], [LE("B7") + 0.1, wide]], 0.4) : { x: 540, y: 1200, z: 1.02 + 0.12 * ramp(t, L("T11") - 0.4, M.moteo) },
    world: (
      <g>
        <Living time="evening" frame={t * FPS} />
        <Sofa at={[540, 1600]} w={1010} />
        {Sit(t, "ma", { x: 235, y: 1600, s: 1.06, face: "smile", gaze: 1, pose: POSES.hold })}
        {Sit(t, "babaOffice", { x: 850, y: 1600, s: 1.06, face: "happy", gaze: -1, pose: { l: [-66, -200], le: [-158, -232], r: [60 - sip * 20, -270 - sip * 80], re: [160, -230] }, front: <Cup at={[66 - sip * 20, -290 - sip * 80]} s={0.9} steam /> })}
        {Sit(t, "mitu", { x: 540, y: 1610, s: 1.0, face: "happy", mute: true, pose: bite ? { ...EAT, l: [-112, -300], le: [-140, -214] } : { l: [-112, -300], le: [-140, -214], r: [66, -200], re: [150, -232] }, front: <><Phone at={[-104, -330]} r={-10} />{bite && t < L("T11") + 0.6 && <Piece at={[40, -366]} s={1.1} />}</> })}
        {table(t, 0, bite ? 1 : 2)}
        {[0, 1, 2, 3].map((i) => { const q = (t * 0.45 + i / 4) % 1; return <Heart key={i} x={300 + i * 160 + wave(t + i, 3, 20)} y={1010 - q * 420} s={1.5} o={1 - q} />; })}
      </g>
    ),
  };
};
const theEnd = (t: number): Shot => {
  const broken = t >= M.moteo, q = t - M.moteo;
  const shards: [string, number, number][] = [["M60 520 L560 520 L430 880 L60 760Z", -1, -0.4], ["M560 520 L1020 520 L1020 800 L600 900 L430 880Z", 1, -0.5], ["M60 760 L430 880 L360 1300 L60 1300Z", -1, 0.4], ["M430 880 L600 900 L720 1300 L360 1300Z", 0.1, 0.7], ["M600 900 L1020 800 L1020 1300 L720 1300Z", 1, 0.5]];
  const card = <g stroke={INK} strokeLinejoin="round"><rect x={60} y={520} width={960} height={780} rx={44} fill="#ff8fb3" strokeWidth={12} /><rect x={104} y={564} width={872} height={692} rx={30} fill="none" stroke="#fff" strokeWidth={9} /><path d="M540 1235 C200 995 250 715 420 715 Q510 715 540 805 Q570 715 660 715 C830 715 880 995 540 1235Z" fill="#e8434f" strokeWidth={10} /><text x={540} y={668} textAnchor="middle" fontSize={84} fontWeight={600} fill="#9c3558" stroke="none" fontFamily={HIND}>সমাপ্ত</text><text x={540} y={1190} textAnchor="middle" fontSize={620} fontWeight={700} fill="#ffd62e" stroke={INK} strokeWidth={44} paintOrder="stroke" fontFamily={HIND}>?</text></g>;
  return {
    cam: { x: 540 + (broken ? wave(t, 80, 20) * Math.exp(-q * 6) : 0), y: 960, z: 1 },
    world: (
      <g>
        {broken ? <g>{[0].map(() => <Sunburst key={0} a="#33284f" b="#42345f" frame={t * FPS} cy={1300} />)}{A(t, "mitu", { x: 540, y: 2040, s: 1.6, face: "sheepish", gaze: wave(t, 9, 1), mute: true, pose: { l: [-150, -340 + wave(t, 16, 10)], le: [-160, -240], r: [150, -340 - wave(t, 16, 10)], re: [160, -240] } })}</g>
          : <Sunburst a="#ffc3d6" b="#ffd6e3" frame={t * FPS} cy={910} />}
        {!broken ? <g transform={`translate(540 910) scale(${0.8 + 0.2 * pop(t, L("T11") + 0.65, 10)}) translate(-540 -910)`}>{card}</g>
          : q < 1.1 && shards.map(([d, dx, dy], i) => <g key={i} transform={`translate(${dx * q * 900} ${dy * q * 700 + q * q * 5200}) rotate(${dx * q * 60} 540 910)`}><clipPath id={`sh${i}`}><path d={d} /></clipPath><g clipPath={`url(#sh${i})`}>{card}</g><path d={d} fill="none" stroke="#fff" strokeWidth={8} /></g>)}
      </g>
    ),
  };
};

// M14, B8: two heads turn. The allies
const TH = LE("T11") + 0.45;
const theTurn = (t: number): Shot => {
  const g = ramp(t, TH + 0.15, TH + 0.75);
  return {
    cam: { x: 540, y: 1180, z: 1.02 + 0.08 * g },
    world: (
      <g>
        <Living time="evening" frame={t * FPS} fan={false} />
        <rect x={-400} y={-400} width={1880} height={2600} fill="#2a1a4a" opacity={0.35 * g} />
        <Sofa at={[540, 1600]} w={1010} />
        {A(t, "mitu", { x: 540, y: 1560 - Math.abs(wave(t, 5, 10)) * (1 - g), s: 0.98, face: g > 0.6 ? "shock" : "sheepish", gaze: g > 0.6 ? 0 : 1, mute: true, pose: { l: [-112, -240], le: [-150, -290], r: [112, -240], re: [150, -290] } })}
        {Sit(t, "ma", { x: 215, y: 1600, s: 1.1, face: g > 0.5 ? "glare" : "flat", gaze: -1 + 2 * g, mute: true, pose: POSES.hold })}
        {Sit(t, "babaOffice", { x: 870, y: 1600, s: 1.1, face: g > 0.5 ? "glare" : "flat", gaze: 1 - 2 * g, mute: true, pose: POSES.hold })}
        {table(t, 60 * (1 - ramp(t, TH - 0.12, TH)), 0)}
      </g>
    ),
  };
};
const nobabzadi = (t: number): Shot => ({
  cam: camSeq(t, [[0, { x: 470, y: 1090, z: 1.1 }], [M.sara - 0.05, { x: 560, y: 1160, z: 1.1 }]], 0.4),
  world: (
    <g>
      <Living time="evening" frame={t * FPS} fan={false} />
      {A(t, "mitu", { x: 800, y: 1780, s: 1.0, face: "sheepish", gaze: -1, mute: true, pose: POSES.hold })}
      {A(t, "ma", { x: 320, y: 1800, s: 1.35, face: "glare", gaze: 1, ...khuntiUp(t, 18, 15) })}
    </g>
  ),
});
const wetTowel = (t: number): Shot => ({
  cam: { x: 540, y: 1180, z: 1.1 + 0.08 * ramp(t, M.bheja, LE("M14")) },
  world: (
    <g>
      <Bedroom time="evening" />
      <g stroke={INK} strokeLinejoin="round" strokeWidth={8}><ellipse cx={560} cy={1420} rx={280} ry={52} fill="#4fa9c9" stroke="none" /><path d="M300 1330 Q360 1250 470 1290 Q560 1220 660 1280 Q800 1260 820 1360 Q790 1470 640 1440 Q540 1490 440 1440 Q310 1450 300 1330Z" fill="#ff8a4a" /><path d="M360 1330 Q470 1370 540 1310 Q650 1370 760 1330 M400 1400 Q520 1420 700 1390" fill="none" stroke="#fff" strokeWidth={12} /></g>
      {Array.from({ length: 6 }, (_, i) => { const q = (t * 1.3 + i / 6) % 1; return <path key={i} transform={`translate(${330 + i * 92} ${1540 + q * 170}) scale(1.5)`} d="M0 -20 Q17 5 0 14 Q-17 5 0 -20Z" fill="#7fd4ff" stroke={INK} strokeWidth={4} opacity={1 - q * 0.6} />; })}
      {[0, 1, 2].map((i) => <path key={i} d={`M${420 + i * 120} ${1200 - i % 2 * 20} q-24 -40 0 -80 q24 -40 0 -80`} stroke="#6d8f4a" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 5 + i)} />)}
    </g>
  ),
});
const pleading = (t: number): Shot => ({
  cam: { x: 560, y: 1180, z: 1.14 },
  world: (
    <g>
      <Living time="evening" frame={t * FPS} fan={false} />
      {A(t, "mitu", { x: 340, y: 1790, s: 1.16, face: "sad", gaze: 1, mute: true, pose: { l: [-14, -270], le: [-140, -220], r: [14, -270], re: [140, -220] } })}
      {A(t, "babaOffice", { x: 800, y: 1790, s: 1.24, face: t < LE("M14") + 0.6 ? "flat" : "glare", gaze: -1, pose: HIPS })}
      <Sparkle x={270} y={1230} s={0.9 + wave(t, 7, 0.2)} /><Sparkle x={420} y={1220} s={0.8 - wave(t, 7, 0.2)} />
    </g>
  ),
});
const allNight = (t: number): Shot => {
  const f = t > M.fan - 0.08;
  return f
    ? { cam: { x: 540, y: 1010, z: 1.25 }, world: <g><rect x={-400} y={-500} width={1880} height={3000} fill="#4a4a86" /><path d="M-400 1450 H1480 V2500 H-400Z" fill="#37376b" stroke={INK} strokeWidth={9} /><Fan x={540} y={560} s={1.5} frame={t * FPS * 1.5} />{[0, 1, 2].map((i) => <path key={i} d={`M${240 + i * 260} ${700 + ((t * 300 + i * 90) % 260)} q40 60 0 120`} stroke="#c9d2ff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} />)}<Sofa at={[540, 1600]} w={700} /><path d="M380 1400 Q540 1370 700 1400 L720 1490 H360Z" fill="#ffd45e" stroke={INK} strokeWidth={8} /></g> }
    : {
      cam: { x: 540, y: 960, z: 1.02 + 0.05 * ramp(t, M.kal, M.fan) },
      world: (
        <g>
          <rect x={-400} y={-500} width={1880} height={3000} fill="#1c2656" /><circle cx={850} cy={330} r={74} fill="#fff3c0" stroke={INK} strokeWidth={8} />{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={((i * 0.618) % 1) * 1080} cy={-40 + ((i * 0.7548 + (i % 3) * 0.31) % 1) * 560} r={4 + (i % 3) * 2} fill="#fff" />)}
          <rect x={120} y={560} width={840} height={1010} fill="#e8b98a" stroke={INK} strokeWidth={11} /><rect x={380} y={820} width={320} height={750} fill="#7a4f33" stroke={INK} strokeWidth={9} /><circle cx={650} cy={1210} r={16} fill="#ffd23c" stroke={INK} strokeWidth={5} />
          <circle cx={540} cy={730} r={330} fill="#ffe46b" opacity={0.35 + 0.06 * Math.sin(t * 14)} /><path d="M540 560 V660" stroke={INK} strokeWidth={10} /><circle cx={540} cy={710} r={56} fill="#fff6b0" stroke={INK} strokeWidth={9} /><path d="M508 664 h64" stroke={INK} strokeWidth={22} />
          <path d="M60 1290 H1020 M60 1570 H1020" stroke={INK} strokeWidth={36} /><path d="M60 1290 H1020 M60 1570 H1020" stroke="#6fbf8f" strokeWidth={20} />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${90 + i * 75} 1300 V1560`} stroke={INK} strokeWidth={22} />)}{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${90 + i * 75} 1310 V1550`} stroke="#6fbf8f" strokeWidth={10} />)}<rect x={-400} y={1588} width={1880} height={800} fill="#121a40" />
        </g>
      ),
    };
};
const billShot = (t: number): Shot => ({
  cam: { x: 540, y: 1080, z: 1.02 + 0.06 * ramp(t, M.bill, LE("B8")) },
  world: (
    <g>
      <Sunburst a="#2f9e8f" b="#3fae9f" frame={t * FPS} cy={1250} />
      {A(t, "babaOffice", { x: 460, y: 1930, s: 1.55, face: "glare", gaze: 1, pose: { l: [-66, -200], le: [-158, -232], r: [196, -430], re: [186, -300] } })}
      <Bill x={810} y={1240} s={1.35} len={90 + 560 * ramp(t, M.bill, M.bill + 0.5)} />
    </g>
  ),
});

// M15, B9, M16+B10: the evidence
const court = (t: number): Shot => {
  const slam = (k: string) => { const at = L(k) - 0.06; return { k: ramp(t, at - 0.16, at), on: t > at - 0.16 }; };
  const items: [string, number, (y: number) => React.ReactNode][] = [["M15", 250, (y) => <SugarJar at={[250, y - 66]} s={1.0} />], ["B9", 545, (y) => <Charger at={[540, y - 80]} s={1.1} />], ["M16", 840, (y) => <MudSandals at={[840, y - 74]} s={1.0} />]];
  const n = items.filter(([k]) => t > L(k) - 0.06).length;
  const shake = items.reduce((s, [k]) => { const q = t - L(k) + 0.06; return q > 0 ? s + Math.sin(q * 80) * 18 * Math.exp(-q * 9) : s; }, 0);
  const size = 1.0 - items.reduce((s, [k]) => s + 0.2 * ramp(t, L(k), L(k) + 0.25), 0);
  return {
    cam: { x: 540, y: 1100 + shake, z: 1.02 + 0.02 * n },
    world: (
      <g>
        <rect x={-400} y={-500} width={1880} height={3000} fill="#7a4a34" />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-300 + i * 170} -500 V2400`} stroke="#6a3d2a" strokeWidth={16} />)}
        <path d="M-400 -500 H1480 V640 Q540 860 -400 640Z" fill="#3a2540" opacity={0.35} />
        <g transform="translate(540 560)" stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"><path d="M0 -130 V90 M-60 90 H60" stroke={INK} strokeWidth={26} /><path d="M0 -130 V90 M-60 90 H60" stroke="#ffd23c" strokeWidth={11} /><g transform={`rotate(${wave(t, 3, 8)} 0 -110)`}><path d="M-180 -110 H180" strokeWidth={24} /><path d="M-180 -110 H180" stroke="#ffd23c" strokeWidth={10} />{[-180, 180].map((x) => <g key={x}><path d={`M${x} -110 L${x - 56} 10 M${x} -110 L${x + 56} 10`} strokeWidth={6} /><path d={`M${x - 70} 10 H${x + 70} Q${x} 66 ${x - 70} 10Z`} fill="#ffd23c" /></g>)}</g></g>
        {A(t, "ma", { x: 255, y: 1530, s: 1.18, face: "glare", gaze: 1, ...khuntiUp(t, 12, 14) })}
        {A(t, "babaOffice", { x: 840, y: 1530, s: 1.18, face: "glare", gaze: -1, pose: { ...POINT_L, l: [-206, -330 + wave(t, 13, 10)] } })}
        <rect x={-60} y={1430} width={1200} height={640} fill="#a8683a" stroke={INK} strokeWidth={11} /><rect x={-60} y={1400} width={1200} height={56} fill="#c98a4a" stroke={INK} strokeWidth={10} />
        {items.map(([k, , draw]) => { const s = slam(k); return s.on && <g key={k}>{draw(1405 - (1 - s.k) * 700)}</g>; })}
        {A(t, "mitu", { x: 540, y: 1830, s: size, face: n > 1 ? "shock" : "sheepish", mute: true, pose: POSES.hold })}
      </g>
    ),
  };
};
// T12: always the same accused
const mugshot = (t: number): Shot => {
  const me = t > M.amiE - 0.05;
  const flash = [M.ghure, M.asami + 0.15].reduce((s, a) => (t > a ? s + 0.8 * Math.exp(-(t - a) * 12) : s), 0);
  return {
    cam: me ? { x: 540, y: 1130, z: 1.35 } : { x: 540, y: 1060, z: 1.02 + 0.06 * ramp(t, L("T12"), M.amiE) },
    world: (
      <g>
        <rect x={-400} y={-500} width={1880} height={3000} fill="#cfd6dd" />{Array.from({ length: 12 }, (_, i) => <g key={i}><path d={`M-400 ${340 + i * 125} H1480`} stroke={i % 2 ? "#aab4be" : "#7f8b97"} strokeWidth={i % 2 ? 6 : 10} /></g>)}
        {!me && [["চিনি", 210, <SugarJar key="a" at={[210, 620]} s={1.25} />], ["চাদর", 540, <Charger key="b" at={[540, 610]} s={1.15} />], ["সিঁড়ি", 870, <MudSandals key="c" at={[870, 620]} s={1.15} />]].map(([, x, el], i) => <g key={i} transform={`translate(${x} 610) scale(${pop(t, L("T12") + 0.1 + i * 0.35, 10)}) translate(${-(x as number)} -610)`}><rect x={(x as number) - 150} y={440} width={300} height={350} rx={18} fill="#fff" stroke={INK} strokeWidth={9} />{el as React.ReactNode}</g>)}
        {!me && [210, 540, 870].map((x, i) => t > L("T12") + 0.5 + i * 0.35 && <path key={x} d={`M${x} 800 Q${x} 940 540 ${1010}`} stroke="#d5202e" strokeWidth={14} strokeDasharray="30 22" fill="none" strokeLinecap="round" />)}
        {A(t, "mitu", { x: 540, y: 1900, s: 1.45, face: me ? "sad" : "flat", mute: true, gaze: me ? 0 : wave(t, 4, 1), pose: { l: [-130, -240], le: [-160, -200], r: [130, -240], re: [160, -200] }, front: <g transform="translate(0 -210)"><rect x={-140} y={-58} width={280} height={120} rx={8} fill="#2b2a35" stroke={INK} strokeWidth={7} /><text y={24} textAnchor="middle" fontSize={82} fontWeight={700} fill="#fff" fontFamily={HIND}>আসামি</text></g> })}
      </g>
    ),
    over: <AbsoluteFill style={{ background: "#fff", opacity: Math.min(1, flash) }} />,
  };
};
// B11, M17: finally, a team
/** what he means by "all day": the phone in one hand, the laptop in front */
const allDay = (t: number): Shot => ({
  cam: { ...MID, z: 1 + 0.06 * ramp(t, L("B11"), L("B11") + 2.3) },
  world: (
    <g>
      <Sunburst a="#3f7fc4" b="#4f8fd2" frame={t * FPS} cy={1200} />
      {A(t, "mitu", { x: 540, y: 1960, s: 1.7, face: "happy", gaze: wave(t, 7, 1), mute: true, pose: { l: [-60, -200 + wave(t, 26, 8)], le: [-160, -220], r: [130, -330 + wave(t, 9, 6)], re: [150, -220] }, front: <Phone at={[132, -356 + wave(t, 9, 6)]} r={10} /> })}
      <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d="M250 1470 H760 L800 1760 H210Z" fill="#b9c2cc" /><circle cx={505} cy={1610} r={30} fill="#fff" strokeWidth={7} /><rect x={170} y={1750} width={670} height={44} rx={16} fill="#8d98a5" /></g>
      {[0, 1, 2, 3].map((i) => { const q = (t * 0.7 + i / 4) % 1; return <g key={i} transform={`translate(${170 + i * 245 + wave(t + i, 3, 20)} ${1150 - q * 620}) scale(${1.1 + 0.3 * (i % 2)})`} opacity={1 - q * q}>{i % 2 ? <Heart x={0} y={0} s={2.2} /> : <g stroke={INK} strokeWidth={7} strokeLinejoin="round"><path d="M-56 -40 H56 V30 H-10 L-34 56 V30 H-56Z" fill="#fff" />{[-26, 0, 26].map((x) => <circle key={x} cx={x} cy={-5} r={7} fill={INK} stroke="none" />)}</g>}</g>; })}
    </g>
  ),
});
const team = (t: number): Shot => {
  const both = t > M.ja - 0.15, ma = t > L("M17") - 0.1;
  const p: Pose = both ? { l: [-66, -200], le: [-158, -232], r: [206, -370 + wave(t, 12, 10)], re: [150, -290] } : HIPS;
  return {
    cam: camSeq(t, [[0, { x: 570, y: 1160, z: 1.02 }], [L("M17") - 0.15, { x: 540, y: 1160, z: 1.06 }]], 0.4),
    world: (
      <g>
        <Living time="evening" frame={t * FPS} fan={false} />
        {A(t, "babaOffice", { x: 730, y: 1790, s: 1.25, face: "angry", gaze: ma && !both ? -1 : 1, pose: both ? p : { l: [-66, -200], le: [-158, -232], r: [120, -400 + wave(t, 9, 12)], re: [180, -270] } })}
        {A(t, "ma", { x: 300, y: 1790, s: 1.25, face: ma ? (both ? "angry" : "happy") : "flat", gaze: 1, pose: ma && !both ? POSES.chest : p })}
        {ma && [0, 1, 2].map((i) => { const q = ((t - L("M17")) * 0.6 + i / 3) % 1; return <Heart key={i} x={500 + wave(t + i, 4, 22)} y={1090 - q * 360} s={1.7} o={1 - q} />; })}
      </g>
    ),
  };
};

// T13, B12, M18: the sacrificial goat washes up, and round two begins
const sink = (t: number): Shot => {
  const stop = t > L("B12") - 0.45, war = t > L("M18") - 0.1;
  const slip = Math.max(0, t - LE("M18") - 0.2);
  const eat = !stop ? wave(t, 6, 14) : 0;
  return {
    cam: camSeq(t, [[0, { x: 540, y: 1130, z: 1.02 }], [M.boli - 0.5, { x: 540, y: 1180, z: 1.16 }], [L("B12") - 0.5, { x: 540, y: 1000, z: 1.1 }]], 0.5),
    world: (
      <g>
        <Kitchen time="night" frame={t * FPS} lids={false} stove={0.01} />
        {A(t, "ma", { x: 235, y: 1390, s: 1.0, face: war ? "glare" : stop ? "flat" : "happy", gaze: 1, pose: war ? { l: [-66, -200], le: [-158, -232], r: [160, -340 + wave(t, 16, 14)], re: [160, -250] } : { l: [-66, -200], le: [-158, -232], r: [50, -340 + eat], re: [150, -250] }, front: !stop ? <Piece at={[48, -356 + eat]} s={0.9} /> : undefined })}
        {A(t, "babaOffice", { x: 850, y: 1390, s: 1.0, face: war ? "shock" : stop ? "angry" : "happy", gaze: -1, pose: stop && !war ? { ...POINT_L, l: [-150, -230], le: [-150, -200] } : { l: [-50, -340 - eat], le: [-150, -250], r: [66, -200], re: [158, -232] }, front: !stop ? <Piece at={[-48, -356 - eat]} s={0.9} /> : undefined })}
        <g stroke={INK} strokeWidth={7}><path d="M400 1130 H690 M430 1140 V1420 M660 1140 V1420" strokeWidth={0} /><ellipse cx={545} cy={1106} rx={130} ry={22} fill="#fff" /></g>
        {!stop && <Piece at={[545, 1080]} s={1.0} />}
        {stop && [0, 1, 2].map((i) => <circle key={i} cx={500 + i * 44} cy={1102 + (i % 2) * 6} r={6} fill="#c98f4a" />)}
        {A(t, "mitu", { x: 540, y: 1950, s: 1.18, face: slip > 0 ? "shock" : stop ? "sheepish" : "sad", gaze: stop ? wave(t, 7, 1) : 0, mute: true, pose: slip > 0 ? POSES.raise : { l: [-70, -236 + wave(t, 9, 14)], le: [-150, -240], r: [70, -236 - wave(t, 9, 14)], re: [150, -240] }, front: <>{slip === 0 && <Cup at={[wave(t, 9, 14), -270]} s={1.05} />}</> })}
        {slip > 0 && slip < 0.42 && <Cup at={[560 + slip * 260, 1560 - slip * 900 + slip * slip * 2600]} s={1.3} r={slip * 600} />}
        <rect x={-60} y={1690} width={1200} height={500} fill="#dfe6ec" stroke={INK} strokeWidth={11} /><rect x={-60} y={1662} width={1200} height={50} fill="#fff" stroke={INK} strokeWidth={10} />
        <Foam x={540} y={1665} s={1.25} frame={t * FPS} />{[0, 1, 2].map((i) => <Cup key={i} at={[930, 1626 - i * 54]} s={1.0} />)}{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={160} cy={1650 - i * 17} rx={100} ry={18} fill="#fff" stroke={INK} strokeWidth={6} />)}
      </g>
    ),
  };
};

const AV: React.FC<{ id: string; t: number; who: Who; x: number; y: number; r: number; face: CharProps["face"]; bg: string; s: number; gaze?: number; front?: React.ReactNode }> = ({ id, t, who, x, y, r, face, bg, s, gaze, front }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} />
    <g clipPath={`url(#${id})`}>{A(t, who, { x: 0, y: r * 0.16 + 428 * r * 0.0058, s: r * 0.0058, face, gaze, mute: true, front })}</g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={10} />
  </g>
);
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return { cam: MID, world: faceOff(t, 0) }; // back to the first frame: the loop
  const a = LE("M18") + 0.95;
  return {
    cam: MID,
    world: (
      <g>
        <Sunburst a="#5b3a8a" b="#6b489c" frame={t * FPS} cy={1130} />
        <AV id="avm" t={t} who="ma" x={230} y={850 + wave(t, 2, 8)} r={165} face="glare" gaze={1} bg="#ffc3a8" s={pop(t, a + 0.1, 11)} />
        <AV id="avb" t={t} who="babaOffice" x={850} y={850 - wave(t, 2, 8)} r={165} face="glare" gaze={-1} bg="#ffe08a" s={pop(t, a + 0.2, 11)} />
        <AV id="avt" t={t} who="mitu" x={540} y={1230} r={270} face="sad" gaze={wave(t, 3, 1)} bg="#cdeee6" s={pop(t, a + 0.3, 10)} />
      </g>
    ),
    over: (
      <>
        <div style={{ position: "absolute", top: 250, width: 1080, textAlign: "center", fontSize: 122, fontWeight: 700, lineHeight: 1.22, transform: `rotate(-3deg) scale(${pop(t, a, 9)})`, ...outlined("#fff", 24) }}>আপনার বাসার<br /><span style={outlined("#ffd62e", 24)}>বলির পাঁঠা</span> কে?</div>
        <div style={{ position: "absolute", top: 1690, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 72, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে লিখুন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [V0, wake], [LE("T1") + 0.35, tvShow], [M.case1 - 0.08, tea], [L("M1") - 0.12, tea], [L("B2") - 0.5, sheetCase], [L("M2") - 0.12, sheetCase], [L("M3") - 0.5, stairCase],
  [BLAME, blameHer], [L("T3") - 0.4, ghee], [L("B4") - 0.25, upbringing], [L("M4") - 0.1, whatDidYouSay], [L("T4") - 0.25, escape], [M.maBasay - 0.06, maAtHome], [M.ami - 0.06, withinReach],
  [L("M5") - 0.35, orders], [L("T5") - 0.2, lidTalk], [L("M6") - 0.12, lidTalk], [L("T6") - 0.12, lidTalk], [L("M7") - 0.12, lidTalk], [M.thas, slap],
  [L("T7") - 0.2, quiet], [L("T8") - 0.25, behindCurtain], [L("M10") - 0.5, gingerWork], [M.ada - 0.08, gingerClose], [M.pith - 0.08, oneBack],
  [M.bell - 0.15, doorShot], [M.biryani - 0.08, biryani], [L("B5") - 0.12, cardamom], [L("M12") - 0.15, doorShot], [L("T10") - 0.35, champion],
  [M.gift, gift], [L("B6") - 0.4, peace], [L("M13") - 0.15, peace], [L("B7") - 0.85, sofaThree], [L("T11") + 0.6, theEnd], [LE("T11") + 0.25, theTurn], [L("M14") - 0.12, nobabzadi], [M.bheja - 0.08, wetTowel],
  [LE("M14") + 0.12, pleading], [M.kal - 0.08, allNight], [M.fan - 0.08, allNight], [M.bill - 0.08, billShot], [L("M15") - 0.35, court], [L("T12") - 0.3, mugshot], [L("B11") - 0.35, allDay], [L("B11") + 2.35, team],
  [L("T13") - 0.55, sink], [LE("M18") + 0.9, endCard],
];

/* ---------- overlay text ---------- */
function outlined(fill: string, stroke: number): React.CSSProperties {
  return { color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" };
}
const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const s = pop(t, w.a - 0.03, w.soft ? 14 : 9);
  const shake = w.soft ? 0 : Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  const two = w.text.includes("\n");
  const size = two ? 142 : w.text.length < 9 ? 250 : 168;
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 200, width: 1080, height: 520, background: "radial-gradient(ellipse 60% 50% at 50% 50%, #0b0f2499 0%, #0b0f2444 55%, transparent 80%)" }} />
      <div style={{ position: "absolute", top: 450, left: 10, width: 1060, textAlign: "center", whiteSpace: "pre-line", fontSize: size, lineHeight: 1.18, fontWeight: 700, transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${interpolate(s, [0, 1], [w.soft ? 0.88 : 1.3, 1])})`, ...outlined("#fff", 24) }}>
        {w.text.split(/(\*[^*]+\*)/).map((p, i) => <span key={i} style={p.startsWith("*") ? outlined("#ffd62e", 24) : undefined}>{p.replace(/\*/g, "")}</span>)}
      </div>
    </>
  );
};

/** shots framed for the full height; every other shot is lifted so the people stand higher, over less empty wall */
const AS_DRAWN: ((t: number) => Shot)[] = [hook, wake, tvShow, gingerClose, biryani, gift, allDay, theEnd, allNight, endCard];

export const BabaMaVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const idx = SHOTS.reduce((best, [a], i) => (t >= a ? i : best), 0);
  const [a0, make] = SHOTS[idx];
  const shot = make(t);
  const cam = AS_DRAWN.includes(make) ? shot.cam : { ...shot.cam, y: shot.cam.y + 110 };
  const tagS = shot.tag && SHOTS[idx - 1]?.[1] !== make ? pop(t, a0 + 0.05) * (1 - ramp(t, a0 + 2.2, a0 + 2.5)) : 0;
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#1a2048" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 ${960 + DROP}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{shot.world}</g>
      </svg>
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #1a1a3040" }} />
      {tagS > 0 && <div style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) rotate(-2deg) scale(${tagS})`, background: "#ffd53d", color: INK, fontSize: 84, fontWeight: 700, padding: "6px 44px 16px", borderRadius: 60, border: `8px solid ${INK}`, whiteSpace: "nowrap", boxShadow: "0 10px 0 #0003" }}>{shot.tag}</div>}
      {shot.over}
      <BigWords t={t} />
      {a0 > 0 && t - a0 < 0.08 && <AbsoluteFill style={{ background: "#fff", opacity: 0.35 * (1 - (t - a0) / 0.08) }} />}
      <Audio src={staticFile("babama/mix.wav")} />
    </AbsoluteFill>
  );
};
