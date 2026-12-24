import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Char, CharProps, INK, Look, Pose, POSES, mixPose } from "../dorji/chars";
import { Heart, Phone, Sparkle, Sunburst } from "../dorji/set";
import { HIND } from "../dorji/font";
import { Bird, Bowl, Cage, Desk, Dining, HeartLock, Lounge, Mirror, OpenSky, Paper, Perch, SkyRoom, Stand, Study, Table } from "./set";
import timing from "./timing.json";

const FPS = 60;
export const PAKHI_FRAMES = timing.total;
const Y = 1480; // feet
const DROP = 120;
const END = timing.total / FPS;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const pop = (t: number, at: number, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));

const LN = timing.lines;
const L = (i: number) => LN[i]?.a ?? 999;
const LE = (i: number) => LN[i]?.b ?? 999;
const Wd = (i: number, key: string) => (LN[i]?.words.find((w) => String(w[0]).startsWith(key))?.[1] as number) ?? 999;
const CUE = timing.cue;

const speaking = (t: number, who: string) => LN.some((l) => l.who === who && t >= l.a && t < l.b);
const mouthOf = (t: number, who: string) => (speaking(t, who) ? timing.env[Math.floor(t * FPS)] ?? 0 : 0);

const posed = (t: number, keys: [number, Pose][]): Pose => {
  let prev = keys[0][1];
  let cur = prev;
  let at = -1;
  for (const [k, p] of keys) if (t >= k) { prev = cur; cur = p; at = k; }
  return mixPose(prev, cur, pop(t, at, 13));
};

type Cam = { x: number; y: number; z: number };
type Anchor = { x: number; y: number };
type Shot = { cam: Cam; at: Record<string, Anchor>; world: React.ReactNode; over?: React.ReactNode; tag?: string };

const C = (t: number, p: Omit<CharProps, "frame" | "mouth"> & { who?: string }) => <Char {...p} frame={t * FPS} mouth={p.who ? mouthOf(t, p.who) : 0} />;

const skin = ["#c98b55", "#dca36c", "#b97c4a", "#e6ae78"];
export const CAST = {
  owner: { skin: skin[1], hair: "#2a2630", style: "wave", top: "#e9a23b", outfit: "shirt", legs: "#3b4256", mustache: true },
  father: { skin: skin[0], hair: "#4a4550", style: "bald", top: "#cfe3f5", trim: "#5d7fa8", outfit: "panjabi", legs: "#41475a", glasses: true, mustache: true, fat: 1.15 },
  son: { skin: skin[1], hair: "#1f1c24", style: "short", top: "#17a3a0", outfit: "shirt", legs: "#3d4560" },
  boyf: { skin: skin[2], hair: "#1f1c24", style: "wave", top: "#4a5bd0", outfit: "shirt", legs: "#2f3446" },
  girlf: { skin: skin[3], hair: "#2a1f26", style: "long", top: "#ee7fb4", trim: "#ffd84d", outfit: "panjabi", legs: "#f4efe2", fat: 0.92 },
  husband: { skin: skin[2], hair: "#26222a", style: "short", top: "#3bb273", trim: "#e9fff0", outfit: "panjabi", legs: "#f2ede0", mustache: true },
  wife: { skin: skin[0], hair: "#241f26", style: "bun", top: "#d65a6a", trim: "#ffd84d", outfit: "panjabi", legs: "#7a3b6a", fat: 0.95 },
} satisfies Record<string, Look>;

/* ---------- bird & cage helpers ---------- */
const CAGE = { x: 700, y: 1020, s: 1 };
const DOOR = { x: CAGE.x, y: CAGE.y - 107 }; // door centre in world units
const birdIn = (t: number, o: { face?: "sad" | "happy" | "plain"; up?: number; flap?: number; look?: number; hop?: number }) => {
  const hop = o.hop ?? 0;
  return (
    <g>
      <Perch y={-130} />
      <Bird x={0} y={-188 - hop} s={0.95} face={o.face} up={o.up} flap={o.flap} look={o.look} blink={(t * FPS) % 170 < 7} beak={0} />
    </g>
  );
};
const CageSet = (t: number, p: { door?: number; lock?: boolean; food?: number; water?: number; bird: React.ReactNode }) => (
  <g>
    <Stand x={CAGE.x} y={CAGE.y} w={500} />
    <Cage x={CAGE.x} y={CAGE.y} s={CAGE.s} door={p.door} lock={p.lock}>
      {p.bird}
      <Bowl x={-110} y={-26} s={0.9} full={p.food ?? 1} />
      <Bowl x={110} y={-26} s={0.9} water full={p.water ?? 1} />
    </Cage>
  </g>
);

/* ---------- shots ---------- */

// 1. the hook: a bird in a closed cage looks at the open sky; the owner is pleased with himself
const hook = (t: number): Shot => {
  const f = t * FPS;
  const quote = t >= L(1);
  const z = quote ? ramp(t, L(1), LE(1), 1.08, 1.14) : ramp(t, 0, L(1), 1.25, 2.4);
  const cam = quote ? { x: 560, y: 900, z } : { x: interpolate(z, [1.25, 2.4], [640, 724]), y: interpolate(z, [1.25, 2.4], [900, 838]), z };
  return {
    cam,
    at: { owner: { x: 300, y: 640 } },
    world: (
      <g>
        <SkyRoom frame={f} />
        {CageSet(t, { bird: birdIn(t, { face: quote ? "sad" : "plain", up: 1, look: 0.4, flap: Math.max(0, Math.sin(t * 9)) * ramp(t, 0.2, 0.5) * (1 - ramp(t, 1.4, 1.8)) * 0.6 }) })}
        {C(t, { look: CAST.owner, x: 300, y: Y, s: 1.38, who: "owner", seed: 1, gaze: 1, face: quote ? "sly" : "smile", tilt: quote ? -4 : 0,
          pose: posed(t, [[0, POSES.hips], [L(1), POSES.pointR]]) })}
      </g>
    ),
    tag: "খাঁচার পাখি",
  };
};

// 2. the truth: he never let it fly; care, but the door stays shut
const care = (t: number): Shot => {
  const f = t * FPS;
  const fed = ramp(t, CUE.seeds, CUE.seeds + 0.5);
  const poured = ramp(t, CUE.pour, CUE.pour + 0.6);
  const reach = t >= CUE.reach;
  const doorClose = t >= L(4);
  const tries = t < L(3);
  // the bird tries to fly up, hits the dome, and sinks back
  const jump = tries ? Math.max(0, Math.sin((t - L(2)) * 5.5)) * 60 * (1 - ramp(t, L(3) - 0.6, L(3))) : 0;
  const ownerPose: Pose = posed(t, [
    [L(2), POSES.down],
    [CUE.seeds - 0.35, { l: [-112, -170], r: [178, -350], re: [140, -250] }],
    [CUE.stroke, { l: [-112, -170], r: [182, -330], re: [142, -240] }],
    [CUE.reach, { l: [-112, -170], r: [190, -300], re: [150, -230] }],
    [CUE.lock - 0.15, POSES.hips],
  ]);
  const cam: Cam = doorClose
    ? { x: ramp(t, L(4), CUE.lock, 640, 690), y: ramp(t, L(4), CUE.lock, 880, 900), z: ramp(t, L(4), LE(4), 1.45, 1.75) }
    : { x: 600, y: 860, z: ramp(t, L(2), L(4), 1.2, 1.32) };
  const strokeX = t > CUE.stroke && t < CUE.reach ? Math.sin((t - CUE.stroke) * 9) * 10 : 0;
  return {
    cam,
    at: {},
    world: (
      <g>
        <SkyRoom frame={f} sky={0.6} />
        {CageSet(t, { lock: t >= CUE.lock, food: t < CUE.seeds ? 0.25 : 0.25 + fed * 0.75, water: 0.3 + poured * 0.7,
          bird: birdIn(t, { face: t >= CUE.stroke && t < CUE.reach ? "happy" : "sad", up: t < L(3) || doorClose ? 0.6 : 0, look: doorClose ? -0.6 : 0.3, hop: jump, flap: tries ? Math.abs(Math.sin(t * 16)) * (jump > 4 ? 1 : 0) : 0 }) })}
        {C(t, { look: CAST.owner, x: 405 + strokeX * 0.3, y: Y, s: 1.38, seed: 1, gaze: 1, face: t >= CUE.lock ? "smile" : t >= CUE.reach ? "flat" : "happy", pose: ownerPose })}
        {/* seeds falling */}
        {t > CUE.seeds - 0.05 && t < CUE.seeds + 0.7 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const k = ramp(t, CUE.seeds + i * 0.05, CUE.seeds + 0.35 + i * 0.05);
            return <ellipse key={i} cx={575 + i * 9 + k * 10} cy={900 + k * 85} rx={8} ry={5} fill="#e2b15a" stroke={INK} strokeWidth={3} opacity={1 - ramp(t, CUE.seeds + 0.55, CUE.seeds + 0.7)} />;
          })}
        {/* water stream */}
        {t > CUE.pour && t < CUE.pour + 0.7 && <path d="M800 905 Q806 940 808 975" stroke="#4fa8e8" strokeWidth={10} strokeLinecap="round" fill="none" opacity={1 - ramp(t, CUE.pour + 0.55, CUE.pour + 0.7)} />}
        {t > CUE.pour - 0.1 && t < CUE.pour + 0.7 && <g transform="translate(790 890) rotate(-50)"><rect x={-22} y={-30} width={44} height={56} rx={8} fill="#bfe6ff" stroke={INK} strokeWidth={5} /></g>}
        {t > CUE.stroke && t < CUE.reach && [0, 1, 2].map((i) => {
          const k = ((t - CUE.stroke) * 0.9 + i * 0.33) % 1;
          return <Heart key={i} x={690 + (i - 1) * 50} y={760 - k * 120} s={0.9} o={1 - k} />;
        })}
        {/* the hand stops short of the latch */}
        {reach && t < CUE.lock + 0.2 && (
          <circle cx={DOOR.x + 66} cy={DOOR.y} r={52} fill="none" stroke="#ff3d4a" strokeWidth={6} strokeDasharray="18 12" opacity={1 - ramp(t, CUE.lock, CUE.lock + 0.2)} />
        )}
      </g>
    ),
    tag: t < L(3) ? "আসল সত্যি" : t < L(4) ? "যত্ন" : "কিন্তু…",
  };
};

const PAIRS: [Look, Look, string][] = [
  [CAST.father, CAST.son, "বাবা – ছেলে"],
  [CAST.boyf, CAST.girlf, "প্রেমিক – প্রেমিকা"],
  [CAST.husband, CAST.wife, "স্বামী – স্ত্রী"],
];

// 3. "many relationships like this": three couples, and a cage comes down over them
const many = (t: number): Shot => {
  const f = t * FPS;
  const drop = ramp(t, Wd(5, "সম্পর্ক") - 0.1, Wd(5, "সম্পর্ক") + 0.35);
  return {
    cam: { x: 540, y: 960, z: ramp(t, L(5), LE(5) + 0.3, 1.0, 1.06) },
    at: {},
    world: (
      <g>
        <Sunburst a="#6a4fd0" b="#7b62dc" frame={f} cy={1100} />
        {PAIRS.map(([a, b], i) => {
          const s = pop(t, L(5) + 0.12 + i * 0.28);
          const cx = 190 + i * 350;
          const fy = 1300;
          return (
            <g key={i} transform={`translate(${cx} ${fy}) scale(${s}) translate(${-cx} ${-fy})`}>
              {C(t, { look: a, x: cx - 78, y: fy, s: 0.68, seed: i * 2, face: "smile", gaze: 1, pose: POSES.hips })}
              {C(t, { look: b, x: cx + 78, y: fy, s: 0.68, seed: i * 2 + 1, face: drop > 0.5 ? "sad" : "smile", gaze: -1 })}
            </g>
          );
        })}
        <g transform={`translate(0 ${interpolate(drop, [0, 1], [-1700, 0])})`} opacity={drop > 0 ? 1 : 0}>
          <Cage x={540} y={1560} s={2.6} door={0} />
        </g>
      </g>
    ),
    over: (
      <>
        {PAIRS.map(([, , label], i) => (
          <Tag key={i} text={label} x={190 + i * 350} y={1498} s={pop(t, L(5) + 0.25 + i * 0.28)} bg="#fffaf0" size={34} rot={i === 1 ? 2 : -2} />
        ))}
      </>
    ),
  };
};

// 4. father and son: the son shows his dream, the father puts his own plan in front of him
const fatherSon = (t: number): Shot => {
  const f = t * FPS;
  const dream = t >= CUE.paperIn;
  const swapped = t >= CUE.paperSwap;
  const quote = t >= L(8);
  const closeSon = t >= LE(8) - 0.25;
  const aside = ramp(t, CUE.paperSwap, CUE.paperSwap + 0.45);
  const cam: Cam = closeSon
    ? { x: 330, y: 760, z: ramp(t, LE(8) - 0.25, LE(8) + 1, 1.9, 2.05) }
    : quote
      ? { x: 600, y: 900, z: ramp(t, L(8), LE(8), 1.22, 1.3) }
      : { x: 540, y: 960, z: ramp(t, L(6), L(8), 1.04, 1.16) };
  const sonPose = posed(t, [[L(6), POSES.down], [CUE.paperIn, { l: [-70, -250], le: [-150, -210], r: [70, -250], re: [150, -210] }], [CUE.paperSwap + 0.3, POSES.down]]);
  const dadPose = posed(t, [[L(6), POSES.hips], [Wd(6, "সিদ্ধান্ত"), POSES.pointL], [CUE.paperSwap - 0.1, { l: [-180, -330], le: [-150, -250], r: [112, -170] }], [L(8) + 0.9, POSES.chest]]);
  const s = 1.36;
  const sonX = 330, dadX = 770;
  return {
    cam,
    at: { father: { x: dadX, y: 620 } },
    world: (
      <g>
        <Study frame={f} />
        <Desk x={545} y={1225} w={330} />
        {C(t, { look: CAST.son, x: sonX, y: Y, s, seed: 3, gaze: 1, face: swapped ? "sad" : dream ? "happy" : "flat", pose: sonPose, tilt: swapped ? 5 : 0 })}
        {C(t, { look: CAST.father, x: dadX, y: Y, s: 1.42, who: "father", seed: 4, gaze: -1, face: quote ? "smile" : "flat", pose: dadPose, tilt: quote ? -3 : 0 })}
        {/* the son's dream: held up, then pushed aside */}
        {dream && (
          <g opacity={1 - ramp(t, CUE.paperSwap + 0.3, CUE.paperSwap + 0.55)}>
            <Paper x={sonX + interpolate(aside, [0, 1], [0, -260])} y={Y - 250 * s + aside * 220} r={-4 - aside * 50} s={pop(t, CUE.paperIn) * 1.05} kind="dream" />
          </g>
        )}
        {/* the father's plan, placed in front of him */}
        {swapped && <Paper x={interpolate(aside, [0, 1], [dadX - 180 * 1.42, 560])} y={interpolate(aside, [0, 1], [Y - 330 * 1.42, 1150])} r={interpolate(aside, [0, 1], [8, -6])} s={1} kind="plan" />}
        {dream && !swapped && [0, 1, 2].map((i) => <Sparkle key={i} x={sonX - 110 + i * 110} y={Y - 330 * s - 170 - (i % 2) * 40} s={0.7 + 0.3 * Math.sin(t * 8 + i)} />)}
        {closeSon && t > LE(8) + 0.2 && <path d={`M${sonX + 58} ${Y - 428 * s + 10} q-8 26 0 40 q8 -14 0 -40`} fill="#7fd4ff" stroke={INK} strokeWidth={4} />}
      </g>
    ),
    tag: "বাবা ও ছেলে",
  };
};

/** a chat card the girl reads on her phone */
const ChatCard: React.FC<{ t: number; at: number; x: number; y: number; ignored?: number }> = ({ t, at, x, y, ignored = 0 }) => {
  const s = pop(t, at);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(-2deg)`, background: "#fff", border: `6px solid ${INK}`, borderRadius: 26, padding: "10px 22px 14px", width: 400, boxShadow: "0 10px 0 #0002", filter: `grayscale(${ignored})`, opacity: 1 - ignored * 0.45 }}>
      <div style={{ fontSize: 26, color: "#5b6170", fontWeight: 600 }}>বান্ধবী 💬</div>
      <div style={{ fontSize: 38, fontWeight: 700, color: INK }}>বিকেলে দেখা করবি? 😊</div>
    </div>
  );
};

const Easel: React.FC<{ x: number; y: number; s?: number; grey?: number }> = ({ x, y, s = 1, grey = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - grey * 0.5}>
    <path d="M-80 0 L0 -330 L80 0 M0 -330 V0" stroke="#8a5a2f" strokeWidth={14} strokeLinecap="round" />
    <rect x={-110} y={-300} width={220} height={170} rx={6} fill="#fffdf6" stroke={INK} strokeWidth={6} />
    <path d="M-90 -150 L-40 -220 L0 -180 L40 -240 L90 -150Z" fill={grey > 0.5 ? "#b8b8b8" : "#68b95a"} stroke={INK} strokeWidth={5} />
    <circle cx={-60} cy={-255} r={18} fill={grey > 0.5 ? "#cfcfcf" : "#f6c445"} stroke={INK} strokeWidth={4} />
  </g>
);

// 5. the boyfriend: her friends and her hobbies quietly fall away
const lovers = (t: number): Shot => {
  const f = t * FPS;
  const msg = L(9) + 0.35;
  const down = Wd(9, "নিয়ন্ত্রণ");
  const closeUp = t >= Wd(10, "স্বাধীনতাটুকুও") - 0.1;
  const grey = ramp(t, Wd(10, "পছন্দ"), Wd(10, "পছন্দ") + 0.6);
  const cam: Cam = closeUp ? { x: 330, y: 780, z: ramp(t, Wd(10, "স্বাধীনতাটুকুও") - 0.1, LE(10) + 0.3, 1.85, 2.0) } : { x: 540, y: 940, z: ramp(t, L(9), Wd(10, "স্বাধীনতাটুকুও"), 1.08, 1.2) };
  const phoneUp = t < down;
  const girlPose = posed(t, [[L(9), { l: [-112, -170], r: [90, -330], re: [150, -250] }], [down + 0.15, POSES.down]]);
  return {
    cam,
    at: {},
    world: (
      <g>
        <Lounge frame={f} dim={closeUp ? 0.12 : 0} />
        <Easel x={130} y={1380} s={0.9} grey={grey} />
        {C(t, { look: CAST.girlf, x: 340, y: Y, s: 1.34, seed: 5, gaze: phoneUp ? 0.6 : closeUp ? 1 : -0.4, face: phoneUp ? "happy" : "sad", pose: girlPose, tilt: closeUp ? -6 : 0 })}
        {C(t, { look: CAST.boyf, x: 770, y: Y, s: 1.4, seed: 6, gaze: -1, face: t > msg + 0.4 ? "angry" : "flat", pose: posed(t, [[L(9), POSES.down], [msg + 0.5, POSES.pointL], [down + 0.4, { l: [-66, -200], le: [-158, -232], r: [66, -200], re: [158, -232] }]]) })}
        {phoneUp ? (
          <Phone x={340 + 90 * 1.34} y={Y - 330 * 1.34 - 30} r={-6} s={0.9} />
        ) : (
          <Phone x={340 + 150} y={Y - 30} r={90} s={0.8} />
        )}
        {closeUp && <path d={`M${340 + 60} ${Y - 428 * 1.34 + 14} q-8 26 0 40 q8 -14 0 -40`} fill="#7fd4ff" stroke={INK} strokeWidth={4} />}
      </g>
    ),
    over: t < Wd(10, "পছন্দ") ? <ChatCard t={t} at={msg} x={330} y={760} ignored={ramp(t, down, down + 0.4)} /> : null,
    tag: "প্রেমিক ও প্রেমিকা",
  };
};

// 6. husband and wife at the table: one decides everything, the other is cut off mid-sentence
const spouses = (t: number): Shot => {
  const f = t * FPS;
  const tries = Wd(11, "সঙ্গীকে");
  const cut = tries + 0.9;
  const close = t >= L(12) + 0.5;
  const cam: Cam = close ? { x: 330, y: 780, z: ramp(t, L(12) + 0.5, LE(12) + 0.3, 1.8, 1.95) } : { x: 540, y: 930, z: ramp(t, L(11), L(12), 1.08, 1.18) };
  return {
    cam,
    at: {},
    world: (
      <g>
        <Dining frame={f} />
        <Table x={540} y={1180} w={560} />
        {C(t, { look: CAST.husband, x: 320, y: Y, s: 1.38, seed: 7, gaze: 1, face: t >= cut ? "sad" : t >= tries ? "talk" : "flat",
          pose: posed(t, [[L(11), POSES.down], [tries, { l: [-112, -170], r: [150, -330], re: [140, -240] }], [cut + 0.2, POSES.down]]), tilt: t >= cut ? 5 : 0 })}
        {C(t, { look: CAST.wife, x: 770, y: Y, s: 1.36, seed: 8, gaze: -1, face: t >= cut - 0.1 && t < L(12) + 0.5 ? "angry" : "flat",
          pose: posed(t, [[L(11), { l: [-150, -250], le: [-150, -210], r: [112, -170] }], [cut - 0.15, { l: [-178, -400], le: [-150, -290], r: [112, -170] }], [L(12) + 0.6, POSES.hips]]) })}
      </g>
    ),
    over: t >= tries && t < cut + 0.6 ? (
      <div style={{ position: "absolute", left: 300, top: 640, transform: `translate(-50%,-100%) scale(${pop(t, tries)})`, background: "#fff", border: `6px solid ${INK}`, borderRadius: 36, padding: "8px 26px 14px", fontSize: 50, fontWeight: 700, color: INK, opacity: 1 - ramp(t, cut, cut + 0.5), filter: t >= cut ? "blur(1.5px)" : "none" }}>
        আমার মনে হয়…
      </div>
    ) : null,
    tag: "স্বামী ও স্ত্রী",
  };
};

// 7. "it all feels like love at first" — and every control has a pretty excuse
const heartLock = (t: number): Shot => {
  const f = t * FPS;
  const lock = ramp(t, Wd(14, "নিয়ন্ত্রণের"), Wd(14, "নিয়ন্ত্রণের") + 0.6);
  return {
    cam: { x: 540, y: 960, z: ramp(t, L(13), LE(14), 1.0, 1.12) },
    at: {},
    world: (
      <g>
        <Sunburst a={lock > 0.5 ? "#8e4f8f" : "#ef7fa6"} b={lock > 0.5 ? "#9c5d9d" : "#f493b5"} frame={f} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const k = ((t - L(13)) * 0.35 + i / 6) % 1;
          return <Heart key={i} x={160 + i * 150} y={1500 - k * 900} s={1.4} o={(1 - k) * (1 - lock)} />;
        })}
        <HeartLock x={540} y={1000} s={1.9 * (0.9 + 0.1 * pop(t, L(13)))} lock={lock} />
      </g>
    ),
  };
};

// 8. the excuses, one quick cut each
const excuse = (who: "father" | "boyf" | "wife", i: number) => (t: number): Shot => {
  const f = t * FPS;
  const look = CAST[who];
  const set = who === "father" ? <Study frame={f} /> : who === "boyf" ? <Lounge frame={f} /> : <Dining frame={f} />;
  return {
    cam: { x: 540, y: 820, z: ramp(t, L(i), LE(i), 1.55, 1.68) },
    at: { [who]: { x: 540, y: 600 } },
    world: (
      <g>
        {set}
        {C(t, { look, x: 540, y: Y, s: 1.4, who, seed: i, gaze: 0, face: "smile", pose: who === "boyf" ? POSES.chest : who === "wife" ? POSES.pointR : POSES.hips, tilt: -3 })}
      </g>
    ),
    tag: "সুন্দর অজুহাত",
  };
};

// 9. losing yourself: three small moments, then a mirror that no longer shows you clearly
const lose = (t: number): Shot => {
  const f = t * FPS;
  const k = Math.min(2, Math.floor((t - L(18)) / ((LE(18) - L(18)) / 3)));
  const who = [CAST.son, CAST.girlf, CAST.husband][k];
  const sets = [<Study key="s" frame={f} />, <Lounge key="l" frame={f} />, <Dining key="d" frame={f} />];
  return {
    cam: { x: 540, y: 860, z: 1.45 + ((t - L(18)) % 1.4) * 0.06 },
    at: {},
    world: (
      <g>
        {sets[k]}
        {C(t, { look: who, x: 540, y: Y, s: 1.4, seed: k, gaze: 0.4, face: "sad", pose: POSES.down, tilt: 6 })}
        {k === 0 && <Paper x={700} y={1300} r={20} s={0.8} kind="dream" fold={ramp(t, L(18) + 0.2, L(18) + 0.8)} />}
        {k === 1 && <Phone x={700} y={1440} r={90} s={0.8} />}
      </g>
    ),
    tag: ["সিদ্ধান্ত", "পছন্দ", "মতামত"][k],
  };
};

const mirror = (t: number): Shot => {
  const f = t * FPS;
  const fade = ramp(t, Wd(19, "পরিচয়টাও") - 0.2, LE(19));
  return {
    cam: { x: 600, y: 860, z: ramp(t, L(19), LE(19) + 0.2, 1.2, 1.38) },
    at: {},
    world: (
      <g>
        <Study frame={f} wall="#cfd6e0" />
        <Mirror x={720} y={820}>
          <g opacity={1 - fade * 0.85}>
            {C(t, { look: CAST.son, x: 0, y: 760, s: 1.15, seed: 9, gaze: -0.5, face: "sad", pose: POSES.down })}
          </g>
          <rect x={-200} y={-300} width={400} height={600} fill="#d8eef7" opacity={fade * 0.6} />
        </Mirror>
        {C(t, { look: CAST.son, x: 330, y: Y + 40, s: 1.5, seed: 9, gaze: 1, face: "sad", pose: POSES.down, tilt: 4 })}
      </g>
    ),
    tag: "আমি কে?",
  };
};

// 10. the controllers, proud of themselves
const proud = (t: number): Shot => {
  const f = t * FPS;
  const quote = t >= L(21);
  return {
    cam: { x: 540, y: 960, z: ramp(t, L(20), LE(21), 1.0, 1.1) },
    at: { ctrl: { x: 540, y: 640 } },
    world: (
      <g>
        <Sunburst a="#f08a3c" b="#f59a4f" frame={f} cy={1000} />
        {([[CAST.father, 190], [CAST.boyf, 540], [CAST.wife, 890]] as [Look, number][]).map(([look, x], i) => (
          <g key={i}>
            {C(t, { look, x, y: 1540, s: 1.2, seed: 20 + i, who: "ctrl", gaze: i === 0 ? 1 : i === 2 ? -1 : 0, face: quote ? "happy" : "sly", pose: posed(t, [[L(20), POSES.down], [Wd(20, "গর্ব"), i === 1 ? POSES.chest : POSES.hips]]), tilt: quote ? -5 : 0 })}
          </g>
        ))}
        {t > Wd(20, "গর্ব") && [0, 1, 2].map((i) => <Sparkle key={i} x={200 + i * 340} y={760 - (i % 2) * 40} s={0.7 + 0.3 * Math.sin(t * 7 + i)} />)}
      </g>
    ),
    tag: "গর্ব",
  };
};

// 11. back to the cage: the bird was never weak
const truth = (t: number): Shot => {
  const f = t * FPS;
  const spread = ramp(t, Wd(23, "দুর্বল") - 0.2, Wd(23, "দুর্বল") + 0.3);
  const atDoor = ramp(t, L(22), L(22) + 0.8);
  const cam: Cam = t >= L(24) ? { x: 700, y: 840, z: ramp(t, L(24), LE(24), 2.0, 2.25) } : { x: 640, y: 860, z: ramp(t, L(22), L(24), 1.3, 1.5) };
  return {
    cam,
    at: {},
    world: (
      <g>
        <SkyRoom frame={f} sky={0.8} />
        {CageSet(t, { bird: (
          <g>
            <Perch y={-130} />
            <Bird x={interpolate(atDoor, [0, 1], [0, 10])} y={interpolate(atDoor, [0, 1], [-188, -60]) - spread * 10} s={0.95} up={0.5} look={0.8} flap={spread * (0.7 + 0.3 * Math.sin(t * 6))} face="plain" blink={(t * FPS) % 170 < 7} />
          </g>
        ) })}
        {C(t, { look: CAST.owner, x: 360, y: Y, s: 1.38, seed: 1, gaze: 1, face: t >= L(23) ? "shock" : "flat", pose: posed(t, [[L(22), { l: [-112, -170], r: [190, -300], re: [150, -230] }], [L(22) + 0.7, { l: [-112, -170], r: [170, -290], re: [140, -230] }]]) })}
      </g>
    ),
    tag: "মনে রেখো",
  };
};

// 12. the owner understands and opens the door; the bird hesitates, steps out, and chooses to stay close
const release = (t: number): Shot => {
  const f = t * FPS;
  const open = ramp(t, Wd(25, "রাখা"), LE(25) + 0.1);
  const out = ramp(t, Wd(27, "একা"), Wd(27, "পারলেও") + 0.2);
  const toShoulder = ramp(t, Wd(27, "স্বেচ্ছায়") - 0.2, Wd(27, "স্বেচ্ছায়") + 0.6);
  const ownerX = 360, s = 1.38;
  const shoulder = { x: ownerX + 70 * s, y: Y - 342 * s - 50 };
  const door = { x: DOOR.x - 40, y: DOOR.y + 70 };
  // the bird: on the perch, at the door, out on the table edge, then on the owner's shoulder
  const bx = toShoulder > 0 ? interpolate(toShoulder, [0, 1], [door.x - 70, shoulder.x]) : interpolate(out, [0, 1], [CAGE.x, door.x - 70]);
  const by = toShoulder > 0 ? interpolate(toShoulder, [0, 1], [door.y + 10, shoulder.y]) - Math.sin(toShoulder * Math.PI) * 160 : interpolate(out, [0, 1], [CAGE.y - 188, door.y + 10]) - Math.sin(out * Math.PI) * 40;
  const flying = (toShoulder > 0 && toShoulder < 1) || (out > 0 && out < 1);
  const cam: Cam = t >= L(27) ? { x: 520, y: 820, z: ramp(t, L(27), LE(27), 1.25, 1.42) } : { x: 640, y: 860, z: ramp(t, L(25), L(27), 1.3, 1.45) };
  return {
    cam,
    at: {},
    world: (
      <g>
        <SkyRoom frame={f} sky={1} />
        {CageSet(t, { door: open, bird: <Perch y={-130} /> })}
        {C(t, { look: CAST.owner, x: ownerX, y: Y, s, seed: 1, gaze: 1, face: t >= L(26) ? "happy" : "sad",
          pose: posed(t, [[L(25), POSES.down], [Wd(25, "রাখা") - 0.3, { l: [-112, -170], r: [190, -300], re: [150, -230] }], [LE(25) + 0.4, POSES.down]]) })}
        <Bird x={bx} y={by} s={toShoulder >= 1 ? 0.75 : 0.95} flip={toShoulder > 0 && toShoulder < 1} up={t < Wd(27, "একা") ? 0.8 : 0} look={0.5}
          flap={flying ? 0.5 + 0.5 * Math.sin(t * 40) : 0} face={toShoulder >= 1 ? "happy" : "plain"} blink={(t * FPS) % 170 < 7} />
        {toShoulder >= 1 && [0, 1].map((i) => {
          const k = ((t - Wd(27, "স্বেচ্ছায়")) * 0.8 + i / 2) % 1;
          return <Heart key={i} x={shoulder.x - 20 + i * 70} y={shoulder.y - 90 - k * 100} s={0.9} o={1 - k} />;
        })}
      </g>
    ),
    tag: t < L(26) ? "ভালোবাসা মানে…" : "পাশে থাকা",
  };
};

// 13. the bird flies up into the open sky
const sky = (t: number): Shot => {
  const f = t * FPS;
  const k = t - L(28);
  const by = 1300 - k * 260;
  const bx = 540 + Math.sin(k * 1.3) * 140;
  return {
    cam: { x: 540, y: Math.min(960, by + 160), z: 1.0 },
    at: {},
    world: (
      <g>
        <OpenSky frame={f} />
        <Bird x={bx} y={by} s={1.25} flap={0.5 + 0.5 * Math.sin(t * 18)} face="happy" up={1} />
        {[0, 1, 2, 3].map((i) => <Sparkle key={i} x={bx - 140 + i * 90} y={by + 140 + (i % 2) * 60} s={0.5 + 0.2 * Math.sin(t * 9 + i)} />)}
      </g>
    ),
  };
};

const SHOTS: [number, (t: number) => Shot][] = [
  [0, hook], [L(2), care], [L(5), many], [L(6), fatherSon], [L(9), lovers], [L(11), spouses], [L(13), heartLock],
  [L(15), excuse("father", 15)], [L(16), excuse("boyf", 16)], [L(17), excuse("wife", 17)],
  [L(18), lose], [L(19), mirror], [L(20), proud], [L(22), truth], [L(25), release], [L(28), sky],
];

/* ---------- on-screen text ---------- */

const Tag: React.FC<{ text: string; x: number; y: number; s: number; bg: string; color?: string; size?: number; rot?: number }> = ({ text, x, y, s, bg, color = INK, size = 52, rot = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, background: bg, color, fontSize: size, fontWeight: 700, padding: "6px 30px 12px", borderRadius: 60, border: `6px solid ${INK}`, whiteSpace: "nowrap", boxShadow: "0 9px 0 #0002" }}>
    {text}
  </div>
);

const Bubble: React.FC<{ t: number; line: (typeof LN)[number]; x: number; y: number }> = ({ t, line, x, y }) => {
  const s = pop(t, line.a, 12);
  const left = Math.min(Math.max(x, 320), 760);
  return (
    <div style={{ position: "absolute", left, top: y, transform: `translate(-50%,-100%) scale(${0.6 + 0.4 * s})`, transformOrigin: "50% 100%" }}>
      <div style={{ background: "#fff", border: `7px solid ${INK}`, borderRadius: 44, padding: "12px 34px 18px", fontSize: 58, lineHeight: 1.25, fontWeight: 700, color: INK, textAlign: "center", width: "max-content", maxWidth: 600 }}>
        {line.words.map((w, i) => (
          <span key={i} style={{ opacity: t >= Number(w[1]) ? 1 : 0.15, color: t >= Number(w[1]) && t < Number(w[2]) ? "#d8323c" : INK }}>{w[0]} </span>
        ))}
      </div>
      <svg width={60} height={46} style={{ position: "absolute", left: `calc(50% + ${x - left}px - 30px)`, top: "calc(100% - 8px)" }}>
        <path d="M4 3 L30 40 L56 3" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

const outlined = (fill: string, stroke: number): React.CSSProperties => ({ color: fill, WebkitTextStroke: `${stroke}px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 0 #0004" });

const BigWords: React.FC<{ t: number }> = ({ t }) => {
  const w = timing.big.find((b) => t >= b.a && t < b.b);
  if (!w) return null;
  const s = pop(t, w.a, 9);
  const shake = Math.sin((t - w.a) * 55) * 12 * Math.exp(-(t - w.a) * 6);
  const two = w.text.includes("\n");
  const fill = w.c === "yellow" ? "#ffd62e" : w.c === "red" ? "#ff4a55" : "#fff";
  return (
    <div style={{ position: "absolute", top: two ? 330 : 370, left: 0, width: 1080, textAlign: "center", whiteSpace: "pre-line", fontSize: two ? 104 : 124, lineHeight: 1.15, fontWeight: 700, transform: `translate(${shake}px, -50%) rotate(-3deg) scale(${interpolate(s, [0, 1], [1.55, 1])})`, opacity: Math.min(1, s * 3) * (1 - ramp(t, w.b - 0.12, w.b)), ...outlined(fill, 22) }}>
      {w.text}
    </div>
  );
};

/** bottom karaoke caption for the narrator, three words at a time, the spoken word in yellow */
const Caption: React.FC<{ t: number }> = ({ t }) => {
  const line = LN.find((l) => l.who === "narrator" && t >= l.a - 0.05 && t < l.b + 0.15);
  if (!line) return null;
  const idx = Math.max(0, line.words.findIndex((w) => t < Number(w[2])));
  const start = Math.floor(idx / 3) * 3;
  const group = line.words.slice(start, start + 3);
  return (
    <div style={{ position: "absolute", top: 1560, width: 1080, textAlign: "center", fontSize: 80, fontWeight: 700, transform: `scale(${0.88 + 0.12 * pop(t, Number(group[0][1]))})` }}>
      {group.map((w, i) => <span key={i} style={outlined(start + i === idx ? "#ffd62e" : "#fff", 15)}>{w[0]} </span>)}
    </div>
  );
};

export const PakhiVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const idx = SHOTS.length - 1 - [...SHOTS].reverse().findIndex(([a]) => t >= a);
  const [a0, make] = SHOTS[idx];
  const shot = make(t);
  const { cam } = shot;
  const line = LN.find((l) => l.who !== "narrator" && t >= l.a && t < l.b + 0.4 && shot.at[l.who]);
  const toScreen = (p: Anchor) => ({ x: 540 + (p.x - cam.x) * cam.z, y: 960 + DROP + (p.y - cam.y) * cam.z - 20 });
  const anchor = line ? toScreen(shot.at[line.who]) : null;
  const sinceCut = t - a0;
  return (
    <AbsoluteFill style={{ fontFamily: HIND, background: "#f3dcb2" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 ${960 + DROP}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{shot.world}</g>
      </svg>
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px #3a1a0040" }} />
      {shot.tag && <Tag key={shot.tag} text={shot.tag} x={540} y={150} s={pop(t, Math.max(a0, 0.05))} bg="#ffd53d" size={58} rot={-2} />}
      {line && anchor && <Bubble t={t} line={line} x={anchor.x} y={Math.min(Math.max(anchor.y, 640), 1500)} />}
      {shot.over}
      <BigWords t={t} />
      <Caption t={t} />
      {a0 > 0 && sinceCut < 0.1 && <AbsoluteFill style={{ background: "#fff", opacity: 0.7 * (1 - sinceCut / 0.1) }} />}
      <AbsoluteFill style={{ background: "#000", opacity: ramp(t, END - 0.5, END) }} />
      <Audio src={staticFile("pakhi/mix.wav")} />
    </AbsoluteFill>
  );
};
