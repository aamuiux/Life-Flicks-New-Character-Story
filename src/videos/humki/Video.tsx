// "মায়ের হুমকি", script v3: Ma finds every lost thing, and the guilt that goes with it; then she is away for one night.
// All timing comes from story/mayer_humki/build.py (timing.json). Earlier versions: Video_v1.tsx.bak, Video_v2.tsx.bak.
// Clues, never mentioned: each time she is called Ma leaves a cup of tea behind (chest, fridge, window); the "চিনি" jar holds salt.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Look, Pose, POSES } from "../dorji/chars";
import { Heart, Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { FrontDoor, Kitchen, Lap, Table, Wall, Window } from "../babama/set";
import { Briefcase, MituKit, OfficeKit } from "../babama/chars";
import { CHOKH, Cushion, Handbag, MaKit, Sofa, TalkingEyes } from "../chokh/chars";
import { Cup, LowTable, Quilt, Room } from "../chokh/set";
import { HUMKI, HumkiPhone, Scissors } from "./chars";
import { Chest, DrawerTop, Garment, Hall, Hand, MaShadow, Note } from "./set";
import { Bubble, CHILI, Doll, Fridge, Jar, Keys, Mishti, Rolling, SALT, Smoke, Sock, SUGAR, Tin, TrouserChair, TURMERIC, TwoFeet, Wallet } from "./props";
import { Lamp, ShadowWall, ThreatText } from "./Thumb";
import timing from "./timing.json";

const FPS = 60;
export const HUMKI_FRAMES = timing.total;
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

type Line = { k: string; who: string; a: number; b: number };
const LN = timing.lines as Line[];
const LK: Record<string, Line> = Object.fromEntries(LN.map((l) => [l.k, l]));
const L = (k: string) => LK[k].a;
const LE = (k: string) => LK[k].b;
const envAt = (t: number) => timing.env[Math.floor(t * FPS)] ?? 0;
const mouthOf = (t: number, who: string) => (LN.some((l) => l.who === who && t >= l.a && t < l.b) ? envAt(t) : 0);

type Cam = { x: number; y: number; z: number };
type Shot = { cam: Cam; world: React.ReactNode; over?: React.ReactNode };
const camSeq = (t: number, keys: [number, Cam][], d = 0.5): Cam => {
  let c = keys[0][1];
  for (const [at, k] of keys.slice(1)) { const q = ramp(t, at, at + d); c = { x: c.x + (k.x - c.x) * q, y: c.y + (k.y - c.y) * q, z: c.z + (k.z - c.z) * q }; }
  return c;
};
const MID: Cam = { x: 540, y: 960, z: 1 };
const push = (t: number, a: number, b: number, k = 0.06): Cam => ({ ...MID, z: 1 + k * lin(t, a, b) });

/* ---------- cast ---------- */
type Who = "mitu" | "ma" | "baba";
const SEED: Record<Who, number> = { mitu: 1, baba: 2, ma: 3 };
type AP = Omit<CharProps, "frame" | "mouth" | "look"> & { mute?: boolean; open?: number; look?: Look; kit?: React.ReactNode };
/** a character with its kit; talks by itself when its line is on (`mute` for the narrator's voice-over) */
const A = (t: number, who: Who, { mute, open, front, look, kit, ...p }: AP) => {
  const m = open ?? (mute ? 0 : mouthOf(t, who));
  return <Char seed={SEED[who]} {...p} look={look ?? HUMKI[who]} frame={t * FPS} mouth={m} front={<>{kit ?? (who === "mitu" ? <MituKit /> : who === "ma" ? <MaKit /> : null)}{front}</>} />;
};
const LAPS: Partial<Record<Who, { cloth: string; hem?: string; w: number; feet: string }>> = {
  mitu: { cloth: "#ffd45e", w: 78, feet: "#ff8fb3" }, baba: { cloth: "#3b6fc9", w: 80, feet: HUMKI.baba.skin }, ma: { cloth: "#d23a78", hem: "#ffd34d", w: 92, feet: "#5b4334" },
};
const Sit = (t: number, who: Who, p: AP & { s: number }) => {
  const id = `sit${who}${Math.round(p.x)}`;
  return (
    <g>
      <clipPath id={id}><rect x={p.x - 700} y={p.y - 1300} width={1400} height={1300 - 108 * p.s} /></clipPath>
      <g clipPath={`url(#${id})`}>{A(t, who, { ...p, y: p.y + 48 * p.s })}</g>
      <Lap x={p.x} y={p.y} s={p.s} {...LAPS[who]!} />
    </g>
  );
};

const FINGER: Pose = { l: [-66, -200], le: [-158, -232], r: [150, -410], re: [172, -290] };
const Finger: React.FC = () => <g strokeLinecap="round"><path d="M150 -424 V-458" stroke={INK} strokeWidth={26} /><path d="M150 -424 V-458" stroke={HUMKI.ma.skin} strokeWidth={13} /></g>;
const Sweat = ({ t, x, y, n = 4, w = 200 }: { t: number; x: number; y: number; n?: number; w?: number }) => <g>{Array.from({ length: n }, (_, i) => { const q = (t * 1.3 + i / n) % 1; return <path key={i} transform={`translate(${x - w / 2 + (i * w) / (n - 1)} ${y + q * 90}) scale(1.35)`} d="M0 -20 Q17 5 0 14 Q-17 5 0 -20Z" fill="#7fd4ff" stroke={INK} strokeWidth={5} opacity={1 - q * 0.7} />; })}</g>;
const Burst: React.FC<{ a: string; b: string; t: number; cy?: number }> = ({ a, b, t, cy = 1250 }) => <Sunburst a={a} b={b} frame={t * FPS} cy={cy} />;
const Notes: React.FC<{ t: number; x: number; y: number; n?: number; up?: number; w?: number; s?: number; c?: string }> = ({ t, x, y, n = 4, up = 380, w = 260, s = 1.4, c }) => <g>{Array.from({ length: n }, (_, i) => { const q = (t * 0.55 + i / n) % 1; return <g key={i} opacity={q > 0.8 ? (1 - q) * 5 : Math.min(1, q * 8)}><Note x={x + Math.sin(q * 5 + i * 2.1) * w * 0.4 + ((i % 3) - 1) * w * 0.4} y={y - q * up} s={s} two={i % 2 === 0} r={wave(t + i, 4, 14)} c={c ?? ["#ffd62e", "#ff7ba8", "#8ff0d0"][i % 3]} /></g>; })}</g>;

/* ---------- shots ---------- */
// HOOK: the cover itself, Ma's shadow swelling on the three hits, then the scissors run from her shadow
const V0 = L("T1") - 0.1;
const hook = (t: number): Shot => {
  const k = HITS.reduce((s, h, i) => (t >= h ? s + [0.7, 0.8, 1.4][i] * Math.exp(-(t - h) * 9) : s), 0);
  const back = 1, n = HITS.filter((h) => t >= h).length;
  const run = lin(t, M.run + 0.1, M.run + 1.55), jump = lin(t, M.run + 1.5, M.run + 1.95), lie = t > M.shoy, sneak = t > M.phire;
  const out = lin(t, M.phire + 0.1, M.phire + 0.4), away = lin(t, M.phire + 0.4, M.khoj + 0.1);
  if (t < V0) return {
    cam: { x: 540 + Math.sin(t * 95) * 10 * k, y: 960 + DROP + Math.cos(t * 80) * 10 * k, z: 1.02 + 0.03 * k },
    world: <ShadowWall t={t} k={k} grow={0.93 + 0.03 * pop(t, HITS[1] - 0.05, 9) + 0.05 * pop(t, HITS[2] - 0.05, 9)} />,
    over: <><AbsoluteFill style={{ background: "#fff", opacity: t >= HITS[2] ? 0.45 * Math.exp(-(t - HITS[2]) * 9) : 0 }} /><svg style={{ position: "absolute", inset: 0 }} width={1080} height={1920} viewBox="0 0 1080 1920"><ThreatText s={1 + 0.05 * k} /></svg></>,
  };
  const shX = 300 + 330 * run - 60, gone = ramp(t, M.shoy + 0.25, M.phire - 0.1);
  const x = run < 1 || !lie ? 330 + 350 * run + 110 * jump : 790 - 150 * out - 900 * away;
  const y = !lie ? 1700 - 340 * jump - Math.sin(jump * Math.PI) * 200 : 1360 + 340 * out - Math.sin(out * Math.PI) * 160;
  return {
    cam: { x: 330 + 210 * back + Math.sin(t * 95) * 10 * k, y: 1440 - 200 * back + Math.cos(t * 80) * 10 * k, z: (2.0 + 0.08 * n) * (1 - back) + 1.02 * back + 0.06 * k },
    world: (
      <g>
        <Hall alna={false} />
        <defs><Lamp id="hooklamp" cy={900} /></defs>
        <rect x={-400} y={-500} width={1880} height={3000} fill="#2a2466" opacity={0.42 * (1 - gone)} />
        <rect x={-400} y={-500} width={1880} height={3000} fill="url(#hooklamp)" opacity={0.88 * (1 - gone)} />
        {/* the shadow grows on the wall with every hit */}
        <MaShadow x={shX + 60 * (1 - back)} y={1420 + 60 * back} s={(0.62 + 0.13 * n) + 1.05 * back} o={0.92 * (1 - gone)} c="#1d1438" />
        <Chest x={800} y={1760} s={0.98} open={lie && !sneak ? 1 - ramp(t, M.shoy + 0.15, M.shoy + 0.4) * 0.75 : 1} inside={lie && !sneak && <Scissors at={[95, 6]} s={0.62} r={-90} plain />} />
        {(!lie || sneak) && <g><Scissors at={[x, y - (t < M.run ? hop(t, 34, 5) : 0)]} s={t < M.run ? 1.35 : 1.25} r={jump > 0 && !lie ? -80 * jump : 0} walk={(run > 0 && run < 1) || away > 0 ? wave(t, 34, 26) : wave(t, 40, 3)} gx={sneak ? 0.8 : t < M.run ? -0.7 : 0.6} gy={t < M.run ? -0.7 : 0} sweat={!sneak} flip={sneak && away > 0} /></g>}
        {run > 0 && run < 1 && [0, 1, 2].map((i) => { const q = (t * 3 + i / 3) % 1; return <circle key={i} cx={x - 80 - q * 90} cy={1690 - q * 30} r={24 * (1 - q)} fill="#fff" stroke={INK} strokeWidth={5} opacity={1 - q} />; })}
      </g>
    ),
  };
};
// setup: the scissors are not there
const search = (t: number): Shot => {
  const d = wave(t, 15, 16), up = t > L("T2") && t < L("T2") + 1.3;
  return {
    cam: { x: 520, y: 1160, z: 1.06 + 0.05 * lin(t, M.khoj, M.tinbar) },
    world: (
      <g>
        <Hall alna={false} />
        <Chest x={680} y={1780} s={1.12} open={1} inside={<g>{[[-90, "#ff7ba8", 20], [30, "#6d7fe0", -30], [120, "#ffd34d", 12]].map(([x, c, r], i) => <g key={i} transform={`translate(${(x as number) + d} -6) rotate(${(r as number) + d}) scale(0.62)`}><Garment c={c as string} pants={i === 1} /></g>)}</g>} />
        {A(t, "mitu", { x: 285, y: 1800, s: 1.22, tilt: up ? 0 : 14, face: up ? "shock" : "flat", gaze: up ? 0 : 1, pose: up ? { l: [-150, -330], le: [-160, -230], r: [150, -330], re: [160, -230] } : { l: [110 + d, -270], le: [10, -210], r: [205 - d, -270], re: [160, -220] } })}
        {!up && [0, 1, 2].map((i) => { const q = (t * 1.1 + i / 3) % 1; return <g key={i} transform={`translate(${640 - i * 110 - q * 260} ${1300 - Math.sin(q * Math.PI) * 420 + q * 160}) rotate(${q * 300 + i * 80}) scale(0.95)`}><Garment c={["#68b95a", "#ffb62e", "#9b6bd1"][i]} pants={i === 1} /></g>; })}
      </g>
    ),
  };
};
const emptyDrawer = (t: number): Shot => ({
  cam: push(t, M.tinbar, LE("T2") + 0.2, 0.08),
  world: <DrawerTop missing><g transform={`translate(${250 + wave(t, 11, 90)} ${1640 + wave(t, 7, 24)}) rotate(-62) scale(1.05)`}><Hand skin={HUMKI.mitu.skin} sleeve="#ff7f5c" /></g></DrawerTop>,
});
const threat = (t: number): Shot => {
  const k = Math.exp(-Math.max(0, t - M.khobor) * 7) * (t > M.khobor ? 1 : 0);
  return {
    cam: { ...MID, x: 540 + wave(t, 90, 14) * k, z: 1.02 + 0.1 * lin(t, L("M1"), LE("M1")) + 0.05 * k },
    world: (
      <g>
        <Burst a="#e0523a" b="#ea6549" t={t} cy={1000} />
        {A(t, "ma", { x: 520, y: 1920, s: 1.85, face: "angry", tilt: wave(t, 9, 2), pose: { ...FINGER, r: [150, -410 + wave(t, 12, 10)] }, front: <g transform={`translate(0 ${wave(t, 12, 10)})`}><Finger /></g> })}
      </g>
    ),
  };
};
const found = (t: number): Shot => {
  const o = ramp(t, M.eta - 0.05, M.eta + 0.35), k = pop(t, M.eta + 0.35, 8);
  return {
    cam: { ...MID, z: 1 + 0.06 * lin(t, M.eta, M.chokh) },
    world: (
      <g>
        <DrawerTop><Scissors at={[770, 990]} s={2.1} r={-90} plain />{k > 0 && [[420, 760], [840, 780], [650, 1200], [330, 1090]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={(1.7 + wave(t + i, 9, 0.4)) * k} />)}</DrawerTop>
        {/* the drawer front she pulls with one finger */}
        <g transform={`translate(0 ${-1050 + 1050 * o})`} stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-60} y={-360} width={1200} height={1850} fill="#c98a55" opacity={1 - o} /><rect x={20} y={1490} width={1040} height={150} rx={18} fill="#c98a55" /><circle cx={540} cy={1565} r={40} fill="#ffd34d" /></g>
        <g transform={`translate(${860} ${1800 - 60 * o}) rotate(-138)`}><Hand point bangles /></g>
      </g>
    ),
  };
};
const swear = (t: number): Shot => {
  const w = t > LE("T3") + 0.3;
  return {
    cam: push(t, L("T3"), LE("T3") + 1),
    world: (
      <g>
        <Burst a="#3f86d8" b="#5297e4" t={t} />
        {A(t, "mitu", { x: 500, y: 1950, s: 1.75, face: w ? "sheepish" : "shock", gaze: w ? 1 : 0, pose: { l: [18, -262], le: [-140, -200], r: [150, -350], re: [165, -230] }, front: w ? <g><Scissors at={[156, -250]} s={0.7} gx={-0.9} /></g> : <Scissors at={[156, -250]} s={0.7} plain /> })}
      </g>
    ),
  };
};
// Ma in the kitchen: her first cup of tea is ready
const kitchen = (t: number): Shot => ({
  cam: { x: 540, y: 1130, z: 1.06 + 0.04 * lin(t, M.ranna, L("M1")) },
  world: (
    <g>
      <KitchenJars t={t} />
      {A(t, "ma", { x: 560, y: 1800, s: 1.42, face: "happy", mute: true, tilt: wave(t, 5, 4), open: 0.25 + 0.2 * Math.sin(t * 9), pose: { l: [-60, -250], le: [-150, -215], r: [120, -330 + wave(t, 8, 8)], re: [160, -230] }, front: <g><Cup x={-62} y={-275} s={0.95} steam={t} /><g transform={`translate(124 ${-350 + wave(t, 8, 8)}) rotate(-34)`} stroke={INK} strokeLinejoin="round"><path d="M40 -4 H104" strokeWidth={18} /><path d="M-46 -40 H46 L36 36 H-36Z" fill="#c9ced8" strokeWidth={7} /></g><path d={`M82 -322 Q10 -330 -56 -300`} stroke="#b5682f" strokeWidth={11} fill="none" strokeLinecap="round" /></g> })}
      <Notes t={t} x={800} y={1050} n={3} up={300} w={240} />
    </g>
  ),
});
const maComes = (t: number): Shot => {
  const q = lin(t, M.asche, M.asche + 0.65), put = t > M.asche + 0.8, reach = ramp(t, M.asche + 0.5, M.asche + 0.8);
  return {
    cam: { x: 600, y: 1150, z: 1.0 },
    world: (
      <g>
        <Hall alna={false} />
        <Chest x={735} y={1780} s={0.95} open={0} />
        {put && <Cup x={590} y={1287} s={1.15} steam={t} />}
        {A(t, "mitu", { x: 965, y: 1830, s: 1.12, face: "sly", gaze: -1, mute: true, pose: { l: [40, -262], le: [-140, -210], r: [-34, -240], re: [140, -210] } })}
        {A(t, "ma", { x: -260 + 580 * q, y: 1800 - (q < 1 ? hop(t, 11, 20) : 0), s: 1.3, face: "angry", gaze: 1, mute: true, stride: q < 1 ? wave(t, 11, 14) : 0, pose: { l: [-66, -200], le: [-158, -232], r: [130 + 62 * reach, -300 - 76 * reach], re: [160, -230] }, front: put ? undefined : <Cup x={136 + 62 * reach} y={-322 - 74 * reach} s={0.88} steam={t} /> })}
      </g>
    ),
  };
};
const market = (t: number): Shot => ({
  cam: { x: 560, y: 1130, z: 1.1 + 0.05 * lin(t, M.chokh, LE("M2") + 0.4) },
  world: (
    <g>
      <Hall alna={false} />
      <Chest x={960} y={1660} s={0.8} open={0.2} /><Cup x={960} y={1246} s={1.1} steam={t} />
      {A(t, "ma", { x: 680, y: 1800, s: 1.36, face: "flat", gaze: -1, pose: { l: [-140, -330], le: [-165, -230], r: [66, -200], re: [158, -232] }, front: <Scissors at={[-146, -250]} s={0.62} plain /> })}
      {A(t, "mitu", { x: 270, y: 1800, s: 1.14, face: "shock", gaze: 1, mute: true, pose: t > M.chokh + 0.6 ? { l: [-78, -410], le: [-176, -300], r: [78, -410], re: [176, -300] } : POSES.down })}
    </g>
  ),
});
const Thread: React.FC<{ t: number }> = ({ t }) => { const d = `M-4 -120 q-40 40 6 70 q50 30 0 74 q-46 36 ${10 + wave(t, 3, 12)} 90 q30 22 ${20 + wave(t, 3, 20)} 60`; return <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={13} /><path d={d} stroke="#ff2f45" strokeWidth={6} /></g>; };
const thread = (t: number): Shot => ({
  cam: { ...MID, z: 1.0 + 0.14 * lin(t, M.suta, L("M10")) },
  world: (
    <g>
      <rect x={-400} y={-500} width={1880} height={3000} fill="#8fc1ea" /><circle cx={540} cy={960} r={720} fill="#a9d3f5" /><circle cx={540} cy={960} r={480} fill="#c8e4fa" />
      <g transform="translate(540 1200) scale(2.9)"><Scissors at={[0, 0]} plain /><Thread t={t} /></g>
      <g transform="translate(980 600) scale(-1.35 1.35) rotate(0)"><g transform="translate(0 0)"><Hand bangles /></g></g>
    </g>
  ),
});
/** Ma does not shout: she only looks past মিতু */
const whoCut = (t: number): Shot => {
  const see = ramp(t, M.putul - 0.1, M.putul + 0.3), hide = ramp(t, M.putul + 0.5, M.putul + 0.95);
  return {
    cam: camSeq(t, [[0, { x: 330, y: 1130, z: 1.28 }], [M.putul - 0.15, { x: 600, y: 1150, z: 1.1 }]], 0.4),
    world: (
      <g>
        <Hall alna={false} />
        <LowTable x={870} y={1500} w={300} /><Doll at={[900 + wave(t, 40, 3) * see, 1494]} s={1.45} />
        {see > 0.5 && hide < 0.6 && [0, 1, 2].map((i) => <Sparkle key={i} x={[800, 985, 990][i]} y={[1200, 1230, 1400][i]} s={1.5 + wave(t + i, 9, 0.4)} />)}
        {A(t, "mitu", { x: 600 + 130 * hide, y: 1810, s: 1.14, face: "shock", gaze: see > 0.4 ? (hide > 0.5 ? -1 : 1) : -1, mute: true, pose: hide > 0.4 ? { l: [-150, -300], le: [-150, -240], r: [158, -300], re: [150, -240] } : POSES.down })}
        {A(t, "ma", { x: 270, y: 1810, s: 1.36, face: "glare", gaze: 1, tilt: 3, pose: { l: [-66, -200], le: [-158, -232], r: [120, -300], re: [160, -215] }, front: <g transform="translate(126 -290)"><Scissors at={[0, 40]} s={0.62} plain /><g transform="translate(0 40) scale(0.62)"><Thread t={t} /></g></g> })}
      </g>
    ),
  };
};
const fault = (t: number): Shot => ({
  cam: push(t, L("T4") - 0.1, M.khat),
  world: <g><Burst a="#2c8f9c" b="#3da0ad" t={t} />{A(t, "mitu", { x: 540, y: 1960, s: 1.75, face: t > M.dosh - 0.1 ? "sheepish" : "flat", gaze: -1, tilt: wave(t, 4, 3), pose: { l: [-66, -200], le: [-158, -232], r: [96, -235], re: [165, -220] }, front: <Doll at={[104, -168]} s={0.86} r={6} /> })}</g>,
});

// Baba's morning
const babaSearch = (t: number): Shot => {
  const d = wave(t, 13, 18);
  return {
    cam: { x: 540, y: 1100, z: 1.04 + 0.05 * lin(t, M.khat, LE("B1")) },
    world: (
      <g>
        <Hall alna={false} />
        <g transform={`rotate(${wave(t, 11, 1.5)} 540 1600)`}><Sofa at={[560, 1640]} w={860} /></g>
        {[0, 1, 2, 3, 4].map((i) => { const q = (t * 0.95 + i / 5) % 1, s = i % 2 ? 1 : -1; return <g key={i} transform={`translate(${540 + s * (120 + q * 520)} ${1420 - Math.sin(q * Math.PI) * 380 + q * 260}) rotate(${q * 300 * s + i * 70}) scale(1.0)`}>{i === 2 ? <Cushion s={0.8} /> : <Garment c={["#68b95a", "#ffb62e", "#fff", "#9b6bd1", "#6d7fe0"][i]} pants={i === 1} />}</g>; })}
        {A(t, "baba", { x: 540 + d, y: 1830, s: 1.4, face: "shock", gaze: Math.sign(d) || 1, tilt: d * 0.4, pose: { l: [-150, -380 + d], le: [-165, -270], r: [150, -380 - d], re: [165, -270] }, front: <SockOn /> })}
        {([["ba1", 235, 900], ["ba2", 540, 790], ["ba3", 835, 900]] as const).map(([k, x, y], i) => <Bubble key={k} x={x} y={y + wave(t + i, 3, 8)} s={pop(t, M[k], 9) * 0.95}>{i === 0 ? <Wallet s={1.05} r={-6} /> : i === 1 ? <Sock s={1.0} at={[-20, 0]} /> : <Keys s={0.95} at={[-10, -16]} />}</Bubble>)}
      </g>
    ),
  };
};
/** the red sock on one foot: there from his very first shot */
const SockOn: React.FC = () => <g stroke={INK} strokeLinejoin="round"><path d="M14 -34 H54 V-16 Q64 -14 62 2 H8 Q6 -14 14 -18Z" fill="#e8434f" strokeWidth={6} /><path d="M16 -26 H52" stroke="#fff" strokeWidth={5} /></g>;
const KitchenJars: React.FC<{ t: number; open?: boolean }> = ({ t }) => (
  <g>
    <Kitchen frame={t * FPS} lids={false} />
    {JARS.map(([label, c, lid, fs], i) => <Jar key={label} at={[508 + (i % 4) * 140, i < 4 ? 588 : 788]} s={0.66} label={label} c={c} lid={lid} fs={fs} />)}
  </g>
);
const JARS: [string, string, string, number][] = [["ডাল", "#f0b43a", "#68b95a", 72], ["চা", "#6b3f25", "#e8434f", 84], ["হলুদ", TURMERIC, "#9b6bd1", 66], ["মুড়ি", "#fff3d6", "#ffb62e", 68], ["চিনি", SALT, "#3b8fd0", 72], ["নুন", CHILI, "#68b95a", 76], ["মরিচ", "#b9793f", "#e8434f", 62], ["সুজি", SUGAR, "#ffb62e", 72]];
/** seen from behind: she never turns round */
const MaBack: React.FC = () => (
  <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-98 -312 Q0 -350 98 -312 L92 -196 H-92Z" fill="#ffb62e" strokeWidth={7} /><path d="M-100 -318 Q0 -350 96 -318 L30 -190 L-94 -190Z" fill="#d23a78" strokeWidth={7} />
    <path d="M-112 -392 C-150 -590 150 -590 112 -392 Q118 -300 60 -286 Q0 -270 -60 -286 Q-118 -300 -112 -392Z" fill="#d23a78" strokeWidth={8} /><path d="M-106 -352 Q-96 -304 -56 -298 Q0 -284 56 -298 Q96 -304 106 -352" stroke="#ffd34d" strokeWidth={13} fill="none" />
    <path d="M-40 -500 Q-60 -420 -44 -340 M36 -506 Q54 -420 40 -336" strokeWidth={4} opacity={0.45} fill="none" />
  </g>
);
const maRoti = (t: number): Shot => {
  const key = t > L("M12") - 0.2, r = wave(t, 9, 1), up = key ? ramp(t, L("M12") - 0.1, L("M12") + 0.2) : 0;
  return {
    cam: { x: 540, y: 1120, z: 1.08 + 0.04 * lin(t, key ? L("M12") - 0.2 : L("M11") - 0.1, key ? LE("M12") : M.pocket) },
    world: (
      <g>
        <KitchenJars t={t} />
        <Table y={1450} w={980} x={540} />
        <Cup x={880} y={1412} s={1.2} steam={t} />
        <g stroke={INK} strokeWidth={6}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={190} cy={1438 - i * 16} rx={96} ry={22} fill={i % 2 ? "#f7e3b8" : "#f0d49a"} />)}</g>
        <Rolling at={[540, 1440]} s={1.75} t={up > 0.3 ? 0 : t} />
        {A(t, "ma", { x: 540, y: 1840, s: 1.5, face: "flat", mute: true, tilt: r * 1.2, pose: { l: [-128, -262 + r * 12], le: [-168, -210], r: [128 + 34 * up, -262 + r * 12 * (1 - up) - 190 * up], re: [168, -210 - 50 * up] }, front: <g><MaBack />{up > 0.3 && <g transform="translate(164 -486)" strokeLinecap="round"><path d="M0 34 V-20" stroke={INK} strokeWidth={27} /><path d="M0 34 V-20" stroke={HUMKI.ma.skin} strokeWidth={13} /></g>}</g> })}
        {[0, 1].map((i) => { const a = envAt(t); return <path key={i} d={`M${710 + i * 44} ${1130 - i * 26} q${34 + i * 12} 56 0 ${112 + i * 52}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={Math.min(1, a * 1.5)} />; })}
      </g>
    ),
  };
};
const pocket = (t: number): Shot => ({
  cam: { ...MID, z: 1.08 + 0.1 * lin(t, M.pocket, M.sofa) },
  world: <g><Room bare plain /><TrouserChair at={[500, 1080]} s={1.5} peek={pop(t, M.pocket + 0.05, 9)} />{[0, 1, 2].map((i) => <Sparkle key={i} x={[440, 800, 820][i]} y={[590, 560, 800][i]} s={(1.8 + wave(t + i, 9, 0.4)) * pop(t, M.pocket + 0.1)} />)}</g>,
});
const underSofa = (t: number): Shot => {
  const k = pop(t, M.sofa + 0.05, 9);
  return {
    cam: { ...MID, y: 1050, z: 1.04 + 0.1 * lin(t, M.sofa, M.paye) },
    world: (
      <g>
        <Room bare plain />
        <g transform="translate(560 1330) scale(1.9)"><Sofa at={[0, 0]} w={620} /></g>
        <rect x={60} y={1330} width={1000} height={44} fill="#1d1a24" opacity={0.28} />
        <Sock at={[430 + 60 * k, 1420]} s={1.7} r={-84 + wave(t, 12, 5) * k} />
        {[0, 1, 2].map((i) => <circle key={i} cx={250 + i * 330} cy={1440 + (i % 2) * 40} r={16 + i * 5} fill="#c9b89a" stroke={INK} strokeWidth={5} />)}
      </g>
    ),
  };
};
const onFoot = (t: number): Shot => ({
  cam: { ...MID, y: 1060, z: 0.94 + 0.08 * lin(t, M.paye, L("M12")) },
  world: <g><Room bare plain /><TwoFeet wiggle={t} />{[0, 1].map((i) => <Sparkle key={i} x={[990, 560][i]} y={[1130, 1240][i]} s={2 + wave(t + i, 9, 0.4)} />)}</g>,
});
const fridgeOpen = (t: number): Shot => {
  const o = ramp(t, M.fridge + 0.25, M.fridge + 0.7);
  return {
    cam: camSeq(t, [[0, { x: 520, y: 1000, z: 1.0 }], [L("T5") + 0.25, { x: 535, y: 1010, z: 1.12 }]], 0.4),
    world: (
      <g>
        <Room bare plain />
        <Fridge at={[400, 1760]} s={1.28} open={o} />
        {o > 0.6 && [0, 1, 2].map((i) => <Sparkle key={i} x={[290, 500, 330][i]} y={[930, 925, 1060][i]} s={1.5 + wave(t + i, 9, 0.4)} />)}
        {A(t, "mitu", { x: 915, y: 1840, s: 1.12, face: o > 0.7 ? "shock" : "flat", gaze: -1, pose: { l: [-140, -340], le: [-160, -240], r: o > 0.7 ? [150, -380] : [112, -170], re: o > 0.7 ? [165, -270] : [130, -240] } })}
      </g>
    ),
  };
};
/** what is left of last night in Baba's moustache */
const Syrup: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={4} transform="translate(0 -396)"><path d={`M-36 -2 q8 -10 18 0 v${10 + wave(t, 3, 3)} q-5 10 -10 0 v-4 q-6 4 -8 -6Z`} fill="#ffd977" /><path d={`M14 -4 q12 -8 22 4 v${18 + wave(t, 2.4, 4)} q-6 11 -11 0 v-10 q-8 4 -11 -8Z`} fill="#ffd977" /><circle cx={44} cy={24} r={7} fill="#fff6e0" /></g>;
const maFridge = (t: number): Shot => {
  const q = lin(t, M.dhora, M.dhora + 0.5), put = t > M.dhora + 0.66, up = ramp(t, M.dhora + 0.4, M.dhora + 0.66);
  return {
    cam: { x: 545, y: 1110, z: 1.05 + 0.04 * lin(t, M.dhora, M.duita) },
    world: (
      <g>
        <Room bare plain />
        <Fridge at={[545, 1690]} s={0.74} open={0} onTop={put && <Cup x={60} y={-40} s={1.5} steam={t} />} />
        {A(t, "ma", { x: 1250 - 400 * q, y: 1810 - (q < 1 ? hop(t, 11, 18) : 0), s: 1.36, face: "glare", gaze: -1, stride: q < 1 ? wave(t, 11, 14) : 0, pose: { l: put ? [-66, -200] : [-140 - 20 * up, -330 - 230 * up], le: put ? [-158, -232] : [-165, -240 - 120 * up], r: [66, -200], re: [158, -232] }, front: put ? undefined : <Cup x={-146 - 20 * up} y={-352 - 230 * up} s={0.85} steam={t} /> })}
        {A(t, "baba", { x: 215, y: 1810, s: 1.34, face: "sheepish", gaze: 1, mute: true, pose: POSES.hold, front: <><Syrup t={t} /><SockOn /></> })}
      </g>
    ),
  };
};
const guilty = (t: number): Shot => ({
  cam: { ...MID, z: 1 + 0.08 * lin(t, M.duita, M.chukti) },
  world: <g><Burst a="#3f86d8" b="#5297e4" t={t} />{A(t, "baba", { x: 540, y: 1960, s: 1.8, face: "shock", gaze: wave(t, 5, 1), mute: true, pose: { l: [-112, -170], r: [30, -350], re: [150, -250] }, front: <Syrup t={t} /> })}<Sweat t={t} x={540} y={960} n={5} w={420} /></g>,
});

// the secret deal
const pact = (t: number): Shot => {
  const k = wave(t, 13, 14) * (t < L("T6") + 1.5 ? 1 : 0), b = pop(t, L("T6") + 1.75, 10);
  return {
    cam: camSeq(t, [[0, { x: 540, y: 1250, z: 1.24 }], [L("T6") + 1.4, { x: 540, y: 1150, z: 1.08 }]], 0.45),
    world: (
      <g>
        <Hall alna={false} />
        {b > 0 && <g transform={`translate(540 960) scale(${b * 0.82})`}><AV id="avn" t={t} who="ma" x={0} y={0} r={130} face="flat" bg="#ffe3a3" s={1} /><path d="M-104 104 L104 -104" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d="M-104 104 L104 -104" stroke="#e02f3c" strokeWidth={24} strokeLinecap="round" /></g>}
        {A(t, "baba", { x: 255, y: 1810, s: 1.34, face: "sly", gaze: 1, mute: true, tilt: 5, pose: { l: [-66, -200], le: [-158, -232], r: [216, -262 + k], re: [150, -205] }, front: <SockOn /> })}
        {A(t, "mitu", { x: 795, y: 1830, s: 1.2, face: "sly", gaze: -1, mute: true, tilt: -5, pose: { l: [-214, -308 + k], le: [-150, -230], r: [66, -200], re: [158, -232] } })}
      </g>
    ),
  };
};
const OFFICE: Look = { ...CHOKH.baba, legs: "#3b6fc9", lungi: true, sleeve: 1 };
const noPants = (t: number): Shot => ({
  cam: camSeq(t, [[0, { x: 540, y: 1080, z: 1.45 }], [L("T7") + 0.1, { x: 540, y: 1150, z: 1.2 }]], 0.35),
  world: (
    <g>
      <Burst a="#e2884a" b="#ea985c" t={t} cy={1200} />
      {A(t, "baba", { look: OFFICE, x: 540, y: 1790 - hop(t, 8, 16), s: 1.62, face: "smile", gaze: 0, mute: true, tilt: wave(t, 8, 3), stride: wave(t, 8, 12), pose: { l: [-66, -200], le: [-158, -232], r: [126, -190], re: [150, -260] }, front: <><OfficeKit /><Briefcase at={[128, -176]} s={1.0} /></> })}
    </g>
  ),
});
const BIGSHIRT: Look = { ...HUMKI.mitu, top: "#8fd8b6", trim: "#5fa98a", baggy: true, sleeve: 1 };
const MituHair: React.FC = () => <g><clipPath id="mhair"><rect x={-300} y={-800} width={600} height={466} /></clipPath><g clipPath="url(#mhair)"><MituKit /></g><path d="M-58 -338 L-8 -300 L-40 -276 L-74 -318Z M58 -338 L8 -300 L40 -276 L74 -318Z" fill="#a9e8ca" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>;
const hugeShirt = (t: number): Shot => ({
  cam: push(t, M.jama - 0.1, M.jay, 0.05),
  world: (
    <g>
      <Burst a="#7a5fc0" b="#8a70cd" t={t} cy={1200} />
      <ellipse cx={540} cy={1800} rx={420} ry={36} fill="#000" opacity={0.16} />
      {A(t, "mitu", { look: BIGSHIRT, kit: <MituHair />, x: 540, y: 1790, s: 1.7, face: t > LE("T7") ? "sheepish" : "flat", gaze: 0, mute: true, tilt: wave(t, 4, 3), pose: { l: [-176 + wave(t, 5, 12), -14], le: [-176, -190], r: [176 + wave(t, 5, 12), -14], re: [176, -190] } })}
    </g>
  ),
});

// jars
const Sill: React.FC<{ time?: "day" | "night" }> = ({ time = "day" }) => <g><Room bare plain /><Window x={560} y={850} w={330} h={370} time={time} curtain="#ff9a6b" /></g>;
const maLeaves = (t: number): Shot => {
  const put = t > M.jay + 0.5, up = ramp(t, M.jay + 0.1, M.jay + 0.45), go = lin(t, M.jay + 0.7, M.jay + 1.6), peek = ramp(t, M.jay + 1.0, M.jay + 1.35);
  return {
    cam: { x: 540, y: 1120, z: 1.04 },
    world: (
      <g>
        <Sill />
        {put && <Cup x={690} y={1184} s={1.15} steam={t} />}
        {A(t, "ma", { x: 480 + 900 * go, y: 1810 - (go > 0 ? hop(t, 14, 20) : 0), s: 1.36, face: "smile", gaze: 1, mute: true, stride: go > 0 ? wave(t, 14, 18) : 0, pose: put ? { l: [-112, -190], r: [120, -230], re: [150, -250] } : { l: [-66, -200], le: [-158, -232], r: [130 + 20 * up, -330 - 110 * up], re: [165, -250] }, front: put ? undefined : <Cup x={136 + 20 * up} y={-352 - 106 * up} s={0.85} steam={t} /> })}
        {A(t, "baba", { x: -260 + 360 * peek, y: 1800, s: 1.3, face: "sly", gaze: 1, mute: true, tilt: 10 * peek, pose: POSES.hold })}
        {A(t, "mitu", { x: -200 + 520 * peek, y: 1850, s: 1.12, face: "sly", gaze: 1, mute: true, tilt: 8 * peek, pose: POSES.hold })}
      </g>
    ),
  };
};
const jarHunt = (t: number): Shot => ({
  cam: camSeq(t, [[0, { x: 560, y: 1130, z: 1.05 }], [LE("B2") + 0.05, { x: 715, y: 850, z: 1.42 }]], 0.45),
  world: (
    <g>
      <KitchenJars t={t} />
      {A(t, "baba", { x: 330, y: 1810, s: 1.36, face: "smile", gaze: 1, tilt: wave(t, 5, 3), pose: { l: [-66, -200], le: [-158, -232], r: [150, -430 + wave(t, 7, 12)], re: [172, -300] } })}
      {A(t, "mitu", { x: 760, y: 1830, s: 1.18, face: "happy", gaze: -1, mute: true, pose: POSES.hipR })}
    </g>
  ),
});
const Tongue: React.FC = () => <path d="M-13 -374 Q0 -380 13 -374 V-352 Q0 -338 -13 -352Z" fill="#f0767c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
const taste = (t: number): Shot => {
  const hot = t > M.nuner - 0.05, burn = t > M.morich + 0.3, bad = t > M.nun + 0.05;
  const red: Look = { ...HUMKI.baba, skin: burn ? "#e2583c" : HUMKI.baba.skin };
  return {
    cam: { ...MID, x: 540 + (burn ? wave(t, 60, 7) : 0), z: 1.0 + 0.06 * lin(t, hot ? M.nuner : L("T8"), hot ? L("T9") : M.nuner) },
    world: (
      <g>
        <Burst a={hot ? "#2d6fae" : "#2f8f86"} b={hot ? "#3d80bf" : "#40a097"} t={t * (burn ? 4 : 1)} cy={1150} />
        {burn && [-1, 1].map((d) => <Smoke key={d} x={690 + d * 180} y={1150} d={d} t={t} />)}
        {A(t, "baba", { look: red, x: 690, y: 1950, s: 1.62, face: hot ? (burn ? "shock" : "flat") : bad ? "sad" : "happy", gaze: burn ? 0 : -1, mute: true, tilt: burn ? wave(t, 50, 4) : bad && !hot ? -8 : 0, open: burn ? 0.9 : 0, pose: burn ? POSES.headHold : { l: [-150, -300], le: [-160, -220], r: [66, -200], re: [158, -232] }, front: bad && !hot ? <Tongue /> : undefined })}
        <Jar at={[270, 1700]} s={1.75} label={hot ? "নুন" : "চিনি"} c={hot ? CHILI : SALT} fs={hot ? 78 : 72} open />
      </g>
    ),
  };
};
const tin = (t: number): Shot => {
  const o = ramp(t, L("T9") + 0.45, M.sui);
  return {
    cam: { x: 540, y: 1090, z: 1.03 + 0.05 * lin(t, L("T9"), M.ring) },
    world: (
      <g>
        <Burst a="#d9892e" b="#e29a45" t={t} cy={1200} />
        {A(t, "mitu", { x: 215, y: 1830, s: 1.36, face: o > 0.7 ? "flat" : "happy", gaze: 1, mute: true, tilt: o > 0.7 ? 8 : 0, pose: { l: [-112, -170], r: [150, -270], re: [160, -210] } })}
        <Tin at={[670, 1540]} s={1.12} open={o} />
      </g>
    ),
  };
};
const RingPhone: React.FC<{ t: number; on: boolean }> = ({ t, on }) => <g><LowTable x={540} y={1560} w={300} /><g transform={`rotate(${on ? wave(t, 60, 8) : 0} 540 1500)`}><HumkiPhone at={[540, 1470]} s={1.2} waves={on} /></g></g>;
const phoneRing = (t: number): Shot => {
  const talk = t > L("M14") - 0.2;
  return {
    cam: talk ? { x: 540, y: 1180, z: 1.14 + 0.08 * lin(t, L("M15"), LE("M15")) } : { x: 540, y: 1150, z: 1.06 },
    world: (
      <g>
        <KitchenJars t={t} />
        {A(t, "baba", { x: 230, y: 1810, s: 1.34, face: "shock", gaze: 1, mute: true, pose: { l: [-66, -200], le: [-158, -232], r: [110, -330], re: [160, -235] }, front: <Mishti at={[116, -362]} s={0.95} bite /> })}
        {A(t, "mitu", { x: 855, y: 1830, s: 1.18, face: "shock", gaze: -1, mute: true, pose: { l: [-60, -300], le: [-150, -230], r: [60, -300], re: [150, -230] } })}
        <RingPhone t={t} on={!talk || envAt(t) > 0.15} />
      </g>
    ),
  };
};
/** next door: she has not even put her handbag down */
const maPhone = (t: number): Shot => ({
  cam: push(t, L("M14") - 0.15, LE("M14") + 0.3, 0.07),
  world: (
    <g>
      <rect x={-400} y={-500} width={1880} height={3000} fill="#58a596" /><circle cx={540} cy={1150} r={800} fill="#6fb8a8" /><circle cx={540} cy={1150} r={540} fill="#93cfbf" />
      {A(t, "ma", { x: 520, y: 1960, s: 1.8, face: "smile", gaze: 0.6, tilt: 4, pose: { l: [-66, -200], le: [-158, -232], r: [116, -392], re: [178, -270] }, front: <g transform="translate(122 -420) rotate(6)" stroke={INK} strokeLinejoin="round"><rect x={-24} y={-48} width={48} height={92} rx={10} fill="#3b4a8c" strokeWidth={6} /><circle cx={-8} cy={-32} r={6} fill="#8fd0f0" strokeWidth={3} /><g transform="translate(-14 14)" fill={HUMKI.ma.skin} strokeWidth={5}>{[-14, 2, 18].map((y) => <rect key={y} x={-14} y={y} width={34} height={14} rx={7} />)}</g></g> })}
    </g>
  ),
});
const lookBack = (t: number): Shot => {
  const q = ramp(t, M.ghure + 0.25, M.ghure + 0.8);
  return {
    cam: camSeq(t, [[0, { x: 235, y: 1200, z: 1.5 }], [M.ghure + 0.35, { x: 545, y: 1130, z: 1.05 }]], 0.5),
    world: (
      <g>
        <Room bare plain />
        <Fridge at={[520, 1640]} s={0.86} open={1} keys={false} />
        {A(t, "baba", { x: 215, y: 1830, s: 1.3, face: "shock", gaze: q > 0.5 ? 1 : -0.6, tilt: 7 * q, mute: true, pose: { l: [-112, -170], r: [70, -345], re: [160, -240] }, front: <Mishti at={[76, -376]} s={0.95} bite /> })}
        {A(t, "mitu", { x: 900, y: 1850, s: 1.12, face: "shock", gaze: q > 0.5 ? -1 : 0.6, tilt: -7 * q, mute: true, pose: POSES.chest })}
      </g>
    ),
  };
};
const howSaw = (t: number): Shot => ({
  cam: push(t, L("B3") - 0.1, M.biday, 0.08),
  world: <g><Burst a="#b2453d" b="#c0554c" t={t} />{A(t, "baba", { x: 540, y: 1960, s: 1.78, face: "shock", gaze: wave(t, 7, 1), pose: { l: [-92, -390], le: [-176, -270], r: [130, -300], re: [168, -220] }, front: <Mishti at={[136, -334]} s={0.9} bite /> })}<Sweat t={t} x={540} y={980} n={4} w={360} /></g>,
});

// night
const NightWall: React.FC<{ lit?: number }> = ({ lit = 0 }) => <g><rect x={-400} y={-500} width={1880} height={3000} fill="#3b4a8c" />{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-180 + (i % 8) * 200 + (Math.floor(i / 8) % 2) * 100} cy={100 + Math.floor(i / 8) * 200} r={9} fill="#46559a" />)}{lit > 0 && <g opacity={lit}><circle cx={560} cy={1150} r={760} fill="#6a5c9c" /><circle cx={560} cy={1180} r={520} fill="#9c779f" /></g>}</g>;
const Bed: React.FC = () => <g stroke={INK} strokeLinejoin="round"><path d="M-200 1540 V1230 Q540 1110 1280 1230 V1540Z" fill="#8a4f2c" strokeWidth={10} /><path d="M-160 1520 V1268 Q540 1156 1240 1268 V1520Z" fill="#a8683a" strokeWidth={6} /></g>;
// Ma is away for one night
const HOME: [string, string, string] = ["#a9d3f5", "#86b9e6", "#bcdef8"];
/** the lost phone, seen from the back: its torch is on. The light leaves the top edge. */
const Mob: React.FC<{ x: number; y: number; s?: number; r?: number; on?: boolean; beam?: number }> = ({ x, y, s = 1, r = 0, on = true, beam = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeLinejoin="round">
    {beam > 0 && <g stroke="none"><path d={`M-16 -50 L${-beam * 0.42} ${-beam} H${beam * 0.42} L16 -50Z`} fill="#fff3a0" opacity={0.42} /><path d={`M-10 -50 L${-beam * 0.24} ${-beam} H${beam * 0.24} L10 -50Z`} fill="#fffbe0" opacity={0.5} /></g>}
    <rect x={-31} y={-58} width={62} height={116} rx={13} fill="#e8434f" strokeWidth={7} /><rect x={-20} y={-48} width={40} height={30} rx={9} fill="#2b2833" strokeWidth={4} />
    {on && <circle cy={-33} r={26} fill="#fff6b0" opacity={0.6} stroke="none" />}<circle cy={-33} r={9} fill={on ? "#fffde8" : "#8fd0f0"} strokeWidth={4} />
  </g>
);
const Grip: React.FC<{ x: number; y: number; skin: string; r?: number }> = ({ x, y, skin, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={INK} strokeWidth={5} fill={skin}>{[-20, -4, 12].map((k) => <rect key={k} x={-24} y={k} width={38} height={15} rx={7} />)}</g>;
const maGoes = (t: number): Shot => {
  const go = ramp(t, M.matro - 0.9, M.matro + 0.1), open = 1 - ramp(t, M.bondho, M.bondho + 0.5), shut = t > M.bondho + 0.55, w = wave(t, 11, 22);
  return {
    cam: { x: 550, y: 1085, z: 1.02 + 0.05 * lin(t, M.biday, M.khushi) },
    world: (
      <g>
        <FrontDoor open={open} time="evening" wall={HOME} outside={A(t, "ma", { x: 600 + 420 * go, y: 1590 - (go > 0 && go < 1 ? hop(t, 13, 12) : 0), s: 1.2, face: "smile", gaze: go > 0 ? 1 : wave(t, 4, 0.8), mute: true, stride: go > 0 ? wave(t, 13, 14) : 0, pose: { ...FINGER, l: [-112, -190], le: [-130, -240], r: [150, -410 + wave(t, 12, 10) * (1 - go)] }, front: <><Handbag at={[-116, -170]} s={0.95} />{go < 1 && <g transform={`translate(0 ${wave(t, 12, 10) * (1 - go)})`}><Finger /></g>}</> })} />
        {A(t, "baba", { x: 205, y: 1880, s: 1.3, face: shut ? "sly" : "smile", gaze: 1, mute: true, pose: shut ? POSES.hipR : { l: [-112, -170], r: [140 + w, -420], re: [165, -290] } })}
        {A(t, "mitu", { x: 915, y: 1910, s: 1.1, face: shut ? "sly" : "smile", gaze: -1, mute: true, pose: shut ? POSES.hipR : { l: [-140 - w, -410], le: [-165, -285], r: [112, -170] } })}
      </g>
    ),
  };
};
const highFive = (t: number): Shot => {
  const u = ramp(t, M.khushi, M.khushi + 0.35), j = t > M.khushi + 0.35 ? hop(t - M.khushi - 0.35, 8, 46) : 0, k = pop(t, M.khushi + 0.33, 8);
  return {
    cam: { ...MID, z: 1 + 0.05 * lin(t, M.khushi, M.khoja) },
    world: (
      <g>
        <Burst a="#f0a92e" b="#f7ba48" t={t} cy={980} />
        {A(t, "baba", { x: 285, y: 1900 - j, s: 1.62, face: "happy", mute: true, tilt: 5, pose: { l: [-150, -330 - 60 * u], le: [-165, -240], r: [150, -300 - 130 * u], re: [150, -240] } })}
        {A(t, "mitu", { x: 795, y: 1900 - j * 1.2, s: 1.45, face: "happy", mute: true, tilt: -5, pose: { l: [-172, -320 - 162 * u], le: [-160, -250], r: [150, -330 - 60 * u], re: [165, -240] } })}
        {k > 0 && Array.from({ length: 22 }, (_, i) => { const a = i * 2.399, q = Math.min(1, (t - M.khushi - 0.33) / 1.1), d = (200 + (i % 5) * 95) * Math.sqrt(q); return <rect key={i} x={-15} y={-9} width={30} height={18} rx={4} transform={`translate(${535 + Math.cos(a) * d} ${1090 + Math.sin(a) * d + q * q * 260}) rotate(${i * 47 + t * 220})`} fill={["#e8434f", "#3b8fd0", "#68b95a", "#fff", "#ff7ba8"][i % 5]} stroke={INK} strokeWidth={5} />; })}
      </g>
    ),
  };
};
const Mess: React.FC = () => <g>{([[215, 1790, "#68b95a", 14, 0], [900, 1830, "#ffb62e", -18, 1], [930, 1500, "#ff7ba8", 24, 0]] as const).map(([x, y, c, r, p]) => <g key={y} transform={`translate(${x} ${y}) rotate(${r}) scale(1.05)`}><Garment c={c} pants={p === 1} /></g>)}</g>;
/** he looks under the sofa for his phone, by the light of his phone */
const torchHunt = (t: number): Shot => {
  const d = t < M.torch ? wave(t, 6, 7) : wave(t, 2, 3);
  return {
    cam: camSeq(t, [[0, { x: 540, y: 1140, z: 1.08 }], [M.torch, { x: 555, y: 1215, z: 1.32 }]], 0.6),
    world: (
      <g>
        <Room bare time="night" /><rect x={-400} y={-500} width={1880} height={3000} fill="#1f2358" opacity={0.42} />
        <Sofa at={[800, 1610]} w={640} /><ellipse cx={800} cy={1624} rx={330} ry={34} fill="#141433" opacity={0.7} />
        <Mess />
        {A(t, "mitu", { x: 850, y: 1590, s: 1.12, face: "flat", gaze: -1, mute: true, pose: { l: [-66, -200], le: [-150, -232], r: [36, -318], re: [140, -232] } })}
        <g><Sofa at={[800, 1610]} w={640} /></g>
        {Sit(t, "baba", { x: 300, y: 1790, s: 1.36, face: "sad", gaze: 1, tilt: 12 + d, pose: { l: [-104, -130], le: [-150, -220], r: [200, -210 + d], re: [140, -235] } })}
        <Mob x={594} y={1553 + d * 1.36} r={98} s={1.25} beam={330} /><Grip x={572} y={1553 + d * 1.36} skin={HUMKI.baba.skin} r={98} />
        {t > M.torch + 0.4 && [0, 1, 2].map((i) => <Sparkle key={i} x={[540, 640, 668][i]} y={[1462, 1448, 1640][i]} s={(1.2 + wave(t + i, 9, 0.3)) * pop(t, M.torch + 0.4 + i * 0.1)} />)}
      </g>
    ),
  };
};
/** the pact is over: she takes that very phone out of his hand */
const pactOver = (t: number): Shot => {
  const g = ramp(t, M.phone - 0.25, M.phone + 0.15), hx = 540 + 70 * g, hy = 1330 - 60 * g;
  return {
    cam: { x: 540, y: 1150, z: 1.1 + 0.05 * lin(t, L("T17"), M.dial) },
    world: (
      <g>
        <Room bare time="night" /><rect x={-400} y={-500} width={1880} height={3000} fill="#1f2358" opacity={0.36} />
        <Sofa at={[560, 1560]} w={760} />
        {A(t, "baba", { x: 285, y: 1830, s: 1.38, face: g > 0.5 ? "flat" : "sad", gaze: 1, mute: true, pose: { l: [-112, -170], r: g < 0.5 ? [185, -362] : [150, -240 - 60 * (1 - g)], re: [165, -250] } })}
        {A(t, "mitu", { x: 800, y: 1840, s: 1.24, face: "angry", gaze: -1, tilt: wave(t, 8, 2), pose: { l: [(hx - 800) / 1.24, (hy - 1840) / 1.24 + 24], le: [-120, -290], r: [66, -200], re: [158, -232] } })}
        <Mob x={hx} y={hy} r={-8 * g} s={1.3} beam={1100} /><Grip x={hx} y={hy + 26} skin={g < 0.5 ? HUMKI.baba.skin : HUMKI.mitu.skin} />
      </g>
    ),
  };
};
const callMa = (t: number): Shot => ({
  cam: { x: 540, y: 1140, z: 1.06 + 0.06 * lin(t, M.dial, L("M19")) },
  world: (
    <g>
      <Room bare time="night" /><rect x={-400} y={-500} width={1880} height={3000} fill="#1f2358" opacity={0.36} />
      <Sofa at={[290, 1600]} w={600} />
      {A(t, "baba", { x: 270, y: 1790, s: 1.22, face: "sad", gaze: -1, tilt: -7 + wave(t, 5, 4), mute: true, pose: { l: [-150, -300 + wave(t, 7, 16)], le: [-165, -225], r: [130, -330 - wave(t, 7, 16)], re: [165, -240] }, front: <g transform={`translate(-10 ${-300 + wave(t, 7, 10)}) rotate(${wave(t, 5, 8)})`}><Cushion s={0.95} /></g> })}
      <g transform="translate(730 1900) scale(1.6)"><Mob x={106} y={-396} r={8} s={0.92} beam={1000} /></g>
      {A(t, "mitu", { x: 730, y: 1900, s: 1.6, face: "sad", gaze: 0, pose: { l: [-66, -200], le: [-158, -232], r: [108, -372], re: [172, -260] }, front: <><Mob x={106} y={-396} r={8} s={0.92} /><Grip x={108} y={-388} skin={HUMKI.mitu.skin} /></> })}
    </g>
  ),
});
const MaCall: React.FC = () => <g transform="translate(122 -420) rotate(6)" stroke={INK} strokeLinejoin="round"><rect x={-24} y={-48} width={48} height={92} rx={10} fill="#3b4a8c" strokeWidth={6} /><circle cx={-8} cy={-32} r={6} fill="#8fd0f0" strokeWidth={3} /><g transform="translate(-14 14)" fill={HUMKI.ma.skin} strokeWidth={5}>{[-14, 2, 18].map((y) => <rect key={y} x={-14} y={y} width={34} height={14} rx={7} />)}</g></g>;
const Pillow: React.FC<{ x: number; y?: number; w?: number; c?: string }> = ({ x, y = 1430, w = 380, c = "#fff" }) => <g stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d={`M${x - w / 2} ${y} Q${x} ${y - 66} ${x + w / 2} ${y} Q${x + w / 2 + 36} ${y + 100} ${x + w / 2 - 10} ${y + 180} H${x - w / 2 + 10} Q${x - w / 2 - 36} ${y + 100} ${x - w / 2} ${y}Z`} fill={c} /><path d={`M${x - w / 2 + 46} ${y + 34} q26 -18 60 -20`} fill="none" stroke="#cdd3ea" /></g>;
/** her mother's house: a quilt, a pillow, and she is not even surprised */
const NanuRoom: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={-400} y={-500} width={1880} height={3000} fill="#c98f6a" />{Array.from({ length: 40 }, (_, i) => <path key={i} transform={`translate(${-180 + (i % 8) * 200 + (Math.floor(i / 8) % 2) * 100} ${100 + Math.floor(i / 8) * 200})`} d="M0 -16 Q10 0 0 16 Q-10 0 0 -16Z" fill="#d9a37e" />)}
    <circle cx={540} cy={1080} r={620} fill="#e3b189" opacity={0.7} />
    <Window x={70} y={560} w={210} h={250} time="night" curtain="#4f9f8f" />
    <Bed />{children}
  </g>
);
const calmMa = (t: number): Shot => ({
  cam: { x: 545, y: 1130, z: 1.12 + 0.08 * lin(t, L("M19") - 0.15, M.chup) },
  world: <NanuRoom><Pillow x={540} y={1300} w={620} c="#ffe9c7" />{A(t, "ma", { x: 540, y: 1960, s: 1.7, face: "flat", gaze: t > M.diye ? 0 : 0.6, tilt: 5, pose: { l: [-66, -200], le: [-150, -232], r: [116, -392], re: [178, -270] }, front: <MaCall /> })}<Quilt y={1590} c="#3f9e6b" trim="#fff3c4" flowers /></NanuRoom>,
});
/** a long silence; then both of them look at what she is holding */
const slowLook = (t: number): Shot => {
  const q = ramp(t, M.bojhe - 0.35, M.bojhe + 0.25), hit = t > M.bojhe + 0.33;
  return {
    cam: camSeq(t, [[0, { x: 540, y: 1130, z: 1.06 }], [M.bojhe + 0.3, { x: 545, y: 1130, z: 1.12 }]], 0.3),
    world: (
      <g>
        <Room bare plain time="night" /><rect x={-400} y={-500} width={1880} height={3000} fill="#1f2358" opacity={0.36} />
        {A(t, "baba", { x: 250, y: 1850, s: 1.42, face: hit ? "shock" : "flat", gaze: q, tilt: 9 * q, mute: true, pose: hit ? { l: [-92, -390], le: [-176, -270], r: [112, -170] } : { l: [-112, -170], r: [112, -170] } })}
        <Mob x={590} y={1290} s={1.55} beam={1000} />
        {A(t, "mitu", { x: 815, y: 1860, s: 1.3, face: hit ? "shock" : "flat", gaze: -q, tilt: -9 * q, mute: true, pose: { l: [-172, -410], le: [-150, -290], r: hit ? [92, -390] : [112, -170], re: hit ? [176, -270] : [130, -240] } })}
        <g transform="translate(590 1330) scale(1.3)"><Grip x={0} y={0} skin={HUMKI.mitu.skin} /></g>
        {hit && <Sweat t={t} x={250} y={1010} n={3} w={260} />}
      </g>
    ),
  };
};
/** her side of the bed is empty tonight */
const emptyPillow = (t: number, face: CharProps["face"], hearts = false) => (
  <g>
    <NightWall lit={1} /><Window x={150} y={470} w={210} h={240} time="night" curtain="#c96b5a" /><Bed />
    <Pillow x={270} y={1370} w={400} /><Pillow x={770} y={1370} w={400} />
    {A(t, "mitu", { x: 745, y: 1910, s: 1.42, face, gaze: -1, tilt: -3, pose: { l: [-62, -230], le: [-150, -215], r: [108, -372], re: [172, -260] }, front: <><Mob x={106} y={-396} r={8} s={0.92} on={false} /><Grip x={108} y={-388} skin={HUMKI.mitu.skin} /></> })}
    <Quilt y={1590} />
    {hearts && [0, 1, 2].map((i) => { const q = (t * 0.45 + i / 3) % 1; return <Heart key={i} x={470 + i * 55 + wave(t + i, 3, 16)} y={1120 - q * 220} s={1.8} o={1 - q} />; })}
  </g>
);
const askPhone = (t: number): Shot => ({ cam: { x: 540, y: 1130, z: 1.07 + 0.05 * lin(t, L("T11") - 0.2, LE("T11")) }, world: emptyPillow(t, "smile") });
const heardIt = (t: number): Shot => ({ cam: { x: 540, y: 1130, z: 1.12 + 0.04 * lin(t, M.shone, M.ghor) }, world: emptyPillow(t, "smile", true) });
const seeYouPhone = (t: number): Shot => ({
  cam: { x: 545, y: 1130, z: 1.18 + 0.08 * lin(t, L("M16"), LE("M16")) },
  world: <NanuRoom><Pillow x={540} y={1300} w={620} c="#ffe9c7" />{A(t, "ma", { x: 540, y: 1960, s: 1.7, face: "smile", tilt: 6, pose: { l: [-50, -235], le: [-150, -220], r: [116, -392], re: [178, -270] }, front: <>{t > M.todor - 0.1 && <TalkingEyes skin={HUMKI.ma.skin} soft gy={0.3} />}<MaCall /></> })}<Quilt y={1590} c="#3f9e6b" trim="#fff3c4" flowers /></NanuRoom>,
});
/** the same torch goes round the sleeping house and stops at one thing */
const teaHunt = (t: number): Shot => {
  const q = ramp(t, M.ghor, M.shudhu), x = 130 + 260 * q, sw = wave(t, 2.6, 26) * (1 - q) - 18 * q;
  return {
    cam: camSeq(t, [[0, { x: 520, y: 1130, z: 1.04 }], [M.shudhu, { x: 620, y: 1180, z: 1.24 }]], 0.6),
    world: (
      <g>
        <NightWall /><rect x={-400} y={1330} width={1880} height={1200} fill="#2f3a72" stroke={INK} strokeWidth={7} />
        <Window x={150} y={440} w={250} h={290} time="night" curtain="#7a5bb0" />
        <Chest x={810} y={1700} s={1.05} open={0} /><Cup x={800} y={1158} s={1.25} />
        <Mob x={x + 190} y={1390} r={62 + sw} s={1.2} beam={1500} />
        {A(t, "mitu", { x, y: 1840 - (q < 1 ? hop(t, 7, 12) : 0), s: 1.3, face: q > 0.95 ? "sad" : "flat", gaze: 1, mute: true, stride: q < 1 ? wave(t, 7, 12) : 0, pose: { l: [-104, -190], r: [142, -334], re: [140, -240] } })}
        <Grip x={x + 184} y={1394} skin={HUMKI.mitu.skin} r={62 + sw} />
      </g>
    ),
  };
};
const maBack = (t: number): Shot => {
  const o = ramp(t, M.fera, M.fera + 0.35), q = ramp(t, M.fera + 0.35, M.fera + 1.05), j = t > M.fera + 0.7 ? hop(t, 9, 34) : 0;
  return {
    cam: { x: 550, y: 1085, z: 1.03 + 0.04 * lin(t, M.fera, M.cha) },
    world: (
      <g>
        <FrontDoor open={o} time="day" wall={HOME} outside={q < 0.5 ? A(t, "ma", { x: 700, y: 1590, s: 1.2, face: "happy", mute: true, pose: { l: [-112, -190], le: [-130, -240], r: [112, -170] }, front: <Handbag at={[-116, -170]} s={0.95} /> }) : undefined} />
        {q >= 0.5 && A(t, "ma", { x: 640, y: 1590 + 200 * (q - 0.5) * 2, s: 1.2 + 0.2 * (q - 0.5) * 2, face: "happy", mute: true, pose: { l: [-150, -300], le: [-165, -230], r: [150, -300], re: [165, -230] }, front: <Handbag at={[154, -290]} s={0.95} /> })}
        {A(t, "mitu", { x: 270, y: 1870 - j, s: 1.2, face: "happy", mute: true, gaze: 1, pose: { l: [-140, -400], le: [-165, -280], r: [160, -400], re: [165, -280] } })}
        {[0, 1].map((i) => { const k = (t * 0.7 + i / 2) % 1; return q > 0.8 ? <Heart key={i} x={430 + i * 50} y={1080 - k * 200} s={1.8} o={1 - k} /> : null; })}
      </g>
    ),
  };
};

const cupAt = (i: number) => (t: number): Shot => {
  const a = M.khuje + i * 0.68, g = ramp(t, a, a + 0.24), up = ramp(t, a + 0.28, a + 0.6);
  const cx = [540, 540, 600][i], cy = 1000, X = cx - 40 * up, Y = cy - 210 * up;
  return {
    cam: { ...MID, z: 1.04 },
    world: (
      <g>
        <Wall fill="#6e78b8" low="#5a64a4" dots="#7b85c4" />
        {i === 0 && <Chest x={540} y={2110} s={2.15} open={0} />}
        {i === 1 && <g transform="translate(540 3155) scale(2.1)"><Fridge open={0} /></g>}
        {i === 2 && <Window x={190} y={330} w={720} h={735} time="night" curtain="#c96b5a" />}
        <g transform={`translate(${X - 280 - 520 * (1 - g)} ${Y + 30}) scale(1.35)`}><Hand skin={HUMKI.mitu.skin} sleeve="#ff7f5c" /></g>
        <Cup x={X} y={Y} s={2.6} />
      </g>
    ),
  };
};
const Tray: React.FC<{ y?: number }> = ({ y = -250 }) => <g stroke={INK} strokeLinejoin="round"><Cup x={-88} y={y - 42} s={0.95} /><Cup x={0} y={y - 42} s={0.95} /><Cup x={88} y={y - 42} s={0.95} /><path d={`M-160 ${y - 10} H160 L142 ${y + 20} H-142Z`} fill="#c9414b" strokeWidth={7} /></g>;
const threeCups = (t: number): Shot => ({
  cam: { ...MID, z: 1.0 + 0.06 * lin(t, L("T13"), M.joto) },
  world: <g><NightWall lit={1} />{A(t, "mitu", { x: 540, y: 1970, s: 1.75, face: "smile", gaze: 0, mute: true, pose: { l: [-140, -225], le: [-165, -220], r: [140, -225], re: [165, -220] }, front: <Tray /> })}</g>,
});
/** every call cost her one hot cup */
const eachCall = (t: number): Shot => {
  const D = (M.thanda - M.joto) / 3.3;
  return {
    cam: { ...MID, z: 1 + 0.05 * lin(t, M.joto, M.thanda) },
    world: (
      <g>
        <rect x={-400} y={-500} width={1880} height={3000} fill="#4c589c" /><circle cx={540} cy={1000} r={800} fill="#5a66aa" />
        {[0, 1, 2].map((i) => {
          const a = M.joto + i * D, k = pop(t, M.joto - 0.22 + i * 0.12, 11), cold = ramp(t, a + 0.35, a + 0.9);
          return k > 0 && (
            <g key={i} transform={`translate(${[300, 780, 440][i]} ${[640, 960, 1330][i]}) scale(${k})`}>
              <circle r={232} fill="#fffdf6" stroke={INK} strokeWidth={10} /><clipPath id={`ec${i}`}><circle r={208} /></clipPath>
              <g clipPath={`url(#ec${i})`}>
                <rect x={-220} y={-220} width={440} height={440} fill={["#a9d3f5", "#ffdf9a", "#bfe6c8"][i]} />
                {i === 0 && <Chest x={0} y={535} s={0.92} open={0.4} />}{i === 1 && <g transform="translate(0 802) scale(0.72)"><Fridge open={0} /></g>}{i === 2 && <Window x={-140} y={-190} w={280} h={268} time="day" curtain="#ff9a6b" />}
                <g transform={`translate(0 ${[46, 40, 40][i]})`}><Cup x={0} y={0} s={1.5} /><g opacity={1 - cold}><Cup x={0} y={0} s={1.5} steam={t} /></g></g>
                <rect x={-220} y={-220} width={440} height={440} fill="#5f86d8" opacity={0.28 * cold} />
              </g>
              <circle r={208} fill="none" stroke={INK} strokeWidth={7} />
            </g>
          );
        })}
      </g>
    ),
  };
};
const coldTea = (t: number): Shot => ({
  cam: { ...MID, z: 1.02 + 0.08 * lin(t, M.thanda, M.fera) },
  world: <g><rect x={-400} y={-500} width={1880} height={3000} fill="#f2b765" /><circle cx={540} cy={1100} r={780} fill="#f8cb82" /><circle cx={540} cy={1100} r={520} fill="#ffe0a6" />{A(t, "ma", { x: 540, y: 1970, s: 1.85, face: "smile", mute: true, tilt: 3, pose: { l: [-62, -240], le: [-150, -215], r: [62, -240], re: [150, -215] }, front: <g><TalkingEyes skin={HUMKI.ma.skin} soft gy={0.6} /><Cup x={0} y={-262} s={1.15} /></g> })}</g>,
});
// Baba makes the fourth cup himself
const TeaTable: React.FC<{ x: number }> = ({ x }) => <g><Table y={1500} x={x} w={380} /><Jar at={[x, 1500]} s={0.92} label="চিনি" c={SALT} open fs={72} /></g>;
const babaTea = (t: number): Shot => {
  const q = lin(t, M.cha, M.cha + 0.65);
  return {
    cam: { x: 540, y: 1130, z: 1.05 + 0.06 * lin(t, L("B4"), LE("B4")) },
    world: (
      <g>
        <Wall fill="#ffdf9a" low="#f2c274" dots="#ffe8b3" floor={["#f3dfc0", "#d9bf97"]} /><Window x={730} y={450} w={270} h={310} time="day" curtain="#ff9a6b" />
        <TeaTable x={150} />
        {A(t, "ma", { x: 885, y: 1810, s: 1.3, face: "smile", gaze: -1, mute: true, pose: POSES.hold })}
        {A(t, "baba", { x: 150 + 300 * q, y: 1820 - (q < 1 ? hop(t, 12, 16) : 0), s: 1.42, face: "happy", squash: -0.8, tilt: -4, pose: { l: [-66, -200], le: [-158, -232], r: [150, -300 + wave(t, 3, 4)], re: [165, -220] }, front: <g><path d="M96 -290 H208 L194 -268 H110Z" fill="#c9414b" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><Cup x={152} y={-324} s={0.95} steam={t} /></g> })}
      </g>
    ),
  };
};
const openJar = (t: number): Shot => ({
  cam: { ...MID, z: 1.0 + 0.14 * lin(t, M.boyam, M.chumuk) },
  world: (
    <g>
      <Wall fill="#ffdf9a" low="#f2c274" dots="#ffe8b3" />
      <rect x={-400} y={1420} width={1880} height={1200} fill="#c98a4a" stroke={INK} strokeWidth={12} />
      <Jar at={[540, 1500]} s={3.5} label="চিনি" c={SALT} open fs={72} />
      <g stroke={INK} strokeLinejoin="round" strokeLinecap="round"><path d="M640 740 L850 420" strokeWidth={38} /><path d="M640 740 L850 420" stroke="#c9ced8" strokeWidth={20} /><g transform="translate(900 1530)"><rect x={-120} y={-50} width={240} height={90} rx={20} fill="#3b8fd0" strokeWidth={13} /></g><path d="M200 1540 q40 -50 90 -10 q50 -30 80 14Z" fill="#fff" strokeWidth={9} /></g>
    </g>
  ),
});
const sip = (t: number): Shot => {
  const u = ramp(t, M.chumuk - 0.05, M.chumuk + 0.15) - ramp(t, M.chumuk + 0.5, M.chumuk + 0.75), big = t > M.chumuk + 0.6 && t < L("M18") - 0.1;
  return {
    cam: { ...MID, z: 1.0 + 0.1 * lin(t, M.chumuk, L("M18")) + (big ? 0.05 : 0) },
    world: (
      <g>
        <rect x={-400} y={-500} width={1880} height={3000} fill="#4f8fa8" /><circle cx={540} cy={1100} r={780} fill="#66a5ba" /><circle cx={540} cy={1100} r={520} fill="#8cc3d0" />
        {A(t, "ma", { x: 540, y: 1960, s: 1.95, face: big ? "flat" : "happy", tilt: big ? wave(t, 45, 1.5) : 0, pose: { l: [-60, -235 - 95 * u], le: [-150, -215], r: [60, -235 - 95 * u], re: [150, -215] }, front: <g>{big && <TalkingEyes skin={HUMKI.ma.skin} size={1.18} brow={-10} />}<Cup x={0} y={-262 - 98 * u} s={1.1} steam={t < M.chumuk + 0.5 ? t : undefined} /></g> })}
      </g>
    ),
  };
};
const drinksAll = (t: number): Shot => {
  const u = ramp(t, M.shob, M.shob + 0.3);
  return {
    cam: { x: 540, y: 1130, z: 1.14 + 0.05 * lin(t, M.shob, M.sokal) },
    world: (
      <g>
        <Wall fill="#ffdf9a" low="#f2c274" dots="#ffe8b3" floor={["#f3dfc0", "#d9bf97"]} />
        <TeaTable x={150} />
        {A(t, "baba", { x: 370, y: 1810, s: 1.36, face: "happy", gaze: 1, mute: true, squash: hop(t, 10, 0.8), pose: POSES.hips })}
        {A(t, "ma", { x: 770, y: 1810, s: 1.36, face: "happy", mute: true, tilt: -7 * u, pose: { l: [-50, -240 - 125 * u], le: [-150, -230], r: [50, -240 - 125 * u], re: [150, -230] }, front: <g transform={`rotate(${-26 * u} 0 ${-370})`}><Cup x={0} y={-262 - 118 * u} s={1.0} /></g> })}
        {[0, 1, 2].map((i) => { const q = (t * 0.6 + i / 3) % 1; return <Heart key={i} x={540 + i * 40 + wave(t + i, 3, 20)} y={1060 - q * 260} s={1.9} o={1 - q} />; })}
      </g>
    ),
  };
};

// next morning
const Book: React.FC = () => <g stroke={INK} strokeLinejoin="round"><path d="M-104 -300 Q-52 -326 0 -300 Q52 -326 104 -300 V-190 Q52 -214 0 -190 Q-52 -214 -104 -190Z" fill="#6a4fc4" strokeWidth={8} /><path d="M0 -300 V-190" strokeWidth={6} /><circle cx={-52} cy={-252} r={18} fill="#ffd34d" strokeWidth={5} /><path d="M28 -268 H78 M28 -244 H66" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>;
const whisper = (t: number): Shot => {
  const q = ramp(t, M.sokal, M.sokal + 0.55), ans = t > L("T15") - 0.12, froze = t > M.jome;
  return {
    cam: camSeq(t, [[0, { x: 540, y: 1130, z: 1.06 }], [L("T15") - 0.15, { x: 660, y: 1140, z: 1.24 }], [M.jome + 0.1, { x: 420, y: 1120, z: 1.24 }]], 0.35),
    world: (
      <g>
        <Room bare time="dawn" />
        <Sofa at={[700, 1650]} w={640} />
        {Sit(t, "mitu", { x: 740, y: 1700, s: 1.22, face: ans && !froze ? "flat" : "sleepy", gaze: 0, pose: { l: [-92, -235], le: [-155, -215], r: [92, -235], re: [155, -215] }, front: <Book /> })}
        {A(t, "baba", { look: { ...OFFICE, legs: "#6b5a4a", lungi: false }, x: -200 + 560 * q, y: 1800 - (q < 1 ? hop(t, 12, 14) : 0), s: 1.36, face: froze ? "shock" : ans ? "flat" : "sheepish", gaze: froze ? 0 : t > M.aste && t < L("T15") - 0.2 ? wave(t, 6, 1) : 1, tilt: froze ? 0 : 9, pose: { l: [-112, -170], r: [86, -372], re: [170, -270] }, front: <OfficeKit /> })}
        {!ans && <Bubble x={330} y={930 + wave(t, 3, 7)} s={pop(t, L("B5") + 0.55, 10) * 0.95}><Keys s={0.95} at={[-10, -16]} /></Bubble>}
      </g>
    ),
  };
};
/** two shadows now, one big, one small */
const twoShadows = (t: number): Shot => {
  const a = ramp(t, M.chhaya, M.chhaya + 0.3), b = ramp(t, M.chhaya + 0.28, M.chhaya + 0.55), run = lin(t, M.dour, M.dour + 1.2);
  return {
    cam: { x: 540 + wave(t, 70, 8) * Math.exp(-Math.max(0, t - M.chhaya) * 5), y: 1120, z: 1.04 + 0.05 * lin(t, M.chhaya, M.loop) },
    world: (
      <g>
        <Wall fill="#a9d3f5" low="#86b9e6" dots="#bcdef8" floor={["#f3dfc0", "#d9bf97"]} /><rect x={-400} y={-500} width={1880} height={3000} fill="#2a2466" opacity={0.3} />
        <g transform={`translate(0 ${220 * (1 - a)})`}><MaShadow x={330} y={1500 + hop(t, 9, 8)} s={1.62} o={0.68 * a} /></g>
        <g transform={`translate(0 ${160 * (1 - b)})`}><MaShadow x={790} y={1500 + hop(t + 0.2, 9, 8)} s={1.08} o={0.68 * b} /></g>
        {A(t, "baba", { look: { ...OFFICE, legs: "#6b5a4a", lungi: false }, x: 560, y: 1840, s: 1.18, face: "shock", gaze: wave(t, 8, 0.6), mute: true, pose: { l: [-92, -420], le: [-180, -310], r: [92, -420], re: [180, -310] }, front: <OfficeKit /> })}
        <Sweat t={t} x={560} y={1220} n={4} w={230} />
        {run > 0 && <Scissors at={[-150 + 1500 * run, 1960]} s={1.35} walk={wave(t, 34, 28)} gx={0.8} gy={-0.6} sweat />}
      </g>
    ),
  };
};

const cup0 = cupAt(0), cup1 = cupAt(1), cup2 = cupAt(2);

const AV: React.FC<{ id: string; t: number; who: Who; x: number; y: number; r: number; face: CharProps["face"]; bg: string; s: number; gaze?: number; front?: React.ReactNode }> = ({ id, t, who, x, y, r, face, bg, s, gaze, front }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} />
    <g clipPath={`url(#${id})`}>{A(t, who, { x: 0, y: r * 0.16 + 428 * r * 0.0058, s: r * 0.0058, face, gaze, mute: true, front })}</g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={10} />
  </g>
);
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return hook(0); // back to the first frame: the loop
  const a = M.loop;
  return {
    cam: MID,
    world: (
      <g>
        <Burst a="#2f5aa8" b="#3d69b8" t={t} cy={1000} />
        <AV id="avm" t={t} who="ma" x={540} y={880} r={280} face="angry" bg="#ffe3a3" s={pop(t, a + 0.1, 10)} />
        {([["mitu", "sly", "#bfe6f5", 300], ["baba", "shock", "#d5efc0", 780]] as const).map(([w, f, c, x], i) => <AV key={i} id={`av${i}`} t={t} who={w} x={x} y={1370 + wave(t + i, 2, 6)} r={185} face={f} bg={c} s={pop(t, a + 0.25 + i * 0.1, 11)} />)}
      </g>
    ),
    over: (
      <>
        <div style={{ position: "absolute", top: 215, width: 1080, textAlign: "center", fontSize: 124, fontWeight: 700, lineHeight: 1.22, transform: `rotate(-2deg) scale(${pop(t, a, 9)})`, ...outlined("#fff", 24) }}>আপনার মায়ের<br /><span style={outlined("#ffd62e", 24)}>হুমকি কোনটা?</span></div>
        <div style={{ position: "absolute", top: 1705, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 72, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে লিখুন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [M.khoj, search], [M.tinbar - 0.05, emptyDrawer], [M.ranna, kitchen], [L("M1") - 0.12, threat], [M.asche, maComes], [M.eta - 0.1, found], [M.chokh - 0.08, market], [L("T3") - 0.15, swear],
  [M.suta, thread], [L("M10") - 0.12, whoCut], [L("T4") - 0.15, fault],
  [M.khat, babaSearch], [L("M11") - 0.15, maRoti], [M.pocket - 0.1, pocket], [M.sofa - 0.1, underSofa], [M.paye - 0.05, onFoot], [L("M12") - 0.2, maRoti], [M.fridge, fridgeOpen], [M.dhora, maFridge], [M.duita - 0.05, guilty],
  [M.chukti, pact], [L("T7") - 0.35, noPants], [M.jama - 0.08, hugeShirt], [M.jay, maLeaves],
  [L("B2") - 0.35, jarHunt], [L("T8") - 0.3, taste], [M.nuner - 0.05, taste], [L("T9") - 0.2, tin], [M.ring - 0.05, phoneRing], [L("M14") - 0.18, maPhone], [L("M15") - 0.1, phoneRing], [M.ghure, lookBack], [L("B3") - 0.12, howSaw],
  [M.biday, maGoes], [M.khushi, highFive], [M.khoja, torchHunt], [L("T17") - 0.2, pactOver], [M.dial, callMa], [L("M19") - 0.18, calmMa], [M.chup, slowLook],
  [L("T11") - 0.35, askPhone], [L("M16") - 0.2, seeYouPhone], [M.shone, heardIt], [M.ghor, teaHunt], [M.khuje, cup0], [M.khuje + 0.68, cup1], [M.khuje + 1.36, cup2],
  [L("T13") - 0.12, threeCups], [M.joto - 0.05, eachCall], [M.thanda - 0.08, coldTea], [M.fera, maBack],
  [M.cha, babaTea], [M.boyam, openJar], [M.chumuk - 0.08, sip], [M.shob, drinksAll], [M.sokal, whisper], [M.chhaya, twoShadows], [M.loop, endCard],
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

/** room shots are lifted so the people stand higher; one person on a sunburst comes closer */
const LIFTED = [search, kitchen, maComes, market, whoCut, babaSearch, maRoti, maFridge, pact, maLeaves, jarHunt, phoneRing, lookBack, maGoes, torchHunt, pactOver, callMa, calmMa, slowLook, askPhone, seeYouPhone, heardIt, teaHunt, maBack, babaTea, drinksAll, whisper, twoShadows];
const SOLO = [swear, fault, howSaw, guilty];
const CLOSE = [taste, tin, hugeShirt, noPants];
const NEAR = [highFive, threat, threeCups, coldTea, sip, maPhone];

export const HumkiVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const idx = SHOTS.reduce((best, [a], i) => (t >= a ? i : best), 0);
  const [a0, make] = SHOTS[idx];
  const shot = make(t);
  const [up, zoom] = LIFTED.includes(make) ? [195, 1.07] : SOLO.includes(make) ? [300, 1.2] : CLOSE.includes(make) ? [130, 1.05] : NEAR.includes(make) ? [270, 1.1] : [0, 1];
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
      <Audio src={staticFile("humki/mix.wav")} />
    </AbsoluteFill>
  );
};
