// "বাবার অদ্ভুত পাঁচ মিনিট", script v2: a family that is always late each secretly moves the clock one hour, and arrives three hours early.
// All timing comes from story/babar_pach_minute/build.py (timing.json).
// Clues, never mentioned: Baba "wiping" the clock, Ma climbing down with the old battery, nobody hungry at two, sun at eight.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Look, LOOKS, Pose, POSES } from "../dorji/chars";
import { Phone, Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Clock, FrontDoor, Lap, Table, Time } from "../babama/set";
import { MituKit } from "../babama/chars";
import { Handbag, MaKit, CHOKH, RonirMaKit } from "../chokh/chars";
import { Garment, Room } from "../chokh/set";
import { Ladder, Rickshaw } from "../bondhu/set";
import { Hand, Note } from "../humki/set";
import { CupSet, Dice, EarPhone, FacePack, Fist, Foam, Gate, GiftBox, Goti, KoneKit, KonerBabaKit, LetterHo, Ludo, MINUTE, Namta, OnePotato, Pajama, RubberClock, SareeHill, Spoon, Stage } from "./chars";
import { Bath, Battery, Chair, CLOCK, Home, Invite, Plate, Pot, Road, School, Stool, SunBaba, WedHall } from "./set";
import timing from "./timing.json";

const FPS = 60;
export const MINUTE_FRAMES = timing.total;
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
const TOLD = ["T1", "T3", "T4", "T5", "T6", "T7", "T10", "T13"];
const mouthOf = (t: number, who: string) => (LN.some((l) => l.who === who && !TOLD.includes(l.k) && t >= l.a && t < l.b) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);

type Cam = { x: number; y: number; z: number };
type Shot = { cam: Cam; world: React.ReactNode; over?: React.ReactNode };
const MID: Cam = { x: 540, y: 960, z: 1 };
const HM: Cam = { x: 540, y: 1130, z: 1.07 }; // room shots: people stand high enough to fill the frame
const push = (c: Cam, t: number, a: number, b: number, k = 0.05): Cam => ({ ...c, z: c.z * (1 + k * lin(t, a, b)) });

/* ---------- cast ---------- */
type Who = "mitu" | "ma" | "baba" | "deko" | "konerBaba" | "bor";
const SEED: Record<Who, number> = { mitu: 1, baba: 2, ma: 3, deko: 4, konerBaba: 6, bor: 5 };
const KIT: Partial<Record<Who, React.ReactNode>> = { mitu: <MituKit />, ma: <MaKit />, konerBaba: <KonerBabaKit /> };
const PARTY: Partial<Record<Who, Look>> = { mitu: MINUTE.mituParty, ma: MINUTE.maParty, baba: MINUTE.babaParty };
const lookOf = (who: Who, party?: boolean): Look => (party && PARTY[who]) || MINUTE[who];
type AP = Omit<CharProps, "frame" | "mouth" | "look"> & { open?: number; look?: Look; party?: boolean };
const A = (t: number, who: Who, { open, front, look, party, ...p }: AP) => (
  <Char seed={SEED[who]} {...p} look={look ?? lookOf(who, party)} frame={t * FPS} mouth={open ?? mouthOf(t, who)} front={<>{KIT[who]}{front}</>} />
);
const Extra = (t: number, look: Look, seed: number, p: Omit<CharProps, "frame" | "look">) => <Char key={seed} seed={seed} {...p} look={look} frame={t * FPS} />;
const LAPS = {
  mitu: { cloth: "#ffd45e", w: 78, feet: "#ff8fb3" }, ma: { cloth: "#d23a78", hem: "#ffd34d", w: 92, feet: "#5b4334" }, baba: { cloth: "#3b6fc9", w: 80, feet: MINUTE.baba.skin },
  babaP: { cloth: "#ffffff", w: 80, feet: "#5b4334" }, maP: { cloth: "#2458b8", hem: "#ffd34d", w: 92, feet: "#5b4334" }, mituP: { cloth: "#ffd45e", w: 78, feet: "#ff8fb3" },
};
const Sit = (t: number, who: "mitu" | "ma" | "baba", p: AP & { s: number; lap?: boolean }) => {
  const id = `sit${who}`, { lap = true, ...q } = p;
  return (
    <g>
      <clipPath id={id}><rect x={p.x - 700} y={p.y - 1300} width={1400} height={1300 - 108 * p.s} /></clipPath>
      <g clipPath={`url(#${id})`}>{A(t, who, { ...q, y: p.y + 48 * p.s })}</g>
      {lap && <Lap x={p.x} y={p.y} s={p.s} {...LAPS[p.party ? (`${who}P` as "babaP") : who]} />}
    </g>
  );
};

const CALL: Pose = { l: [-66, -200], le: [-158, -232], r: [116, -392], re: [178, -262] };
const onPhone = (skin: string) => <><Foam /><EarPhone at={[112, -414]} r={8} /><Fist at={[122, -388]} skin={skin} /></>;
const FINGER: Pose = { l: [-66, -200], le: [-158, -232], r: [150, -410], re: [172, -290] };
const Finger: React.FC<{ skin?: string }> = ({ skin = MINUTE.ma.skin }) => <g strokeLinecap="round"><path d="M150 -424 V-458" stroke={INK} strokeWidth={26} /><path d="M150 -424 V-458" stroke={skin} strokeWidth={13} /></g>;
const CHIN: Pose = { l: [-58, -344], le: [-150, -226], r: [40, -196], re: [140, -206] };
const BELLY: Pose = { l: [-34, -214], le: [-140, -226], r: [34, -214], re: [140, -226] };
const HOLD: Pose = { l: [-96, -206], le: [-150, -232], r: [96, -206], re: [150, -232] };
const Burst: React.FC<{ a: string; b: string; t: number; cy?: number }> = ({ a, b, t, cy = 1250 }) => <Sunburst a={a} b={b} frame={t * FPS} cy={cy} />;
const Notes: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => <g>{[0, 1, 2].map((i) => { const q = (t * 0.5 + i / 3) % 1; return <g key={i} opacity={q > 0.8 ? (1 - q) * 5 : Math.min(1, q * 8)}><Note x={x + Math.sin(q * 5 + i * 2.1) * 60} y={y - q * 300} s={1.5} two={i % 2 === 0} r={wave(t + i, 4, 14)} c={["#ffd62e", "#ff7ba8", "#8ff0d0"][i]} /></g>; })}</g>;
const Bubbles: React.FC<{ t: number }> = ({ t }) => <g {...J}>{Array.from({ length: 14 }, (_, i) => { const q = (t * (0.22 + (i % 4) * 0.05) + i * 0.137) % 1; return <circle key={i} cx={60 + ((i * 197) % 980) + Math.sin(q * 7 + i) * 24} cy={1900 - q * 1500} r={14 + (i % 4) * 9} fill="#e8f8ff" opacity={0.85 * (1 - q)} strokeWidth={5} />; })}</g>;
const Zzz: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => <g {...J} fill="none">{[0, 1, 2].map((i) => { const q = (t * 0.6 + i / 3) % 1; return <path key={i} transform={`translate(${x + q * 120} ${y - q * 260}) scale(${0.6 + q * 0.9}) rotate(${wave(t + i, 3, 10)})`} d="M-24 -26 H24 L-24 26 H24" stroke="#fff" strokeWidth={17} opacity={Math.min(1, q * 6, (1 - q) * 4)} />; })}</g>;
const Puff: React.FC<{ x: number; y: number; q: number; s?: number }> = ({ x, y, q, s = 1 }) => q <= 0 || q >= 1 ? null : <g {...J} opacity={1 - q ** 3}>{Array.from({ length: 13 }, (_, i) => { const a = i * 0.483 * Math.PI, d = (60 + (i % 3) * 90) * (0.4 + q * 2.2) * s; return <circle key={i} cx={x + Math.cos(a) * d * 1.3} cy={y + Math.sin(a) * d} r={(70 + (i % 3) * 24) * (0.5 + q * 0.7) * s} fill={i % 2 ? "#efe7d6" : "#ddd2bb"} strokeWidth={7} />; })}</g>;
/** her brown bag, a corner of the ludo board sticking out */
const Bag: React.FC<{ board?: boolean }> = ({ board = true }) => <g {...J}><path d="M-52 -318 Q20 -250 84 -190" strokeWidth={14} fill="none" /><path d="M-52 -318 Q20 -250 84 -190" stroke="#a5653a" strokeWidth={6} fill="none" /><g transform="translate(92 -150)">{board && <><rect x={-34} y={-66} width={62} height={60} rx={5} fill="#fffdf5" strokeWidth={6} /><rect x={-26} y={-58} width={20} height={20} fill="#e8434f" stroke="none" /><rect x={2} y={-58} width={20} height={20} fill="#3f9be0" stroke="none" /></>}<rect x={-50} y={-34} width={100} height={78} rx={14} fill="#a5653a" strokeWidth={7} /><path d="M-50 -10 H50" strokeWidth={5} /><circle cy={-4} r={8} fill="#ffd34d" strokeWidth={4} /></g></g>;
const SchoolBag: React.FC = () => <g {...J}><path d="M-50 -322 L-62 -190 M50 -322 L62 -190" strokeWidth={24} /><path d="M-50 -322 L-62 -190 M50 -322 L62 -190" stroke="#3f9be0" strokeWidth={12} /></g>;
const Sky: React.FC<{ warm?: boolean }> = ({ warm }) => <g><rect x={-400} y={-500} width={1880} height={3000} fill={warm ? "#a9e0f2" : "#8fd6f5"} /><circle cx={150} cy={690} r={78} fill="#ffd62e" stroke={INK} strokeWidth={8} /><path d="M-400 1330 Q100 1230 540 1310 T1480 1290 V2600 H-400Z" fill="#8acb72" stroke={INK} strokeWidth={8} /><path d="M-400 1560 Q540 1500 1480 1560 V2600 H-400Z" fill="#e2c795" stroke={INK} strokeWidth={8} /></g>;

/* ---------- hook ---------- */
const V0 = L("T1") - 0.1;
const HOOK_OUT = LE("T1") + 0.2;
const hook = (t: number): Shot => {
  const k = HITS.reduce((s, h, i) => (t >= h ? s + [0.7, 0.8, 1.4][i] * Math.exp(-(t - h) * 9) : s), 0);
  const back = ramp(t, V0 - 0.1, V0 + 0.6), n = HITS.filter((h) => t >= h).length;
  const melt = 0.12 * n + 0.75 * ramp(t, M.ekghonta - 0.1, M.ekghonta + 1.25) + (t > V0 ? wave(t, 9, 0.04) : 0);
  return {
    cam: { x: 390 + 150 * back + Math.sin(t * 95) * 10 * k, y: 1180 - 210 * back + Math.cos(t * 80) * 10 * k, z: (1.75 + 0.08 * n) * (1 - back) + 1.0 * back + 0.06 * k },
    world: (
      <g>
        <Room bare />
        <rect x={-400} y={-500} width={1880} height={3000} fill="#2a2466" opacity={0.62 - 0.3 * back} />
        {A(t, "mitu", { x: 300, y: 2010, s: 1.5, face: "shock", gaze: 1, open: 0, tilt: 8, pose: POSES.headHold })}
        <g transform={`rotate(${wave(t, 40, 1.4) * Math.min(1, k)} 400 1040)`}><RubberClock at={[400, 1040]} s={3.05} melt={melt} /></g>
      </g>
    ),
    over: <><AbsoluteFill style={{ background: "#fff", opacity: t >= HITS[2] ? 0.45 * Math.exp(-(t - HITS[2]) * 9) : 0 }} /><HookTitle t={t} /></>,
  };
};
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const out = ramp(t, LE("T1") - 0.05, LE("T1") + 0.2);
  if (out >= 1) return null;
  const land = (i: number, from: number) => ({ opacity: t >= HITS[i] || t > END - 0.45 ? 1 : 0, s: interpolate(pop(t, HITS[i] - 0.06, 11), [0, 1], [from, 1]) });
  const a = land(0, 1.35), b = land(1, 1.6), c = land(2, 1.7);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 800, transform: `translateY(${-out * 800}px)` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#000b, #0007 65%, transparent)" }} />
      <div style={{ position: "absolute", left: 300, top: 245, opacity: a.opacity, transform: `translate(-50%,-50%) scale(${a.s})`, fontSize: 150, fontWeight: 700, whiteSpace: "nowrap", lineHeight: 1.2, ...outlined("#fff", 22) }}>বাবার</div>
      <div style={{ position: "absolute", left: 765, top: 245, opacity: b.opacity, transform: `translate(-50%,-50%) rotate(-4deg) scale(${b.s})` }}>
        <div style={{ background: "#e02f3c", border: `10px solid ${INK}`, borderRadius: 34, padding: "4px 44px 22px", fontSize: 126, fontWeight: 700, color: "#fff", lineHeight: 1.15, boxShadow: "0 14px 0 #0006" }}>অদ্ভুত</div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 480, opacity: c.opacity, transform: `translate(-50%,-50%) rotate(-2deg) scale(${c.s})`, fontSize: 200, fontWeight: 700, lineHeight: 1.15, whiteSpace: "nowrap", ...outlined("#ffd62e", 28) }}>পাঁচ মিনিট</div>
    </div>
  );
};
const foamCall = (t: number): Shot => ({
  cam: push(MID, t, HOOK_OUT, L("T2"), 0.05),
  world: <g><Bath />{A(t, "baba", { x: 520, y: 1770, s: 2.1, tilt: wave(t, 3, 3), face: t > LE("B1") ? "sly" : "smile", gaze: t > LE("B1") ? 1 : 0, pose: CALL, front: onPhone(MINUTE.baba.skin) })}<Bubbles t={t} /></g>,
});

/* ---------- setup ---------- */
const askLudo = (t: number): Shot => {
  const go = ramp(t, L("B2") + 0.75, M.ghum), y = 1800 - hop(t, 9, 14) * (go > 0 && go < 1 ? 1 : 0);
  return {
    cam: push(HM, t, L("T2") - 0.3, M.ghum),
    world: (
      <g>
        <Home h={4} />
        {A(t, "baba", { x: 780 + 620 * go, y, s: 1.75, gaze: go > 0 ? 1 : -1, face: "smile", stride: go > 0 && go < 1 ? wave(t, 10, 18) : 0, pose: t > L("B2") ? { l: [-168, -420], le: [-160, -300], r: [112, -170] } : POSES.down })}
        {A(t, "mitu", { x: 320, y: 1830, s: 1.6, gaze: 1, face: go > 0.5 ? "flat" : "happy", pose: HOLD, front: <><Ludo at={[0, -190]} s={0.92} /><Fist at={[-96, -204]} skin={MINUTE.mitu.skin} /><Fist at={[96, -204]} skin={MINUTE.mitu.skin} /></> })}
      </g>
    ),
  };
};
const fellAsleep = (t: number): Shot => {
  const q = lin(t, M.ghum, M.ghum + 1.0), time: Time = q < 0.3 ? "day" : q < 0.7 ? "evening" : "night";
  return {
    cam: push(HM, t, M.ghum, M.khata),
    world: (
      <g>
        <Home h={4 + Math.floor(6 * q)} m={((6 * q) % 1) * 60} time={time} />
        <Ludo at={[760, 1750]} s={2.3} flat /><Goti at={[700, 1740]} s={1.7} c="#e8434f" /><Goti at={[850, 1770]} s={1.7} c="#ffd034" /><Dice at={[590, 1836]} s={1.5} r={14} />
        {Sit(t, "mitu", { x: 330, y: 1810, s: 1.7, face: "sleepy", tilt: 14 + wave(t, 2, 3), open: 0, pose: { l: [-112, -190], r: [112, -190] } })}
        <rect x={-400} y={-500} width={1880} height={3000} fill="#1b1c58" opacity={0.5 * ramp(t, M.ghum + 0.3, M.ghum + 1)} />
        <Zzz t={t} x={480} y={1080} />
      </g>
    ),
  };
};
const book = (t: number): Shot => {
  const k = pop(t, M.khata, 12);
  return {
    cam: MID,
    world: <g><Burst a="#7a63d6" b="#8a75e0" t={t} />{A(t, "mitu", { x: 540, y: 960 + 420 * (1 - pop(t, M.khata + 0.25, 12)), s: 1.75, face: "sly", open: 0, gaze: wave(t, 4, 1), pose: POSES.down })}<Namta at={[540, 1010 + 1200 * (1 - k)]} s={3.4} r={-2 + wave(t, 3, 1)} />{[-1, 1].map((d) => <circle key={d} cx={540 + d * 330} cy={620 + 1200 * (1 - k)} r={48} fill={MINUTE.mitu.skin} stroke={INK} strokeWidth={13} />)}</g>,
  };
};
const Chat: React.FC<{ x: number; y: number; s: number; c: string; n: number }> = ({ x, y, s, c, n }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...J}><path d="M-110 -60 Q-110 -88 -82 -88 H82 Q110 -88 110 -60 V20 Q110 48 82 48 H20 L0 84 L-20 48 H-82 Q-110 48 -110 20Z" fill={c} strokeWidth={8} />{[0, 1, 2].map((i) => <path key={i} d={`M-80 ${-52 + i * 32} q20 ${n % 2 ? -14 : 14} 40 0 t40 0 t40 0 ${i < 2 ? "t40 0" : ""}`} fill="none" strokeWidth={8} />)}</g>;
const doorChat = (t: number): Shot => {
  const bye = t > M.achha - 0.1 && t < M.tarpor + 0.1, talk = t > M.tarpor, late = lin(t, M.tarpor, LE("T3") + 0.5);
  const neighbour = { ...CHOKH.ronirMa } as Look;
  return {
    cam: push(HM, t, M.dorja, L("T4"), 0.05),
    world: (
      <g>
        <FrontDoor open={1} time={late > 0.75 ? "night" : late > 0.4 ? "evening" : "day"} wall={["#ffc9a3", "#f0a981", "#ffd8bb"]} />
        <Char look={neighbour} seed={7} x={720} y={1640} s={1.55} frame={t * FPS} face="happy" mouth={talk ? hop(t, 13, 0.8) : 0} gaze={-1} pose={talk ? { l: [-150, -330 + wave(t, 9, 30)], r: [66, -200], re: [158, -232] } : POSES.hipR} front={<RonirMaKit />} />
        {A(t, "ma", { x: 390, y: 1770, s: 1.75, face: bye ? "smile" : "happy", gaze: bye ? -1 : 1, open: bye ? hop(t, 9, 0.7) : talk ? hop(t + 1, 11, 0.8) : 0, stride: bye ? 14 : 5, pose: bye ? { l: [-170, -430 + wave(t, 16, 26)], le: [-164, -300], r: [112, -170] } : { l: [-112, -170], r: [156, -320 + wave(t, 10, 34)], re: [160, -230] } })}
        {talk && Array.from({ length: 4 }, (_, i) => { const at = M.tarpor + 0.15 + i * 0.5; return <Chat key={i} x={[180, 510, 890, 700][i]} y={[870, 800, 805, 715][i] - late * 12} s={pop(t, at, 10) * 0.88} c={i % 2 ? "#8ff0d0" : "#ffe27a"} n={i + Math.floor(t * 5)} />; })}
        {Sit(t, "mitu", { x: 850, y: 1900, s: 1.35, face: talk ? "sleepy" : "flat", tilt: talk ? 10 + wave(t, 2.4, 9) : 0, open: 0, pose: BELLY, front: <SchoolBag /> })}
      </g>
    ),
  };
};
const brushing = (t: number): Shot => {
  const b = wave(t, 14, 22);
  return {
    cam: push(MID, t, L("T4") - 0.3, M.chuti),
    world: <g><Bath />{A(t, "mitu", { x: 540, y: 1770, s: 2.15, face: "sleepy", tilt: wave(t, 2, 5), open: 0, pose: { l: [-112, -170], r: [92 + b, -350], re: [170, -250] }, front: <g {...J}><ellipse cx={0} cy={-374} rx={38} ry={22} fill="#fff" strokeWidth={6} /><circle cx={-22} cy={-354} r={12} fill="#fff" strokeWidth={5} /><path d={`M${b * 0.8 - 6} -376 L${110 + b} -354`} strokeWidth={20} /><path d={`M${b * 0.8 - 6} -376 L${110 + b} -354`} stroke="#ff5f93" strokeWidth={9} /><Fist at={[96 + b, -352]} skin={MINUTE.mitu.skin} /></g> })}<Zzz t={t} x={800} y={1000} /></g>,
  };
};
const schoolShut = (t: number): Shot => ({
  cam: push({ ...HM, y: 1140 }, t, M.chuti, L("T5")),
  world: <g><Sky /><School x={540} y={1560} s={1.12} />{A(t, "mitu", { x: 540, y: 1890 - 60 * Math.exp(-Math.max(0, t - M.chuti) * 7), s: 1.35, face: t > M.chuti + 0.6 ? "sheepish" : "shock", open: 0, pose: t > M.chuti + 0.6 ? POSES.shrug : POSES.headHold, front: <SchoolBag /> })}</g>,
});
const lastWedding = (t: number): Shot => {
  const q = ramp(t, L("T5") - 0.3, L("T5") + 1.1), see = t > M.hari - 0.3, st = q < 1 ? wave(t, 11, 16) : 0, y = 1790 - (q < 1 ? hop(t, 11, 12) : 0);
  const scrubX = wave(t, 16, 30);
  return {
    cam: { x: 480 + 40 * lin(t, L("T5"), M.ekta), y: 1310, z: 1.2 },
    world: (
      <g>
        <WedHall lit={0} gy={690} />
        {[0, 1, 2, 3].map((i) => <g key={i}><Chair x={120 + i * 270} y={1460} s={1.25} c={["#e8434f", "#3f9be0", "#ffb62e", "#68b95a"][i]} /><Chair x={120 + i * 270} y={1355} s={1.25} up c={["#ffb62e", "#e8434f", "#68b95a", "#3f9be0"][i]} /></g>)}
        {A(t, "ma", { x: -40 + 170 * q, y, s: 1.35, party: true, open: 0, stride: st, face: see ? "shock" : "smile", gaze: 1, pose: see ? POSES.chest : POSES.down })}
        {A(t, "baba", { x: 150 + 200 * q, y, s: 1.35, party: true, open: 0, stride: -st, face: see ? "sheepish" : "happy", gaze: 1, pose: see ? POSES.shrug : POSES.hipR })}
        {A(t, "mitu", { x: 330 + 200 * q, y: y + 60, s: 1.15, party: true, open: 0, stride: st, face: see ? "shock" : "happy", gaze: 1, front: <Bag /> })}
        {A(t, "deko", { x: 815, y: 1760, s: 1.3, tilt: 8, face: "flat", open: 0, pose: { l: [-40 + scrubX, -190], le: [-140, -210], r: [60 + scrubX, -200], re: [150, -230] } })}
        <Pot x={785} y={1810} s={1.15} /><Pot x={590} y={1900} s={0.75} />
        <g transform={`translate(${785 + scrubX * 1.5} ${1780})`} {...J}><path d="M-46 0 Q-50 -36 0 -38 Q50 -36 46 0 Q0 22 -46 0Z" fill="#68b95a" strokeWidth={8} />{[[-60, -30, 16], [56, -46, 20], [20, -66, 13]].map(([a, b, r]) => <circle key={a} cx={a} cy={b} r={r} fill="#fff" strokeWidth={5} />)}</g>
      </g>
    ),
  };
};
const potato = (t: number): Shot => ({
  cam: push(MID, t, M.ekta, L("M1"), 0.07),
  world: <g><rect x={-400} y={-500} width={1880} height={3000} fill="#e8434f" />{Array.from({ length: 13 }, (_, i) => <g key={i}><rect x={-400 + i * 160} y={-500} width={64} height={3000} fill="#fff" opacity={0.28} /><rect x={-400} y={-500 + i * 200} width={1880} height={80} fill="#fff" opacity={0.28} /></g>)}<g transform={`translate(${t > M.tinjon + 0.5 && t < M.tinjon + 1 ? wave(t, 60, 10) : 0} 0)`}><OnePotato at={[540, 1110]} s={3.9 * (0.6 + 0.4 * pop(t, M.ekta - 0.05, 10))} k={ramp(t, M.tinjon, M.tinjon + 0.55)} /></g></g>,
});
const potatoThreat = (t: number): Shot => ({
  cam: { ...push(MID, t, L("M1"), LE("M1"), 0.08), x: 540 + wave(t, 90, 12) * Math.exp(-Math.max(0, t - M.abaralu) * 6) * (t > M.abaralu ? 1 : 0) },
  world: <g><Burst a="#e0523a" b="#ea6549" t={t} />{A(t, "ma", { x: 540, y: 1790, s: 2.05, face: "angry", tilt: wave(t, 9, 2), pose: { ...FINGER, l: [-140, -330 + wave(t, 12, 12)], le: [-170, -230] }, front: <><Finger /><g transform={`translate(-140 ${-372 + wave(t, 12, 12)})`}><Spoon /><path d="M-24 4 Q-26 -22 0 -22 Q26 -22 24 4 Q0 18 -24 4Z" fill="#e2a83e" stroke={INK} strokeWidth={6} /></g><Fist at={[-140, -322 + wave(t, 12, 12)]} skin={MINUTE.ma.skin} /></> })}</g>,
});

/* ---------- the odd friday ---------- */
const card = (t: number): Shot => ({ cam: push(MID, t, M.card, M.mochha, 0.06), world: <g><Burst a="#2fa89a" b="#3fb8a9" t={t} cy={960} /><Invite x={540} y={960 - 1500 * (1 - pop(t, M.card - 0.02, 13))} s={1.42} r={-4 + 6 * (1 - pop(t, M.card, 9))} /></g> });
const ST = { x: 610, y: 1800, s: 1.45, top: 1800 - 236 * 1.45 };
const wipe = (t: number): Shot => {
  const w = wave(t, 9, 1), ma = ramp(t, L("M2") - 0.55, L("M2") - 0.05), hx = (CLOCK.x + 40 * w - ST.x) / 1.55, hy = (CLOCK.y + 34 * Math.cos(t * 9) - ST.top) / 1.55;
  const sus = t > LE("T6") + 0.1;
  return {
    cam: push(HM, t, M.mochha, M.tool, 0.04),
    world: (
      <g>
        <Home h={11} m={10} />
        <Stool x={ST.x} y={ST.y} s={ST.s} />
        {A(t, "baba", { x: ST.x, y: ST.top + 6, s: 1.55, face: sus ? "sheepish" : "happy", gaze: sus ? -1 : 1, open: sus ? 0 : hop(t, 5, 0.35), pose: { l: sus ? [-100, -180] : [-112, -170], r: sus ? [130, -440] : [hx, hy], re: [170, -330] } })}
        <g transform={`translate(${sus ? ST.x + 1.55 * 130 : CLOCK.x + 40 * w} ${sus ? ST.top - 1.55 * 440 : CLOCK.y + 34 * Math.cos(t * 9)}) rotate(${20 * w})`} {...J}><path d="M-58 -40 Q0 -58 56 -36 Q66 6 50 44 Q24 30 0 48 Q-26 30 -52 40 Q-66 4 -58 -40Z" fill="#ffd45e" strokeWidth={8} /><path d="M-36 -20 H36 M-36 8 H36" stroke="#e8434f" strokeWidth={6} /></g>
        {!sus && <Notes t={t} x={420} y={900} />}
        {ma < 1 && A(t, "mitu", { x: 230 - 420 * ma, y: 1840, s: 1.5, face: "shock", gaze: 1, open: 0, pose: t > M.jibone ? POSES.headHold : POSES.down })}
        {ma > 0 && A(t, "ma", { x: -200 + 440 * ma, y: 1840 - hop(t, 12, 10) * (ma < 1 ? 1 : 0), s: 1.7, face: "flat", gaze: 1, tilt: 4, pose: { l: [-66, -200], le: [-158, -232], r: [150, -390], re: [160, -270] } })}
      </g>
    ),
  };
};
/** clue: nobody says a word about this */
const maBattery = (t: number): Shot => {
  const q = [0.3, 0.7].reduce((s, d) => s + ramp(t, M.tool + d, M.tool + d + 0.22) / 2, 0), out = ramp(t, M.tool + 1.0, M.dupur + 0.3);
  return {
    cam: push(HM, t, M.tool, M.dupur, 0.05),
    world: (
      <g>
        <Home h={12} m={50} />
        <Stool x={ST.x} y={ST.y} s={ST.s} />
        {A(t, "ma", { x: ST.x - 230 * q - 340 * out, y: ST.top + 6 + (1830 - ST.top) * q, s: 1.65, face: "sly", gaze: wave(t, 7, 1), open: 0, stride: out > 0 ? wave(t, 13, 16) : 0, pose: { l: [-140, -400], le: [-168, -280], r: [100, -200] }, front: <><Battery x={-140} y={-446} s={0.95} r={-14} /><Fist at={[-140, -400]} skin={MINUTE.ma.skin} /></> })}
      </g>
    ),
  };
};
const lunch = (t: number): Shot => {
  const take = (i: number) => ramp(t, L("M3") + 0.1 + i * 0.4, L("M3") + 0.42 + i * 0.4), glad = t > L("M3") - 0.15;
  return {
    cam: push(HM, t, M.dupur, M.roast, 0.05),
    world: (
      <g>
        <Home h={2} />
        {A(t, "baba", { x: 215, y: 1830, s: 1.6, face: glad ? "shock" : "flat", tilt: glad ? 0 : -8, gaze: glad ? 1 : 0, pose: glad ? POSES.down : CHIN })}
        {A(t, "ma", { x: 545, y: 1800, s: 1.62, face: glad ? "happy" : "flat", tilt: glad ? wave(t, 6, 4) : -8, pose: glad ? { l: [-150, -300 + wave(t, 14, 20)], r: [150, -300 - wave(t, 14, 20)] } : CHIN })}
        {A(t, "mitu", { x: 860, y: 1830, s: 1.42, face: "flat", tilt: -8, open: 0, gaze: glad ? -1 : 0, pose: CHIN })}
        <Table y={1590} w={1160} cloth="#ff9a6b" />
        {[215, 860, 545].map((x, i) => { const q = take(i); return <Plate key={x} x={x + (545 - x) * q} y={1600 - 10 * (1 - q) - q * (150 + i * 26) - Math.sin(q * Math.PI) * 90} s={1.1} food={q < 0.5} />; })}
      </g>
    ),
  };
};
const roast = (t: number): Shot => {
  const k = pop(t, M.roast, 9);
  return {
    cam: push(MID, t, M.roast, L("T7")),
    world: (
      <g>
        <Burst a="#f39a2d" b="#f8ab45" t={t} />
        {A(t, "ma", { x: 540, y: 1840, s: 1.85, face: "happy", tilt: wave(t, 5, 4), pose: POSES.raise })}
        <g transform={`translate(540 ${1660}) scale(${1.7 * k})`} {...J}>
          <ellipse cy={40} rx={210} ry={46} fill="#fff" strokeWidth={8} /><path d="M-130 30 Q-150 -90 0 -100 Q150 -90 130 30 Q0 62 -130 30Z" fill="#c9702a" strokeWidth={9} /><path d="M-90 -30 Q-60 -76 0 -78" stroke="#f0a860" strokeWidth={14} fill="none" />
          {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d="M84 0 Q100 -70 160 -60 Q180 -10 120 24Z" fill="#b8611f" strokeWidth={8} /><path d="M156 -52 L196 -92" strokeWidth={26} /><path d="M156 -52 L196 -92" stroke="#fff" strokeWidth={12} /><circle cx={202} cy={-98} r={14} fill="#fff" strokeWidth={6} /></g>)}
          {[-60, 0, 60].map((x, i) => <path key={x} d={`M${x} ${-120 + wave(t + i, 5, 6)} q-18 -24 0 -46 q18 -22 0 -44`} fill="none" stroke="#fff" strokeWidth={10} />)}
        </g>
      </g>
    ),
  };
};
const tiptoe = (t: number): Shot => {
  const a = L("T7") - 0.35, walk = lin(t, a, a + 1.35), up = ramp(t, a + 1.45, a + 1.8), back = ramp(t, a + 1.9, a + 2.3);
  return {
    cam: push(HM, t, a, M.kata, 0.1),
    world: (
      <g>
        <Home h={2} m={30} />
        <Stool x={ST.x} y={ST.y} s={ST.s} />
        {A(t, "mitu", { x: 60 + (ST.x - 60 - 190 * (1 - up)) * (walk < 1 ? walk : 1), y: 1850 + (ST.top + 6 - 1850) * up - Math.sin(up * Math.PI) * 90 - (walk < 1 ? hop(t, 8, 26) : 0), s: 1.5, open: 0, face: "sly", gaze: walk < 1 ? wave(t, 5, 1) : 1, stride: walk < 1 ? wave(t, 8, 20) : 0, pose: back > 0 ? { l: [-112, -170], r: [110 + 30 * back, -190 - 250 * back], re: [160, -300] } : { l: [-120, -330 + wave(t, 8, 14)], le: [-150, -230], r: [120, -330 - wave(t, 8, 14)], re: [150, -230] } })}
      </g>
    ),
  };
};
const cutClock = (t: number): Shot => {
  const q = ramp(t, M.kata + 0.15, M.kata + 0.95), a = ((30 + 60 * q) * 6 * Math.PI) / 180, s = 5, tip = [540 + Math.sin(a) * 50 * s, 1030 - Math.cos(a) * 50 * s];
  return {
    cam: push(MID, t, M.kata, M.hashi, 0.06),
    world: <g><Room plain /><Clock x={540} y={1030} s={s} h={2} m={30 + 60 * q} /><g transform={`translate(${tip[0] + 45} ${tip[1] + 335}) rotate(-90) scale(1.25)`}><Hand point skin={MINUTE.mitu.skin} sleeve="#ff7f5c" /></g></g>,
  };
};
const slyMitu = (t: number): Shot => ({ cam: push(MID, t, M.hashi, L("M4"), 0.08), world: <g><Burst a="#35a06a" b="#45b07a" t={t} />{A(t, "mitu", { x: 540, y: 1790, s: 2.2, face: "sly", open: 0, tilt: wave(t, 5, 5), pose: { l: [-30, -290 + wave(t, 16, 9)], le: [-140, -220], r: [30, -290 - wave(t, 16, 9)], re: [140, -220] } })}</g> });

/* ---------- getting ready ---------- */
const hill = (t: number): Shot => {
  const shake = t > LE("M4") - 0.1 ? wave(t, 38, 9) : 0, arm = t > M.haat + 0.35;
  return {
    cam: push(HM, t, L("M4") - 0.4, M.fita, 0.05),
    world: (
      <g>
        <Room plain />
        <SareeHill at={[490 + shake, 1700]} s={4.3} arm={arm} />
        {A(t, "ma", { x: 310, y: 1860, s: 1.7, face: arm ? "shock" : "sad", gaze: arm ? 1 : 0, tilt: arm ? 0 : wave(t, 4, 5), pose: arm ? POSES.chest : POSES.shrug })}
      </g>
    ),
  };
};
const babaBare: Look = { ...MINUTE.babaParty, legs: MINUTE.baba.skin, shorts: "#3f9be0", barefoot: MINUTE.baba.skin };
const hopping = (t: number): Shot => {
  const h = hop(t, 10.5, 60);
  return {
    cam: push(HM, t, M.fita, L("T8")),
    world: (
      <g>
        <Room plain /><Clock x={830} y={800} s={1.3} h={5} m={40} />
        {A(t, "baba", { x: 400, y: 1820 - h, s: 1.85, look: babaBare, face: "shock", tilt: wave(t, 10, 5), stride: wave(t, 10.5, 9), pose: { l: [-92, -196], le: [-160, -250], r: [92, -196], re: [160, -250] }, front: <><g transform="translate(0 -120)"><g transform="scale(1.7 1.35)"><Garment c="#ffffff" pants /></g><path d="M-18 -96 q-20 -26 -38 -6" stroke={INK} strokeWidth={13} fill="none" /><path d="M-18 -96 q-20 -26 -38 -6" stroke="#e8434f" strokeWidth={6} fill="none" /></g><Fist at={[-86, -200]} skin={MINUTE.baba.skin} /><Fist at={[86, -200]} skin={MINUTE.baba.skin} /></> })}
        {A(t, "mitu", { x: 850, y: 1840, s: 1.5, face: "flat", gaze: -1, open: 0, party: true, pose: POSES.hips })}
      </g>
    ),
  };
};
const Pen: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} {...J}><rect x={-13} y={-110} width={26} height={100} rx={7} fill="#3f9be0" strokeWidth={7} /><path d="M-13 -110 L0 -142 L13 -110Z" fill="#ffd34d" strokeWidth={6} /><path d="M0 -10 q-30 44 10 70 q34 26 4 66" stroke={INK} strokeWidth={13} fill="none" /><path d="M0 -10 q-30 44 10 70 q34 26 4 66" stroke="#e8434f" strokeWidth={6} fill="none" /></g>;
const surgeon = (t: number): Shot => ({
  cam: push(MID, t, L("T8") - 0.3, M.abar, 0.08),
  world: (
    <g>
      <Burst a="#3f8fc4" b="#4f9fd2" t={t} />
      {A(t, "mitu", { x: 540, y: 1790, s: 2.15, party: true, face: "angry", tilt: wave(t, 3, 2), pose: { l: [-150, -400], le: [-168, -280], r: [150, -400], re: [168, -280] }, front: <>
        <g transform="translate(0 -428)" {...J}><path d="M-104 -44 C-110 -150 110 -150 104 -44 Q0 -84 -104 -44Z" fill="#8fe0c8" strokeWidth={7} /><rect x={-15} y={-114} width={30} height={42} fill="#e02f3c" stroke="none" /><rect x={-22} y={-104} width={44} height={20} fill="#e02f3c" stroke="none" /></g>
        <g transform="translate(150 -400)"><Pen /></g><g transform="translate(-150 -400)" {...J}><path d="M-22 -110 L6 0 M18 -112 L2 0" strokeWidth={17} /><path d="M-22 -110 L6 0 M18 -112 L2 0" stroke="#cfd6e2" strokeWidth={7} /></g><Fist at={[150, -400]} skin={MINUTE.mitu.skin} /><Fist at={[-150, -400]} skin={MINUTE.mitu.skin} /></> })}
    </g>
  ),
});
const swallowed = (t: number): Shot => {
  const q = ramp(t, M.abar + 0.05, M.abar + 0.5), d = "M430 700 Q330 560 250 700 Q200 830 110 760";
  return {
    cam: MID,
    world: (
      <g>
        <rect x={-400} y={-500} width={1880} height={3000} fill="#f4b545" />
        <g transform="translate(540 900) scale(4.6 6)"><g {...J} strokeWidth={3}><path d="M-86 -72 H86 L100 90 H16 L0 14 L-16 90 H-100Z" fill="#fff" /><path d="M-87 -50 H87" fill="none" /></g></g>
        <g transform="translate(0 -130)"><path d={d} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" pathLength={100} strokeDasharray={`${100 * (1 - q)} 200`} opacity={q < 0.98 ? 1 : 0} /><path d={d} fill="none" stroke="#e8434f" strokeWidth={24} strokeLinecap="round" pathLength={100} strokeDasharray={`${100 * (1 - q)} 200`} opacity={q < 0.98 ? 1 : 0} />
        <ellipse cx={430} cy={690} rx={36} ry={22} fill="#3a3340" stroke={INK} strokeWidth={8} /></g>
        {A(t, "baba", { x: 290, y: 1990, s: 1.5, party: true, face: "shock", open: 0, pose: POSES.headHold })}{A(t, "mitu", { x: 790, y: 1960, s: 1.35, party: true, face: "shock", open: 0, pose: POSES.headHold })}
      </g>
    ),
  };
};
const mix = (c: string, k = 0.72) => { const n = parseInt(c.slice(1), 16), f = (v: number, w: number) => Math.round(v + (w - v) * k); return `rgb(${f(n >> 16, 240)},${f((n >> 8) & 255, 234)},${f(n & 255, 220)})`; };
const hex = (c: string) => "#" + (c.match(/\d+/g) ?? []).map((v) => Number(v).toString(16).padStart(2, "0")).join("");
const powder = (l: Look): Look => ({ ...l, skin: hex(mix(l.skin, 0.6)), hair: "#e9e2d3", top: hex(mix(l.top)), saree: l.saree && { cloth: hex(mix(l.saree.cloth)), border: hex(mix(l.saree.border)) } });
const PW = { mitu: powder(MINUTE.mituParty), ma: powder(MINUTE.maParty), baba: powder(MINUTE.babaParty) };
const Flour: React.FC = () => <g {...J}>{[[-84, -500, 22], [-46, -528, 26], [0, -536, 28], [46, -528, 26], [84, -500, 22]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#f3ecdc" strokeWidth={5} />)}<path d="M-50 -528 Q0 -556 50 -528 L70 -496 Q0 -520 -70 -496Z" fill="#f3ecdc" stroke="none" /></g>;
const dust = (t: number): Shot => {
  const on = t > M.dhulo + 0.85, q = (t - M.dhulo - 0.5) / 1.0, blow = t > M.dhulo + 0.4 && !on, p = (w: "mitu" | "ma" | "baba") => (on ? PW[w] : lookOf(w, true));
  return {
    cam: push(HM, t, M.dhulo, L("B5")),
    world: (
      <g>
        <Room plain /><Clock x={850} y={760} s={1.2} h={6} m={30} />
        {A(t, "baba", { x: 850, y: 1800, s: 1.65, look: p("baba"), face: on ? "sleepy" : "smile", gaze: -1, open: 0, front: on && <Flour /> })}
        {A(t, "mitu", { x: 215, y: 1830, s: 1.45, look: p("mitu"), face: on ? "sleepy" : "smile", gaze: 1, open: 0, front: on && <Flour /> })}
        {A(t, "ma", { x: 530, y: 1840, s: 1.8, look: p("ma"), face: on ? "flat" : "smile", squash: blow ? 1 : 0, open: blow ? 0.5 : undefined, pose: HOLD, front: <>{on && <Flour />}{!on && <GiftBox at={[0, -176]} s={1.15} dusty />}<Box on={on} /><Fist at={[-94, -170]} skin={p("ma").skin} /><Fist at={[94, -170]} skin={p("ma").skin} /></> })}
        <Puff x={530} y={1450} q={q} s={1.7} />
      </g>
    ),
  };
};
/** the same box once the dust is off: old brown paper with a cup on it */
const Box: React.FC<{ on: boolean }> = ({ on }) => on ? <g transform="translate(0 -176) scale(1.15)" {...J}><rect x={-80} y={-60} width={160} height={120} rx={8} fill="#b9a98e" strokeWidth={7} /><path d="M-60 -112 H60 V-60 H-60Z" fill="none" stroke="none" /><rect x={-54} y={-36} width={108} height={72} rx={6} fill="#efe6d0" strokeWidth={5} /><path d="M-24 -14 H18 Q18 20 -3 20 Q-24 20 -24 -14Z M18 -8 q18 0 12 14 q-6 8 -14 6" fill="#fff" strokeWidth={5} /></g> : null;
const dontRecall = (t: number): Shot => ({ cam: push(MID, t, L("B5") - 0.15, M.notun, 0.07), world: <g><Burst a="#2f9f94" b="#3fafa3" t={t} />{A(t, "baba", { x: 540, y: 1780, s: 2.15, look: PW.baba, face: t > M.morao - 0.05 ? "sly" : "flat", tilt: wave(t, 5, 3), pose: t > M.morao - 0.05 ? { l: [-112, -170], r: [168, -330 + wave(t, 14, 26)], re: [160, -240] } : POSES.shrug, front: <Flour /> })}</g> });
const wrapped = (t: number): Shot => { const k = pop(t, M.notun + 0.02, 9); return { cam: push(MID, t, M.notun, M.chor, 0.06), world: <g><Burst a="#7a55d0" b="#8a66dc" t={t} cy={1000} /><GiftBox at={[540, 1040]} s={4.6 * k} r={wave(t, 5, 4)} />{[[190, 640], [900, 610], [160, 1400], [920, 1420], [540, 560]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={(2.4 + wave(t + i, 9, 0.6)) * k} />)}</g> }; };

/* ---------- the rush ---------- */
const guiltyThree = (t: number): Shot => {
  const g = (i: number) => Math.sin(t * 6 + i * 1.7);
  return {
    cam: push(HM, t, M.chor, L("M6") - 1.0, 0.07),
    world: <g><Room plain /><Clock x={540} y={800} s={1.9} h={7} m={30} />{A(t, "baba", { x: 200, y: 1810, s: 1.65, party: true, face: "sly", gaze: g(0), open: 0, pose: POSES.hipR })}{A(t, "ma", { x: 880, y: 1810, s: 1.65, party: true, face: "sly", gaze: g(1), open: 0, pose: { l: [-66, -200], le: [-158, -232], r: [112, -170] } })}{A(t, "mitu", { x: 540, y: 1840, s: 1.5, party: true, face: "sly", gaze: g(2), open: 0, front: <Bag /> })}</g>,
  };
};
const Trio = (t: number, { ma = true, faces = ["smile", "flat", "smile"], cough = 0, gaze = [0, 0, 0] }: { ma?: boolean; faces?: CharProps["face"][]; cough?: number; gaze?: number[] }) => (
  <g>
    {Sit(t, "baba", { x: -140, y: -272, s: 0.89, party: true, face: faces[0], gaze: gaze[0], tilt: cough ? wave(t, 34, 7) : 0, open: cough ? hop(t, 17, 0.9) : undefined, pose: cough ? { l: [-112, -170], r: [18, -352], re: [140, -250] } : POSES.down })}
    {ma && Sit(t, "ma", { x: 150, y: -272, s: 0.89, party: true, face: faces[2], gaze: gaze[2], pose: POSES.down })}
    {Sit(t, "mitu", { x: 4, y: -186, s: 0.8, party: true, face: faces[1], gaze: gaze[1], pose: HOLD, front: <><GiftBox at={[0, -178]} s={1.05} /><Fist at={[-92, -180]} skin={MINUTE.mitu.skin} /><Fist at={[92, -180]} skin={MINUTE.mitu.skin} /></> })}
  </g>
);
const Street: React.FC = () => <g><rect x={-400} y={-500} width={1880} height={3000} fill="#a9e0f2" /><g {...J}><rect x={-220} y={420} width={620} height={1080} fill="#ffc98a" strokeWidth={9} /><path d="M-260 420 H440" strokeWidth={34} /><rect x={20} y={960} width={230} height={540} fill="#a8683a" strokeWidth={9} /><circle cx={215} cy={1240} r={14} fill="#ffd34d" strokeWidth={5} />{[-150, 150].map((x) => <rect key={x} x={x} y={600} width={170} height={210} fill="#8fd6f5" strokeWidth={9} />)}<path d="M700 1500 V1040 H1500 V1500Z" fill="#8acb72" strokeWidth={9} />{[[780, 980, 120], [980, 900, 150], [1140, 1000, 110]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#4fa352" strokeWidth={9} />)}</g><rect x={-400} y={1500} width={1880} height={1000} fill="#d9c9a8" stroke={INK} strokeWidth={9} /></g>;
const leaving = (t: number): Shot => {
  const run = [[M.dour1, L("M7") - 0.45], [M.dour2, M.kere + 0.1]].find(([a, b]) => t >= a && t < b), seat = 430 + 150 * 1.2;
  let node: React.ReactNode = null;
  if (run) {
    const [a, b] = run, m = (a + b) / 2, q = t < m ? ramp(t, a, a + 0.42) : 1 - ramp(t, b - 0.42, b);
    node = A(t, "ma", { x: seat + (-300 - seat) * q, y: 1860 - hop(t, 18, 34), s: 1.45, party: true, face: "shock", gaze: t < m ? -1 : 1, open: 0, tilt: t < m ? -9 : 9, stride: wave(t, 22, 32), pose: { l: [-150, -330 + wave(t, 22, 40)], r: [150, -330 - wave(t, 22, 40)] } });
  }
  return {
    cam: HM,
    world: (
      <g>
        <Street />
        <g transform="translate(430 1830) scale(1.22)"><Rickshaw x={0} y={0} frame={0} />{Trio(t, { ma: !run, faces: [run ? "sleepy" : "sly", "flat", mouthOf(t, "ma") > 0 ? "shock" : "sly"], gaze: [run ? 0 : 1, run ? -1 : 0, 0] })}</g>
        <Char look={MINUTE.rickshaw} seed={8} x={930} y={1880} s={1.3} frame={t * FPS} face="sleepy" mouth={run ? 1 : 0.2} pose={run ? POSES.yawn : POSES.down} />
        {node}
      </g>
    ),
  };
};
const phoneTaken = (t: number): Shot => {
  const grab = pop(t, M.kere + 0.05, 10), drop = ramp(t, M.dhorle - 0.45, M.dhorle), px = -140 + 262 * drop, py = -390 + 200 * drop - Math.sin(drop * Math.PI) * 110, sk = MINUTE.maParty.skin;
  return {
    cam: push(MID, t, M.kere, M.jatra, 0.05),
    world: (
      <g>
        <Burst a="#d8443c" b="#e2574e" t={t} />
        {A(t, "baba", { x: 860, y: 1760, s: 1.55, party: true, face: "sad", gaze: -1, open: 0, pose: { l: [-160, -330], le: [-150, -230], r: [112, -170] } })}
        {A(t, "ma", { x: 400, y: 1810, s: 2.0, party: true, face: "angry", gaze: 0, pose: { l: drop >= 1 ? [-150, -410 + wave(t, 12, 12)] : [-138 + 230 * drop, -340 + 130 * drop], le: [-168, -250], r: [120, -236], re: [148, -250] }, front: <>{drop < 0.95 && <Phone x={px + 330 * (1 - grab)} y={py + 60 * (1 - grab)} r={-8 + 40 * drop + 70 * (1 - grab)} s={0.95} />}<Handbag at={[124, -190]} s={1.3} /><Fist at={[122, -238]} skin={sk} />{drop < 1 ? <Fist at={[-138 + 230 * drop, -340 + 130 * drop]} skin={sk} /> : <g transform={`translate(-300 ${wave(t, 12, 12)})`}><Finger skin={sk} /></g>}</> })}
      </g>
    ),
  };
};
const COUGH = L("B6");
const ride = (t: number): Shot => {
  const b = hop(t, 9, 9), cough = t > COUGH - 0.05 && t < COUGH + 1.05 ? 1 : 0, asks = t > L("T9") - 0.1 && t < LE("T9") + 0.2;
  return {
    cam: { ...HM, x: 540 + wave(t, 2.2, 10), z: HM.z * (1 + 0.05 * lin(t, M.jatra, L("T10"))) },
    world: <g><Road t={t} /><SunBaba x={870} y={740} s={0.42} t={t} k={0} /><g transform={`translate(540 ${1900 - b}) scale(1.42) rotate(${wave(t, 4.5, 0.8)})`}><Rickshaw x={0} y={0} frame={t * FPS} />{Trio(t, { faces: [cough ? "shock" : t > COUGH ? "sheepish" : "smile", asks ? "talk" : "flat", asks || cough ? "shock" : "sheepish"], cough, gaze: [t > COUGH + 1 ? 1 : asks ? 1 : 0, asks ? 0 : -1, t > COUGH ? -1 : 0] })}</g></g>,
  };
};
const sunRelative = (t: number): Shot => ({ cam: push(MID, t, L("T10") - 0.2, M.gate, 0.07), world: <g><rect x={-400} y={-500} width={1880} height={3000} fill="#7fd0f2" />{[[160, 520, 1.3], [820, 1450, 1.6], [150, 1500, 1.1]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t + i, 0.8, 30)} ${y}) scale(${s})`} d="M-110 0 q10 -60 70 -50 q40 -60 90 -10 q60 -10 60 60Z" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />)}<SunBaba x={540} y={1060} s={1.35} t={t} k={pop(t, L("T10") + 1.1, 9)} /></g> });

/* ---------- the wedding house, three hours early ---------- */
const GT = { x: 520, y: 1600, s: 1.25 };
const Yard: React.FC<{ t: number; ho?: boolean; done?: boolean }> = ({ t, ho = true, done }) => (
  <g>
    <Sky warm />
    <Gate at={[GT.x, GT.y]} s={GT.s} done={done} />
    <Ladder x={945} y={1640} h={560} />
    {A(t, "deko", { x: 822, y: 1370, s: 0.98, face: "flat", gaze: -1, pose: { l: [-112, -170], r: [126, -410], re: [172, -290] }, front: ho && <><LetterHo at={[132, -478]} r={8} s={1.15} /><Fist at={[126, -410]} skin={MINUTE.deko.skin} /></> })}
  </g>
);
const arrive = (t: number): Shot => {
  const q = ramp(t, M.gate, M.gate + 1.0), st = q < 1 ? wave(t, 12, 18) : 0, y = 1900 - (q < 1 ? hop(t, 12, 12) : 0);
  return {
    cam: push({ ...HM, y: 1150 }, t, M.gate, M.kone, 0.04),
    world: (
      <g>
        <Yard t={t} />
        {A(t, "baba", { x: -240 + 400 * q, y, s: 1.25, party: true, face: "happy", open: 0, stride: st, pose: POSES.hipR })}
        {A(t, "ma", { x: 40 + 400 * q, y, s: 1.3, party: true, face: "happy", stride: -st, pose: t > L("M9") ? { l: [-66, -200], le: [-158, -232], r: [165, -380 + wave(t, 10, 16)], re: [160, -270] } : POSES.down })}
        {A(t, "mitu", { x: 290 + 400 * q, y: y + 20, s: 1.12, party: true, face: "smile", open: 0, stride: st, pose: HOLD, front: <GiftBox at={[0, -178]} s={1.05} /> })}
      </g>
    ),
  };
};
const brideRuns = (t: number): Shot => {
  const q = lin(t, M.kone + 0.8, M.kone + 1.6), sh = t < M.kone + 0.8 ? wave(t, 80, 9) : 0;
  return { cam: { ...push(MID, t, M.kone, L("D1"), 0.1), x: 540 + sh }, world: <g><Burst a="#e85c92" b="#f06fa1" t={t} />{q > 0 && <g transform={`translate(${470 - 60 * q} ${980 + 760 * q * q}) rotate(${q * 420}) scale(2.3)`} {...J}><circle r={24} fill="#8ed16f" strokeWidth={5} /><circle r={16} fill="#dff5c8" stroke="none" /></g>}{[0, 1, 2].map((i) => q > 0 && <Puff key={i} x={500 + i * 170 * q} y={1720} q={lin(t, M.kone + 0.8 + i * 0.1, M.kone + 1.3 + i * 0.1)} s={0.55} />)}<Char look={MINUTE.koneMask} seed={9} x={540 + 1100 * q} y={1790 - (q > 0 ? hop(t, 20, 40) : 0)} s={2.1} frame={t * FPS} tilt={q > 0 ? 14 : wave(t, 40, 3)} stride={q > 0 ? wave(t, 26, 34) : 0} pose={POSES.raise} front={<FacePack mouth={0.7 + wave(t, 40, 0.3)} />} /></g> };
};
const dekoAsks = (t: number): Shot => ({
  cam: push(MID, t, L("D1") - 0.2, L("B7"), 0.05),
  world: <g><rect x={-400} y={-500} width={1880} height={3000} fill="#a9e0f2" /><g transform="translate(-160 700) scale(1.9)"><Gate at={[0, 640]} s={1} /></g><Ladder x={560} y={2300} h={1500} />{A(t, "deko", { x: 540, y: 1790, s: 2.0, face: "flat", tilt: t > LE("D1") ? 5 : 0, pose: { l: [-112, -170], r: [146, -400], re: [176, -270] }, front: <><LetterHo at={[150, -474]} r={8 + wave(t, 3, 3)} s={1.15} /><Fist at={[146, -404]} skin={MINUTE.deko.skin} /></> })}</g>,
});
const toEat = (t: number): Shot => ({ cam: push(MID, t, L("B7") - 0.12, L("D2")), world: <g><Burst a="#3f8fc4" b="#4f9fd2" t={t} />{A(t, "ma", { x: 890, y: 1780, s: 1.6, party: true, face: "happy", gaze: -1, open: 0 })}{A(t, "mitu", { x: 175, y: 1790, s: 1.4, party: true, face: "happy", gaze: 1, open: 0, front: <Bag /> })}{A(t, "baba", { x: 530, y: 1800, s: 2.0, party: true, face: "happy", pose: { l: [-66, -200], le: [-158, -232], r: [70, -240 + wave(t, 12, 12)], re: [160, -240] } })}</g> });
const fiveNow = (t: number): Shot => { const k = pop(t, M.ekhon - 0.03, 9); return { cam: { ...push(MID, t, M.ekhon, M.jome, 0.1), x: 540 + wave(t, 90, 16) * Math.exp(-Math.max(0, t - M.ekhon) * 6) }, world: <g><Burst a="#d8443c" b="#e2574e" t={t} cy={1130} /><Clock x={540} y={1140} s={5 * k} h={5} m={0} /></g> }; };
const frozen = (t: number): Shot => {
  const f = M.jome; // nobody moves, not even to blink
  return {
    cam: { ...HM, z: HM.z * (1 + 0.16 * lin(t, M.jome, L("T11"))) },
    world: <g><Sky warm /><Gate at={[GT.x, GT.y]} s={GT.s} />{A(f, "baba", { x: 205, y: 1850, s: 1.6, party: true, face: "shock", open: 0, gaze: 0, pose: POSES.hipR })}{A(f, "ma", { x: 880, y: 1850, s: 1.6, party: true, face: "shock", open: 0 })}{A(f, "mitu", { x: 540, y: 1870, s: 1.45, party: true, face: "shock", open: 0, pose: HOLD, front: <GiftBox at={[0, -178]} s={1.05} /> })}<rect x={-400} y={-500} width={1880} height={3000} fill="#5f7fc0" opacity={0.34 * ramp(t, M.jome, M.jome + 0.4)} /></g>,
  };
};
const confess = (who: "mitu" | "baba" | "ma", bg: [string, string]) => (t: number): Shot => ({
  cam: push(MID, t, { mitu: L("T11"), baba: L("B8"), ma: L("M10") }[who] - 0.2, { mitu: M.plus1, baba: M.plus2, ma: M.plus3 }[who], 0.08),
  world: <g><rect x={-400} y={-500} width={1880} height={3000} fill={bg[0]} /><ellipse cx={540} cy={1300} rx={640} ry={760} fill={bg[1]} />{A(t, who, { x: 540, y: 1790, s: who === "mitu" ? 2.2 : 2.05, party: true, face: "sheepish", gaze: wave(t, 5, 1), tilt: 5, pose: who === "mitu" ? { l: [-30, -230], le: [-140, -220], r: [30, -230], re: [140, -220] } : who === "baba" ? { l: [-112, -170], r: [70, -500], re: [180, -360] } : POSES.yawn })}</g>,
});
const cMitu = confess("mitu", ["#5fae7c", "#79c293"]), cBaba = confess("baba", ["#4f8fc0", "#6aa6d2"]), cMa = confess("ma", ["#c9558a", "#d9709f"]);
/** quick memory: who did it, and the clock goes once round */
const flash = (n: 0 | 1 | 2) => (t: number): Shot => {
  const a = [M.plus1, M.plus2, M.plus3][n], q = ramp(t, a + 0.05, a + 0.5), k = pop(t, a + 0.4, 8), who = (["mitu", "baba", "ma"] as const)[n];
  return {
    cam: push(MID, t, a, a + 1.4, 0.05),
    world: (
      <g>
        <Room plain />
        <Clock x={600} y={860} s={3.0} h={4 + n} m={60 * q} />
        {A(t, who, { x: 300, y: n === 2 ? 1880 : 1850, s: n === 0 ? 1.75 : 1.8, face: "sly", gaze: 1, open: 0, pose: n === 2 ? { l: [-112, -170], r: [150, -390], re: [172, -270] } : { l: [-112, -170], r: [138, -440], re: [172, -310] }, front: n === 1 ? <g transform={`translate(${142 + wave(t, 12, 12)} -462)`}><path d="M-44 -30 Q0 -44 42 -28 Q50 4 38 34 Q0 22 -40 30Z" fill="#ffd45e" stroke={INK} strokeWidth={7} /></g> : n === 2 ? <><Battery x={150} y={-440} s={1.05} r={12} /><Fist at={[150, -390]} skin={MINUTE.ma.skin} /></> : undefined })}
        <rect x={-400} y={-500} width={1880} height={3000} fill="#c98a3c" opacity={0.2} />
        <g transform={`translate(790 1480) rotate(-8) scale(${k})`}><circle r={190} fill="#e02f3c" stroke={INK} strokeWidth={14} /><text y={78} textAnchor="middle" fontSize={230} fontWeight={700} fontFamily={HIND} fill="#fff" stroke={INK} strokeWidth={18} paintOrder="stroke">+১</text></g>
      </g>
    ),
  };
};
const plus1 = flash(0), plus2 = flash(1), plus3 = flash(2);
const giveGift = (t: number): Shot => {
  const q = ramp(t, M.upohar + 0.05, M.upohar + 0.4), torn = t > M.upohar + 0.55, spark = pop(t, L("K1") - 0.1, 9), sk = MINUTE.konerBaba.skin;
  return {
    cam: push({ ...HM, y: 1200 }, t, M.upohar, L("K1") + 1.45, 0.06),
    world: (
      <g>
        <WedHall lit={0} fill="#f3d6c0" gy={600} />
        {A(t, "baba", { x: 130, y: 1800, s: 1.45, party: true, face: "happy", gaze: 1, open: 0, pose: POSES.hipR })}
        {A(t, "ma", { x: 395, y: 1830, s: 1.5, party: true, face: "happy", gaze: 1, open: 0, pose: { l: [-112, -170], r: [150 - 40 * q, -260 + 80 * q], re: [150, -220] } })}
        {A(t, "konerBaba", { x: 790, y: 1840, s: 1.75, face: spark ? "shock" : "happy", gaze: 0, tilt: spark ? 0 : -4, pose: HOLD, front: <><g transform={`translate(${-190 * (1 - q)} 0)`}><GiftBox at={[0, -180]} s={1.2} />{torn && <g transform="translate(-96 -252)" {...J}><path d="M0 0 H92 L76 22 L84 40 L52 48 L50 74 L22 70 L0 92Z" fill="#3f9be0" strokeWidth={7} /><path d="M18 16 h32 q0 34 -16 34 q-16 0 -16 -34Z" fill="#fff" strokeWidth={5} /></g>}</g><Fist at={[-100, -176]} skin={sk} /><Fist at={[100, -176]} skin={sk} /></> })}
        {spark > 0 && [[610, 1130], [980, 1100], [820, 800]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={(1.9 + wave(t + i, 9, 0.5)) * spark} />)}
      </g>
    ),
  };
};
const itWasMine = (t: number): Shot => {
  const sk = MINUTE.konerBaba.skin, you = t > M.apnader - 0.05;
  return { cam: { ...push(MID, t, L("K1") + 1.45, M.chhad, 0.08) }, world: <g><Burst a="#8a4fc0" b="#9a60cc" t={t} />{A(t, "konerBaba", { x: 540, y: 1780, s: 2.05, face: "happy", tilt: wave(t, 6, 5), pose: you ? { l: [-60, -216], le: [-150, -220], r: [168, -360 + wave(t, 12, 16)], re: [165, -260] } : { l: [-50, -216], le: [-140, -210], r: [50, -216], re: [140, -210] }, front: <><CupSet at={[0, -200]} s={1.2} /><Fist at={[-104, -184]} skin={sk} />{!you && <Fist at={[104, -184]} skin={sk} />}</> })}</g> };
};
const ceiling = (t: number): Shot => {
  const up = ramp(t, M.chhad + 0.05, M.chhad + 0.35);
  const roll = <g transform="translate(0 -428)" {...J}>{[-40, 40].map((x) => <g key={x}><circle cx={x} cy={-4} r={25} fill="#fff" strokeWidth={7} /><circle cx={x} cy={-4 - 14 * up} r={9} fill={INK} stroke="none" /></g>)}</g>;
  return { cam: push({ ...HM, y: 1200 }, t, M.chhad, M.faka, 0.07), world: <g><WedHall lit={0} fill="#f3d6c0" gy={600} />{A(t, "baba", { x: 225, y: 1820, s: 1.8, party: true, face: "sheepish", open: 0, tilt: -9 * up, pose: { l: [-40, -330], le: [-150, -240], r: [112, -170] }, front: roll })}{A(t, "ma", { x: 850, y: 1820, s: 1.8, party: true, face: "sheepish", open: 0, tilt: 9 * up, front: roll, pose: POSES.hold })}{A(t, "mitu", { x: 540, y: 1850, s: 1.45, party: true, face: "flat", open: 0, gaze: t > M.chhad + 0.7 ? 1 : -1, front: <Bag /> })}</g> };
};

/* ---------- the five minutes ---------- */
const Rows: React.FC = () => <g>{[[1390, 0.8, 6], [1500, 1.0, 5]].map(([y, s, n], r) => Array.from({ length: n }, (_, i) => <Chair key={`${r}${i}`} x={540 + (i - (n - 1) / 2) * 235 * s} y={y} s={s} c={["#e8434f", "#c9354f"][r]} />))}</g>;
const emptyHall = (t: number): Shot => {
  const pat = t > M.faka + 0.85, sit = ramp(t, M.faka + 0.1, M.faka + 0.7);
  return {
    cam: { x: 540, y: 1240, z: 1.14 + 0.1 * lin(t, M.faka, L("T12") - 0.5) },
    world: <g><WedHall lit={0} fill="#e6d3b6" gy={640} /><Rows />{A(t, "baba", { x: 540, y: 1810, s: 1.65, party: true, face: pat ? "sad" : "flat", open: 0, gaze: pat ? 1 : wave(t, 3, 1), tilt: 4 * sit, pose: pat ? { l: [-112, -170], r: [70 + wave(t, 13, 10), -178], re: [160, -240] } : POSES.down })}</g>,
  };
};
const FoldedBoard: React.FC = () => <g {...J}><rect x={-62} y={-54} width={124} height={108} rx={8} fill="#fffdf5" strokeWidth={8} /><rect x={-50} y={-42} width={42} height={36} rx={4} fill="#e8434f" strokeWidth={5} /><rect x={8} y={-42} width={42} height={36} rx={4} fill="#3f9be0" strokeWidth={5} /><rect x={-50} y={8} width={42} height={34} rx={4} fill="#45b35c" strokeWidth={5} /><rect x={8} y={8} width={42} height={34} rx={4} fill="#ffd034" strokeWidth={5} /><path d="M62 -46 L74 -36 V60 H-46 L-54 52" fill="none" strokeWidth={6} /></g>;
const askFive = (t: number): Shot => {
  const a = L("T12") - 0.55, q = ramp(t, a, a + 0.4), nod = t > L("B9") - 0.15, sk = MINUTE.mitu.skin;
  return {
    cam: push({ ...HM, y: 1220, z: 1.12 }, t, a, M.khela, 0.07),
    world: (
      <g>
        <WedHall lit={0} fill="#e6d3b6" gy={640} /><Rows />
        <Chair x={315} y={1850} s={2.1} c="#e8434f" />
        {Sit(t, "baba", { x: 315, y: 1830, s: 1.75, party: true, face: nod ? "smile" : "sad", gaze: t > a + 0.35 ? 1 : 0, tilt: t > a + 0.35 ? 4 : 0, pose: nod ? { l: [-70, -190], r: [168, -260], re: [150, -230] } : { l: [-70, -190], r: [70, -190] } })}
        {A(t, "mitu", { x: 1020 - 215 * q, y: 1840, s: 1.6, party: true, face: "smile", gaze: -1, pose: { l: [-150, -270], le: [-120, -200], r: [-60, -240], re: [110, -200] }, front: <><Bag board={false} /><g transform="translate(-130 -282) scale(1.1)"><FoldedBoard /></g><Fist at={[-150, -232]} skin={sk} /><Fist at={[-72, -236]} skin={sk} /></> })}
      </g>
    ),
  };
};
const Players = (t: number, happy = true) => {
  const cheer = t > M.khela + 0.6 && t < L("T13") + 1.2 || t > M.alo + 0.9, thief = t > L("T13") + 1.6 && t < M.alo, dq = (t * 0.9) % 1;
  return (
    <g>
      <Stage at={[0, 0]} s={0.98} />
      {Sit(t, "baba", { x: -214, y: 60 - (cheer ? hop(t, 11, 14) : 0), s: 0.74, party: true, face: happy ? "happy" : "shock", open: cheer ? 0.8 : 0.2, pose: cheer ? { l: [-168, -430 + wave(t, 12, 14)], le: [-158, -300], r: [168, -430 - wave(t, 12, 14)], re: [158, -300] } : { l: [-112, -190], r: [96, -200] } })}
      {Sit(t, "mitu", { x: 0, y: 66, s: 0.66, party: true, face: "happy", open: cheer ? 0.7 : 0.1, tilt: wave(t, 6, 4), pose: { l: [-112, -210], r: [96, -300 + wave(t, 8, 20)], re: [150, -230] } })}
      {Sit(t, "ma", { x: 212, y: 60, s: 0.74, party: true, face: thief ? "sly" : "happy", open: 0, gaze: thief ? -1 : 0, pose: thief ? { l: [-168, -150 + wave(t, 6, 10)], le: [-160, -230], r: [84, -190], re: [146, -230] } : { l: [-112, -190], r: [112, -190] } })}
      <ellipse cx={0} cy={148} rx={210} ry={48} fill="#a8683a" stroke={INK} strokeWidth={8} /><path d="M-80 190 V240 M80 190 V240" stroke={INK} strokeWidth={26} />
      <Ludo at={[0, 140]} s={1.02} flat /><Goti at={[-60, 140]} c="#e8434f" /><Goti at={[-8, 162]} c="#45b35c" /><Goti at={thief ? [62 + 30 * Math.sin(t * 6), 120 - 16 * Math.abs(Math.sin(t * 6))] : [60, 130]} c="#ffd034" /><Dice at={[138, 138 - Math.abs(Math.sin(dq * Math.PI * 3)) * 40 * (1 - dq)]} s={0.8} r={dq < 0.7 ? dq * 700 : 12} />
    </g>
  );
};
const GUESTS: [Look, number, number][] = [[LOOKS.cust1, -120, 1.15], [LOOKS.extra2, 180, 1.1], [LOOKS.torun, 420, 1.15], [LOOKS.cust2, 700, 1.1], [LOOKS.extra1, 960, 1.15], [LOOKS.cust4, 1210, 1.1]];
const Guests = (t: number, k: number, y = 1420) => <g>{GUESTS.map(([l, x, s], i) => k * 7 > i && <g key={i} transform={`translate(0 ${(1 - Math.min(1, (k * 7 - i) * 1.4)) * 60})`}>{Extra(t, l, 20 + i, { x, y, s, face: i % 2 ? "happy" : "smile", gaze: x < 440 ? 1 : -1, mouth: hop(t + i, 7, 0.5) * (i % 3 ? 1 : 0) })}</g>)}</g>;
const playing = (t: number): Shot => ({
  cam: { x: 460, y: 1290, z: 1.27 + 0.07 * lin(t, M.khela, M.alo) },
  world: <g><WedHall lit={0} t={t} fill="#f7e2b0" gy={600} /><g transform="translate(460 1480) scale(1.28)">{Players(t)}</g></g>,
});
const gateDone = (t: number): Shot => {
  const put = t > M.alo + 0.32;
  return { cam: { x: 585, y: 990, z: 1.2 }, world: <g><Yard t={t} ho={!put} done={put} /><rect x={-400} y={-500} width={1880} height={3000} fill="#2a2a78" opacity={0.2} />{put && Array.from({ length: 15 }, (_, i) => <circle key={i} cx={110 + i * 60} cy={690} r={17} fill={Math.floor(t * 8 + i) % 2 ? "#fff3a0" : "#ff7ba8"} stroke={INK} strokeWidth={5} />)}</g> };
};
const PAN = M.alo + 0.95;
const fullHall = (t: number): Shot => {
  const q = ramp(t, PAN + 0.4, PAN + 1.15);
  return {
    cam: { x: 460 + 215 * q, y: 1250 - 40 * q, z: 1.15 - 0.25 * q },
    world: <g><WedHall lit={1} t={t} fill="#ffe7ae" />{Guests(t, 0.35 + 0.65 * lin(t, PAN - 0.3, PAN + 0.6), 1500)}<g transform="translate(460 1480) scale(1.28)">{Players(t)}</g><Char look={MINUTE.kone} seed={9} x={1105} y={1800} s={1.62} frame={t * FPS} face="flat" gaze={t > PAN + 1.5 && t < PAN + 2.0 ? 0 : -1} pose={{ l: [-18, -214], le: [-126, -222], r: [18, -222], re: [126, -222] }} front={<KoneKit />} /></g>,
  };
};

/* ---------- ten at night ---------- */
const hungry = (t: number): Shot => {
  const s = (i: number) => (t > M.pet + 0.1 + i * 0.32 && t < M.pet + 1.1 + i * 0.32 ? wave(t, 70, 6) : 0);
  const wavy = (x: number, y: number, i: number) => s(i) !== 0 && <g {...J} fill="none">{[-1, 1].map((d) => [0, 1].map((j) => <path key={`${d}${j}`} d={`M${x + d * (120 + j * 40)} ${y - 60 - j * 14} q${d * 24} 30 0 60 t0 60`} stroke="#fff" strokeWidth={12} />))}</g>;
  return {
    cam: push(HM, t, M.pet, M.phone, 0.05),
    world: (
      <g>
        <WedHall lit={1} t={t} fill="#ffe0a0" /><Clock x={540} y={760} s={1.35} h={10} m={0} />{Guests(t, 1, 1450)}
        {A(t, "baba", { x: 200 + s(0), y: 1830, s: 1.62, party: true, face: "sad", open: 0, pose: BELLY })}{A(t, "mitu", { x: 540 + s(1), y: 1850, s: 1.45, party: true, face: "sad", open: 0, pose: BELLY })}{A(t, "ma", { x: 880 + s(2), y: 1830, s: 1.62, party: true, face: "sad", open: 0, pose: BELLY })}
        {wavy(200, 1490, 0)}{wavy(540, 1530, 1)}{wavy(880, 1490, 2)}
        <Table y={1720} w={1240} cloth="#e8434f" />{[200, 540, 880].map((x) => <Plate key={x} x={x} y={1716} s={1.15} />)}
      </g>
    ),
    over: <div style={{ position: "absolute", top: 150, width: 1080, textAlign: "center", fontSize: 190, fontWeight: 700, transform: `rotate(-3deg) translateX(${wave(t, 60, 8)}px) scale(${pop(t, M.pet + 0.1, 9)})`, ...outlined("#ffd62e", 28) }}>গুড়ুড়ুড়!</div>,
  };
};
const speaker = (t: number): Shot => {
  const sk = MINUTE.konerBaba.skin, on = t > L("G1") - 0.05;
  return {
    cam: push(MID, t, M.phone, M.borpach, 0.06),
    world: <g><Burst a="#c9553a" b="#d5664b" t={t} />{A(t, "konerBaba", { x: 470, y: 1790, s: 2.0, face: on ? "shock" : "flat", open: 0, gaze: 1, pose: { l: [-112, -170], r: [160, -330], re: [170, -220] }, front: <><Phone x={164} y={-388} r={8} s={1.0} /><Fist at={[160, -326]} skin={sk} /></> })}{on && [0, 1, 2].map((i) => { const q = (t * 1.6 + i / 3) % 1; return <path key={i} transform={`translate(${870 + q * 110} 1020) scale(${0.7 + q * 1.5})`} d="M0 -60 Q44 0 0 60" fill="none" stroke="#ffd62e" strokeWidth={16} strokeLinecap="round" opacity={1 - q} />; })}</g>,
  };
};
/** the very first picture again, with another man in it */
const groomFoam = (t: number): Shot => ({ cam: push(MID, t, M.borpach - 0.1, M.takano, 0.04), world: <g><Bath />{A(t, "bor", { x: 520, y: 1770, s: 2.1, tilt: wave(t, 3, 3), face: t > LE("G1") ? "sly" : "smile", pose: CALL, front: onPhone(MINUTE.bor.skin) })}<Bubbles t={t} /></g> });
const lookRound = (t: number): Shot => {
  const a = M.takano, roll = t > L("T14") - 0.7, g = Math.floor((t - a) / 0.45) % 2 ? 1 : -1, dq = lin(t, L("T14") - 0.55, L("T14") + 0.05), say = t > L("T14") - 0.1;
  return {
    cam: push(HM, t, a, M.loop, 0.09),
    world: (
      <g>
        <WedHall lit={1} t={t} fill="#ffe0a0" />{Guests(t, 1, 1450)}
        {A(t, "baba", { x: 200, y: 1830, s: 1.62, party: true, face: say ? "happy" : "flat", gaze: 1, open: 0, pose: say ? POSES.raise : POSES.down })}{A(t, "ma", { x: 880, y: 1830, s: 1.62, party: true, face: say ? "sly" : "flat", gaze: -1, open: 0 })}
        {A(t, "mitu", { x: 540, y: 1850, s: 1.5, party: true, face: say ? "happy" : roll ? "sly" : "flat", gaze: roll ? 0 : g, pose: roll && !say ? { l: [-112, -190], r: [60, -300 + 60 * dq], re: [150, -230] } : { l: [-112, -190], r: [112, -190] } })}
        <Table y={1690} w={1240} cloth="#e8434f" />
        <Ludo at={[540, 1700]} s={1.7} flat /><Goti at={[450, 1700]} s={1.6} c="#e8434f" /><Goti at={[640, 1720]} s={1.6} c="#ffd034" />{roll && <Dice at={[640 + 130 * dq, 1500 + 190 * dq - Math.abs(Math.sin(dq * 9)) * 70 * (1 - dq)]} s={1.6} r={dq * 760} />}
      </g>
    ),
  };
};

const AV: React.FC<{ id: string; t: number; who: Who; x: number; y: number; r: number; face: CharProps["face"]; bg: string; s: number; look?: Look; front?: React.ReactNode; pose?: Pose }> = ({ id, t, who, x, y, r, face, bg, s, front, pose }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} />
    <g clipPath={`url(#${id})`}>{A(t, who, { x: 0, y: r * 0.16 + 428 * r * 0.0058, s: r * 0.0058, face, open: 0, front, pose })}</g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={10} />
  </g>
);
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return hook(0); // back to the first frame: the loop
  const a = M.loop;
  return {
    cam: MID,
    world: <g><Burst a="#2f5aa8" b="#3d69b8" t={t} cy={1000} /><AV id="avb" t={t} who="baba" x={540} y={950} r={270} face="sly" bg="#bfe6f5" s={pop(t, a + 0.1, 10)} pose={CALL} front={onPhone(MINUTE.baba.skin)} />{([["mitu", "flat", "#d5efc0", 290], ["ma", "sly", "#ffe3a3", 790]] as const).map(([w, f, c, x], i) => <AV key={i} id={`av${i}`} t={t} who={w} x={x} y={1385 + wave(t + i, 2, 6)} r={185} face={f} bg={c} s={pop(t, a + 0.25 + i * 0.1, 11)} />)}</g>,
    over: (
      <>
        <div style={{ position: "absolute", top: 170, width: 1080, textAlign: "center", fontSize: 108, fontWeight: 700, lineHeight: 1.22, transform: `rotate(-2deg) scale(${pop(t, a, 9)})`, ...outlined("#fff", 24) }}>আপনার বাসায়<br /><span style={outlined("#ffd62e", 24)}>পাঁচ মিনিট</span> মানে<br />কতক্ষণ?</div>
        <div style={{ position: "absolute", top: 1715, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.7, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 72, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে লিখুন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [HOOK_OUT, foamCall], [L("T2") - 0.3, askLudo], [M.ghum, fellAsleep], [M.khata, book], [M.dorja, doorChat], [L("T4") - 0.3, brushing], [M.chuti - 0.12, schoolShut], [L("T5") - 0.3, lastWedding], [M.ekta - 0.1, potato], [L("M1") - 0.12, potatoThreat],
  [M.card, card], [M.mochha, wipe], [M.tool, maBattery], [M.dupur, lunch], [M.roast - 0.1, roast], [L("T7") - 0.35, tiptoe], [M.kata, cutClock], [M.hashi, slyMitu],
  [L("M4") - 0.4, hill], [M.fita, hopping], [L("T8") - 0.3, surgeon], [M.abar, swallowed], [M.dhulo, dust], [L("B5") - 0.15, dontRecall], [M.notun, wrapped],
  [M.chor, guiltyThree], [L("M6") - 1.0, leaving], [M.kere, phoneTaken], [M.jatra, ride], [L("T10") - 0.2, sunRelative],
  [M.gate, arrive], [M.kone, brideRuns], [L("D1") - 0.2, dekoAsks], [L("B7") - 0.12, toEat], [L("D2") - 0.15, dekoAsks], [M.ekhon - 0.05, fiveNow], [M.jome, frozen],
  [L("T11") - 0.2, cMitu], [M.plus1, plus1], [L("B8") - 0.2, cBaba], [M.plus2, plus2], [L("M10") - 0.2, cMa], [M.plus3, plus3], [M.upohar, giveGift], [L("K1") + 1.45, itWasMine], [M.chhad, ceiling],
  [M.faka, emptyHall], [L("T12") - 0.55, askFive], [M.khela, playing], [M.alo, gateDone], [PAN, fullHall], [M.pet, hungry], [M.phone, speaker], [M.borpach - 0.1, groomFoam], [M.takano, lookRound], [M.loop, endCard],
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

export const MinuteVideo: React.FC = () => {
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
      {a0 > 0 && t - a0 < 0.08 && <AbsoluteFill style={{ background: "#fff", opacity: 0.35 * (1 - (t - a0) / 0.08) }} />}
      <Audio src={staticFile("minute/mix.wav")} />
    </AbsoluteFill>
  );
};
