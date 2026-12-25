// "ইদ্রিস পিয়নের কাক": a retired postman trains crows to return everything to its rightful address.
// Told by রতন, the live-in son-in-law. All timing comes from story/idris_kak/build.py (timing.json).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, LOOKS, Look, Pose, POSES } from "../dorji/chars";
import { Phone, Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Ladder, Ledger } from "../bondhu/set";
import { Mist, Outdoors, Tree } from "../gofur/set";
import { TeaGlass } from "../nuru/set";
import { AmmaAge, Brick, Crow, Crown, Goat, IDRIS, Pillow, PostmanKit, Sandals, Shine, Wig } from "./chars";
import { Haul } from "./Sheet";
import {
  Bicycle, BrickDefs, Calendar, Chair, Crowd, HandFan, IdrisYard, Jatra, Khat, Lantern, Letter, Mic, NightVillage, Platform, Pot, Pucca, RiceMat, Room, School, SchoolBench,
  StoneBar, TeaCounter, TeaStall, TinRoomNight, TinYard, Trunk, TWELVE,
} from "./set";
import timing from "./timing.json";

const FPS = 60;
export const IDRIS_FRAMES = timing.total;
const DROP = 120;
const END = timing.total / FPS;
const M = timing.mark;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const pop = (t: number, at: number, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));

type Line = { k: string; who: string; a: number; b: number; text: string };
const LN = timing.lines as Line[];
const LK: Record<string, Line> = Object.fromEntries(LN.map((l) => [l.k, l]));
const L = (k: string) => LK[k].a;
const LE = (k: string) => LK[k].b;
const mouthOf = (t: number, who: string) => (LN.some((l) => l.who === who && t >= l.a && t < l.b) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);

type Cam = { x: number; y: number; z: number };
type Shot = { cam: Cam; at?: Record<string, { x: number; y: number }>; world: React.ReactNode; over?: React.ReactNode; tag?: string; moon?: boolean };
const camSeq = (t: number, keys: [number, Cam][], d = 0.55): Cam => {
  let c = keys[0][1];
  for (const [at, k] of keys.slice(1)) { const q = ramp(t, at, at + d); c = { x: c.x + (k.x - c.x) * q, y: c.y + (k.y - c.y) * q, z: c.z + (k.z - c.z) * q }; }
  return c;
};
const MID: Cam = { x: 540, y: 960, z: 1 };
const FRONT = 1740;

/* ---------- cast ---------- */
type Who = keyof typeof IDRIS;
const KIT: Partial<Record<Who, React.ReactNode>> = { idris: <PostmanKit />, amma: <AmmaAge />, chairmanBald: <Shine />, king: <Crown />, kingHair: <Crown /> };
const SEED: Record<Who, number> = { ratan: 1, ratanBare: 1, ratanNoShoe: 1, idris: 2, kadam: 3, amma: 4, parul: 5, chairman: 5, chairmanBald: 5, king: 7, kingHair: 7, dokandar: 8 };
/** a character; `talk` names the voice that moves the mouth */
const A = (t: number, who: Who, p: Omit<CharProps, "frame" | "mouth" | "look"> & { talk?: string }) => {
  const { talk, front, ...rest } = p;
  return <Char seed={SEED[who]} {...rest} look={IDRIS[who]} frame={t * FPS} mouth={talk ? mouthOf(t, talk) : 0} front={<>{KIT[who]}{front}</>} />;
};
const headTop = (x: number, y: number, s: number) => ({ x, y: y - 570 * s });

const EAT: Pose = { l: [-44, -228], le: [-132, -220], r: [52, -346], re: [144, -246] };
const CALL: Pose = { l: [-112, -170], r: [112, -404], re: [176, -290] };
const HUG: Pose = { l: [-50, -214], le: [-150, -214], r: [50, -214], re: [150, -214] };
const SHOULDER: Pose = { l: [-112, -170], r: [104, -330], re: [150, -250] };
const SALAM: Pose = { l: [-112, -170], r: [70, -470], re: [168, -350] };
const WIPE: Pose = { l: [-46, -424], le: [-168, -330], r: [46, -424], re: [168, -330] };
const Roti = <g transform="translate(40 -366) rotate(-14)"><circle r={42} fill="#efcf8f" stroke={INK} strokeWidth={6} /><circle cx={-12} cy={-10} r={6} fill="#b9803f" /><circle cx={12} cy={8} r={7} fill="#b9803f" /><path d="M-44 6 q8 12 -4 22" stroke={INK} strokeWidth={5} fill="none" /></g>;

/** the twelve in the yard; `look` turns each head */
const crowsInYard = (t: number, p: { flip?: (i: number) => boolean; tilt?: (i: number) => number; open?: (i: number) => number; dy?: (i: number) => number } = {}) =>
  TWELVE.map(([x, y, s], i) => <Crow key={i} x={x} y={y + (p.dy?.(i) ?? 0)} s={s} frame={t * FPS} seed={i * 1.7} flip={p.flip?.(i)} tilt={p.tilt?.(i) ?? Math.sin(t * 1.6 + i) * 6} open={p.open?.(i) ?? 0} />);

/* ---------- shots ---------- */

// HOOK: thug, thug, DUNG on a crow that turns its head at us (the title lands one word per hit); then the haul
const HITS = timing.hits;
const punch = (t: number) => HITS.reduce((k, h, i) => (t >= h ? k + [0.6, 0.8, 1.5][i] * Math.exp(-(t - h) * 9) : k), 0);
const crowStare = (t: number, at: number) => {
  const n = HITS.filter((h) => t >= h + at).length, k = punch(t - at);
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#7a2140" />
      <circle cx={600} cy={1230} r={560} fill="#ff8a4a" /><circle cx={600} cy={1230} r={430} fill="#ffc45c" />
      <path d="M-300 1690 Q540 1640 1380 1700" stroke={INK} strokeWidth={14} fill="none" />
      <Crow x={975} y={1684} s={1.05} frame={t * FPS} seed={5} bag={false} flip tilt={n > 1 ? -24 : 8} />
      <Crow x={490} y={1668} s={3.1} frame={t * FPS} seed={0} tilt={[0, -22, 12, -8][n] + Math.sin(t * 60) * 4 * k} open={n === 3 ? Math.min(1, k * 1.4 + 0.25) : 0.7 * Math.min(1, k)} />
    </g>
  );
};
const runWorld = (t: number, extra?: React.ReactNode, huts = false) => {
  const sx = (x: number, v: number, w = 2000) => ((((x - t * v) % w) + w) % w) - 400;
  return (
    <g>
      <Outdoors sky="day" />
      {[100, 760, 1430].map((x, i) => <Tree key={x} x={sx(x, 420)} y={1500} s={huts ? 0.8 + (i % 2) * 0.2 : 0.62} />)}
      {huts && [430, 1100, 1790].map((x) => <g key={x} transform={`translate(${sx(x, 420)} 1500)`} stroke={INK} strokeWidth={7} strokeLinejoin="round"><rect x={-130} y={-190} width={260} height={190} fill="#dcb183" /><path d="M-180 -180 L-100 -320 H100 L180 -180Z" fill="#b98f3f" /><rect x={-34} y={-130} width={68} height={130} fill="#7a4f33" /></g>)}
      {extra}
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${sx(i * 230, 1100)} ${1570 + (i * 71) % 250} h110`} stroke="#b88f55" strokeWidth={11} strokeLinecap="round" />)}
    </g>
  );
};
const dust = (t: number, x: number, y: number) => Array.from({ length: 6 }, (_, i) => { const q = (t * 1.9 + i / 6) % 1; return <circle key={i} cx={x - 60 - q * 200} cy={y - 10 - q * 60 - (i % 3) * 14} r={16 + q * 34} fill="#f3e2bd" stroke={INK} strokeWidth={4} opacity={1 - q} />; });
const hook = (t: number): Shot => {
  const v = t - (L("R1") - 0.12);
  const k = punch(t);
  if (v < 0)
    return {
      cam: { x: 540 + Math.sin(t * 95) * 10 * k, y: 960 + Math.cos(t * 80) * 10 * k, z: 1 + 0.07 * HITS.filter((h) => t >= h).length + 0.06 * k },
      world: crowStare(t, 0),
      over: <><AbsoluteFill style={{ background: "#d5202e", opacity: t >= HITS[2] ? 0.35 * Math.exp(-(t - HITS[2]) * 7) : 0 }} /><HookTitle t={t} /></>,
    };
  // "দোষ পিয়নের": the postman stands by the road and ticks his ledger as the haul goes past
  const px = 1450 - 560 * ramp(t, M.dosh + 0.55, M.piyon + 0.1);
  return {
    cam: { x: 545, y: 1040 + Math.sin(t * 19) * 5, z: 1.04 },
    world: (
      <g>
        {runWorld(t)}
        {dust(t, 220, 1740)}
        <Haul at={[225, 1730]} s={1.1} frame={t * FPS} run mouth={mouthOf(t, "ratan")} />
        {t > M.dosh && A(t, "idris", { x: px, y: 1800, s: 1.2, face: "smile", gaze: -1, pose: POSES.hold, front: <Ledger x={0} y={-216} s={0.55} /> })}
      </g>
    ),
    over: <HookTitle t={t} />,
  };
};
const HookTitle: React.FC<{ t: number }> = ({ t }) => {
  const out = ramp(t, LE("R1") - 0.1, LE("R1") + 0.2);
  if (out >= 1) return null;
  const land = (i: number, from: number) => ({ opacity: t >= HITS[i] ? 1 : 0, s: interpolate(pop(t, HITS[i] - 0.06, 11), [0, 1], [from, 1]) });
  const a = land(0, 1.35), c = land(2, 1.4);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 900, transform: `translateY(${-out * 860}px)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 860, background: "linear-gradient(#000a, #0006 70%, transparent)" }} />
      <div style={{ position: "absolute", top: 140, width: 1080, textAlign: "center", fontSize: 122, fontWeight: 700, lineHeight: 1.2, opacity: a.opacity, transform: `scale(${a.s})`, ...outlined("#fff", 20) }}>ইদ্রিস পিয়নের</div>
      <div style={{ position: "absolute", left: 540, top: 440, opacity: c.opacity, transform: `translate(-50%,-50%) scale(${c.s})`, fontSize: 250, fontWeight: 700, lineHeight: 1.15, whiteSpace: "nowrap", ...outlined("#ffd62e", 28) }}>কাক!</div>
    </div>
  );
};

// R2, K1, R3: breakfast in the father-in-law's brick house
const breakfast = (t: number): Shot => {
  const after = t > LE("K1") + 0.1;
  return {
    cam: after ? { x: 640, y: 1220, z: 1.16 + 0.04 * ramp(t, LE("K1"), LE("R3")) } : camSeq(t, [[0, { x: 480, y: 1230, z: 1.55 }], [LE("R2") - 0.2, { x: 580, y: 1200, z: 1.2 }]], 0.6),
    world: (
      <g>
        <Pucca frame={t * FPS} />
        {A(t, "kadam", { x: 850, y: 1700, s: 1.0, face: after ? "flat" : "angry", gaze: -1, pose: POSES.hips })}
        {A(t, "ratan", { x: 440, y: 1730, s: 1.02, face: after ? "flat" : "sheepish", gaze: after ? 0 : t > LE("R2") ? 1 : 0, talk: "ratan", pose: EAT, front: Roti })}
        <rect x={190} y={1590} width={500} height={40} rx={10} fill="#c98a4a" stroke={INK} strokeWidth={7} /><path d="M230 1630 V1800 M650 1630 V1800" stroke={INK} strokeWidth={30} /><path d="M230 1630 V1800 M650 1630 V1800" stroke="#a8703f" strokeWidth={16} />
        <ellipse cx={330} cy={1584} rx={78} ry={17} fill="#dfe6ec" stroke={INK} strokeWidth={6} /><circle cx={318} cy={1566} r={34} fill="#efcf8f" stroke={INK} strokeWidth={5} />
        <TeaGlass x={590} y={1590} s={0.75} fill={0.7} steam={1} frame={t * FPS} />
      </g>
    ),
  };
};
const scold = (t: number): Shot => ({
  cam: { ...MID, z: 1 + 0.06 * ramp(t, L("K1"), LE("K1") + 0.2) },
  world: <g><rect x={-300} y={-300} width={1680} height={2600} fill="url(#brk)" /><path d="M540 1100 L-500 -300 H1580Z" fill="#fff" opacity={0.1} />{A(t, "kadam", { x: 540, y: 2130, s: 2.05, face: "angry", talk: "kadam", pose: { l: [-66, -200], le: [-158, -232], r: [160, -372 + Math.sin(t * 22) * 12], re: [160, -250] }, tilt: Math.sin(t * 15) * 4 })}</g>,
});

// R4: the phone call that is always about Friday
const phoneCall = (t: number): Shot => {
  const split = ramp(t, M.phone - 0.15, M.phone + 0.25);
  return {
    cam: MID,
    world: (
      <g>
        <clipPath id="spl"><rect x={-20} y={-300} width={1120 - 550 * split} height={2600} /></clipPath>
        <rect x={-20} y={-300} width={1120} height={2600} fill="#f8d9a0" />
        <rect x={540} y={-300} width={560} height={2600} fill="url(#tin)" /><rect x={540} y={-300} width={560} height={2600} fill="#bfe3c8" opacity={0.55} />
        {A(t, "amma", { x: 810, y: 1880, s: 1.28, face: split > 0.5 && t < M.kon ? "happy" : "smile", gaze: -1, pose: CALL, front: <Phone x={116} y={-436} r={8} s={0.72} /> })}
        <g clipPath="url(#spl)">
          <rect x={-20} y={-300} width={1120} height={2600} fill="#ffd98a" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-40 + i * 100} -300 V2300`} stroke="#ffe5ab" strokeWidth={34} />)}
          {A(t, "ratan", { x: 540 - 270 * split, y: 2010 - 130 * split, s: 2.1 - 0.82 * split, face: t > M.phone ? "sheepish" : "smile", gaze: t > M.phone ? -1 : 1, talk: "ratan", tilt: 5, pose: { l: [-86, -396 + Math.sin(t * 24) * 9], le: [-172, -290], r: [112, -404], re: [176, -290] }, front: <Phone x={116} y={-436} r={8} s={0.72} /> })}
        </g>
        {split > 0 && <path d={`M${1100 - 550 * split} -300 V2300`} stroke={INK} strokeWidth={14} />}
        {split > 0.9 && t < M.kon && <g>{[0, 1, 2].map((i) => <circle key={i} cx={440 + i * 100} cy={1010 + Math.sin(t * 9 - i) * 14} r={17} fill="#fff" stroke={INK} strokeWidth={6} />)}</g>}
      </g>
    ),
  };
};
const whichFriday = (t: number): Shot => ({
  cam: { ...MID, z: 1 + 0.05 * ramp(t, M.kon, LE("R4")) },
  world: (
    <g>
      <Sunburst a="#f0a63a" b="#f8bd58" frame={t * FPS} cy={1000} />
      <Calendar x={540} y={780} s={1.32} n={Math.min(4, Math.max(0, Math.floor((t - M.kon + 0.35) / 0.35)))} />
      {A(t, "ratan", { x: 540, y: 2040, s: 1.45, face: "sheepish", gaze: 1, talk: "ratan", tilt: -5, pose: { l: [-86, -396 + Math.sin(t * 24) * 9], le: [-172, -290], r: [168, -300], re: [130, -215] } })}
    </g>
  ),
});

// R5: forty years on the bicycle; then his yard, with the umbrella hanging right there
const bicycle = (t: number): Shot => {
  const a = L("R5") - 0.4, k = (t - a) / (M.chhata - a);
  return {
    cam: { x: 560, y: 1290, z: 1.38 },
    world: (
      <g>
        {runWorld(t * 0.55, undefined, true)}
        <g transform={`translate(${380 + 200 * k} ${1700 + Math.sin(t * 13) * 5})`}>
          <Bicycle x={0} y={0} t={t} s={1.15} />
          <Char look={{ ...IDRIS.idris, hair: "#26222a", beard: undefined }} x={-60} y={-160} s={0.98} frame={t * FPS} seed={2} face="happy" gaze={1} stride={Math.sin(t * 8) * 16} pose={{ l: [-100, -300 + Math.sin(t * 9) * 40], le: [-150, -300], r: [170, -214], re: [130, -250] }} front={<PostmanKit />} />
          <path d="M98 -380 L172 -402" stroke={INK} strokeWidth={14} />
        </g>
        {Array.from({ length: 7 }, (_, i) => { const q = (t * 0.75 + i / 7) % 1; return <Letter key={i} x={250 + 200 * k - q * 700} y={1240 - Math.sin(q * Math.PI) * (300 + (i % 3) * 80) + q * 330} r={q * 300 + i * 40} s={0.8} />; })}
      </g>
    ),
  };
};
const lostUmbrella = (t: number): Shot => ({
  cam: { x: 470, y: 1220, z: 1.3 + 0.05 * ramp(t, M.chhata, LE("R5")) },
  world: (
    <g>
      <IdrisYard sway={Math.sin(t * 1.5) * 2} />
      {A(t, "idris", { x: 450, y: 1700, s: 1.15, face: "sad", gaze: Math.sin(t * 2.4) > 0 ? -1 : 0, tilt: -7, pose: { l: [-66, -200], le: [-158, -232], r: [104, -452 + Math.sin(t * 16) * 8], re: [186, -330] } })}
    </g>
  ),
});
const crowSchool = (t: number): Shot => {
  const ask = t > L("R6") - 0.2;
  return {
    cam: ask ? { x: 640, y: 1290, z: 1.32 } : { x: 540, y: 1230, z: 1.0 + 0.06 * ramp(t, L("I1"), LE("I1")) },
    at: { ratan: headTop(860, 1760, 1.02) },
    world: (
      <g>
        <IdrisYard sway={Math.sin(t * 1.5) * 2} />
        {A(t, "idris", { x: 360, y: 1580, s: 1.02, face: "smile", gaze: ask ? 1 : 0, talk: "idris", pose: ask ? POSES.hips : M.dosh && t > L("I1") + 1.6 ? POSES.pointR : POSES.chest })}
        {ask && A(t, "ratan", { x: 860, y: 1760, s: 1.02, face: "flat", gaze: -1, talk: "ratan", tilt: 6, pose: POSES.hips })}
        {crowsInYard(t, { tilt: (i) => (ask ? -20 + Math.sin(t * 2 + i) * 4 : Math.sin(t * 1.6 + i) * 6), open: (i) => (t > LE("I1") && !ask && i % 2 ? 1 : 0) }).filter((_, i) => !ask || (i % 6) < 4)}
      </g>
    ),
  };
};
const treeOfEyes = (t: number): Shot => {
  const ROWS = [560, 930, 1310];
  const onBranch = (row: number, x: number) => { const b = ROWS[row], q = (x + 100) / 1280; return (1 - q) ** 2 * b + 2 * q * (1 - q) * (b + 34) + q * q * (b - 12) - 14; };
  const birds: [number, number, number][] = [[210, 0, 1.15], [540, 0, 1.25], [880, 0, 1.15], [130, 1, 1.25], [430, 1, 1.35], [740, 1, 1.3], [990, 1, 1.15], [230, 2, 1.4], [570, 2, 1.5], [910, 2, 1.4]];
  const stare = t > M.sob - 0.05;
  if (t < L("I2") + 0.95)
    return {
      cam: { x: 480, y: 1190, z: 1.3 },
      world: <g><IdrisYard sway={Math.sin(t * 1.5) * 2} />{A(t, "idris", { x: 350, y: 1660, s: 1.1, face: "smile", gaze: 1, talk: "idris", pose: { l: [-66, -200], le: [-158, -232], r: [190, -440], re: [150, -290] } })}</g>,
    };
  return {
    cam: camSeq(t, [[0, { x: 540, y: 960, z: 1.04 }], [M.sob - 0.05, { x: 500, y: 1080, z: 1.75 }]], 0.35),
    world: (
      <g>
        <rect x={-300} y={-300} width={1680} height={2600} fill="#a9def2" />
        <path d="M-200 -300 H1300 V1500 Q1100 1620 900 1500 Q700 1640 500 1520 Q300 1650 100 1510 Q-100 1600 -200 1480Z" fill="#5fb06a" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-60 + (i * 263) % 1200} ${120 + (i * 187) % 1300} q40 -40 80 0`} stroke="#8fd08a" strokeWidth={11} fill="none" strokeLinecap="round" />)}
        <path d="M480 2300 Q540 1700 500 1300 L600 1300 Q600 1700 680 2300Z" fill="#8a5a36" stroke={INK} strokeWidth={8} />
        {ROWS.map((b) => [-100, b, 1180, b - 12]).map(([a, b, c, d], i) => <g key={i}><path d={`M${a} ${b} Q540 ${b + 34} ${c} ${d}`} stroke={INK} strokeWidth={38} fill="none" /><path d={`M${a} ${b} Q540 ${b + 34} ${c} ${d}`} stroke="#8a5a36" strokeWidth={24} fill="none" /></g>)}
        {birds.map(([x, row, s], i) => <Crow key={i} x={x} y={onBranch(row, x)} s={s} flip={stare} frame={t * FPS} seed={i} tilt={stare ? 12 : Math.sin(t * 2 + i * 2) * 18} open={!stare && i % 4 === 1 ? Math.max(0, Math.sin(t * 9)) : 0} />)}
      </g>
    ),
  };
};

// R7, C1: the half-built school, the goat in class, and the speech
const goatClass = (t: number): Shot => ({
  cam: camSeq(t, [[0, { x: 540, y: 1090, z: 0.98 }], [M.chhagol - 0.35, { x: 770, y: 1300, z: 1.6 }]], 0.6),
  world: (
    <g>
      <School k={0.42} inside={<g>
        <Char look={LOOKS.kidBoy} x={960} y={1560} s={0.78} frame={t * FPS} seed={3} face="shock" gaze={-1} />
        <Goat x={760} y={1590} s={1.2} frame={t * FPS} />
        <SchoolBench x={600} y={1430} w={440} />
        <g transform="translate(860 1392) scale(1.1)"><path d="M-56 16 L-50 -26 Q-24 -36 0 -22 Q24 -36 50 -26 L56 16 Q24 6 0 18 Q-24 6 -56 16Z" fill="#fff" stroke={INK} strokeWidth={6} /><path d="M0 -22 V18" stroke={INK} strokeWidth={5} /></g>
      </g>} />
    </g>
  ),
});
const PLUCK = LE("C1") + 0.75;
const speech = (t: number): Shot => {
  const close = t > L("C1") - 0.1 && t < LE("C1") + 0.2;
  if (close)
    return { cam: { ...MID, z: 1 + 0.05 * ramp(t, L("C1"), LE("C1")) }, world: <g><Sunburst a="#2f9e8f" b="#45b3a3" frame={t * FPS} cy={1250} />{A(t, "chairman", { x: 540, y: 2150, s: 2.15, face: "happy", talk: "chairman", pose: { l: [-168, -400 + Math.sin(t * 9) * 14], le: [-160, -290], r: [168, -400 - Math.sin(t * 9) * 14], re: [160, -290] } })}<Mic x={760} y={1980} /></g> };
  const s = 1.15, x = 540, y = 1560, headY = y - 428 * s;
  const gone = t >= PLUCK, down = ramp(t, LE("C1") + 0.1, PLUCK), up = ramp(t, PLUCK + 0.05, PLUCK + 1.0);
  const grab = headY - 72 * s - 96 * 1.1;
  return {
    cam: camSeq(t, [[0, { x: 540, y: 1130, z: 1.02 }], [LE("C1") + 0.2, { x: 540, y: 1080, z: 1.32 }]], 0.1),
    world: (
      <g>
        <Outdoors sky="day" />
        <g transform="translate(-20 700) scale(0.56)"><path d="M-40 760 L60 560 H1020 L1120 760Z" fill="url(#tin)" stroke={INK} strokeWidth={11} /><rect x={30} y={756} width={1020} height={760} fill="#f7e6bd" stroke={INK} strokeWidth={11} /><rect x={34} y={1000} width={420} height={510} fill="url(#brk)" stroke={INK} strokeWidth={11} /></g>
        <path d="M100 1560 V700 M980 1560 V700" stroke={INK} strokeWidth={30} /><path d="M100 1560 V700 M980 1560 V700" stroke="#c9a05a" strokeWidth={16} />
        <path d="M60 690 Q540 760 1020 690 V840 Q540 910 60 840Z" fill="#e0313d" stroke={INK} strokeWidth={8} /><text x={540} y={838} fontSize={92} fontWeight={700} fill="#fff" fontFamily={HIND} textAnchor="middle">জনসভা</text>
        <Platform y={1540} cloth="#3f8f5f" />
        {A(t, gone ? "chairmanBald" : "chairman", { x, y, s, face: gone ? "shock" : "happy", gaze: gone ? 0 : Math.sin(t) > 0 ? 1 : -1, talk: "ratanNever", pose: gone ? (t > PLUCK + 0.45 ? { l: [-60, -520], le: [-180, -400], r: [60, -520], re: [180, -400] } : POSES.shrug) : { l: [-168, -400 + Math.sin(t * 7) * 20], le: [-160, -290], r: [112, -170] } })}
        <Mic x={720} y={1550} />
        {gone && [0, 1, 2].map((i) => <Sparkle key={i} x={x - 90 + i * 86} y={headY - 110 - (i % 2) * 34} s={0.9 * pop(t, PLUCK + 0.4 + i * 0.09, 8)} />)}
        {t > LE("C1") && <Crow x={x + 10 + (1 - down) * -420 + up * 520} y={-(1 - down) * 500 + grab - up * 620} s={1.1} fly frame={t * FPS} lean={-10} carry={gone ? <Wig at={[0, 44]} s={1.02} r={Math.sin(t * 16) * 9} /> : undefined} />}
        <Crowd y={t > LE("C1") ? 1720 : 1640} frame={t * FPS} jump={gone ? 1 : 0.15} />
      </g>
    ),
  };
};
// R8: the bald king gets hair
const kingShot = (t: number): Shot => {
  const land = L("R8") + 1.15, on = t >= land, s = 1.3, x = 540, y = 1560, headY = y - 428 * s;
  const fall = t < land - 0.4 ? 0 : ((t - land + 0.4) / 0.4) ** 2;
  const weep = t > M.bechara;
  const cy0 = 560, wig0 = cy0 + 96, wig1 = headY - 72 * s;
  return {
    cam: camSeq(t, [[0, { x: 540, y: 1060, z: 1.02 }], [M.bechara - 0.2, { x: 540, y: 1100, z: 1.45 }]], 0.6),
    world: (
      <g>
        <Jatra frame={t * FPS} />
        <path d="M400 1500 L372 1010 Q540 900 708 1010 L680 1500Z" fill="#e8a13a" stroke={INK} strokeWidth={9} />
        {A(t, on ? "kingHair" : "king", { x, y, s, face: weep ? "happy" : on ? "shock" : "sad", tilt: weep ? Math.sin(t * 5) * 4 : 0, squash: on ? Math.exp(-(t - land) * 9) * 3 : 0, pose: weep ? WIPE : on ? POSES.raise : POSES.hips })}
        {weep && [0, 1, 2, 3].map((i) => { const q = (t * 0.9 + i / 4) % 1; return <path key={i} transform={`translate(${x + (i % 2 ? 1 : -1) * (100 + q * 120)} ${headY + 20 - Math.sin(q * 3.1) * 90 + q * 120}) scale(1.3)`} d="M0 -20 Q17 5 0 14 Q-17 5 0 -20Z" fill="#7fd4ff" stroke={INK} strokeWidth={4} />; })}
        {!on && <g><Crow x={540 - (1 - ramp(t, L("R8") - 0.3, L("R8") + 0.6)) * 760} y={cy0} s={1.1} fly frame={t * FPS} />{t < land - 0.4 ? <Wig at={[540 - (1 - ramp(t, L("R8") - 0.3, L("R8") + 0.6)) * 760, wig0]} s={1.1} r={Math.sin(t * 14) * 7} /> : <Wig at={[540, wig0 + (wig1 - wig0) * fall]} s={1.2} />}</g>}
        {on && t < land + 0.9 && <Crow x={540 + (t - land) * 900} y={cy0 - (t - land) * 300} s={1.1} fly frame={t * FPS} open={1} />}
      </g>
    ),
  };
};

// R9: the whole village returns things at night and nobody has seen anybody
const EXTRA = { a: LOOKS.extra1, b: LOOKS.extra2, c: LOOKS.cust1, d: IDRIS.dokandar, e: LOOKS.cust2 } as Record<string, Look>;
const walker = (t: number, look: Look, x: number, y: number, s: number, p: Partial<CharProps> = {}) => (
  <Char key={`${look.top}${y}`} look={look} x={x} y={y - Math.abs(Math.sin(t * 4.4 + y)) * 18} s={s} frame={t * FPS} seed={y % 7} stride={Math.sin(t * 4.4 + y) * 15} face="flat" squash={2 * Math.abs(Math.sin(t * 4.4 + y))} {...p} />
);
const ladderOn = <g transform="translate(300 -306) rotate(-88) scale(0.5 1)"><Ladder x={0} y={0} h={620} /></g>;
const goatIn = (t: number) => <g><g transform="translate(-6 -130) scale(0.92)"><Goat x={0} y={0} s={0.9} frame={t * FPS} /></g><path d="M-140 -214 Q0 -140 140 -214" stroke={INK} strokeWidth={42} fill="none" strokeLinecap="round" /><path d="M-140 -214 Q0 -140 140 -214" stroke="#d65a6a" strokeWidth={28} fill="none" strokeLinecap="round" /></g>;
const nightAll = (t: number): Shot => {
  const a = L("R9a") - 0.45, q = t - a;
  return {
    cam: { x: 540, y: 1320, z: 1.26 + 0.05 * ramp(t, a, M.moi) },
    world: (
      <g>
        <NightVillage />
        {walker(t, EXTRA.c, 1080 - q * 90, 1590, 0.72, { gaze: -1, pose: HUG, front: <Pot x={0} y={-230} s={1.1} /> })}
        {walker(t, EXTRA.a, -60 + q * 105, 1640, 0.82, { gaze: 1, pose: SHOULDER, front: ladderOn })}
        {walker(t, LOOKS.cust4, 640 - q * 70, 1690, 0.85, { gaze: -1, pose: POSES.raise, front: <Chair x={0} y={-560} s={1.1} /> })}
        {walker(t, EXTRA.e, 200 + q * 60, 1800, 1.0, { gaze: 1, pose: HUG, front: <Pot x={0} y={-230} s={1.05} /> })}
        {walker(t, EXTRA.b, 1010 - q * 80, 1810, 1.0, { gaze: -1, pose: HUG, front: goatIn(t) })}
        <Mist t={t} />
      </g>
    ),
    moon: true,
  };
};
const nightClose = (t: number, goat: boolean): Shot => {
  const a = goat ? M.khasi : M.moi, q = t - a;
  return {
    cam: { x: 540, y: 1310, z: 1.45 },
    world: <g><NightVillage />{goat ? walker(t, EXTRA.b, 640 - q * 110, 1760, 1.25, { gaze: -1, face: "sheepish", pose: HUG, front: goatIn(t) }) : walker(t, EXTRA.a, 400 + q * 130, 1760, 1.2, { gaze: 1, pose: SHOULDER, front: ladderOn })}<Mist t={t} /></g>,
    moon: true,
  };
};
const nobodySaw = (t: number): Shot => {
  const salam = t > L("R9c") - 0.12, n = salam ? Math.sin(ramp(t, L("R9c"), LE("R9c")) * Math.PI) * 12 : 0;
  return {
    cam: { x: 575, y: 1300, z: 1.22 + 0.05 * ramp(t, L("R9b"), LE("R9c")) },
    world: (
      <g>
        <NightVillage />
        <Char look={EXTRA.a} x={310} y={1740} s={1.1} frame={t * FPS} seed={1} face="flat" gaze={salam ? 1 : -1} tilt={salam ? n : -8} pose={salam ? { ...SALAM, l: [-112, -170] } : SHOULDER} front={<g transform="translate(240 -300) rotate(-90) scale(0.5 1)"><Ladder x={0} y={0} h={620} /></g>} />
        <Char look={EXTRA.b} x={775} y={1740} s={1.1} frame={t * FPS} seed={2} face="flat" gaze={salam ? -1 : 1} tilt={salam ? -n : 8} pose={HUG} front={goatIn(t)} />
        <Mist t={t} />
      </g>
    ),
    moon: true,
  };
};
// the one man who did not go out: his back pressed to his own bricks (the clue)
const sweat = (t: number): Shot => ({
  cam: { x: 540, y: 1130, z: 1.18 + 0.2 * ramp(t, LE("R9c"), L("R10")) },
  world: (
    <g>
      <Room brick night />
      <path d="M540 200 L120 1700 H960Z" fill="#ffe9a0" opacity={0.2} /><path d="M540 -300 V240" stroke={INK} strokeWidth={8} /><circle cx={540} cy={266} r={34} fill="#fff3b8" stroke={INK} strokeWidth={6} />
      {A(t, "kadam", { x: 540, y: 1760, s: 1.62, face: "shock", gaze: Math.sin(t * 7) > 0 ? 1 : -1, tilt: Math.sin(t * 40) * 1.5, pose: { l: [-176, -230], le: [-150, -290], r: [176, -230], re: [150, -290] } })}
      {[0, 1, 2, 3, 4].map((i) => { const q = (t * 1.3 + i / 5) % 1; return <path key={i} transform={`translate(${380 + i * 80} ${1010 + q * 250}) scale(1.35)`} opacity={1 - q * 0.6} d="M0 -20 Q17 5 0 14 Q-17 5 0 -20Z" fill="#7fd4ff" stroke={INK} strokeWidth={4} />; })}
    </g>
  ),
  moon: true,
});

// R10, I3: the ledger; the light things are done
const ledgerShot = (t: number): Shot => {
  const ticks = Math.max(0, Math.min(5, Math.floor((t - L("R10")) / 0.7)));
  return {
    cam: camSeq(t, [[0, { x: 560, y: 1220, z: 1.18 }], [L("I3") - 0.1, { x: 430, y: 1200, z: 1.42 }]], 0.5),
    at: { ratan: headTop(850, FRONT, 1.02) },
    world: (
      <g>
        <IdrisYard sway={Math.sin(t * 1.5) * 2} />
        {A(t, "idris", { x: 350, y: 1700, s: 1.1, face: t > L("I3") && t < M.halka ? "sad" : "flat", gaze: t > L("I3") ? 0 : -1, talk: "idris", tilt: t > L("I3") && t < M.halka ? Math.sin(t * 18) * 6 : 3, pose: { l: [-60, -210], le: [-140, -210], r: [66 + Math.sin(t * 20) * 12, -240], re: [150, -200] }, front: <g><Ledger x={-10} y={-214} s={0.72} />{Array.from({ length: ticks }, (_, i) => <path key={i} d={`M${12 + (i % 2) * 28} ${-252 + i * 17} l8 10 l16 -22`} stroke="#d8323c" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g> })}
        {A(t, "ratan", { x: 850, y: FRONT, s: 1.02, face: "smile", gaze: -1, talk: "ratan", pose: POSES.hips })}
      </g>
    ),
  };
};
const crowGym = (t: number): Shot => {
  const up = 0.5 - 0.5 * Math.cos(Math.max(0, t - M.bhari) * 7), y = 1130 - up * 170;
  return {
    cam: { x: 540, y: 1190, z: 1.1 },
    world: (
      <g>
        <Sunburst a="#d8553f" b="#e56b50" frame={t * FPS} cy={1150} />
        <rect x={-300} y={1560} width={1680} height={900} fill="#a8703f" stroke={INK} strokeWidth={8} />
        {[190, 500, 810].map((x, i) => <g key={x}><path d={`M${x - 20} 1450 Q${x - 70} ${y + 200} ${x - 56} ${y + 6} M${x + 44} 1440 Q${x + 90} ${y + 200} ${x + 64} ${y + 6}`} stroke={INK} strokeWidth={36} fill="none" strokeLinecap="round" /><path d={`M${x - 20} 1450 Q${x - 70} ${y + 200} ${x - 56} ${y + 6} M${x + 44} 1440 Q${x + 90} ${y + 200} ${x + 64} ${y + 6}`} stroke="#3d3c4b" strokeWidth={22} fill="none" strokeLinecap="round" /><Crow x={x} y={1600} s={1.55} frame={t * FPS} seed={i} open={up > 0.6 ? 1 : 0} tilt={-10 * up} /></g>)}
        <StoneBar x={540} y={y} w={810} />
        <path d={`M100 ${y - 150} l-30 -40 M980 ${y - 150} l30 -40`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={up} />
      </g>
    ),
  };
};

// R11: he has nothing to take… sandals, gamchha, pillow
const smug = (t: number): Shot => ({
  cam: { ...MID, z: 1 + 0.05 * ramp(t, L("R11a"), LE("R11a")) },
  world: <g><Sunburst a="#3a8fd6" b="#54a3e4" frame={t * FPS} cy={1250} />{A(t, "ratan", { x: 540, y: 2070, s: 2.4, face: t > L("R11a") + 1.3 ? "sly" : "happy", talk: "ratan", pose: t > L("R11a") + 1.3 ? POSES.shrug : { l: [-66, -200], le: [-158, -232], r: [96, -446], re: [182, -330] }, tilt: Math.sin(t * 6) * 3 })}</g>,
});
const sandalsGo = (t: number): Shot => {
  const u = ramp(t, L("R11b") + 0.1, LE("R11b") + 0.1);
  return {
    cam: { x: 540, y: 1330, z: 1.35 },
    world: (
      <g>
        <Outdoors sky="day" /><rect x={-300} y={760} width={1700} height={760} fill="url(#brk)" stroke={INK} strokeWidth={8} /><rect x={-300} y={1490} width={1700} height={60} fill="#cfc2ad" stroke={INK} strokeWidth={7} />
        {A(t, "ratanBare", { x: 400, y: 1690, s: 1.5, face: "shock", stride: Math.sin(t * 20) * 5 })}
        <Crow x={650 + u * 330} y={1400 - u * 420} s={1.25} fly frame={t * FPS} lean={-8} carry={<Sandals at={[0, 46]} s={0.82} />} />
      </g>
    ),
  };
};
const towelGo = (t: number): Shot => {
  const u = ramp(t, L("R11c") + 0.12, LE("R11c") + 0.15), on = u <= 0.02;
  return {
    cam: { x: 540, y: 1130, z: 1.25 },
    world: (
      <g>
        <Outdoors sky="day" /><Tree x={930} y={1510} s={1} />
        {A(t, on ? "ratanNoShoe" : "ratanBare", { x: 600, y: 1760, s: 1.35, face: "shock", gaze: -1, pose: on ? POSES.down : { l: [-150, -430], le: [-160, -300], r: [112, -170] } })}
        <Crow x={330 - u * 240} y={1230 - u * 400} s={1.15} fly flip frame={t * FPS} lean={-10} carry={on ? undefined : <path d={`M-30 -4 H34 Q${60 + Math.sin(t * 22) * 22} 90 ${20 + Math.sin(t * 22) * 30} 190 H-50 Q${-20 + Math.sin(t * 22) * 22} 90 -30 -4Z`} fill="#fbfaf4" strokeWidth={6} />} />
      </g>
    ),
  };
};
const pillowGo = (t: number): Shot => {
  const drop = L("R11e") - 0.3, u = ramp(t, L("R11d") + 0.2, drop + 0.35);
  const fallen = t >= drop, bump = fallen ? Math.abs(Math.sin((t - drop) * 13)) * 5 * Math.exp(-(t - drop) * 6) : 0;
  const ang = fallen ? -92 + bump : -79;
  const shake = fallen ? Math.exp(-(t - drop) * 9) : 0;
  return {
    cam: { x: 440 + Math.sin(t * 90) * 10 * shake, y: 1230 + Math.cos(t * 80) * 12 * shake, z: fallen ? 1.42 : 1.32 },
    world: (
      <g>
        <Room wall="#8fb6d8" /><rect x={560} y={690} width={230} height={250} fill="#1a2048" stroke={INK} strokeWidth={10} /><circle cx={720} cy={770} r={36} fill="#fff3c4" /><path d="M675 690 V940" stroke="#a8703f" strokeWidth={12} />
        <Khat y={1400} />
        {!fallen && u < 0.05 && <Pillow at={[250, 1356]} s={1.15} />}
        <g transform={`translate(745 1300) rotate(${ang})`}>{A(t, "ratanBare", { x: 0, y: 0, s: 1.12, face: fallen ? "shock" : "sleepy", talk: fallen ? "ratan" : undefined, pose: { l: [-60, -250], le: [-140, -250], r: [60, -250], re: [140, -250] } })}</g>
        <path d={`M430 1226 Q700 1170 960 1240 L980 1420 H410Z`} fill="#f2b63c" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M540 1206 V1416 M680 1196 V1416 M820 1206 V1416" stroke="#fff" strokeWidth={12} opacity={0.6} />
        {(u >= 0.05 || fallen) && <Crow x={250 - u * 120} y={1240 - u * 420} s={1.1} fly flip frame={t * FPS} lean={-8} carry={<Pillow at={[0, 46]} s={0.95} r={-6} />} />}
        {u < 0.05 && !fallen && <Crow x={150} y={1020 + 80 * ramp(t, L("R11d") - 0.05, L("R11d") + 0.2)} s={1.1} fly flip frame={t * FPS} />}
        {fallen && [0, 1, 2].map((i) => <Sparkle key={i} x={190 + i * 105} y={1130 - (i % 2) * 40 + Math.sin(t * 7 + i) * 10} s={1.1 * pop(t, drop + 0.05 + i * 0.05, 8)} />)}
      </g>
    ),
  };
};

// R12, I4: "তুমি কার?" – twelve heads turn to him
const mine = (t: number): Shot => ({
  cam: { x: 600, y: 1230, z: 1.18 },
  at: { ratan: headTop(800, FRONT, 1.05) },
  world: (
    <g>
      <IdrisYard sway={Math.sin(t * 1.5) * 2} />
      {A(t, "idris", { x: 340, y: 1660, s: 1.05, face: "flat", gaze: 1, talk: "idris", pose: t > L("I4") ? POSES.pointR : POSES.hold, front: t > L("I4") ? undefined : <Ledger x={0} y={-216} s={0.6} /> })}
      {A(t, "ratanBare", { x: 800, y: FRONT, s: 1.05, face: t > L("I4") ? "sheepish" : "angry", gaze: -1, talk: "ratan", pose: t > L("I4") ? POSES.down : { l: [-168, -300], le: [-130, -215], r: [168, -300], re: [130, -215] } })}
    </g>
  ),
});
const whose = (t: number): Shot => {
  const k = ramp(t, M.tumi - 0.05, M.tumi + 0.35), late = t > LE("I4") + 0.35;
  if (late)
    return { cam: { ...MID, z: 1 + 0.12 * ramp(t, LE("I4") + 0.3, LE("I4") + 1.0) }, world: <g><Sunburst a="#4a3f7a" b="#5a4e8e" frame={t * FPS} cy={1250} />{A(t, "ratanBare", { x: 540, y: 2130, s: 2.25, face: "shock", gaze: Math.sin(t * 13) > 0 ? 1 : -1, pose: { l: [-60, -230], le: [-140, -220], r: [60, -230], re: [140, -220] } })}</g> };
  return {
    cam: { x: 540, y: 1290, z: 1.0 + 0.05 * k },
    world: (
      <g>
        <IdrisYard sway={Math.sin(t * 1.5) * 2} />
        {A(t, "idris", { x: 350, y: 1560, s: 1.0, face: "smile", gaze: 0, talk: "idris", pose: { l: [-66, -200], le: [-158, -232], r: [120, -330], re: [160, -230] } })}
        {crowsInYard(t, { tilt: () => -34 * k + 4, open: () => 0 })}
      </g>
    ),
  };
};

// PA1, R13, R14, D1: the haul again; not to the tea stall either
const pastDoor = (t: number): Shot => {
  const a = LE("I4") + 0.95, x = 40 + (t - a) * 60;
  return {
    cam: { x: 540, y: 1190, z: 1.12 },
    at: { parul: headTop(215, 1520, 0.92), ratan: headTop(x + 330, 1740, 0.96) },
    world: (
      <g>
        <Pucca frame={t * FPS} watcher={false} />
        {A(t, "parul", { x: 215, y: 1520, s: 0.92, face: "shock", gaze: 1, talk: "parul", pose: POSES.pointR })}
        {dust(t, x + 330, 1740)}
        <Haul at={[x + 330, 1740]} s={0.92} frame={t * FPS} run mouth={mouthOf(t, "ratan")} gaze={t < L("R13") - 0.1 ? -1 : 0} />
      </g>
    ),
  };
};
const pastStall = (t: number): Shot => {
  const d = t > L("D1") - 0.1;
  if (d)
    return { cam: { ...MID, z: 1 + 0.05 * ramp(t, L("D1"), LE("D1")) }, world: <g><Sunburst a="#e0883a" b="#ee9c50" frame={t * FPS} cy={1250} />{A(t, "dokandar", { x: 540, y: 2140, s: 2.15, face: "shock", talk: "dokandar", tilt: Math.sin(t * 18) * 6, pose: { l: [-150 + Math.sin(t * 24) * 34, -400], le: [-168, -290], r: [150 + Math.sin(t * 24) * 34, -400], re: [168, -290] } })}</g> };
  const a = L("R14") - 0.2, x = -70 + (t - a) * 75, hope = t > M.bhablam;
  return {
    cam: { x: 560, y: 1170, z: 1.1 },
    world: (
      <g>
        <Outdoors sky="day" /><Tree x={330} y={1510} s={0.85} />
        <TeaStall />{A(t, "dokandar", { x: 960, y: 1480, s: 0.95, face: hope ? "shock" : "flat", gaze: -1, pose: POSES.down })}<TeaCounter />
        <TeaGlass x={640} y={1232} s={0.7} fill={0.7} steam={1} frame={t * FPS} />
        {dust(t, x + 200, 1760)}
        <Haul at={[x + 200, 1760]} s={0.92} frame={t * FPS} run mouth={mouthOf(t, "ratan")} face={hope ? "happy" : "shock"} />
      </g>
    ),
  };
};

// A1, A2: the address. Calm, plain, no rays
const fanning = (t: number) => <HandFan at={[104, -276]} r={26 + Math.sin(t * 4) * 16} s={0.95} />;
const FAN: Pose = { l: [-112, -170], r: [104, -262], re: [160, -200] };
const arrive = (t: number): Shot => {
  const a = LE("D1") + 0.25, q = t - a;
  return {
    cam: { x: 540, y: 1180, z: 1.0 + 0.05 * ramp(t, a, a + 2.4) },
    world: (
      <TinYard frame={t * FPS}>
        {Array.from({ length: 12 }, (_, i) => <Crow key={i} x={640 + (i % 4) * 120 + q * (120 + (i % 3) * 60)} y={1180 - Math.floor(i / 4) * 150 - q * (300 + (i % 5) * 40)} s={0.55} fly frame={t * FPS} seed={i * 3.1} />)}
        <RiceMat x={330} y={1740} s={0.85} t={t} />
        {A(t, "amma", { x: 560, y: 1650, s: 0.98, face: "smile", gaze: 1, pose: FAN, front: fanning(t) })}
        {A(t, "ratanBare", { x: 890, y: 1770, s: 1.0, face: "shock", gaze: -1, tilt: Math.sin(t * 9) * 3, squash: Math.abs(Math.sin(t * 8)) * 2, pose: { l: [-60, -190], le: [-150, -240], r: [60, -190], re: [150, -240] } })}
      </TinYard>
    ),
  };
};
const thePillow = (t: number): Shot => ({
  cam: { x: 280, y: 1330, z: 1.75 + 0.1 * ramp(t, L("A1"), M.matha) },
  world: <TinYard frame={t * FPS} />,
});
const ammaClose = (t: number): Shot => ({
  cam: { x: 580, y: 1260, z: 1.6 + 0.06 * ramp(t, M.matha, LE("A1") + 0.3) },
  world: <TinYard frame={t * FPS}>{A(t, "amma", { x: 580, y: 1750, s: 1.12, face: "smile", gaze: 1, talk: "amma", pose: FAN, front: fanning(t) })}</TinYard>,
});
const speechless = (t: number): Shot => ({
  cam: { x: 660, y: 1330, z: 1.62 + 0.12 * ramp(t, LE("A1"), L("A2")) },
  world: <TinYard frame={t * FPS}>{A(t, "ratanBare", { x: 660, y: 1840, s: 1.15, face: "sad", gaze: t > LE("A1") + 1.0 ? 0 : -1, tilt: 8 * ramp(t, LE("A1") + 0.5, LE("A1") + 1.3), pose: POSES.down })}</TinYard>,
});
const friday = (t: number): Shot => ({
  cam: { x: 540, y: 1330, z: 1.14 + 0.07 * ramp(t, L("A2"), LE("A2") + 0.6) },
  world: (
    <TinYard frame={t * FPS}>
      {A(t, "amma", { x: 300, y: 1690, s: 1.02, face: "smile", gaze: 1, talk: "amma", pose: FAN, front: fanning(t) })}
      {A(t, "ratanBare", { x: 800, y: 1690, s: 1.02, face: t > LE("A2") ? "sheepish" : "sad", gaze: -1, pose: { l: [-86, -396 + (t > LE("A2") ? Math.sin(t * 20) * 8 : 0)], le: [-172, -290], r: [112, -170] } })}
      <RiceMat x={545} y={1810} s={1.0} t={t} />
    </TinYard>
  ),
});

// K2, R15: three days later
const threeDays = (t: number): Shot => {
  const a = LE("A2") + 0.75, k = ramp(t, a, a + 0.8), ask = t > L("R15") - 0.1, look = t > LE("R15") + 0.15;
  const kx = 1100 - 440 * k;
  return {
    cam: look ? { x: 670, y: 1300, z: 1.85 } : ask ? { x: 520, y: 1260, z: 1.25 } : camSeq(t, [[0, { x: 540, y: 1200, z: 1.02 }], [L("K2") - 0.15, { x: 640, y: 1250, z: 1.3 }]], 0.5),
    world: (
      <TinYard frame={t * FPS} things={false}>
        {A(t, "parul", { x: kx + 270, y: 1660, s: 0.95, face: "flat", gaze: -1, pose: { l: [-70, -190], le: [-140, -220], r: [70, -190], re: [140, -220] }, front: <Trunk x={0} y={-160} s={0.85} /> })}
        {A(t, "ratan", { x: 215, y: 1720, s: 1.02, face: ask ? "shock" : "smile", gaze: 1, talk: "ratan", pose: ask && t > M.apner - 0.1 ? { l: [-112, -170], r: [150, -300], re: [150, -230] } : POSES.down })}
        {A(t, "kadam", { x: kx, y: 1730, s: 1.02, face: look ? "sheepish" : ask ? "flat" : "shock", gaze: ask ? 1 : -1, talk: "kadam", tilt: look ? 10 : 0, pose: { l: [-86, -230], le: [-150, -210], r: [86, -230], re: [150, -210] }, front: <Pillow at={[0, -232]} s={0.98} r={-5} /> })}
        {look && [0, 1].map((i) => { const q = (t * 1.2 + i / 2) % 1; return <path key={i} transform={`translate(${kx - 110 + i * 215} ${1270 + q * 120})`} d="M0 -20 Q17 5 0 14 Q-17 5 0 -20Z" fill="#7fd4ff" stroke={INK} strokeWidth={4} />; })}
      </TinYard>
    ),
    tag: "তিন দিন পর",
  };
};

// R16: brick by brick, back to the school
const brickLine = (t: number, a: number, n: number, y0: number) =>
  Array.from({ length: n }, (_, i) => { const q = (t - a) * 0.42 + i / n, x = -260 + (q % 1) * 1600; return <Crow key={i} x={x} y={y0 + Math.sin(i * 2.1) * 60 - Math.sin((q % 1) * Math.PI) * 120} s={0.78} fly frame={t * FPS} seed={i * 1.3} carry={<Brick at={[0, 26]} s={1.1} r={Math.sin(t * 9 + i) * 6} />} />; });
const houseGoes = (t: number): Shot => {
  const a = LE("R15") + 1.0;
  return {
    cam: { x: 480, y: 1050, z: 1.0 },
    world: <g><Pucca frame={t * FPS} watcher={false} bricks={0.82 - 0.4 * ramp(t, a, L("R16a") + 0.2)} />{brickLine(t, a - 3, 7, 480)}{[0, 1, 2, 3].map((i) => <Crow key={i} x={560 - i * 70 + (t - a) * 160} y={1300 - i * 190 - (t - a) * 220} s={0.72} fly frame={t * FPS} seed={i + 4} lean={-14} carry={<Brick at={[0, 26]} s={1.1} />} />)}</g>,
  };
};
const schoolFull = (t: number): Shot => {
  const done = t > LE("R16a") - 0.05;
  const k = 0.5 + 0.5 * ramp(t, L("R16a") - 0.1, LE("R16a") - 0.1);
  return {
    cam: { x: 540, y: 1070, z: 0.98 + 0.06 * ramp(t, L("R16a"), LE("R16a") + 0.2) },
    world: <g><School k={done ? 1 : Math.min(k, 0.99)} />{!done && brickLine(t, L("R16a") - 3, 7, 420)}{!done && <Crow x={300 + 640 * ramp(t, L("R16a") - 0.1, LE("R16a"))} y={820} s={0.95} fly frame={t * FPS} carry={<Brick at={[0, 26]} s={1.1} />} />}{done && [0, 1, 2].map((i) => <Sparkle key={i} x={300 + i * 240} y={1300 - (i % 2) * 120} s={1.6 * pop(t, LE("R16a") + i * 0.05, 8)} />)}</g>,
  };
};
const sadGoat = (t: number): Shot => ({
  cam: { x: 640, y: 1240, z: 1.42 + 0.05 * ramp(t, L("R16b"), LE("R16b") + 0.4) },
  world: (
    <g>
      <School k={1} window={<g><clipPath id="schw"><rect x={624} y={964} width={242} height={244} /></clipPath><g clipPath="url(#schw)"><Char look={LOOKS.kidBoy} x={800} y={1470} s={0.85} frame={t * FPS} seed={3} face="happy" gaze={-1} pose={{ l: [-150, -330 + Math.sin(t * 12) * 20], le: [-150, -240], r: [112, -170] }} /></g></g>} />
      <Goat x={480} y={1600} s={1.5} frame={t * FPS} sad />
    </g>
  ),
});

// A3: no bricks here
const noBricks = (t: number): Shot => ({
  cam: { x: 545, y: 1190, z: 1.04 + 0.1 * ramp(t, LE("R16b"), LE("A3") + 0.6) },
  world: (
    <g>
      <TinRoomNight
        head={<g clipPath="url(#abed)"><clipPath id="abed"><rect x={0} y={700} width={760} height={660} /></clipPath>{A(t, "kadam", { x: 370, y: 1730, s: 1.28, face: t > M.eibari ? "sheepish" : "flat", gaze: t > M.eibari ? 1 : 0, seed: 9 })}</g>}
        hands={<g fill="#c98b55" stroke={INK} strokeWidth={8}><circle cx={215} cy={1322} r={34} /><circle cx={525} cy={1322} r={34} /></g>}
      />
      {A(t, "amma", { x: 880, y: 1790, s: 1.12, face: "smile", gaze: -1, talk: "amma", pose: { l: [-140, -210], le: [-140, -280], r: [112, -170] }, front: <Lantern at={[-140, -200]} s={0.85} /> })}
    </g>
  ),
  moon: true,
});

// I5: rain. Everything reached its address
const rainShot = (t: number): Shot => {
  const atUmb = t > M.khali - 0.05 && t < M.ailona - 0.3, atHim = t >= M.ailona - 0.3;
  const close = t > M.khali - 0.05;
  return {
    cam: camSeq(t, [[0, { x: 540, y: 1230, z: 1.02 }], [M.khali - 0.1, { x: 540, y: 1270, z: 1.08 }]], 0.6),
    world: (
      <g>
        <IdrisYard rain lit sway={Math.sin(t * 2.4) * 5} />
        {A(t, "idris", { x: 335, y: 1590, s: 1.04, face: "sad", gaze: atHim ? 0 : -1, talk: "idris", tilt: close ? -5 : 3, pose: close ? POSES.shrug : POSES.down })}
        {[0, 1, 2, 3].map((i) => { const q = (t * 1.7 + i / 4) % 1; return <path key={i} transform={`translate(${245 + i * 60} ${1110 + q * 160})`} opacity={1 - q} d="M0 -20 Q17 5 0 14 Q-17 5 0 -20Z" fill="#cfeaff" stroke={INK} strokeWidth={4} />; })}
        {crowsInYard(t, { flip: (i) => { const x = TWELVE[i][0]; return x > (atUmb ? 604 : 335); }, tilt: () => (atUmb || atHim ? -30 : 0) })}
        {Array.from({ length: 110 }, (_, i) => { const u = (i * 0.6180339) % 1, w = (i * 0.7548777 + t * (1.5 + (i % 3) * 0.25)) % 1; return <path key={i} d={`M${-20 + u * 1240 - w * 160} ${-160 + w * 2050} l-14 72`} stroke="#d8ecff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />; })}
      </g>
    ),
    moon: true,
  };
};

const AV: React.FC<{ id: string; who: Who; x: number; y: number; r: number; face: CharProps["face"]; bg: string; s: number }> = ({ id, who, x, y, r, face, bg, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={r + 12} fill="#fffdf6" /><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={bg} />
    <g clipPath={`url(#${id})`}>{A(0, who, { x: 0, y: r * 0.22 + 428 * r * 0.0062, s: r * 0.0062, face, seed: 1 })}</g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={10} />
  </g>
);
const endCard = (t: number): Shot => {
  if (t > END - 0.45) return { cam: MID, world: crowStare(t, 100) }; // back to the first frame: the loop
  const a = LE("I5") + 0.7;
  const row: [Who, string, number, number, CharProps["face"]][] = [["idris", "#cfe8d2", 215, 780, "sad"], ["ratan", "#ffe39a", 865, 780, "sheepish"], ["kadam", "#ffc9b0", 215, 1310, "angry"], ["amma", "#d3e3f7", 865, 1310, "smile"]];
  return {
    cam: MID,
    world: (
      <g>
        <Sunburst a="#255a78" b="#2f6b8c" frame={t * FPS} cy={1000} />
        {row.map(([w, bg, x, y, f], i) => <AV key={w} id={`av${w}`} who={w} x={x} y={y + Math.sin(t * 2 + i) * 8} r={160} face={f} bg={bg} s={pop(t, a + i * 0.1, 11)} />)}
        <g transform={`scale(${pop(t, a + 0.1, 9)})`} style={{ transformOrigin: "540px 1100px" }}><Crow x={490} y={1175} s={1.55} frame={t * FPS} seed={0} tilt={-28 + Math.sin(t * 3) * 6} open={t < a + 1.1 && t > a + 0.75 ? 1 : 0} /></g>
      </g>
    ),
    over: (
      <>
        <div style={{ position: "absolute", top: 300, width: 1080, textAlign: "center", fontSize: 138, fontWeight: 700, lineHeight: 1.2, transform: `rotate(-3deg) scale(${pop(t, a, 9)})`, ...outlined("#ffd62e", 26) }}>ছাতাটা কই ছিল?</div>
        <div style={{ position: "absolute", top: 1665, left: 540, transform: `translateX(-50%) scale(${pop(t, a + 0.6, 10)})`, background: "#e02f3c", color: "#fff", border: `9px solid ${INK}`, borderRadius: 70, padding: "8px 54px 20px", fontSize: 76, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 12px 0 #0006" }}>কমেন্টে বলেন</div>
      </>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [LE("R1") + 0.25, breakfast], [L("K1") - 0.1, scold], [LE("K1") + 0.2, breakfast], [L("R4") - 0.35, phoneCall], [M.kon - 0.1, whichFriday],
  [L("R5") - 0.4, bicycle], [M.chhata - 0.1, lostUmbrella], [L("I1") - 0.3, crowSchool], [L("R6") - 0.2, crowSchool], [L("I2") - 0.12, treeOfEyes], [L("I2") + 0.95, treeOfEyes],
  [LE("I2") + 0.6, goatClass], [M.chair - 0.1, speech], [L("C1") - 0.1, speech], [LE("C1") + 0.2, speech], [L("R8") - 0.3, kingShot],
  [L("R9a") - 0.45, nightAll], [M.moi - 0.08, (t) => nightClose(t, false)], [M.khasi - 0.08, (t) => nightClose(t, true)], [L("R9b") - 0.12, nobodySaw], [LE("R9c") + 0.25, sweat],
  [L("R10") - 0.25, ledgerShot], [M.bhari - 0.08, crowGym], [L("R11a") - 0.3, smug], [L("R11b") - 0.1, sandalsGo], [L("R11c") - 0.1, towelGo], [L("R11d") - 0.1, pillowGo],
  [L("R12") - 0.3, mine], [M.tumi - 0.1, whose], [LE("I4") + 0.35, whose], [LE("I4") + 0.95, pastDoor], [L("R14") - 0.2, pastStall], [L("D1") - 0.1, pastStall],
  [LE("D1") + 0.25, arrive], [L("A1") - 0.1, thePillow], [M.matha - 0.1, ammaClose], [LE("A1") + 0.25, speechless], [L("A2") - 0.15, friday],
  [LE("A2") + 0.75, threeDays], [L("R15") - 0.1, threeDays], [LE("R15") + 0.15, threeDays], [LE("R15") + 1.0, houseGoes], [L("R16a") - 0.1, schoolFull], [L("R16b") - 0.02, sadGoat],
  [LE("R16b") + 0.65, noBricks], [LE("A3") + 0.7, rainShot], [LE("I5") + 0.7, endCard],
];

/* ---------- overlay text ---------- */
function outlined(fill: string, stroke: number): React.CSSProperties {
  return { color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" };
}
const Bubble: React.FC<{ t: number; line: Line; x: number; y: number }> = ({ t, line, x, y }) => {
  const left = Math.min(Math.max(x, 380), 700);
  return (
    <div style={{ position: "absolute", left, top: y, transform: `translate(-50%,-100%) scale(${0.6 + 0.4 * pop(t, line.a, 12)})`, transformOrigin: "50% 100%" }}>
      <div style={{ background: "#fff", border: `7px solid ${INK}`, borderRadius: 44, padding: "12px 34px 18px", fontSize: 62, lineHeight: 1.25, fontWeight: 700, color: INK, textAlign: "center", width: "max-content", maxWidth: 680 }}>{line.text}</div>
      <svg width={60} height={46} style={{ position: "absolute", left: `calc(50% + ${Math.max(-240, Math.min(240, x - left))}px - 30px)`, top: "calc(100% - 8px)" }}><path d="M4 3 L30 40 L56 3" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" /></svg>
    </div>
  );
};
const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const s = pop(t, w.a - 0.03, w.soft ? 14 : 9);
  const shake = w.soft ? 0 : Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  const two = w.text.includes("\n");
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 220, width: 1080, height: 520, background: "radial-gradient(ellipse 60% 50% at 50% 50%, #0b0f24bb 0%, #0b0f2455 55%, transparent 80%)" }} />
      <div style={{ position: "absolute", top: 480, left: 10, width: 1060, textAlign: "center", whiteSpace: "pre-line", fontSize: two ? 142 : 158, lineHeight: 1.18, fontWeight: 700, transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${interpolate(s, [0, 1], [w.soft ? 0.88 : 1.3, 1])})`, ...outlined("#fff", 24) }}>
        {w.text.split(/(\*[^*]+\*)/).map((p, i) => <span key={i} style={p.startsWith("*") ? outlined("#ffd62e", 24) : undefined}>{p.replace(/\*/g, "")}</span>)}
      </div>
    </>
  );
};

export const IdrisVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const idx = SHOTS.reduce((best, [a], i) => (t >= a ? i : best), 0);
  const [a0, make] = SHOTS[idx];
  const shot = make(t);
  const { cam } = shot;
  const line = LN.find((l) => l.text && t >= l.a && t < l.b + 0.4 && shot.at?.[l.who]);
  const p = line && shot.at![line.who];
  const tagS = shot.tag && SHOTS[idx - 1]?.[1] !== make ? pop(t, a0 + 0.05) * (1 - ramp(t, a0 + 2.2, a0 + 2.5)) : 0;
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#1a2048" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <BrickDefs />
        <g transform={`translate(540 ${960 + DROP}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{shot.world}</g>
      </svg>
      {shot.moon && <AbsoluteFill style={{ background: "#0c1440", opacity: 0.08 }} />}
      <AbsoluteFill style={{ boxShadow: `inset 0 0 ${shot.moon ? 260 : 220}px ${shot.moon ? "#05081e99" : "#1a1a3040"}` }} />
      {tagS > 0 && <div style={{ position: "absolute", left: 540, top: 290, transform: `translate(-50%,-50%) rotate(-2deg) scale(${tagS})`, background: "#ffd53d", color: INK, fontSize: 66, fontWeight: 700, padding: "6px 38px 14px", borderRadius: 60, border: `7px solid ${INK}`, whiteSpace: "nowrap", boxShadow: "0 9px 0 #0002" }}>{shot.tag}</div>}
      {line && p && <Bubble t={t} line={line} x={540 + (p.x - cam.x) * cam.z} y={Math.min(Math.max(960 + DROP + (p.y - cam.y) * cam.z - 20, 480), 1220)} />}
      {shot.over}
      <BigWords t={t} />
      {a0 > 0 && t - a0 < 0.08 && !shot.moon && <AbsoluteFill style={{ background: "#fff", opacity: 0.35 * (1 - (t - a0) / 0.08) }} />}
      <Audio src={staticFile("idris/mix.wav")} />
    </AbsoluteFill>
  );
};
